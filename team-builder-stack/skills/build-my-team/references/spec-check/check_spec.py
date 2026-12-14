#!/usr/bin/env python3
"""Check the team spec, the skill library, and the knowledge files they name.

Checks the spec fields, skill files, step fields, routine prompts, vague terms,
duplicate blocks, synced skill version stamps, and knowledge files. Writes
nothing. Python 3 standard library only.

    python3 check_spec.py --spec /workspace/team-builder-stack/team-spec.md --skills DIR

--spec         the team spec file to check
--skills       a folder of the person's library skills, one SKILL.md each (or one .md each)
--rules        an optional rules file. The format is the skill rules folder next to
               this folder. The check enforces that file only when it is passed. The file holds
               skill-structure patterns and required sections. Banned and preferred words are read
               from the voice skill, not from this file.
--check        accepted for compatibility; checking is the only mode

It writes nothing, prints warnings to stderr, and exits non-zero with a plain list of what is
missing or broken, per bot and skill. On each skill it flags a vague term from the shared list,
unless the same line or the next line carries that term's marker and a reason. What good looks like
uses the same rules for a workflow skill, a utility skill, and an operating guide. Avoided terms
are read from the voice skill in that folder, from Words to use and Words to avoid. An empty list
flags nothing. It also flags knowledge problems. That list is the Knowledge check section of the
spec check README next to this file. A proposal file is listed; the check does not decide that the
proposal is still alive. The same check flags a phrase list or definition block of four or more
identical lines in two files when neither file points at the other. An allow-list entry has a
reason.
"""

import argparse
import importlib.util
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
# Slugs of the skills this plugin ships. A skill is a plugin skill when its slug
# is in this set. scripts/check-team-builder-stack.mjs requires the set to match
# the skill folders. Do not decide from the folder this file happens to sit in:
# a copy in someone's skill library would otherwise treat every library skill as
# a plugin skill and skip its steps.
PLUGIN_SKILL_SLUGS = frozenset({
    "apply-a-plugin-update",
    "build-a-bot",
    "build-my-team",
    "check-my-bots",
    "clean-up-knowledge",
    "coach-my-bots",
    "delegate-work",
    "explain-how-it-works",
    "inform-manager-bot",
    "inform-team-builder",
    "plan-the-work",
    "retire-a-bot",
    "run-review-panel",
    "run-the-weekly-bot-review",
    "set-my-writing-voice",
    "set-up-team-builder",
    "shared-rules",
    "team-builder-operating-guide",
    "triage-work",
    "verify-work",
    "write-a-workflow-skill",
})

SECTIONS = ["Updated", "Your role", "Your team", "Your workflows", "Systems of record", "Records and logs"]
LISTS = {"Handoffs", "Backlog"}
FIVE_STEPS = ["Load", "Do the work", "Verify", "Record", "Hand off"]
STEP_LABELS = ["Pulls from", "Uses", "Produces", "Hands to", "Needs your review"]
OPTIONAL_STEP_LABELS = frozenset({"Hands to"})
LEGACY_STEP_LABELS = ("Does",)
DEFAULT_HANDS_TO = "the next step, no wait"
FIELD_LINE = re.compile(
    r"^(" + "|".join(re.escape(label) for label in (*STEP_LABELS, *LEGACY_STEP_LABELS)) + r"):\s*(.*)$"
)
TYPE_LABEL = {"builder": "Builder", "manager": "Manager", "owner": "Owner", "specialist": "Specialist"}
TEMPLATE_LOCATION = re.compile(r"in the skill|connector|grok bot (document|canvas|page)|canvas id|document id|https?://", re.I)
DESCRIPTION_LIMIT = 120
HANDOFF_ENDS = {"you": "You", "every bot": "Every bot"}
SCHEDULE_RE = re.compile(
    r"\b\d{1,2}:\d{2}\b"
    r"|\b\d+\s*(?:a\.m\.|p\.m\.|am|pm)\b"
    r"|\b(?:\d+|one|two|three|four|five|ten|fifteen|thirty|forty-five)\s+(?:minutes?|hours?)\s+before\b"
    r"|\bevery\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|weekday)\b"
    r"|\bevery\s+\d+\s+(?:minutes?|hours?|days?|weeks?)\b"
    r"|\b(?:daily|weekly|hourly)\s+at\b",
    re.I,
)
CHANNEL_RE = re.compile(r"(?:^|\s)#([A-Za-z][A-Za-z0-9_-]{1,})")
UUID_RE = re.compile(
    r"\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b",
    re.I,
)
TICKET_RE = re.compile(r"\b[A-Z][A-Z0-9]{1,9}-\d{2,}\b")
REPO_RE = re.compile(r"\b([A-Za-z0-9][A-Za-z0-9_.-]{1,})/([A-Za-z0-9][A-Za-z0-9_.-]{1,})\b")
PATH_WORDS = {
    "skills", "references", "assets", "scripts", "dist", "team-builder-stack",
    "checklists", "guide", "routines", "team-builder", "spec-check",
}
REPO_WORDS = {
    "yes", "no", "and", "or", "the", "a", "an", "to", "of", "in", "on", "for",
    "with", "from", "by", "as", "at", "it", "is",
}
STANDARD_PREFIXES = {"ISO", "IEC", "NIST", "SOC", "PCI", "IEEE", "ANSI", "CMMC", "OWASP", "CIS"}
TYPE_PREFIX = {
    "workflow skill": "Use when ",
    "utility skill": "Called by ",
    "standard skill": "Follow whenever ",
}

warnings = []


def slug(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def is_slot(text):
    return not text or bool(re.search(r"<[^>]+>", text))


def value(text):
    return "" if is_slot(text) else text.strip()


# ---------- reading ----------

def read_spec(path):
    """The spec's sections: each one's own fields, its `### <name>` entries, and its one-line lists."""
    text = Path(path).read_text(encoding="utf-8")
    spec, section, entry, last_target, last_key = {}, None, None, None, None
    for line in text.splitlines():
        h2 = re.match(r"^## (.+?)\s*$", line)
        h3 = re.match(r"^### (.+?)\s*$", line)
        item = re.match(r"^- (.*)$", line)
        if h2:
            section = spec.setdefault(h2.group(1), {"fields": {}, "entries": [], "lists": {}})
            entry, last_target, last_key = None, None, None
        elif h3 and section is not None:
            name = h3.group(1)
            last_target, last_key = None, None
            if name in LISTS:
                entry = section["lists"].setdefault(name, [])
            else:
                entry = {"name": name, "blank": is_slot(name), "fields": {}}
                section["entries"].append(entry)
        elif item and section is not None:
            if isinstance(entry, list):
                if not is_slot(item.group(1)):
                    entry.append(item.group(1).strip())
                last_target, last_key = None, None
                continue
            kv = re.match(r"^([^:]+):\s*(.*)$", item.group(1))
            if kv:
                target = entry["fields"] if entry else section["fields"]
                key = kv.group(1).strip()
                target[key] = kv.group(2).strip()
                last_target, last_key = target, key
            else:
                last_target, last_key = None, None
        elif last_target is not None and last_key == "Prompt" and re.match(r"^(?: {2,}|\t)\S", line):
            last_target[last_key] = f"{last_target[last_key]}\n{line.strip()}"
        elif line.strip() == "":
            last_target, last_key = None, None
    missing = [s for s in SECTIONS if s not in spec]
    if missing:
        sys.exit(f"{path}: the team spec has no {', '.join(missing)} section; start from the blank team spec")
    return spec


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    meta = {}
    for line in (m.group(1).splitlines() if m else []):
        kv = re.match(r"^([\w-]+):\s*(.*)$", line)
        if kv:
            meta[kv.group(1)] = kv.group(2).strip().strip('"')
    return meta, text[m.end():] if m else text


def labeled_fields(text):
    found = {}
    for line in text.splitlines():
        match = FIELD_LINE.match(line.strip())
        if match:
            found[match.group(1)] = match.group(2).strip()
    return found


def none_without_reason(value):
    return bool(re.fullmatch(r"none[.!]?", value.strip(), re.I))


NONE_RE = re.compile(r"none(?:[.!]?\s*$|\s*[,;:(]\s*(.*?)\)?[.!]?\s*$|\s+(?:yet|for now)[.!]?\s*$|\s+((?:because|since|until)\b.*?)[.!]?\s*$)", re.I)


def says_none(value):
    """None alone, or none, and why, in any case. A name such as None Bot is not none."""
    return bool(NONE_RE.match((value or "").strip()))


def none_reason(value):
    match = NONE_RE.match((value or "").strip())
    return (match.group(1) or match.group(2) or "").strip() if match else ""


def verifier_problem(verifier, bots):
    """bots is (name, type) pairs from Your team. Empty and none are valid answers.

    A bot's name is matched first, so a bot named like none is still that bot.
    """
    if not verifier:
        return ""
    kind = next((t for n, t in bots if n.lower() == verifier.lower()), None)
    if kind is None:
        if says_none(verifier):
            return ""
        return f"Your team: Who verifies names {verifier}, which isn't a block under Your team. Name a specialist or manager bot, or write none"
    if kind not in ("specialist", "manager"):
        return f"Your team: Who verifies must be a specialist or manager bot, and {verifier} is {kind or 'not typed yet'}"
    return ""


def states_wait(value):
    return bool(re.search(r"\bwait", value or "", re.I))


PLACEHOLDER_PHRASES = (
    "follow this step as written",
    "the outcome this step names",
    "this step does not open a system of record",
    "this step does not call a connector",
    "this step does not pause for a decision",
)


def _blank(match):
    return " " * len(match.group(0))


def earlier_yes_mentions(text):
    """A mention of a yes that already happened is not this step asking."""
    out = text
    for pattern in (
        r"\bafter the yes\b",
        r"\bthe yes in step \d+\b",
        r"\bnot a new yes\b",
        r"\bnot a yes\b",
        r"\balready covers\b",
        r"\balready covered\b",
        r"\b(?:does|whether)\b(?:.{0,180}?)\bwait for a yes\b",
    ):
        out = re.sub(pattern, _blank, out, flags=re.I)
    return out


def previous_words(text, start, count=2):
    words = re.findall(r"[A-Za-z']+", text[:start])
    return [word.lower() for word in words[-count:]]


def noun_list_ask(text, match):
    """True when 'ask' is a noun at the end of an 'each x, y, or ask' list, not a verb."""
    if match.group(1).lower() != "ask":
        return False
    if not re.search(r"(?i)\beach\s+(?:[a-z]+\s*,\s+)+or\s+$", text[:match.start()]):
        return False
    after = text[match.end():match.end() + 24]
    return not re.match(
        r"(?i)\s+(?:the person|you|them|him|her|it|whether|if|about|which|what|who|for|to)\b",
        after,
    )


def prose_asks(text):
    """True when this step asks the person. A mention of an earlier yes does not count."""
    masked = earlier_yes_mentions(text)
    for match in re.finditer(r"\b(ask|asks|confirm|confirms|approval)\b", masked, re.I):
        before = masked[max(0, match.start() - 24):match.start()]
        if re.search(r"(?i)(don't|do not|never|without)\s*$", before):
            continue
        after = masked[match.end():match.end() + 16]
        if re.match(r"\s+for it\b", after, re.I):
            continue
        words = previous_words(masked, match.start())
        if words and words[-1] in {"the", "a", "an", "direct"}:
            continue
        if noun_list_ask(masked, match):
            continue
        if words[-2:] in (["if", "they"], ["if", "you"]):
            continue
        return True
    if re.search(r"(?i)\b(after a yes|on a yes|for a yes|a yes|the yes|your yes)\b", masked):
        return True
    if re.search(r"(?i)\bwait for their ok\b", masked):
        return True
    if re.search(r"(?i)\bsign-off\b|\bsign off\b|\bcheck with the person\b|\buntil they agree\b", masked):
        return True
    return okay_is_asking(masked)


def okay_is_asking(text):
    """'okay' asks, except in phrases like 'it is okay to'."""
    for match in re.finditer(r"\bokay\b", text, re.I):
        before = text[max(0, match.start() - 16):match.start()]
        after = text[match.end():match.end() + 4]
        if re.search(r"(?i)\b(?:is|be|seems|looks)\s+$", before):
            continue
        if re.search(r"(?i)(?:it|that)'s\s+$", before):
            continue
        if re.match(r"\s+to\b", after, re.I):
            continue
        return True
    return False


def bot_directed_ask(text, match):
    """An ask aimed at another bot, such as 'ask it' or 'ask Team Builder'."""
    if match.group(1).lower() not in {"ask", "asks"}:
        return False
    after = text[match.end():match.end() + 48]
    return bool(re.match(
        r"(?i)\s+(?:it|the bot|that bot|another bot|the other bot|team builder)\b",
        after,
    ))


def asks_only_another_bot(prose):
    """True when every ask in the step is a message to another bot."""
    masked = earlier_yes_mentions(prose or "")
    saw_bot_ask = False
    for match in re.finditer(r"\b(ask|asks|confirm|confirms|approval)\b", masked, re.I):
        before = masked[max(0, match.start() - 24):match.start()]
        if re.search(r"(?i)(don't|do not|never|without)\s*$", before):
            continue
        after = masked[match.end():match.end() + 16]
        if re.match(r"\s+for it\b", after, re.I):
            continue
        words = previous_words(masked, match.start())
        if words and words[-1] in {"the", "a", "an", "direct"}:
            continue
        if noun_list_ask(masked, match):
            continue
        if words[-2:] in (["if", "they"], ["if", "you"]):
            continue
        if bot_directed_ask(masked, match):
            saw_bot_ask = True
            continue
        return False
    if re.search(r"(?i)\b(after a yes|on a yes|for a yes|a yes|the yes|your yes)\b", masked):
        return False
    if re.search(r"(?i)\bwait for their ok\b|\bsign-off\b|\bsign off\b|\bcheck with the person\b|\buntil they agree\b", masked):
        return False
    if okay_is_asking(masked):
        return False
    return saw_bot_ask


EARLIER_YES_RE = re.compile(
    r"(?i)\b("
    r"earlier yes|after the yes|after a yes|the yes in step \d+|"
    r"already covers|already covered|already happened"
    r")\b"
)
NOT_A_YES_RE = re.compile(r"(?i)\b(not a new yes|not a yes)\b")
STEP_NUMBER_RE = re.compile(r"(?i)\bstep\s+(\d+)\b")


def review_excuses_ask(value, reviews_by_number, step_number=None, prose=""):
    """A none-reason excuses an ask only in two cases.

    A cited yes has to name an earlier step that exists, and that step's own
    Needs your review is not none. 'not a yes' excuses the step only when every
    ask in it is a message to another bot.
    """
    text = value or ""
    if EARLIER_YES_RE.search(text):
        numbers = [int(number) for number in STEP_NUMBER_RE.findall(text)]
        if not numbers:
            return False
        for number in numbers:
            if step_number is not None and number >= step_number:
                return False
            other = (reviews_by_number or {}).get(number)
            if other is None or not other.strip():
                return False
            if re.match(r"none\b", other.strip(), re.I):
                return False
        return True
    if NOT_A_YES_RE.search(text):
        return asks_only_another_bot(prose)
    return False


FILE_OR_DOC_RE = re.compile(
    r"(?i)\b(?:team spec|specs?|files?|docs?|documents?|guides?|templates?|skills?|readme|checklists?|notes)\b"
    r"|\.[A-Za-z0-9]{1,5}\b"
)


def look_up_calls_connector(text):
    """A lookup in an app calls a connector. A lookup in a file or a doc does not."""
    patterns = (
        r"\blook(?:\s+\w+){1,6}\s+up in\s+([^.]+)",
        r"\blook up(?:\s+\w+){1,6}\s+in\s+([^.]+)",
    )
    for pattern in patterns:
        for match in re.finditer(pattern, text, re.I):
            before = text[max(0, match.start() - 24):match.start()]
            if re.search(r"(?i)(don't|do not|never|without)\s*$", before):
                continue
            if FILE_OR_DOC_RE.search(match.group(1)):
                continue
            return True
    return False


def prose_calls_connector(text):
    if look_up_calls_connector(text):
        return True
    if re.search(r"(?i)\bread it with the\s+\S+\s+connector\b", text):
        return True
    if re.search(r"(?i)\bone read-only lookup\b", text):
        return True
    for match in re.finditer(r"\b(try|tries|call|calls)\b(?:\s+\w+){0,8}\s+connectors?\b", text, re.I):
        before = text[max(0, match.start() - 24):match.start()]
        if re.search(r"(?i)(don't|do not|never|without)\s*$", before):
            continue
        return True
    return False



def first_sentence(text):
    """The first sentence of step prose, or the whole trimmed text when it has no sentence break."""
    cleaned = re.sub(r"\s+", " ", (text or "")).strip()
    if not cleaned:
        return ""
    match = re.match(r"^(.*?[.!?](?:[\"'`)\]*]+)?)(?:\s+|$)", cleaned)
    return match.group(1).strip() if match else cleaned


def split_step_prose(lines, strip_heading=False):
    """Split a step's non-field prose into leading (before the first field line) and trailing lines."""
    leading, trailing = [], []
    saw_field = False
    for index, line in enumerate(lines):
        stripped = line.strip()
        if strip_heading and index == 0:
            bold = re.match(r"^\d+\.\s+\*\*(.+?)[.!?]?\*\*[.!?]?\s*(.*)$", stripped)
            if bold:
                stripped = bold.group(2).strip()
            else:
                plain = re.match(r"^\d+\.\s+(.*)$", stripped)
                if plain:
                    stripped = plain.group(1).strip()
        if not stripped:
            continue
        if FIELD_LINE.match(stripped):
            saw_field = True
            continue
        (trailing if saw_field else leading).append(stripped)
    return "\n".join(leading), "\n".join(trailing)

def skill_type(body):
    match = re.search(r"^\*\*Type:\*\*\s*(.+?)\.?\s*$", body, re.M)
    return match.group(1).strip().rstrip(".") if match else ""


def parse_handoff(line, by_name):
    """by_name maps a bot's name, lowercased, to its id. You and Every bot are ends too."""
    match = re.match(r"^(.+?) to (.+?):\s*(.*)$", line.strip())
    if not match:
        return {"error": f"Handoffs: \"{line}\" isn't in the shape <from> to <to>: <what passes>. How: <how>. Waits: <whether it waits>."}
    rest = match.group(3).strip()
    waits, how = "", ""
    waits_match = re.search(r"\s+Waits:\s*(.*)$", rest)
    if waits_match:
        waits = waits_match.group(1).strip().rstrip(".")
        rest = rest[:waits_match.start()].strip()
    how_match = re.search(r"\s+How:\s*(.*)$", rest)
    if how_match:
        how = how_match.group(1).strip().rstrip(".")
        rest = rest[:how_match.start()].strip()
    ends, names = [], []
    for end in (match.group(1).strip(), match.group(2).strip()):
        if end.lower() in by_name:
            ends.append(by_name[end.lower()])
            names.append(end)
        elif end.lower() in HANDOFF_ENDS:
            ends.append(HANDOFF_ENDS[end.lower()])
            names.append(HANDOFF_ENDS[end.lower()])
        else:
            return {"error": f"Handoffs: \"{end}\" isn't a block under Your team, You, or Every bot"}
    return {"handoff": {
        "from": ends[0], "to": ends[1],
        "fromName": names[0], "toName": names[1],
        "what": rest.strip().rstrip("."), "how": how, "waits": waits,
        "waitsInferred": not waits,
    }}


def mask_fences(text):
    lines, fence = [], None
    for line in text.splitlines():
        match = re.match(r"^(```+|~~~+)", line)
        if match:
            mark = match.group(1)[0]
            fence = mark if fence is None else (None if fence == mark else fence)
            lines.append("")
        else:
            lines.append("" if fence else line)
    return "\n".join(lines)


def repo_name_at(text, match):
    start, end = match.start(), match.end()
    before = text[start - 1] if start else ""
    after = text[end] if end < len(text) else ""
    if before in "/." or after == "/":
        return False
    # A dotted suffix such as notes.md is a file path. A sentence period is not.
    if after == "." and end + 1 < len(text) and text[end + 1].isalpha():
        return False
    left, right = match.group(1), match.group(2)
    if left.lower() in PATH_WORDS or right.lower() in PATH_WORDS:
        return False
    if left.lower() in REPO_WORDS or right.lower() in REPO_WORDS:
        return False
    if "." in right and right.rsplit(".", 1)[-1] in {"md", "py", "json", "tsx", "txt", "mjs", "png"}:
        return False
    return True


WHAT_GOOD_HEADING = "## What good looks like"
WHAT_GOOD_EXEMPT_WHY = "produces no finished piece of knowledge work"
WHAT_GOOD_KINDS = (
    "**Type:** workflow skill.",
    "**Type:** utility skill.",
    "**Type:** standard skill.",
)
RULE_TYPES = {"workflow skill", "utility skill", "standard skill"}
HEADING_LINE = re.compile(r"^(#{1,6}) ")
DUPLICATE_BLOCK_MIN = 4
PHRASE_LINE = re.compile(r"^\s*(?:[-*]|\d+\.)\s+(\S.*)$")
DEFINITION_LINE = re.compile(r"^\s*(?:[-*]\s+)?\*\*[^*]{1,80}\*\*")
# Each entry names files that may share one block, and why. A missing reason fails the check.
DUPLICATE_BLOCK_ALLOW = ()


VAGUE_TERMS_PATH = HERE / "vague-terms.json"


def vague_terms_path(path=None):
    """The one vague-term list, shipped next to this script."""
    candidate = VAGUE_TERMS_PATH if path is None else Path(path)
    return candidate if candidate.is_file() else None


def vague_terms_missing_message(path=None):
    expected = VAGUE_TERMS_PATH if path is None else Path(path)
    return (
        f"the vague-term list is missing at {expected}. "
        "Keep vague-terms.json in the same folder as check_spec.py."
    )


def load_vague_terms(path=None):
    """Compiled vague terms from the shared list, and an error line when the list cannot be read."""
    found = vague_terms_path(path)
    if found is None:
        return [], vague_terms_missing_message(path)
    try:
        data = json.loads(found.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as problem:
        return [], f"the vague-term list cannot be read: {problem}"
    terms = []
    for term in data.get("terms") or []:
        if term.get("category") != "vague":
            continue
        flags = re.IGNORECASE if "i" in (term.get("flags") or "") else 0
        try:
            compiled = re.compile(term["pattern"], flags)
        except re.error as problem:
            return [], f"vague term {term.get('id', '')}: pattern does not compile: {problem}"
        terms.append({
            "id": term.get("id") or "",
            "re": compiled,
            "reason": term.get("reason") or "",
            "marker": term.get("exceptionMarker") or "",
        })
    if not terms:
        return [], "the vague-term list has no vague terms"
    return terms, ""


def straighten_text(text):
    return (
        text.replace("\u2018", "'")
        .replace("\u2019", "'")
        .replace("\u201c", '"')
        .replace("\u201d", '"')
    )


def line_has_exception(line, marker):
    """True when the line has <!-- marker: reason --> and the reason is not empty."""
    if not marker or not line:
        return False
    return re.search(r"<!--\s*" + re.escape(marker) + r":\s*\S.*?\s*-->", line) is not None


def term_line_problems(text, skill_id, terms, kind):
    """One line per match. A marker on the same line or the next line skips that term only."""
    problems = []
    lines = straighten_text(text).splitlines()
    for index, line in enumerate(lines):
        nxt = lines[index + 1] if index + 1 < len(lines) else ""
        for term in terms:
            if line_has_exception(line, term["marker"]) or line_has_exception(nxt, term["marker"]):
                continue
            for match in term["re"].finditer(line):
                name = term["id"]
                label = f"{kind} {name}" if name and kind != "vague term" else kind
                reason = f" {term['reason']}" if term["reason"] else ""
                problems.append(
                    f"skill {skill_id}: line {index + 1} has {label} {match.group(0)!r}.{reason}"
                )
    return problems


def heading_level(line):
    match = HEADING_LINE.match(line)
    return len(match.group(1)) if match else None


def section_body(text, heading, stop_at=None):
    """The text under heading, or None when the heading is absent. Comments are dropped."""
    lines = text.splitlines()
    start = next((i for i, line in enumerate(lines) if line.strip() == heading.strip()), None)
    if start is None:
        return None
    level = heading_level(heading.strip()) or 2
    body = []
    for line in lines[start + 1:]:
        if stop_at is not None and stop_at.match(line):
            break
        if stop_at is None:
            found = heading_level(line)
            if found is not None and found <= level:
                break
        body.append(line)
    return re.sub(r"<!--[\s\S]*?-->", "", "\n".join(body)).strip()


def skill_kind_line(text):
    """The type line, matched the same way the publication check matches it."""
    for line in text.splitlines():
        if line in WHAT_GOOD_KINDS:
            return line[len("**Type:** "):-1]
    return None


def is_operating_guide(text):
    match = re.search(r"^#\s+(.+?)\s*$", text, re.M)
    if not match:
        return False
    title = re.sub(r"[*_`]+", "", match.group(1)).strip()
    return title.lower().endswith("operating guide")


def operating_guide_exemption(text):
    """The reason an operating guide may omit What good looks like, or empty when it may not."""
    visible = mask_fences(text)
    match = re.search(r"<!--\s*what-good-exempt:\s*([^>]*?)\s*-->", visible)
    if not match:
        return ""
    reason = match.group(1).strip()
    if len(reason) < 40 or WHAT_GOOD_EXEMPT_WHY not in reason:
        return ""
    return reason


def plugin_operating_guide_exemption():
    """The exemption recorded on the operating-guide reference this plugin ships."""
    path = HERE.parents[2] / "build-a-bot" / "references" / "operating-guide.md"
    if not path.is_file():
        return ""
    return operating_guide_exemption(path.read_text(encoding="utf-8"))


def what_good_problems(text, where, exempt_reason=""):
    """One check for workflow skills, utility skills, and operating guides.

    A workflow or utility skill needs a What good looks like section, and the section
    is not empty. A heading inside a code fence does not count. An operating guide may
    omit the section only when exempt_reason is set, from the operating-guide reference.
    An empty section still fails. Any other standard skill is not checked.
    scripts/check-team-builder-stack.mjs calls this function. Do not keep a second copy.
    """
    kind = skill_kind_line(text)
    if not kind:
        return []
    visible = mask_fences(text)
    found = section_body(visible, WHAT_GOOD_HEADING, stop_at=re.compile(r"^## "))
    if kind in ("workflow skill", "utility skill"):
        if found is None:
            return [f"{where}: {WHAT_GOOD_HEADING} is missing"]
        if not found:
            return [f"{where}: {WHAT_GOOD_HEADING} is empty"]
        return []
    if not (kind == "standard skill" and is_operating_guide(text)):
        return []
    if found == "":
        return [f"{where}: {WHAT_GOOD_HEADING} is empty"]
    if found is None and not exempt_reason:
        return [
            f"{where}: an operating guide has no {WHAT_GOOD_HEADING}, "
            "and skills/build-a-bot/references/operating-guide.md does not say why"
        ]
    return []


def rules_section_problems(text, skill_id, sections):
    _meta, body = frontmatter(text)
    kind = skill_type(body)
    visible = mask_fences(text)
    problems = []
    for section in sections:
        types = section.get("types") or []
        if types and kind not in types:
            continue
        heading = section["heading"]
        found = section_body(visible, heading)
        reason = f" {section['reason']}" if section.get("reason") else ""
        if found is None:
            problems.append(f"skill {skill_id}: {heading} is missing.{reason}")
        elif not found:
            problems.append(f"skill {skill_id}: {heading} is empty.{reason}")
    return problems


def load_rules(path):
    """(rules, problems). A broken file yields no rules and one or more plain lines."""
    file = Path(path)
    if not file.is_file():
        return None, [f"rules file is missing: {path}"]
    try:
        data = json.loads(file.read_text(encoding="utf-8"))
    except json.JSONDecodeError as problem:
        return None, [f"rules file: not JSON: {problem}"]
    if not isinstance(data, dict):
        return None, ["rules file: must be a JSON object"]
    problems = []
    if data.get("words", "voice skill") != "voice skill":
        problems.append("rules file: words must point at the voice skill, not hold a second list")
    terms_in = data.get("terms", [])
    sections_in = data.get("sections", [])
    if not isinstance(terms_in, list):
        problems.append("rules file: terms must be a list")
        terms_in = []
    if not isinstance(sections_in, list):
        problems.append("rules file: sections must be a list")
        sections_in = []
    terms, seen = [], set()
    for index, term in enumerate(terms_in):
        where = f"rules file term {index + 1}"
        if not isinstance(term, dict):
            problems.append(f"{where}: must be an object")
            continue
        ident = str(term.get("id") or "").strip()
        where = f"rules file term {ident or index + 1}"
        if not ident:
            problems.append(f"{where}: id is missing")
        elif ident in seen:
            problems.append(f"{where}: id is repeated")
        else:
            seen.add(ident)
        pattern = term.get("pattern")
        if not isinstance(pattern, str) or not pattern:
            problems.append(f"{where}: pattern is missing")
            continue
        flags = term.get("flags", "")
        if flags not in ("", "i"):
            problems.append(f"{where}: flags must be i or empty")
            continue
        marker = term.get("marker", "")
        if marker and not re.fullmatch(r"[a-z][a-z0-9-]*", str(marker)):
            problems.append(f"{where}: marker must be a short lowercase name")
            continue
        reason = term.get("reason")
        if not isinstance(reason, str) or not reason.strip():
            problems.append(f"{where}: reason is missing")
            continue
        try:
            compiled = re.compile(pattern, re.IGNORECASE if flags == "i" else 0)
        except re.error as problem:
            problems.append(f"{where}: pattern does not compile: {problem}")
            continue
        terms.append({"id": ident, "re": compiled, "reason": reason.strip(), "marker": marker or ""})
    sections, seen_sections = [], set()
    for index, section in enumerate(sections_in):
        where = f"rules file section {index + 1}"
        if not isinstance(section, dict):
            problems.append(f"{where}: must be an object")
            continue
        ident = str(section.get("id") or "").strip()
        where = f"rules file section {ident or index + 1}"
        if not ident:
            problems.append(f"{where}: id is missing")
        elif ident in seen_sections:
            problems.append(f"{where}: id is repeated")
        else:
            seen_sections.add(ident)
        heading = section.get("heading")
        if not isinstance(heading, str) or heading_level(heading.strip()) is None:
            problems.append(f"{where}: heading must be a markdown heading, such as ## Sample section")
            continue
        types = section.get("types", [])
        if not isinstance(types, list) or any(item not in RULE_TYPES for item in types):
            problems.append(f"{where}: types must be workflow skill, utility skill, or standard skill")
            continue
        reason = section.get("reason")
        if not isinstance(reason, str) or not reason.strip():
            problems.append(f"{where}: reason is missing")
            continue
        sections.append({
            "id": ident,
            "heading": heading.strip(),
            "types": types,
            "reason": reason.strip(),
        })
    if problems:
        return None, problems
    return {"terms": terms, "sections": sections}, []


def check_skill_text(path, rules=None, vague=None, exempt_reason=""):
    """Library guidance for one skill file. Problems are plain lines, prefixed with the skill slug."""
    text = Path(path).read_text(encoding="utf-8")
    meta, body = frontmatter(text)
    skill_id = meta.get("name") or Path(path).parent.name
    problems = []

    def add(message):
        problems.append(f"skill {skill_id}: {message}")

    kind = skill_type(body)
    description = meta.get("description", "")
    prefix = TYPE_PREFIX.get(kind)
    if not prefix:
        add("type line is missing, so the description cannot be checked")
    else:
        if not description.startswith(prefix):
            add(f"description must start with {prefix!r}")
        if len(description) >= DESCRIPTION_LIMIT:
            add(f"description is {len(description)} characters, which must be under {DESCRIPTION_LIMIT}")
        if not description.endswith("."):
            add("description must end with a period")
        if re.search(r"[.!?]\s+[A-Z]", description):
            add("description must be one sentence")
        if "\u2014" in description or "\u2013" in description:
            add("description has an em dash or an en dash")
    visible = mask_fences(body)
    if "\u2014" in visible or "\u2013" in visible:
        add("body has an em dash or an en dash")
    for index, line in enumerate(visible.splitlines(), 1):
        if SCHEDULE_RE.search(line):
            add(f"line {index} has a schedule or a time. Put that in the routine, not in the skill")
        channel = CHANNEL_RE.search(line)
        if channel:
            add(f"line {index} names channel #{channel.group(1)}. Put that in the team spec")
        if UUID_RE.search(line) or ticket_ids(line):
            add(f"line {index} has a system id. Put that in the team spec")
        for repo in REPO_RE.finditer(line):
            if repo_name_at(line, repo):
                add(f"line {index} names repo {repo.group(0)}. Put that in the team spec")
    folder = Path(path).parent
    for helper in sorted(folder.rglob("*")):
        if not helper.is_file() or helper.name == "SKILL.md":
            continue
        if "__pycache__" in helper.parts or helper.suffix == ".pyc":
            continue
        rel = helper.relative_to(folder).as_posix()
        own_folder = Path(rel).parent.as_posix() + "/"
        named_folder = own_folder != "./" and re.search(r"(?<![\w./-])" + re.escape(own_folder) + r"(?![\w.-])", text)
        if rel not in text and not named_folder:
            add(f"helper file is not named by path: {rel}")
    if vague is None:
        vague, vague_error = load_vague_terms()
        if vague_error:
            problems.append(vague_error)
    problems.extend(term_line_problems(text, skill_id, vague or [], "vague term"))
    problems.extend(what_good_problems(text, f"skill {skill_id}", exempt_reason))
    if rules:
        problems.extend(term_line_problems(text, skill_id, rules.get("terms") or [], "rules term"))
        problems.extend(rules_section_problems(text, skill_id, rules.get("sections") or []))
    return problems


def ticket_ids(line):
    found = []
    for match in TICKET_RE.finditer(line):
        token = match.group(0)
        if token.split("-", 1)[0] in STANDARD_PREFIXES:
            continue
        found.append(token)
    return found


def check_step_lines(prefix, lines, problems, reviews_by_number=None, step_number=None):
    found = labeled_fields("\n".join(lines))
    for label in STEP_LABELS:
        if label not in found:
            if label not in OPTIONAL_STEP_LABELS:
                problems.append(f"{prefix}: {label} is missing")
            continue
        if not found[label].strip():
            problems.append(f"{prefix}: {label} is blank")
        elif none_without_reason(found[label]):
            problems.append(f"{prefix}: {label} is none without a reason")
        elif label == "Hands to" and not states_wait(found[label]) and not none_reason(found[label]):
            problems.append(f"{prefix}: Hands to does not say whether it waits")
        for phrase in PLACEHOLDER_PHRASES:
            if phrase in found[label].lower():
                problems.append(f"{prefix}: {label} is a placeholder")
                break
    for label in LEGACY_STEP_LABELS:
        if label not in found:
            continue
        if not found[label].strip():
            problems.append(f"{prefix}: {label} is blank")
        elif none_without_reason(found[label]):
            problems.append(f"{prefix}: {label} is none without a reason")
        for phrase in PLACEHOLDER_PHRASES:
            if phrase in found[label].lower():
                problems.append(f"{prefix}: {label} is a placeholder")
                break
    leading_prose, _ = split_step_prose(lines, strip_heading=True)
    sentence = first_sentence(leading_prose)
    if not sentence and "Does" not in found:
        problems.append(f"{prefix}: step needs a sentence saying what it does")
    elif sentence:
        for phrase in PLACEHOLDER_PHRASES:
            if phrase in sentence.lower():
                problems.append(f"{prefix}: step sentence is a placeholder")
                break
    prose = "\n".join(line for line in lines if not FIELD_LINE.match(line.strip()))
    review = found.get("Needs your review", "")
    if prose_asks(prose) and re.match(r"none\b", review.strip(), re.I) and not review_excuses_ask(review, reviews_by_number or {}, step_number, prose):
        problems.append(f"{prefix}: the step asks or confirms, but Needs your review says no review")
    uses = found.get("Uses", "")
    if prose_calls_connector(prose) and re.match(r"none\b", uses.strip(), re.I):
        problems.append(f"{prefix}: the step tries or calls a connector, but Uses says none")


def step_title(line):
    bold = re.match(r"^\s*\d+\. \*\*(.+?)\.\*\*", line)
    if bold:
        return bold.group(1).strip()
    plain = re.match(r"^\s*\d+\.\s+(.+)$", line)
    words = re.sub(r"[*_`]+", "", plain.group(1)).split() if plain else []
    return " ".join(words[:6]) if words else "step"


def workflow_step_problems(path):
    """Step fields for every numbered step of a workflow skill."""
    text = Path(path).read_text(encoding="utf-8")
    meta, body = frontmatter(text)
    if skill_type(body) != "workflow skill":
        return []
    skill_id = meta.get("name") or Path(path).parent.name
    problems = []
    steps = re.search(r"^## Steps\n(.*?)(?=^## |\Z)", body, re.M | re.S)
    current, nested = None, None
    blocks = []
    for line in (steps.group(1).splitlines() if steps else []):
        top_step = re.match(r"^(\d+)\. (.*)$", line)
        nested_step = re.match(r"^(\s+)\d+\. (.*)$", line)
        if top_step:
            current = {"number": int(top_step.group(1)), "title": step_title(line), "lines": [line.strip()]}
            blocks.append(current)
            nested = None
        elif nested_step and current is not None:
            nested = {"name": step_title(line), "lines": [line.strip()]}
            current.setdefault("nested", []).append(nested)
        elif line.strip() and current is not None:
            (nested if nested is not None else current)["lines"].append(line.strip())
    if not blocks:
        warnings.append(f"skill {skill_id}: workflow skill has no numbered steps, so its step fields were not checked")
        return problems
    if [block["title"] for block in blocks] != FIVE_STEPS:
        warnings.append(f"skill {skill_id}: its steps are not the five workflow steps. Each numbered step is still checked for fields")
    seen = {}
    ordered = []
    reviews_by_number = {}
    for block in blocks:
        ordered.append((block["title"], block["lines"], block["number"]))
        reviews_by_number[block["number"]] = labeled_fields("\n".join(block["lines"])).get("Needs your review", "")
        for item in block.get("nested", []):
            ordered.append((item["name"], item["lines"], block["number"]))
    for title, lines, number in ordered:
        check_step_lines(f"skill {skill_id}, step {title}", lines, problems, reviews_by_number, number)
        found_fields = labeled_fields("\n".join(lines))
        signature = tuple(
            found_fields.get(label, DEFAULT_HANDS_TO if label == "Hands to" else "")
            for label in STEP_LABELS
        )
        if all(signature):
            if signature in seen:
                problems.append(f"skill {skill_id}, step {title}: field block repeats {seen[signature]}")
            else:
                seen[signature] = title
    return problems


def words_check_module():
    """The one reader of Words to use and Words to avoid. Do not copy that list."""
    cached = getattr(words_check_module, "cached", None)
    if cached is not None:
        return cached
    path = HERE.parents[2] / "set-my-writing-voice" / "references" / "words_check.py"
    spec = importlib.util.spec_from_file_location("words_check", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    words_check_module.cached = module
    return module


def skill_slug(path, text):
    meta, _body = frontmatter(text)
    return meta.get("name") or Path(path).parent.name


def voice_term_problems(files):
    """Flags avoided terms from the voice skills in this folder. An empty list adds nothing."""
    words = words_check_module()
    texts = {}
    entries = []
    problems = []
    spans = {}
    for path in files:
        text = words.straighten(Path(path).read_text(encoding="utf-8"))
        texts[path] = text
        found, trouble = words.load_terms(text)
        skill_id = skill_slug(path, text)
        for item in trouble:
            problems.append(f"skill {skill_id}: {item}")
        entries.extend(found)
        file_spans = []
        for heading in words.HEADINGS:
            span = words.section_span(text, heading)
            if span:
                file_spans.append(span)
        spans[path] = file_spans
    if not entries:
        return problems
    for path, text in texts.items():
        skill_id = skill_slug(path, text)
        for line in words.flags(text, entries, skip=spans[path]):
            problems.append(f"skill {skill_id}: {line}")
    return problems


def check_library(folder, rules=None):
    warnings.clear()
    problems = []
    if not folder:
        return ["skills folder is missing"]
    root = Path(folder)
    files = sorted(root.glob("*/SKILL.md"))
    if not files:
        files = sorted(path for path in root.rglob("SKILL.md"))
    if not files:
        return [f"{folder}: no SKILL.md files"]
    vague, vague_error = load_vague_terms()
    if vague_error:
        problems.append(vague_error)
    exempt = plugin_operating_guide_exemption()
    seen = set()
    checked = []
    for path in files:
        if path in seen:
            continue
        seen.add(path)
        checked.append(path)
        problems.extend(check_skill_text(path, rules, vague, exempt))
        if skill_slug(path, path.read_text(encoding="utf-8")) not in PLUGIN_SKILL_SLUGS:
            problems.extend(workflow_step_problems(path))
    problems.extend(duplicate_block_problems(text_files_under(root), root, DUPLICATE_BLOCK_ALLOW))
    problems.extend(voice_term_problems(checked))
    return problems


def check_spec_fields(spec):
    problems = []
    team = spec.get("Your team")
    if not team:
        return ["spec: Your team is missing"]
    if "Plugin maintainer" not in team["fields"]:
        problems.append("spec: Plugin maintainer is missing")
    if "Plugin delivery" not in team["fields"]:
        problems.append("spec: Plugin delivery is missing")
    by_name = {}
    for entry in team["entries"]:
        if entry["blank"] or is_slot(entry["name"]):
            continue
        by_name[entry["name"].lower()] = slug(entry["name"])
        fields = entry["fields"]
        connectors = fields.get("Connectors")
        if connectors is None:
            problems.append(f"bot {entry['name']}: Connectors is missing")
        elif not connectors.strip():
            problems.append(f"bot {entry['name']}: Connectors is blank")
        elif none_without_reason(connectors):
            problems.append(f"bot {entry['name']}: Connectors is none without a reason")
        bot_type = value(fields.get("Type", "")).lower()
        if bot_type and bot_type not in TYPE_LABEL:
            problems.append(f"bot {entry['name']}: Type {bot_type} is not one of {', '.join(TYPE_LABEL)}")
        if entry["name"].lower() == "team builder" and "Plugin version applied" not in fields:
            problems.append("bot Team Builder: Plugin version applied is missing")
    named = [(e["name"], value(e["fields"].get("Type", "")).lower()) for e in team["entries"] if not (e["blank"] or is_slot(e["name"]))]
    problem = verifier_problem(value(team["fields"].get("Who verifies", "")), named)
    if problem:
        problems.append(problem)
    for line in team["lists"].get("Handoffs", []):
        parsed = parse_handoff(line, by_name)
        if parsed.get("error"):
            problems.append(parsed["error"])
            continue
        handoff = parsed["handoff"]
        who = f"{handoff.get('fromName', handoff['from'])} to {handoff.get('toName', handoff['to'])}"
        if handoff["waitsInferred"]:
            problems.append(f"handoff {who}: Waits is missing")
        elif none_without_reason(handoff["waits"]):
            problems.append(f"handoff {who}: Waits is none without a reason")
    workflows = spec.get("Your workflows")
    if workflows:
        for entry in workflows["entries"]:
            if entry["blank"] or is_slot(entry["name"]):
                continue
            fields = entry["fields"]
            runs_on = value(fields.get("Runs on", ""))
            if runs_on and runs_on.lower() not in by_name:
                problems.append(f"workflow {entry['name']}: Runs on {runs_on}, which isn't a block under Your team")
            template = value(fields.get("Template", ""))
            if template and not TEMPLATE_LOCATION.search(template):
                problems.append(
                    f"workflow {entry['name']}: Template must be a location (in the skill, a connector, a Grok Bot Page or document, or a link), not the template's content"
                )
    routines = spec.get("Routines")
    if routines is None:
        problems.append("spec: Routines is missing")
    else:
        for entry in routines["entries"]:
            if entry["blank"] or is_slot(entry["name"]):
                continue
            fields = entry["fields"]
            schedule = (fields.get("Schedule") or fields.get("Trigger") or "").strip()
            if not schedule:
                problems.append(f"routine {entry['name']}: schedule is missing")
            skill = fields.get("Skill", "").strip()
            if not skill:
                problems.append(f"routine {entry['name']}: Skill is missing")
            prompt = fields.get("Prompt", "").strip()
            if not prompt:
                problems.append(f"routine {entry['name']}: Prompt is missing")
            else:
                prompt_error = routine_prompt_problem(prompt)
                if prompt_error:
                    problems.append(f"routine {entry['name']}: {prompt_error}")
            warn_runs_per_week(entry["name"], fields)
    systems = spec.get("Systems of record")
    if systems:
        for entry in systems["entries"]:
            if entry["blank"] or is_slot(entry["name"]):
                continue
            fields = entry["fields"]
            for key in ("Connector", "Holds", "Unique ID", "System of record for"):
                if not fields.get(key, "").strip():
                    problems.append(f"system {entry['name']}: {key} is missing")
            if "How to read" in fields:
                how = fields["How to read"].strip()
                if not how:
                    problems.append(f"system {entry['name']}: How to read is blank")
                elif none_without_reason(how):
                    problems.append(f"system {entry['name']}: How to read is none without a reason")
    return problems


RUNS_PER_WEEK_RE = re.compile(r"(?i)^(?:about\s+)?\d+\b")
ROUTINE_PROMPT_RE = re.compile(r"^Run ([^\n.]+)\.$")
LEADING_CHAIN_RE = re.compile(r"(?i)^(?:then|and|after|next|also)\b")
EXTRA_STEP_RE = re.compile(
    r"(?i)(?:;"
    r"|\b(?:then|also)\b"
    r"|\b(?:and|&)\s+(?:then|also|run|read|follow|message|send|post|write|check|update|notify|email|tell|ask|log|save|file|deliver|share|report|summarize|draft|reply|verify|create|review|collect|gather|add|mark|ping|alert|forward|escalate|schedule|copy|move|open|close|wait)\b"
    r"|\b(?:after|before)\s+(?:that|this|it|running|reading|checking|drafting|writing|sending|posting|messaging)\b"
    r"|\bnext\s+(?:run|read|message|send|post|write|check|notify|email|tell|ask|log|update|deliver|share|report|summarize)\b)"
)
PART_NAME_RE = re.compile(r"(?i)^.+\s+part$")


def _mask_fences(text):
    fence = None
    out = []
    for line in text.splitlines():
        m = re.match(r"^(```+|~~~+)", line)
        if m:
            mark = m.group(1)[0]
            if fence is None:
                fence = mark
            elif fence == mark:
                fence = None
            out.append("")
            continue
        out.append(line if fence is None else "")
    return out


def routine_prompt_problem(prompt, skills_by_name=None):
    """One routine-prompt check shared by --check on team specs and check-team-builder-stack.mjs.

    Prompt is one line: "Run <Skill name>[, <part> part]." with no extra steps or guide read.
    When skills_by_name is provided (mapping display name -> skill markdown), the skill name
    and optional part heading are verified against those skills.
    """
    text = (prompt or "").strip()
    if "\n" in text:
        return 'prompt must be one line: "Run <Skill name>[, <part> part]."'
    match = ROUTINE_PROMPT_RE.match(text)
    if not match:
        return 'prompt must be one line: "Run <Skill name>[, <part> part]." with no extra steps or guide read'
    run = match.group(1).strip()
    if not run:
        return "prompt does not name a skill"
    if skills_by_name is not None:
        names = sorted(skills_by_name.keys(), key=len, reverse=True)
        skill_name = next((name for name in names if run == name or run.startswith(f"{name}, ")), None)
        if not skill_name:
            return "prompt does not name one shipped skill"
        rest = run[len(skill_name):]
        if rest == "":
            return None
        part_match = re.match(r"^, (.+)$", rest)
        if not part_match:
            return "prompt has text after the skill that is not a single part"
        part = part_match.group(1).strip()
        headings = []
        for line in _mask_fences(skills_by_name[skill_name]):
            h = re.match(r"^##\s+(.+?)\s*$", line)
            if h:
                headings.append(h.group(1).strip())
        wanted = part.lower()
        matches = any(
            h.lower() == wanted
            or (wanted.endswith(" part") and h.lower() == wanted[: -len(" part")])
            or (h.lower().endswith(" part") and wanted == h.lower()[: -len(" part")])
            for h in headings
        )
        if not matches:
            return f'part "{part}" does not match a ## heading in "{skill_name}"'
        return None
    if "," in run:
        parts = [p.strip() for p in run.split(",")]
        if len(parts) != 2 or not parts[0] or not parts[1]:
            return "prompt has text after the skill that is not a single part"
        skill_part, part_text = parts
        if LEADING_CHAIN_RE.search(skill_part) or EXTRA_STEP_RE.search(skill_part):
            return "prompt must name one skill with no extra steps"
        if not PART_NAME_RE.match(part_text) or LEADING_CHAIN_RE.search(part_text) or EXTRA_STEP_RE.search(part_text):
            return 'prompt part must be "<part> part" with no extra steps'
    elif LEADING_CHAIN_RE.search(run) or EXTRA_STEP_RE.search(run):
        return "prompt must name one skill with no extra steps"
    return None


def warn_runs_per_week(name, fields):
    """A missing or non-numeric count is a warning. It does not fail the check."""
    text = fields.get("Runs per week", "").strip()
    if not text:
        warnings.append(f"routine {name}: Runs per week is missing. Count it from the trigger")
        return
    if not RUNS_PER_WEEK_RE.match(text):
        warnings.append(
            f"routine {name}: Runs per week should start with a number, such as 5 or about 3"
        )


KEEP_WINDOWS = {"scratch": 7, "status lines": 14, "open tasks": 30}
KEEP_LINE = re.compile(r"^- Keep window, (scratch|status lines|open tasks):\s*(\d+)\s+days\s*$", re.M)
RELATIVE_STATUS = re.compile(r"\b(today|this week|currently|yesterday|tomorrow)\b", re.I)
ISO_DATE = re.compile(r"\b(\d{4}-\d{2}-\d{2})\b")
LONG_DATE = re.compile(r"\b(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})\b")
MONTHS = {
    "january": 1, "february": 2, "march": 3, "april": 4, "may": 5, "june": 6,
    "july": 7, "august": 8, "september": 9, "october": 10, "november": 11, "december": 12,
}
SCRATCH_WORD = re.compile(r"(?i)(?:scratch|drafts?|backups?|\bold\b)")
PROPOSAL_WORD = re.compile(r"(?i)proposal")
SKIP_WALK = {".git", "node_modules", "__pycache__"}


def _blank_value(value):
    text = (value or "").strip()
    return not text or "<" in text


def _dates_in(text):
    found = []
    for match in ISO_DATE.finditer(text or ""):
        try:
            found.append(date.fromisoformat(match.group(1)))
        except ValueError:
            continue
    for match in LONG_DATE.finditer(text or ""):
        month = MONTHS.get(match.group(2).lower())
        if not month:
            continue
        try:
            found.append(date(int(match.group(3)), month, int(match.group(1))))
        except ValueError:
            continue
    return found


def _keep_windows(text):
    windows = dict(KEEP_WINDOWS)
    for kind, days in KEEP_LINE.findall(text):
        windows[kind] = int(days)
    return windows


def _field(text, label):
    """One field line. Spaces after the colon stay on that line, so a blank value stays blank."""
    match = re.search(rf"(?m)^- {re.escape(label)}:[ \t]*(.*)$", text)
    return match.group(1).strip() if match else ""


FILE_EXTENSION = re.compile(r"\.[A-Za-z0-9]{1,8}$")
URL_IN_TEXT = re.compile(r"https?://[^\s<>)\]]+")
SOURCE_TOKEN = re.compile(r"\bSource:[ \t]*(\S*)")
INPUT_LINE = re.compile(r"^(?:[-*]\s+)?Input:\s*(\S.*)$")


def _openable(value):
    """A URL, a path, or a file name. A plain word such as 'the' is not opened."""
    text = (value or "").strip().strip("<>").rstrip(".,);")
    if not text or _blank_value(text):
        return ""
    if text.startswith(("http://", "https://")):
        return text
    if text.startswith(("/", "./", "../")) or "/" in text or FILE_EXTENSION.search(text):
        return text
    return ""


def _fact_targets(body):
    """Whether a fact or task has a non-blank source, and each target to open."""
    targets = []
    has_target = False
    for match in URL_IN_TEXT.finditer(body or ""):
        url = match.group(0).rstrip(".,);")
        if not url:
            continue
        has_target = True
        targets.append(url)
    for match in SOURCE_TOKEN.finditer(body or ""):
        token = match.group(1).rstrip(".,);")
        if not token:
            continue
        has_target = True
        opened = _openable(token)
        if opened:
            targets.append(opened)
    return has_target, targets


def _under(path, root):
    if root is None:
        return False
    try:
        path.resolve().relative_to(root.resolve())
    except ValueError:
        return False
    return True


def _retired_names(text):
    raw = _field(text, "Retired sources")
    names = []
    for part in raw.split(","):
        name = part.strip().strip(".")
        if _blank_value(name) or len(name) < 2:
            continue
        names.append(name)
    return names


def _listed_inputs(text):
    names = []
    raw = _field(text, "Inputs")
    if not _blank_value(raw):
        names.extend(part.strip() for part in raw.split(",") if not _blank_value(part))
    in_inputs = False
    for line in text.splitlines():
        if line.strip() == "### Inputs":
            in_inputs = True
            continue
        if in_inputs and line.startswith("#"):
            break
        if not in_inputs:
            continue
        item = re.match(r"^- ([^:]+):\s*(.*)$", line)
        if item and not _blank_value(item.group(1)):
            names.append(item.group(1).strip())
    return names


def _source_targets(text):
    targets = []
    for label in ("Archive folder", "Drafts"):
        value = _field(text, label)
        if not _blank_value(value):
            opened = _openable(value)
            if opened:
                targets.append(opened)
    in_inputs = False
    for line in text.splitlines():
        if line.strip() == "### Inputs":
            in_inputs = True
            continue
        if in_inputs and line.startswith("#"):
            in_inputs = False
        if in_inputs:
            located = re.match(r"^- ([^:]+):\s*(.*)$", line)
            if located and not _blank_value(located.group(1)):
                opened = _openable(located.group(2))
                if opened:
                    targets.append(opened)
    return targets


def default_source_opener(url):
    """Open a named URL. Raises OSError when it will not open."""
    request = urllib.request.Request(url, method="GET")
    try:
        with urllib.request.urlopen(request, timeout=5) as response:
            response.read(64)
    except (OSError, urllib.error.URLError) as problem:
        raise OSError(str(problem)) from problem


def _will_not_open(target, spec_path, opener):
    if target.startswith(("http://", "https://")):
        try:
            opener(target)
        except OSError:
            return True
        return False
    path = Path(target)
    if not path.is_absolute():
        path = spec_path.parent / path
    return not path.exists()


def _skill_input_lines(skills_dir):
    found = []
    root = Path(skills_dir)
    if not root.is_dir():
        return found
    for path in sorted(root.rglob("*.md")):
        relative = path.relative_to(root)
        if relative.parts and relative.parts[0] in PLUGIN_SKILL_SLUGS:
            continue
        for index, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            match = INPUT_LINE.match(line.strip())
            if not match or _blank_value(match.group(1)):
                continue
            found.append((relative.as_posix(), index, match.group(1).strip()))
    return found


def _is_spec_copy(path, spec_path):
    if path.resolve() == spec_path.resolve():
        return False
    name = path.name.lower()
    if name == "team-spec.md":
        return True
    return "team-spec" in name and bool(re.search(r"copy|backup|bak|draft|old", name))


def _walk_reading_paths(roots, archive):
    seen = set()
    for root in roots:
        if not root.is_dir():
            continue
        for dirpath, dirnames, filenames in os.walk(root):
            current = Path(dirpath)
            if _under(current, archive):
                dirnames[:] = []
                continue
            dirnames[:] = [
                name for name in dirnames
                if name not in SKIP_WALK and not _under(current / name, archive)
            ]
            key = str(current.resolve())
            if key in seen:
                continue
            seen.add(key)
            yield current, filenames


def check_knowledge(spec_path, skills_dir=None, today=None, opener=None):
    """Flags a script can see. A proposal is listed, and the check does not decide it is alive."""
    spec_file = Path(spec_path)
    if not spec_file.is_file():
        return [f"spec file is missing: {spec_path}"]
    text = spec_file.read_text(encoding="utf-8")
    today = today or date.today()
    opener = opener or default_source_opener
    windows = _keep_windows(text)
    problems = []

    retired = _retired_names(text)
    if retired:
        files = [(spec_file, "spec")]
        if skills_dir and Path(skills_dir).is_dir():
            for path in sorted(Path(skills_dir).rglob("*.md")):
                files.append((path, path.relative_to(skills_dir).as_posix()))
        for path, where in files:
            problems.extend(_retired_hits(path, where, retired))

    for index, line in enumerate(text.splitlines(), 1):
        problems.extend(_record_line_problems(line, f"spec:{index}", today, windows, opener, spec_file))

    listed = {name.casefold() for name in _listed_inputs(text)}
    if skills_dir:
        for where, index, name in _skill_input_lines(skills_dir):
            if name.casefold() not in listed:
                problems.append(f"input {name} named in {where}:{index} is missing from the spec")

    for target in _source_targets(text):
        if _will_not_open(target, spec_file, opener):
            problems.append(f"named source will not open: {target}")

    archive_value = _openable(_field(text, "Archive folder"))
    archive = None
    if archive_value and not archive_value.startswith(("http://", "https://")):
        archive = Path(archive_value)
        if not archive.is_absolute():
            archive = spec_file.parent / archive
        if archive.is_dir():
            archive = archive.resolve()
        else:
            archive = None
    roots = [spec_file.parent]
    drafts = _openable(_field(text, "Drafts"))
    if drafts and not drafts.startswith(("http://", "https://")):
        drafts_path = Path(drafts)
        if not drafts_path.is_absolute():
            drafts_path = spec_file.parent / drafts_path
        if drafts_path.is_dir() and not _under(drafts_path, spec_file.parent):
            roots.append(drafts_path)

    for folder, filenames in _walk_reading_paths(roots, archive):
        candidates = [folder] + [folder / name for name in filenames]
        for path in candidates:
            if not path.exists() or path.resolve() == spec_file.resolve():
                continue
            if path.is_file() and _is_spec_copy(path, spec_file):
                problems.append(f"duplicate spec copy: {path.name}")
                continue
            if PROPOSAL_WORD.search(path.name):
                problems.append(f"proposal file on a reading path: {path.name}")
                continue
            named = _dates_in_name(path.name)
            scratchy = bool(SCRATCH_WORD.search(path.name) or SCRATCH_WORD.search(path.parent.name))
            if named and scratchy and (today - named).days > windows["scratch"]:
                kind = "dated scratch folder" if path.is_dir() else "dated scratch file"
                problems.append(f"{kind}: {path.name}")
                continue
            if path.is_file() and path.name.lower().endswith((".bak", ".orig")):
                modified = date.fromtimestamp(path.stat().st_mtime)
                if (today - modified).days > windows["scratch"]:
                    problems.append(f"backup file on a reading path: {path.name}")
            if path.is_file() and path.suffix.lower() in {".md", ".txt"} and path.resolve() != spec_file.resolve():
                where = path.relative_to(spec_file.parent).as_posix()
                in_skills = bool(skills_dir) and _under(path, Path(skills_dir))
                if retired and not in_skills:
                    problems.extend(_retired_hits(path, where, retired))
                problems.extend(_status_problems(path, today, windows, opener, spec_file))
    return problems


def _retired_hits(path, where, names):
    """Hits for the Knowledge check in the spec check README next to this file."""
    try:
        lines = path.read_text(encoding="utf-8").splitlines()
    except (OSError, UnicodeDecodeError):
        return []
    patterns = [(name, re.compile(r"(?<!\w)" + re.escape(name) + r"(?!\w)", re.I)) for name in names]
    found = []
    for index, line in enumerate(lines, 1):
        if line.strip().lower().startswith("- retired sources:"):
            continue
        nxt = lines[index] if index < len(lines) else ""
        if line_has_exception(line, "retired-ok") or line_has_exception(nxt, "retired-ok"):
            continue
        for name, pattern in patterns:
            if pattern.search(line):
                found.append(f"retired source {name} is still named in {where}:{index}")
    return found


def _record_line_problems(line, where, today, windows, opener, spec_path):
    """Status, fact, and task problems on one line, including a task past its keep window."""
    found = []
    status = re.match(r"^- Status:\s*(.*)$", line)
    if status and not _blank_value(status.group(1)):
        body = status.group(1).strip()
        dates = _dates_in(body)
        relative = RELATIVE_STATUS.search(body)
        if relative and not dates:
            found.append(f"{where}: undated relative-time status word {relative.group(0)!r}")
        elif not dates:
            found.append(f"{where}: status line has no date")
        elif (today - max(dates)).days > windows["status lines"]:
            found.append(f"{where}: status line is older than the keep window ({windows['status lines']} days)")
    item = re.match(r"^- (Fact|Task):\s*(.*)$", line)
    if item and not _blank_value(item.group(2)):
        body = item.group(2)
        has_target, targets = _fact_targets(body)
        if not has_target:
            found.append(f"{where}: {item.group(1).lower()} has no source link")
        for target in targets:
            if _will_not_open(target, spec_path, opener):
                found.append(f"named source will not open: {target}")
        if item.group(1) == "Task":
            dates = _dates_in(body)
            if dates and (today - max(dates)).days > windows["open tasks"]:
                found.append(f"{where}: open task is older than the keep window ({windows['open tasks']} days)")
    return found


def _status_problems(path, today, windows, opener, spec_path):
    """Status, fact, and task lines in a file a bot can read next to the spec."""
    try:
        lines = path.read_text(encoding="utf-8").splitlines()
    except (OSError, UnicodeDecodeError):
        return [f"named source will not open: {path.name}"]
    found = []
    for index, line in enumerate(lines, 1):
        found.extend(_record_line_problems(line, f"{path.name}:{index}", today, windows, opener, spec_path))
    return found


def _dates_in_name(name):
    match = ISO_DATE.search(name)
    if not match:
        return None
    try:
        return date.fromisoformat(match.group(1))
    except ValueError:
        return None


def phrase_item(line):
    """A short list item with no sentence, or None. Long rules are not a phrase list."""
    match = PHRASE_LINE.match(line)
    if not match:
        return None
    item = match.group(1).strip()
    if len(item) > 80 or "." in item:
        return None
    return item


def text_files_under(root):
    found = []
    for path in sorted(Path(root).rglob("*")):
        if not path.is_file():
            continue
        if "__pycache__" in path.parts or path.suffix == ".pyc":
            continue
        if path.suffix.lower() in {".md", ".py"}:
            found.append(path)
    return found


def file_key(path, root):
    path = Path(path).resolve()
    if root is not None:
        try:
            return path.relative_to(Path(root).resolve()).as_posix()
        except ValueError:
            return path.as_posix()
    return path.as_posix()


def pointer_tokens(key):
    tokens = [key]
    name = key.rsplit("/", 1)[-1]
    parent = key.rsplit("/", 1)[0] if "/" in key else ""
    if name == "SKILL.md" and parent:
        tokens.append(parent.rsplit("/", 1)[-1])
    elif name.endswith(".md"):
        tokens.append(name)
    return [token for token in tokens if len(token) >= 8]


def points_at(text, other_key):
    return any(token in text for token in pointer_tokens(other_key))


def list_runs(lines, accept):
    runs = []
    current = []
    for line in lines:
        if accept(line):
            current.append(straighten_text(line).strip())
        elif current:
            if len(current) >= DUPLICATE_BLOCK_MIN:
                runs.append(tuple(current))
            current = []
    if len(current) >= DUPLICATE_BLOCK_MIN:
        runs.append(tuple(current))
    return runs


def without_marked_blocks(text, markers):
    """Blank lines inside a marked block. That block is one shared copy, not a second home."""
    if not markers:
        return text
    lines = []
    depth = 0
    begin = tuple(f"{marker}:begin" for marker in markers)
    end = tuple(f"{marker}:end" for marker in markers)
    for line in text.splitlines():
        if any(token in line for token in begin):
            depth += 1
            lines.append("")
            continue
        if any(token in line for token in end):
            depth = max(0, depth - 1)
            lines.append("")
            continue
        lines.append("" if depth else line)
    return "\n".join(lines)


def duplicate_blocks(text, markers=()):
    """Windows of identical phrase-list lines or definition lines. Fenced text is ignored."""
    lines = mask_fences(without_marked_blocks(text, markers)).splitlines()
    blocks = []
    for run in list_runs(lines, lambda line: phrase_item(line) is not None):
        for start in range(0, len(run) - DUPLICATE_BLOCK_MIN + 1):
            blocks.append(run[start:start + DUPLICATE_BLOCK_MIN])
    for run in list_runs(lines, lambda line: DEFINITION_LINE.match(line) is not None):
        for start in range(0, len(run) - DUPLICATE_BLOCK_MIN + 1):
            blocks.append(run[start:start + DUPLICATE_BLOCK_MIN])
    return blocks


def allow_problems(allow):
    problems = []
    for index, entry in enumerate(allow, 1):
        reason = str(entry.get("reason") or "").strip()
        files = entry.get("files") or ()
        marker = str(entry.get("marker") or "").strip()
        if not reason:
            problems.append(f"duplicate allow entry {index} has no reason")
        if not marker and len(tuple(files)) < 2:
            problems.append(f"duplicate allow entry {index} names fewer than two files")
    return problems


def allowed_markers(allow):
    markers = []
    for entry in allow:
        marker = str(entry.get("marker") or "").strip()
        if marker and str(entry.get("reason") or "").strip():
            markers.append(marker)
    return tuple(markers)


def pair_allowed(key_a, key_b, allow):
    pair = {key_a, key_b}
    for entry in allow:
        if not str(entry.get("reason") or "").strip():
            continue
        files = set(entry.get("files") or ())
        if pair <= files:
            return True
    return False


def duplicate_block_problems(files, root=None, allow=()):
    """Flag a phrase list or definition block copied into two files with no pointer.

    A pointer is the other file's path, or that skill's folder name, in the text.
    An allow-list entry covers a pair only when it has a reason.
    """
    problems = allow_problems(allow)
    indexed = {}
    texts = {}
    for path in files:
        key = file_key(path, root)
        text = Path(path).read_text(encoding="utf-8")
        texts[key] = text
        for block in duplicate_blocks(text, allowed_markers(allow)):
            indexed.setdefault(block, [])
            if key not in indexed[block]:
                indexed[block].append(key)
    reported = set()
    for block, owners in indexed.items():
        if len(owners) < 2:
            continue
        for index, left in enumerate(owners):
            for right in owners[index + 1:]:
                if pair_allowed(left, right, allow):
                    continue
                if points_at(texts[left], right) or points_at(texts[right], left):
                    continue
                pair = tuple(sorted((left, right)))
                if pair in reported:
                    continue
                reported.add(pair)
                sample = block[0][:60]
                problems.append(
                    f"duplicate block in {left} and {right}: "
                    f"{DUPLICATE_BLOCK_MIN} identical lines with no pointer, starting {sample!r}"
                )
    return problems


SKILL_VERSION_STAMP_RE = re.compile(r"^Team Builder(?: Stack)? · version (\d+\.\d+\.\d+)\s*$")


def extract_skill_version_stamp(text):
    """Return the version from a plugin skill's visible version stamp line, outside code fences."""
    in_fence = False
    for line in text.splitlines():
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        match = SKILL_VERSION_STAMP_RE.match(line.strip())
        if match:
            return match.group(1)
    return None


def check_synced_skill_versions(skills_dir, spec=None):
    """Flag missing or mixed version stamps on synced plugin skills, and drift from Plugin version applied."""
    problems = []
    if not skills_dir:
        return problems
    root = Path(skills_dir)
    if not root.is_dir():
        return problems
    files = sorted(root.glob("*/SKILL.md"))
    if not files:
        files = sorted(path for path in root.rglob("SKILL.md"))
    if not files:
        return problems

    delivery = ""
    applied = ""
    if spec:
        team = spec.get("Your team") or {}
        delivery = value((team.get("fields") or {}).get("Plugin delivery", "")).strip().lower()
        for entry in team.get("entries") or []:
            if entry["name"].lower() == "team builder":
                applied = value(entry["fields"].get("Plugin version applied", "")).strip()
                break
    is_synced = delivery.startswith("synced")

    stamped = {}
    missing = []
    seen = set()
    for path in files:
        if path in seen:
            continue
        seen.add(path)
        text = path.read_text(encoding="utf-8")
        slug_name = skill_slug(path, text)
        if slug_name not in PLUGIN_SKILL_SLUGS:
            continue
        version = extract_skill_version_stamp(text)
        if version is None:
            missing.append(slug_name)
        else:
            stamped[slug_name] = version

    if is_synced:
        for slug_name in sorted(missing):
            expected = (
                "Team Builder · version <version>"
                if slug_name == "team-builder-operating-guide"
                else "Team Builder Stack · version <version>"
            )
            problems.append(f"synced skill {slug_name}: missing version stamp ({expected})")

    versions = sorted(set(stamped.values()))
    if len(versions) > 1:
        detail = ", ".join(f"{name}={ver}" for name, ver in sorted(stamped.items()))
        problems.append(f"synced skill version drift: mixed versions across synced plugin skills ({detail})")
    elif is_synced and len(versions) == 1 and applied and versions[0] != applied:
        problems.append(
            f"synced skill version drift: synced plugin skills are at {versions[0]} while Plugin version applied is {applied}"
        )
    return problems


def run_check(spec_path, skills_dir, rules_path=None):
    warnings.clear()
    problems = []
    rules = None
    if rules_path:
        rules, rules_problems = load_rules(rules_path)
        problems.extend(rules_problems)
        if rules_problems:
            rules = None
    # Library check clears warnings, so it runs first and a spec warning still prints.
    if skills_dir:
        problems.extend(check_library(skills_dir, rules))
    spec = None
    if spec_path:
        spec = read_spec(spec_path)
        problems.extend(check_spec_fields(spec))
        problems.extend(check_knowledge(spec_path, skills_dir))
    if skills_dir:
        problems.extend(check_synced_skill_versions(skills_dir, spec))
    if not spec_path and not skills_dir:
        problems.append("say what to check: --spec, --skills, or both")
    return problems


def parse_corrections_register(text):
    """Parse ### Corrections register rows from a team spec.

    Returns (found, rows, errors) where found is False if the heading is absent.
    """
    lines = text.splitlines()
    start = next((i for i, line in enumerate(lines) if line.strip() == "### Corrections register"), None)
    if start is None:
        return False, [], []
    table_lines = []
    for line in lines[start + 1:]:
        if re.match(r"^#{1,3}\s+", line):
            break
        if line.strip().startswith("|"):
            table_lines.append(line.strip())
    if len(table_lines) < 2:
        return True, [], []
    rows = []
    errors = []
    for offset, raw in enumerate(table_lines[2:], 1):
        cells = [cell.strip() for cell in raw.strip("|").split("|")]
        if len(cells) < 5:
            errors.append(f"corrections register row {offset}: expected 5 columns, found {len(cells)}")
            continue
        rows.append({
            "correction": cells[0],
            "date_first_seen": cells[1],
            "times_seen": cells[2],
            "enforcer_type": cells[3],
            "where_enforced": cells[4],
        })
    return True, rows, errors


def corrections_register_report(spec_path, today=None):
    """Compute repeat-threshold tiers and guidance-row ages from the Corrections register."""
    spec_file = Path(spec_path)
    if not spec_file.is_file():
        return {
            "missing": True,
            "urgent": [],
            "skill_updates": [],
            "watching": [],
            "guidance": [],
            "errors": [f"spec file is missing: {spec_path}"],
        }
    today = today or date.today()
    text = spec_file.read_text(encoding="utf-8")
    found, rows, errors = parse_corrections_register(text)
    if not found:
        return {
            "missing": True,
            "urgent": [],
            "skill_updates": [],
            "watching": [],
            "guidance": [],
            "errors": [],
        }
    urgent, skill_updates, watching, guidance = [], [], [], []
    for index, row in enumerate(rows, 1):
        correction = row["correction"]
        raw_times = row["times_seen"]
        where_enforced = row["where_enforced"]
        enforcer_type = row["enforcer_type"]
        still_open = not where_enforced or says_none(where_enforced)
        if re.fullmatch(r"\d+", raw_times):
            times = int(raw_times)
            if still_open:
                entry = {"correction": correction, "times_seen": times, "date_first_seen": row["date_first_seen"]}
                if times >= 3:
                    urgent.append(entry)
                elif times >= 2:
                    skill_updates.append(entry)
                elif times >= 1:
                    watching.append(entry)
        else:
            errors.append(f"corrections register row {index} ({correction!r}): Times seen {raw_times!r} is not a whole number")
        if re.match(r"(?i)^guidance\b", enforcer_type):
            dates = _dates_in(row["date_first_seen"])
            if len(dates) == 1 and dates[0] <= today:
                age_days = (today - dates[0]).days
            else:
                age_days = None
            guidance.append({
                "correction": correction,
                "date_first_seen": row["date_first_seen"],
                "age_days": age_days,
                "where_enforced": where_enforced,
            })
    return {
        "missing": False,
        "urgent": urgent,
        "skill_updates": skill_updates,
        "watching": watching,
        "guidance": guidance,
        "errors": errors,
    }


def format_corrections_register_report(report):
    """Render a deterministic plain-text report for weekly review prep."""
    if report["missing"]:
        if report["errors"]:
            return "\n".join(f"Error: {error}" for error in report["errors"])
        return "Corrections register: missing."
    lines = []
    if report["urgent"]:
        lines.append("Urgent repeats (3+ still open):")
        for item in report["urgent"]:
            lines.append(f"- {item['correction']} (Times seen: {item['times_seen']})")
    else:
        lines.append("Urgent repeats (3+ still open): none")
    if report["skill_updates"]:
        lines.append("Skill updates (2 still open):")
        for item in report["skill_updates"]:
            lines.append(f"- {item['correction']} (Times seen: {item['times_seen']})")
    else:
        lines.append("Skill updates (2 still open): none")
    if report["watching"]:
        lines.append("Watching (1 still open):")
        for item in report["watching"]:
            lines.append(f"- {item['correction']} (Times seen: {item['times_seen']})")
    else:
        lines.append("Watching (1 still open): none")
    if report["guidance"]:
        lines.append("Guidance only:")
        for item in report["guidance"]:
            age = f"{item['age_days']} days" if item["age_days"] is not None else "age not confirmed"
            lines.append(f"- {item['correction']} (first seen {item['date_first_seen']}: {age})")
    else:
        lines.append("Guidance only: none")
    for error in report["errors"]:
        lines.append(f"Error: {error}")
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--spec")
    ap.add_argument("--skills")
    ap.add_argument("--rules")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--register-report", action="store_true")
    ap.add_argument("--today", help="ISO date YYYY-MM-DD for register age calculations")
    args = ap.parse_args()
    if args.register_report:
        if not args.spec:
            sys.exit("--register-report requires --spec")
        if args.today:
            try:
                ref_date = date.fromisoformat(args.today)
            except ValueError:
                sys.exit(f"invalid --today date {args.today!r}: use YYYY-MM-DD")
        else:
            ref_date = date.today()
        report = corrections_register_report(args.spec, today=ref_date)
        print(format_corrections_register_report(report))
        sys.exit(1 if report["errors"] else 0)
    problems = run_check(args.spec, args.skills, args.rules)
    for warning in warnings:
        print(f"warning: {warning}", file=sys.stderr)
    if problems:
        for problem in problems:
            print(problem)
        sys.exit(1)
    print("Check passed.")


def checker_command(argv):
    """How scripts/check-team-builder-stack.mjs calls this file."""
    command = argv[2] if len(argv) > 2 else ""
    if command == "step-labels":
        print("\n".join(STEP_LABELS))
        return 0
    if command == "what-good":
        payload = json.loads(sys.stdin.read() or "{}")
        problems = what_good_problems(
            payload.get("text", ""),
            payload.get("where", "sample"),
            payload.get("exemptReason", ""),
        )
        print(json.dumps(problems))
        return 0
    if command == "exemption":
        payload = json.loads(sys.stdin.read() or "{}")
        print(json.dumps(operating_guide_exemption(payload.get("text", ""))))
        return 0
    if command == "duplicate-blocks":
        if len(argv) < 4:
            print("duplicate-blocks needs a folder", file=sys.stderr)
            return 2
        problems = duplicate_block_problems(text_files_under(argv[3]), argv[3], DUPLICATE_BLOCK_ALLOW)
        for problem in problems:
            print(problem)
        return 1 if problems else 0
    if command == "routine-prompt":
        payload = json.loads(sys.stdin.read() or "{}")
        problem = routine_prompt_problem(payload.get("prompt", ""), payload.get("skillsByName"))
        print(json.dumps(problem))
        return 0
    print(f"unknown checker command: {command}", file=sys.stderr)
    return 2


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--checker":
        sys.exit(checker_command(sys.argv))
    main()

