#!/usr/bin/env python3
"""List gaps in the claims list next to a draft.

Every fact from a source carries its link or its query on a claims list.
This check lists every number, date, time, and not-yet claim in the draft
with no valid claims-list or Not checked entry, every open phrase outside
quoted or reported speech, every excuse note that does not cite the skill
line that allows it, every bot-forbidden term, and every stale freshness
date when a window is given.

It judges only whether the list is complete. It does not judge whether a
claim is true.

    python3 claims_check.py --draft DRAFT --claims CLAIMS
    python3 claims_check.py DRAFT
    python3 claims_check.py --draft DRAFT --voice VOICE --forbid GUIDE --window 7

With one file, or --draft without --claims, an unfenced Claims heading is
required and splits the draft from the list (with an optional Not checked
section). Prints one line per gap. Exits 0 when nothing is listed, 1 when a
gap is listed, and 2 on invalid input or read error. "skipped because" is
cleared only when the same paragraph quotes a line from the named step that
allows the skip. The other excuse phrases stay.

OPEN_PHRASES, EXCUSE_PHRASES, and NOT_YET_PHRASES live only in this file.
A person's extra open words are the terms on their voice profile's Words to
avoid list. extra_open_phrases is the plugin hook that reads that list. The
voice skill owns it. This file does not keep a second list.
"""

import argparse
import datetime
import importlib.util
import re
import sys
from pathlib import Path

WORDS_CHECK = (
    Path(__file__).resolve().parents[1].parent
    / "set-my-writing-voice"
    / "references"
    / "words_check.py"
)

MONTHS = {
    "january": 1,
    "jan": 1,
    "february": 2,
    "feb": 2,
    "march": 3,
    "mar": 3,
    "april": 4,
    "apr": 4,
    "may": 5,
    "june": 6,
    "jun": 6,
    "july": 7,
    "jul": 7,
    "august": 8,
    "aug": 8,
    "september": 9,
    "sept": 9,
    "sep": 9,
    "october": 10,
    "oct": 10,
    "november": 11,
    "nov": 11,
    "december": 12,
    "dec": 12,
}
MONTH_WORDS = (
    "January|February|March|April|May|June|July|August|September|October|November|December|"
    "Sept|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec"
)
DAY = r"\d{1,2}(?:st|nd|rd|th)?"
BETWEEN = r"(?:\s+(?:of|the))?"
DMY_RE = re.compile(
    rf"\b({DAY}){BETWEEN}\s+({MONTH_WORDS})\b(?:\s*,?\s*(\d{{4}})\b)?",
    re.IGNORECASE,
)
MDY_RE = re.compile(
    rf"\b({MONTH_WORDS}){BETWEEN}\s+({DAY})\b(?:\s*,?\s*(\d{{4}})\b)?",
    re.IGNORECASE,
)
ISO_RE = re.compile(r"\b(\d{4})-(\d{2})-(\d{2})\b")
SLASH_RE = re.compile(r"\b(\d{1,2})/(\d{1,2})/(\d{2,4})\b")
TIME_RE = re.compile(
    r"\b(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap]\.?m\.?)?\b",
    re.IGNORECASE,
)
CLOCK_RE = re.compile(r"\b(\d{1,2})\s*([ap]\.?m\.?)\b", re.IGNORECASE)
WORD_TIME_RE = re.compile(
    r"\b(?:half past|quarter past|quarter to)\s+(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})\b"
    r"|\b(?:noon|midnight)\b",
    re.IGNORECASE,
)
NUMBER_RE = re.compile(
    r"(?:(?<![\w)-])(-)(?=\$?(?:\d|\.\d))\$?)?"
    r"(?<![\d.])"
    r"(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|\.\d+)"
    r"(%|[kmbt](?!\w))?"
    r"(?!\d)(?!\.\d)",
    re.IGNORECASE,
)
QUOTE_RE = re.compile(
    r'"([^"\n]{16,})"|\'([^\'\n]{16,})\'|\u201c([^\u201d\n]{16,})\u201d'
)
DIRECT_DOUBLE_QUOTE_RE = re.compile(r'"[^"\n]+"|\u201c[^\u201d\n]+\u201d')
REPORTED_VERB_RE = re.compile(
    r"\b(?:said|noted|mentioned|asked|stated|wrote|replied|reported|shared|explained|indicated|told\s+\w+)\b",
    re.IGNORECASE,
)
REPORTED_PREP_RE = re.compile(
    r"\b(?:according\s+to\s+(?P<obj>[^,.;!?\n]+)|per\s+(?:the\s+)?(?:call|meeting|email|thread|transcript)(?:\s+notes)?)\b",
    re.IGNORECASE,
)
SELF_SUBJECTS = {"i", "we", "i've", "we've", "i'd", "we'd", "i'm", "we're"}
NON_SPEAKER_PREFIXES = {
    "the",
    "a",
    "an",
    "this",
    "that",
    "these",
    "those",
    "my",
    "our",
    "your",
    "his",
    "her",
    "its",
    "their",
    "some",
    "any",
    "each",
    "every",
    "no",
    "all",
    "both",
    "few",
    "many",
    "several",
    "most",
    "other",
    "another",
    "as",
    "of",
    "in",
    "on",
    "to",
    "for",
    "by",
    "from",
    "with",
    "into",
    "about",
    "after",
    "before",
    "under",
    "over",
    "is",
    "am",
    "are",
    "was",
    "were",
    "be",
    "been",
    "being",
    "get",
    "gets",
    "got",
    "gotten",
    "do",
    "does",
    "did",
    "can",
    "could",
    "will",
    "would",
    "should",
    "may",
    "might",
    "not",
    "never",
    "it",
    "there",
    "here",
    "what",
    "which",
    "who",
    "whom",
    "whose",
}
AUX_HAVE_WORDS = {"has", "have", "had"}
PURE_ADVERB_WORDS = {
    "only",
    "also",
    "already",
    "just",
    "still",
    "even",
    "often",
    "always",
    "later",
    "earlier",
    "then",
}
DOC_POINTER_AFTER_VERB = {"above", "below", "earlier", "previously"}
PREP_SELF_WORDS = SELF_SUBJECTS | {"me", "us", "my", "our", "mine", "ours", "myself", "ourselves"}
PREP_DOC_POINTERS = DOC_POINTER_AFTER_VERB | {"this", "here"}
PREP_BARE_DOC_NOUNS = {"notes", "note", "draft", "doc", "document", "brief", "section", "table", "summary"}
CLAUSE_FOLLOW_RE = re.compile(r'^\s*(?:that\b|:|,?\s*["\u201c])', re.IGNORECASE)
PARTICIPLE_RISK_VERBS = {"shared"}
NOT_YET_STOPWORDS = {
    "the",
    "a",
    "an",
    "of",
    "to",
    "in",
    "on",
    "at",
    "by",
    "for",
    "from",
    "with",
    "about",
    "as",
    "is",
    "are",
    "was",
    "were",
    "be",
    "been",
    "being",
    "has",
    "have",
    "had",
    "do",
    "does",
    "did",
    "there",
    "here",
    "this",
    "that",
    "these",
    "those",
    "it",
    "its",
    "and",
    "or",
    "but",
    "yet",
    "still",
    "also",
    "so",
    "we",
    "our",
    "us",
    "they",
    "their",
    "them",
    "he",
    "she",
    "his",
    "her",
    "any",
    "all",
    "no",
    "not",
    "since",
    "after",
    "before",
}
BOLD_HEADING_RE = re.compile(r"^\s*\*\*([^*\n]+?)\*\*\s*:?\s*$")

URL_RE = re.compile(r"https?://[^\s<>)\]]+")
MD_LINK_TARGET_RE = re.compile(r"\]\([^)\n]+\)")
KNOWN_EXT = r"(?:md|txt|json|csv|pdf|html|yml|yaml|log|py|mjs|js|ts|sh)"
ABS_PATH_RE = re.compile(r"(?<![\w:/])/(?:[A-Za-z0-9._-]+/)*[A-Za-z][A-Za-z0-9._-]*")
REL_PATH_RE = re.compile(
    rf"(?:\.{{1,2}}/[A-Za-z0-9._/-]+"
    rf"|\b[A-Za-z_][A-Za-z0-9._-]*/(?:[A-Za-z_][A-Za-z0-9._-]*/)+[A-Za-z](?:[A-Za-z0-9._-]*[A-Za-z0-9_-])?(?![A-Za-z0-9_/-])"
    rf"|\b[A-Za-z_][A-Za-z0-9._-]*/(?:[A-Za-z0-9._-]+/)*[A-Za-z0-9._-]+\.{KNOWN_EXT}\b)",
    re.IGNORECASE,
)
LABEL_SEG_RE = re.compile(r"^[A-Za-z]+\d+$")
PERIOD_SEG_RE = re.compile(r"^(?:Q[1-4]|H[12]|FY\d{2,4})$", re.IGNORECASE)
EXT_TAIL_RE = re.compile(rf"\.{KNOWN_EXT}$", re.IGNORECASE)
FILENAME_RE = re.compile(
    rf"\b[A-Za-z0-9._-]+\.{KNOWN_EXT}\b",
    re.IGNORECASE,
)
TICKET_ID_RE = re.compile(r"(?<![A-Za-z0-9])[A-Z]{2,}-\d+\b")
HYPHEN_PREFIX_RE = re.compile(r"(?<![A-Za-z0-9])([A-Za-z]{2,})-$")
ORDERED_MARKER_RE = re.compile(r"^[ \t]*\d+[.)][ \t]+", re.MULTILINE)
BULLET_PREFIX_RE = re.compile(r"^\s*(?:[-*]\s+|\d+[.)]\s+)")
NONE_LINE_RE = re.compile(r"^none(?:\s*\([^)]*\))?\.?$", re.IGNORECASE)
LINKED_RE = re.compile(r"\(linked\)|\blinked\b", re.IGNORECASE)
QUERY_INDICATOR_RE = re.compile(
    r"\b(?:query|queried|search|searched|select|filter|lookup|reopen|reopened)\b",
    re.IGNORECASE,
)
CHECKED_MARKER_RE = re.compile(r"\bchecked:\s*", re.IGNORECASE)
RESULT_TAIL_RE = re.compile(r";\s*result\b.*$", re.IGNORECASE)
COLON_SEP_RE = re.compile(r":\s+")
CLAIM_LABEL_PREFIX_RE = re.compile(r"^(?:claim|fact)\s*:\s+", re.IGNORECASE)
NOT_CHECKED_LABELED_RE = re.compile(
    r"^(?:claim\s*:\s*)?(?P<claim>.+?)\s*[;,]\s*not\s+checked\s+against\s*:\s*(?P<source>.+?)\s*[;,]\s*(?:why|reason)\s*:\s*(?P<why>.+?)\s*$",
    re.IGNORECASE,
)

FRESH_DATE_PATTERN = (
    rf"(?:\d{{4}}-\d{{2}}-\d{{2}}"
    rf"|{DAY}{BETWEEN}\s+(?:{MONTH_WORDS})\s*,?\s*\d{{4}}"
    rf"|(?:{MONTH_WORDS}){BETWEEN}\s+{DAY}\s*,?\s*\d{{4}})"
)
FRESH_DATE_RE = re.compile(FRESH_DATE_PATTERN, re.IGNORECASE)
AS_OF_MARKER_RE = re.compile(
    rf"(?<![A-Za-z0-9])as[\s-]+of[*_]*(?:\s*[:=|]\s*[*_]*\s*|\s+[*_]*)(?P<date>{FRESH_DATE_PATTERN})(?![A-Za-z0-9])",
    re.IGNORECASE,
)
DRAFT_AS_OF_DATE_PATTERN = (
    rf"(?:\d{{4}}-\d{{2}}-\d{{2}}"
    rf"|{DAY}{BETWEEN}\s+(?:{MONTH_WORDS})(?:\s*,?\s*\d{{4}})?"
    rf"|(?:{MONTH_WORDS}){BETWEEN}\s+{DAY}(?:\s*,?\s*\d{{4}})?)"
)
DRAFT_AS_OF_MARKER_RE = re.compile(
    rf"(?<![A-Za-z0-9])as[\s-]+of[*_]*(?:\s*[:=|]\s*[*_]*\s*|\s+[*_]*)(?P<date>{DRAFT_AS_OF_DATE_PATTERN})(?![A-Za-z0-9])",
    re.IGNORECASE,
)
FRESH_TABLE_HEADERS = {"as of", "as-of", "checked", "checked on"}

OPEN_PHRASES = (
    ("depends on", re.compile(r"\bdepends on\b", re.IGNORECASE)),
    ("worth checking", re.compile(r"\bworth checking\b", re.IGNORECASE)),
    ("unclear", re.compile(r"\bunclear\b", re.IGNORECASE)),
    ("might", re.compile(r"\bmight\b", re.IGNORECASE)),
    ("TBD", re.compile(r"\btbd\b", re.IGNORECASE)),
    ("not sure whether", re.compile(r"\bnot sure whether\b", re.IGNORECASE)),
    ("assuming", re.compile(r"\bassuming\b", re.IGNORECASE)),
)
EXCUSE_PHRASES = (
    ("should be fine", re.compile(r"\bshould be fine\b", re.IGNORECASE)),
    ("skipped because", re.compile(r"\bskipped because\b", re.IGNORECASE)),
    ("good enough", re.compile(r"\bgood enough\b", re.IGNORECASE)),
    ("per brief", re.compile(r"\bper brief\b", re.IGNORECASE)),
    ("for now", re.compile(r"\bfor now\b", re.IGNORECASE)),
)
NOT_YET_PHRASES = (
    ("not sent", re.compile(r"\bnot sent\b", re.IGNORECASE)),
    ("no reply", re.compile(r"\bno reply\b", re.IGNORECASE)),
    ("still open", re.compile(r"\bstill open\b", re.IGNORECASE)),
    ("not yet", re.compile(r"\bnot yet\b", re.IGNORECASE)),
    ("no response", re.compile(r"\bno response\b", re.IGNORECASE)),
    ("unanswered", re.compile(r"\bunanswered\b", re.IGNORECASE)),
    ("no open", re.compile(r"\bno open\b", re.IGNORECASE)),
    ("hasn't replied", re.compile(r"\bhasn't replied\b", re.IGNORECASE)),
    ("haven't heard", re.compile(r"\bhaven't heard\b", re.IGNORECASE)),
)


def words_check_module():
    """The voice skill's reader. Extra open words come from its avoid list."""
    spec = importlib.util.spec_from_file_location("words_check", WORDS_CHECK)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


WORDS = words_check_module()


def extra_open_phrases(voice_text):
    """Plugin hook. Extra open words are the voice profile's Words to avoid terms.

    The voice skill owns that list. This reads only the Words to avoid section,
    through that skill's row reader. Words to use is not an open-word list.
    This does not keep a second list. An empty section adds nothing. Returns
    (phrases, problems). A phrase is a label and a compiled pattern.
    """
    if not voice_text or not str(voice_text).strip():
        return [], []
    text = WORDS.straighten(voice_text)
    body = WORDS.section_body(text, "## Words to avoid")
    if body is None:
        return [], []
    entries, problems = WORDS.rows_in(body, "## Words to avoid")
    phrases = []
    seen = {label.casefold() for label, _pattern in OPEN_PHRASES}
    for entry in entries:
        term = entry["avoid"]
        key = term.casefold()
        if key in seen:
            continue
        seen.add(key)
        phrases.append((term, WORDS.term_pattern(term)))
    return phrases, problems


def newlines(text):
    return text.replace("\r\n", "\n").replace("\r", "\n")


def mask_fences(text):
    """Replace lines inside closed fenced code blocks with blanks, keeping line numbers.

    An unclosed fence is left unmasked so trailing prose or headings cannot be hidden.
    """
    lines = newlines(text).split("\n")
    out = list(lines)
    fence = None
    fence_start = None
    for index, line in enumerate(lines):
        match = re.match(r"^\s*(```+|~~~+)", line)
        if match:
            mark = match.group(1)[0]
            if fence is None:
                fence = mark
                fence_start = index
            elif fence == mark:
                for i in range(fence_start, index + 1):
                    out[i] = ""
                fence = None
                fence_start = None
    return out


def forbid_phrases(forbid_text):
    """Read an optional Must not be written section from a bot's setup or guide.

    Supports bulleted terms or a 3-column table, compiling every term via
    WORDS.term_pattern(). Never exempted by quoted or reported speech.
    """
    if not forbid_text or not str(forbid_text).strip():
        return [], []
    text = WORDS.straighten(newlines(forbid_text))
    masked = mask_fences(text)
    start = None
    level = None
    for index, line in enumerate(masked):
        match = re.match(r"^\s*(#{2,3})\s+Must not be written\s*$", line, re.IGNORECASE)
        if match:
            start = index
            level = len(match.group(1))
            break
    if start is None:
        return [], []
    end = len(masked)
    for index in range(start + 1, len(masked)):
        heading = re.match(r"^\s*(#{1,6})\s+", masked[index])
        if heading and len(heading.group(1)) <= level:
            end = index
            break
    body_lines = masked[start + 1 : end]
    body = "\n".join(body_lines)
    terms = []
    problems = []
    table_header_at = next(
        (idx for idx, line in enumerate(body_lines) if WORDS.table_cells(line) is not None),
        None,
    )
    if table_header_at is not None:
        header = [cell.lower() for cell in WORDS.table_cells(body_lines[table_header_at])]
        if header == WORDS.AVOID_COLUMNS:
            entries, table_problems = WORDS.rows_in(body, "## Words to avoid")
            problems.extend(table_problems)
            terms.extend(entry["avoid"] for entry in entries)
        else:
            for line in body_lines[table_header_at + 1 :]:
                cells = WORDS.table_cells(line)
                if cells is None:
                    break
                if WORDS.is_separator(cells) or not cells:
                    continue
                terms.extend(WORDS.avoid_terms(cells[0]))
    for line in body_lines:
        if WORDS.table_cells(line) is not None:
            continue
        match = re.match(r"^\s*[-*]\s+(.+?)\s*$", line)
        if not match:
            continue
        raw = match.group(1).strip().strip("\"'`").strip()
        if not raw or WORDS.is_slot(raw) or NONE_LINE_RE.match(raw):
            continue
        if len(raw) < 2 or not re.search(r"\w", raw):
            continue
        terms.append(raw)
    phrases = []
    seen = set()
    for term in terms:
        key = term.casefold()
        if key in seen:
            continue
        seen.add(key)
        phrases.append((term, WORDS.term_pattern(term)))
    return phrases, problems


def _heading_label(line):
    stripped = re.sub(r"^#{1,6}\s*", "", line.strip())
    stripped = stripped.strip("*").strip().rstrip(":").strip()
    return stripped.lower()


def _heading_level(line):
    match = re.match(r"^\s*(#{1,6})\s+", line)
    return len(match.group(1)) if match else None


def _is_bold_heading(line):
    match = BOLD_HEADING_RE.match(line)
    if not match:
        return False
    inner = match.group(1).strip().rstrip(":").strip()
    if not inner or NONE_LINE_RE.match(inner):
        return False
    if "://" in inner or ": " in inner or LINKED_RE.search(inner):
        return False
    if inner[-1] in ".?!":
        return False
    return bool(re.match(r"^[A-Za-z]", inner)) and len(inner.split()) <= 8


def is_claims_heading(line):
    return _heading_label(line) == "claims"


def is_not_checked_heading(line):
    return _heading_label(line) == "not checked"


def split_document(text):
    """Split a draft from its Claims and optional Not checked sections outside fences."""
    text = newlines(text)
    lines = text.split("\n")
    masked = mask_fences(text)
    draft_lines = []
    claims_lines = []
    not_checked_lines = []
    has_claims_heading = False
    section = "draft"
    section_level = None

    for index, raw_line in enumerate(lines):
        check_line = masked[index]
        if is_claims_heading(check_line):
            has_claims_heading = True
            section = "claims"
            section_level = _heading_level(check_line)
            continue
        if is_not_checked_heading(check_line):
            section = "not_checked"
            section_level = _heading_level(check_line)
            continue
        if section in ("claims", "not_checked"):
            level = _heading_level(check_line)
            closes_bold = section_level is None and _is_bold_heading(check_line)
            if closes_bold or (level is not None and (section_level is None or level <= section_level)):
                section = "draft"
                section_level = None
        if section == "draft":
            draft_lines.append(raw_line)
        elif section == "claims":
            claims_lines.append(raw_line)
        elif section == "not_checked":
            not_checked_lines.append(raw_line)

    return (
        "\n".join(draft_lines),
        "\n".join(claims_lines),
        "\n".join(not_checked_lines),
        has_claims_heading,
    )


def month_of(token):
    if token.lower() == "may" and token != "May":
        return None
    return MONTHS.get(token.lower())


def day_of(token):
    number = int(re.match(r"\d+", token).group(0))
    if number < 1 or number > 31:
        return None
    return number


def year_of(token):
    if token is None:
        return None
    year = int(token)
    if year < 1000 or year > 9999:
        return None
    return year


def overlaps(start, end, spans):
    return any(start < span[1] and end > span[0] for span in spans)


def keep_earliest(spans):
    ordered = sorted(spans, key=lambda span: (span[0], -(span[1] - span[0])))
    kept = []
    end = -1
    for span in ordered:
        if span[0] < end:
            continue
        kept.append(span)
        end = span[1]
    return kept


def _is_rel_path_token(token):
    if token.startswith(("./", "../")) or EXT_TAIL_RE.search(token):
        return True
    segments = token.rstrip(".").split("/")
    if all(LABEL_SEG_RE.fullmatch(seg) for seg in segments):
        return False
    if sum(1 for seg in segments if PERIOD_SEG_RE.fullmatch(seg)) >= 2 and (
        PERIOD_SEG_RE.fullmatch(segments[0]) or not any(ch in token for ch in "_.-")
    ):
        return False
    return True


def _iter_rel_paths(text):
    for match in REL_PATH_RE.finditer(text):
        if _is_rel_path_token(match.group(0)):
            yield match


def _sub_rel_paths(text, repl):
    def _replace(match):
        if not _is_rel_path_token(match.group(0)):
            return match.group(0)
        return repl(match) if callable(repl) else repl

    return REL_PATH_RE.sub(_replace, text)


def masked_ranges(text):
    """Spans for URLs, link targets, file paths, ticket IDs, and ordered-list markers."""
    spans = []
    for pattern in (
        URL_RE,
        MD_LINK_TARGET_RE,
        ABS_PATH_RE,
        FILENAME_RE,
        TICKET_ID_RE,
        ORDERED_MARKER_RE,
    ):
        for match in pattern.finditer(text):
            spans.append((match.start(), match.end()))
    for match in _iter_rel_paths(text):
        spans.append((match.start(), match.end()))
    return spans


def add_named(spans, start, end, surface, month, day, year):
    if month is None or day is None:
        return
    if year is False:
        return
    spans.append((start, end, "date", surface, ("named", month, day, year)))


def date_spans(text, masked=()):
    found = []
    for match in DMY_RE.finditer(text):
        if overlaps(match.start(), match.end(), masked):
            continue
        year = year_of(match.group(3)) if match.group(3) else None
        if match.group(3) and year is None:
            year = False
        add_named(
            found,
            match.start(),
            match.end(),
            match.group(0),
            month_of(match.group(2)),
            day_of(match.group(1)),
            year,
        )
    for match in MDY_RE.finditer(text):
        if overlaps(match.start(), match.end(), masked):
            continue
        year = year_of(match.group(3)) if match.group(3) else None
        if match.group(3) and year is None:
            year = False
        add_named(
            found,
            match.start(),
            match.end(),
            match.group(0),
            month_of(match.group(1)),
            day_of(match.group(2)),
            year,
        )
    for match in ISO_RE.finditer(text):
        if overlaps(match.start(), match.end(), masked):
            continue
        year = year_of(match.group(1))
        month = int(match.group(2))
        day = int(match.group(3))
        if year is None or month < 1 or month > 12 or day < 1 or day > 31:
            continue
        found.append((match.start(), match.end(), "date", match.group(0), ("named", month, day, year)))
    for match in SLASH_RE.finditer(text):
        if overlaps(match.start(), match.end(), masked):
            continue
        found.append(
            (match.start(), match.end(), "date", match.group(0), ("slash", match.group(0)))
        )
    return keep_earliest(found)


def ampm_of(token):
    if not token:
        return None
    return "am" if token.lower().startswith("a") else "pm"


def time_key(hour, minute, ampm):
    if minute > 59:
        return None
    if ampm is None:
        if hour == 24 and minute == 0:
            return ("time", "clock", 24, 0)
        if hour > 23 or hour < 0:
            return None
        if hour >= 13 or hour == 0:
            return ("time", "clock", hour, minute)
        return ("time", "wall", hour, minute)
    if hour < 1 or hour > 12:
        return None
    if ampm == "am":
        clock = 0 if hour == 12 else hour
    else:
        clock = 12 if hour == 12 else hour + 12
    return ("time", "clock", clock, minute)


def time_spans(text, blocked):
    found = []
    for match in TIME_RE.finditer(text):
        if overlaps(match.start(), match.end(), blocked):
            continue
        key = time_key(int(match.group(1)), int(match.group(2)), ampm_of(match.group(3)))
        if key is None:
            continue
        found.append((match.start(), match.end(), "time", match.group(0).strip(), key))
    for match in CLOCK_RE.finditer(text):
        if overlaps(match.start(), match.end(), blocked) or overlaps(match.start(), match.end(), found):
            continue
        key = time_key(int(match.group(1)), 0, ampm_of(match.group(2)))
        if key is None:
            continue
        found.append((match.start(), match.end(), "time", match.group(0).strip(), key))
    for match in WORD_TIME_RE.finditer(text):
        if overlaps(match.start(), match.end(), blocked) or overlaps(match.start(), match.end(), found):
            continue
        surface = match.group(0).strip()
        found.append((match.start(), match.end(), "time", surface, ("time", "phrase", surface.casefold())))
    return keep_earliest(found)


def number_spans(text, blocked):
    found = []
    for match in NUMBER_RE.finditer(text):
        if overlaps(match.start(), match.end(), blocked):
            continue
        sign = "-" if match.group(1) else ""
        raw_digits = match.group(2)
        digits = raw_digits.replace(",", "")
        if digits.startswith("."):
            digits = "0" + digits
        suffix = match.group(3) or ""
        prefix_match = HYPHEN_PREFIX_RE.search(text[: match.start()]) if not sign else None
        if prefix_match:
            key = ("prefixed_number", prefix_match.group(1).lower(), digits, suffix.lower())
        else:
            key = ("number", sign, digits, suffix.lower())
        found.append((match.start(), match.end(), "number", match.group(0), key))
    return found


def fact_spans(text):
    masked = masked_ranges(text)
    dates = date_spans(text, masked)
    times = time_spans(text, masked + dates)
    numbers = number_spans(text, masked + dates + times)
    return dates + times + numbers


def _has_source_indicator(line, colon_right=None):
    if URL_RE.search(line) or MD_LINK_TARGET_RE.search(line):
        return True
    if LINKED_RE.search(line) or CHECKED_MARKER_RE.search(line):
        return True
    if colon_right is not None:
        cleaned = colon_right.strip()
        if QUERY_INDICATOR_RE.search(cleaned):
            return True
        if re.search(r"[A-Za-z]{2,}", cleaned) or ABS_PATH_RE.search(cleaned) or any(_iter_rel_paths(cleaned)):
            return True
    return False


def _blank_links_and_paths(text):
    """Replace URLs, Markdown link targets, paths, and filenames with same-length spaces."""
    out = MD_LINK_TARGET_RE.sub(lambda m: " " * len(m.group(0)), text)
    out = URL_RE.sub(lambda m: " " * len(m.group(0)), out)
    out = ABS_PATH_RE.sub(lambda m: " " * len(m.group(0)), out)
    out = _sub_rel_paths(out, lambda m: " " * len(m.group(0)))
    out = FILENAME_RE.sub(lambda m: " " * len(m.group(0)), out)
    return out


def _as_of_date_ranges(text):
    clean = _blank_links_and_paths(text)
    return [(m.start("date"), m.end("date")) for m in DRAFT_AS_OF_MARKER_RE.finditer(clean)]


def _clean_source_prose(text):
    """Strip Checked: stamps, ; result tails, URLs, link targets, paths, and filenames."""
    cleaned = CHECKED_MARKER_RE.split(text, maxsplit=1)[0]
    cleaned = RESULT_TAIL_RE.sub("", cleaned)
    cleaned = MD_LINK_TARGET_RE.sub("]", cleaned)
    cleaned = URL_RE.sub(" ", cleaned)
    cleaned = ABS_PATH_RE.sub(" ", cleaned)
    cleaned = _sub_rel_paths(cleaned, " ")
    cleaned = FILENAME_RE.sub(" ", cleaned)
    return cleaned


def _matches_any_not_yet(text):
    straight = WORDS.straighten(text)
    return any(pattern.search(straight) for _label, pattern in NOT_YET_PHRASES)


def _split_claim_line(raw_line):
    """Return (fact_side, reused_stamp) for one valid Claims line, or (None, False)."""
    line = raw_line.strip()
    if not line:
        return None, False
    cells = WORDS.table_cells(line)
    if cells is not None:
        if WORDS.is_separator(cells) or len(cells) < 2:
            return None, False
        if cells[0].lower() in {"claim", "fact"} and cells[1].lower() in {"source", "link", "query"}:
            return None, False
        fact_side = cells[0]
        source_side = " ".join(cells[1:])
        if not _has_source_indicator(source_side, colon_right=source_side):
            return None, False
        has_checked = bool(CHECKED_MARKER_RE.search(source_side))
        non_stamp_source = " ".join(_clean_source_prose(cell) for cell in cells[1:])
        reused_stamp = has_checked and not bool(QUERY_INDICATOR_RE.search(non_stamp_source))
        return fact_side, reused_stamp

    body = BULLET_PREFIX_RE.sub("", line).strip()
    if not body or NONE_LINE_RE.match(body):
        return None, False

    core = CHECKED_MARKER_RE.split(body, maxsplit=1)[0]
    core = RESULT_TAIL_RE.sub("", core).strip()
    core = CLAIM_LABEL_PREFIX_RE.sub("", core).strip()

    colon_matches = list(COLON_SEP_RE.finditer(core))
    colon_right = core[colon_matches[0].end() :] if colon_matches else None
    if not _has_source_indicator(body, colon_right=colon_right):
        return None, False

    has_checked = bool(CHECKED_MARKER_RE.search(body))
    non_stamp_source = _clean_source_prose(colon_right) if colon_right is not None else ""
    reused_stamp = has_checked and not bool(QUERY_INDICATOR_RE.search(non_stamp_source))

    if colon_matches:
        first_colon = colon_matches[0]
        return core[: first_colon.start()].strip(), reused_stamp

    fact_side = URL_RE.sub(" ", core)
    fact_side = MD_LINK_TARGET_RE.sub("]", fact_side)
    fact_side = LINKED_RE.sub(" ", fact_side)
    return fact_side.rstrip(":").strip(), reused_stamp


def parse_claims(claims_text):
    """Parse valid Claims lines outside fences.

    Returns (claim_keys, fresh_not_yet_texts, stamped_not_yet_texts).
    """
    claim_keys = []
    fresh_texts = []
    stamped_texts = []
    for line in mask_fences(claims_text):
        fact_side, reused_stamp = _split_claim_line(line)
        if fact_side is None:
            continue
        claim_keys.extend(span[4] for span in fact_spans(fact_side))
        clean_line = _blank_links_and_paths(line)
        for match in AS_OF_MARKER_RE.finditer(clean_line):
            parsed = _parse_fresh_date(match.group("date"))
            if parsed:
                claim_keys.append(("as_of", parsed.month, parsed.day, parsed.year))
        if reused_stamp:
            stamped_texts.append(fact_side)
        else:
            fresh_texts.append(fact_side)
    return claim_keys, fresh_texts, stamped_texts


def _non_empty_field(text):
    cleaned = text.strip().strip("\"'`").strip()
    if not cleaned or WORDS.is_slot(cleaned):
        return False
    return bool(re.search(r"\w", cleaned))


def parse_not_checked(not_checked_text):
    """Parse Not checked entries outside fences.

    Each entry must name the claim, what it was not checked against, and why.
    Returns (claim_keys, covered_texts, problems).
    """
    claim_keys = []
    covered_texts = []
    problems = []
    if not not_checked_text or not str(not_checked_text).strip():
        return claim_keys, covered_texts, problems
    masked = mask_fences(not_checked_text)
    for index, raw_line in enumerate(masked):
        line = raw_line.strip()
        if not line:
            continue
        line_no = index + 1
        cells = WORDS.table_cells(line)
        if cells is not None:
            if WORDS.is_separator(cells):
                continue
            lower_cells = [c.lower() for c in cells]
            if len(lower_cells) >= 3 and lower_cells[0] == "claim" and "not checked" in lower_cells[1]:
                continue
            if len(cells) >= 3 and _non_empty_field(cells[0]) and _non_empty_field(cells[1]) and _non_empty_field(cells[2]):
                claim_keys.extend(span[4] for span in fact_spans(cells[0]))
                covered_texts.append(cells[0])
            else:
                problems.append(f"not-checked: line {line_no} missing source or reason")
            continue

        body = BULLET_PREFIX_RE.sub("", line).strip()
        if not body or NONE_LINE_RE.match(body):
            continue
        if "|" in body:
            parts = [part.strip() for part in body.split("|")]
            if len(parts) >= 3 and _non_empty_field(parts[0]) and _non_empty_field(parts[1]) and _non_empty_field(parts[2]):
                claim_keys.extend(span[4] for span in fact_spans(parts[0]))
                covered_texts.append(parts[0])
            else:
                problems.append(f"not-checked: line {line_no} missing source or reason")
            continue

        match = NOT_CHECKED_LABELED_RE.match(body)
        if match and _non_empty_field(match.group("claim")) and _non_empty_field(match.group("source")) and _non_empty_field(match.group("why")):
            claim_part = match.group("claim")
            claim_keys.extend(span[4] for span in fact_spans(claim_part))
            covered_texts.append(claim_part)
        else:
            problems.append(f"not-checked: line {line_no} missing source or reason")
    return claim_keys, covered_texts, problems


def date_covered(key, claim_keys, allow_as_of=False):
    if key[0] == "slash":
        return key in claim_keys
    _, month, day, year = key
    allowed_kinds = ("named", "as_of") if allow_as_of else ("named",)
    for claim in claim_keys:
        if claim[0] not in allowed_kinds:
            continue
        _, claim_month, claim_day, claim_year = claim
        if claim_month == month and claim_day == day and (year is None or claim_year == year):
            return True
    return False


def covered(span, claim_keys, as_of_ranges=()):
    key = span[4]
    if key[0] == "named" or key[0] == "slash":
        allow_as_of = any(start <= span[0] and span[1] <= end for start, end in as_of_ranges)
        return date_covered(key, claim_keys, allow_as_of=allow_as_of)
    if key[0] == "prefixed_number":
        _, _prefix, digits, suffix = key
        return key in claim_keys or ("number", "", digits, suffix) in claim_keys
    return key in claim_keys


def paragraphs(text):
    parts = []
    start = 0
    for match in re.finditer(r"\n\s*\n", text):
        parts.append((start, text[start : match.start()]))
        start = match.end()
    parts.append((start, text[start:]))
    return parts


def skill_text():
    return (Path(__file__).resolve().parent.parent / "SKILL.md").read_text(encoding="utf-8")


def numbered_steps(text):
    steps = {}
    number = None
    lines = []
    for line in text.splitlines():
        match = re.match(r"^(\d+)\.\s", line)
        if match:
            if number is not None:
                steps[number] = "\n".join(lines)
            number = int(match.group(1))
            lines = [line]
            continue
        if number is not None and line.startswith("## "):
            steps[number] = "\n".join(lines)
            number = None
            lines = []
            continue
        if number is not None:
            lines.append(line)
    if number is not None:
        steps[number] = "\n".join(lines)
    return steps


def permitting_text(step_number, step_text):
    """The lines in a step that allow a skip. Other lines in that step do not."""
    if step_number == 1:
        marker = "self-review"
        end_word = step_text.find(marker)
        if end_word < 0:
            return ""
        period = step_text.find(".", end_word + len(marker))
        if period < 0:
            return ""
        boundary = step_text.rfind(". ", 0, end_word)
        start = 0 if boundary < 0 else boundary + len(". ")
        return step_text[start : period + 1]
    if step_number == 4:
        marker = "In a scheduled run with nobody around"
        start = step_text.find(marker)
        if start < 0:
            return ""
        end = step_text.find(".", start)
        return step_text[start:] if end < 0 else step_text[start : end + 1]
    return ""


_SKILL_STEPS = None


def skill_steps():
    global _SKILL_STEPS
    if _SKILL_STEPS is None:
        _SKILL_STEPS = numbered_steps(skill_text())
    return _SKILL_STEPS


def quote_texts(paragraph):
    found = []
    for match in QUOTE_RE.finditer(paragraph):
        found.append(next(group for group in match.groups() if group))
    return found


def cites(paragraph):
    """True when this paragraph quotes a line that allows the skip."""
    if re.search(r"\bverify work\b", paragraph, re.IGNORECASE) is None:
        return False
    steps = skill_steps()
    for match in re.finditer(r"\bstep\s+([1-6])\b", paragraph, re.IGNORECASE):
        number = int(match.group(1))
        allowed = permitting_text(number, steps.get(number, ""))
        if not allowed:
            continue
        for quote in quote_texts(paragraph):
            if quote in allowed:
                return True
    return False


def note_at(text, pos):
    """The paragraph that holds pos. The next paragraph is a different note."""
    for start, paragraph in paragraphs(text):
        end = start + len(paragraph)
        if start <= pos < end or (pos == len(text) and end == len(text)):
            return paragraph
    return ""


def protected_quotes(text):
    ranges = []
    for start, paragraph in paragraphs(text):
        if not cites(paragraph):
            continue
        for match in QUOTE_RE.finditer(paragraph):
            ranges.append((start + match.start(), start + match.end()))
    return ranges


def _sentence_end(text, pos):
    match = re.search(r"(?:\.(?:\s|$)|[!?\n])", text[pos:])
    return pos + match.start() if match else len(text)


def _has_third_party_speaker(text, verb_start, verb_end):
    """True only when a clear immediate third-party subject precedes the reported verb."""
    if verb_start > 0 and text[verb_start - 1] == "-":
        return False
    verb = text[verb_start:verb_end].strip().lower()
    after = text[verb_end:]
    after_match = re.match(r"\s+([A-Za-z']+)", after)
    if after_match and after_match.group(1).lower() in DOC_POINTER_AFTER_VERB:
        return False
    if verb in PARTICIPLE_RISK_VERBS and not CLAUSE_FOLLOW_RE.match(after):
        return False

    line_start = text.rfind("\n", 0, verb_start) + 1
    clause_prefix = re.split(r"[.!?;:,]", text[line_start:verb_start])[-1]
    subclause = re.split(
        r"\b(?:and|but|or|yet|so|nor|then|while|when|where|if|because|since|although|though|after|before|until|unless|as)\b",
        clause_prefix,
        flags=re.IGNORECASE,
    )[-1]
    cleaned = DIRECT_DOUBLE_QUOTE_RE.sub(" ", subclause)
    tokens = re.findall(r"[A-Za-z']+", cleaned)
    if not tokens:
        return False

    if any(t.lower() in SELF_SUBJECTS for t in tokens):
        return False

    immediate = tokens[-1].lower()
    if (
        immediate in NON_SPEAKER_PREFIXES
        or immediate.endswith("n't")
        or immediate.endswith("'s")
        or immediate.endswith("s'")
    ):
        return False

    subject_tokens = list(tokens)
    while subject_tokens:
        tail = subject_tokens[-1].lower()
        if tail in PURE_ADVERB_WORDS or (len(tail) > 3 and tail.endswith("ly")):
            subject_tokens.pop()
            continue
        if tail in AUX_HAVE_WORDS and CLAUSE_FOLLOW_RE.match(after):
            subject_tokens.pop()
            continue
        break
    if not subject_tokens:
        return False

    head_raw = subject_tokens[-1]
    head = head_raw.lower()
    if (
        head in NON_SPEAKER_PREFIXES
        or head in SELF_SUBJECTS
        or head in AUX_HAVE_WORDS
        or head.endswith("n't")
        or head.endswith("'s")
        or head.endswith("s'")
        or (head_raw.islower() and len(head) > 4 and head.endswith("ed"))
    ):
        return False
    if subject_tokens[0].lower() in {"my", "our"} and len(subject_tokens) <= 3:
        return False
    return True


def _is_third_party_prep_object(obj):
    """True only when an 'according to <obj>' target names a third-party speaker or source."""
    cleaned = DIRECT_DOUBLE_QUOTE_RE.sub(" ", obj)
    tokens = re.findall(r"[A-Za-z']+", cleaned)
    if not tokens:
        return False
    lows = [t.lower() for t in tokens]
    if any(tok in PREP_SELF_WORDS for tok in lows):
        return False
    if any(tok in PREP_DOC_POINTERS for tok in lows):
        return False
    if lows[-1] in NON_SPEAKER_PREFIXES or lows[-1].endswith("n't"):
        return False
    non_det = [tok for tok in lows if tok not in {"the", "a", "an"}]
    if not non_det or (len(non_det) == 1 and non_det[0] in PREP_BARE_DOC_NOUNS):
        return False
    return True


def speech_ranges(text):
    """Direct double-quoted spans and third-party attributed reported speech.

    Exempts OPEN_PHRASES, --voice extra open words, and NOT_YET_PHRASES only.
    Never exempts numbers, dates, times, --forbid terms, or EXCUSE_PHRASES.
    """
    ranges = []
    for match in DIRECT_DOUBLE_QUOTE_RE.finditer(text):
        ranges.append((match.start(), match.end()))
    for match in REPORTED_VERB_RE.finditer(text):
        if not _has_third_party_speaker(text, match.start(), match.end()):
            continue
        end = _sentence_end(text, match.end())
        if end > match.end():
            ranges.append((match.end(), end))
    for match in REPORTED_PREP_RE.finditer(text):
        obj = match.group("obj")
        if obj is not None and not _is_third_party_prep_object(obj):
            continue
        end = _sentence_end(text, match.end())
        if end > match.end():
            ranges.append((match.end(), end))
    return ranges


def inside(pos, ranges):
    return any(start <= pos < end for start, end in ranges)


def step_citation(text, span):
    """A step number inside a citation is not a figure."""
    if span[2] != "number" or span[3] not in {"1", "2", "3", "4", "5", "6"}:
        return False
    prefix = text[max(0, span[0] - 5) : span[0]]
    if re.search(r"step\s+$", prefix, re.IGNORECASE) is None:
        return False
    return cites(note_at(text, span[0]))


def phrase_gaps(text, extra=(), forbid=()):
    found = []
    straight = WORDS.straighten(text)
    quotes = protected_quotes(straight)
    speech = speech_ranges(straight)
    open_skip = quotes + speech
    for label, pattern in tuple(OPEN_PHRASES) + tuple(extra):
        for match in pattern.finditer(straight):
            if inside(match.start(), open_skip):
                continue
            found.append((match.start(), f"open: {label}"))
    for label, pattern in EXCUSE_PHRASES:
        for match in pattern.finditer(straight):
            if label == "skipped because" and cites(note_at(straight, match.start())):
                continue
            found.append((match.start(), f"excuse: {label}"))
    for term, pattern in tuple(forbid):
        for match in pattern.finditer(straight):
            found.append((match.start(), f"forbidden: {term}"))
    return found


def _subject_words(text, phrase_pattern):
    stripped = phrase_pattern.sub(" ", text)
    return {
        tok
        for tok in re.findall(r"[a-z0-9]{2,}", stripped.lower())
        if tok not in NOT_YET_STOPWORDS
    }


def _not_yet_context_words(text, start, end, phrase_pattern):
    clause_sep = re.compile(r"(?:[.!?\n;,]|\b(?:and|but|while|whereas)\b)", re.IGNORECASE)
    left = 0
    for sep in clause_sep.finditer(text, 0, start):
        left = sep.end()
    right_match = clause_sep.search(text, end)
    right = right_match.start() if right_match else len(text)
    words = _subject_words(text[left:right], phrase_pattern)
    if words:
        return words

    sent_sep = re.compile(r"[.!?\n]")
    sent_left = 0
    for sep in sent_sep.finditer(text, 0, start):
        sent_left = sep.end()
    sent_right_match = sent_sep.search(text, end)
    sent_right = sent_right_match.start() if sent_right_match else len(text)
    return _subject_words(text[sent_left:sent_right], phrase_pattern)


def not_yet_gaps(draft, fresh_texts, stamped_texts, not_checked_texts):
    found = []
    straight_draft = WORDS.straighten(draft)
    skip = protected_quotes(straight_draft) + speech_ranges(straight_draft)
    fresh_pool = [WORDS.straighten(item) for item in list(fresh_texts) + list(not_checked_texts)]
    stamped_pool = [WORDS.straighten(item) for item in stamped_texts]
    for label, pattern in NOT_YET_PHRASES:
        fresh_hits = [(item, _subject_words(item, pattern)) for item in fresh_pool if pattern.search(item)]
        stamped_hits = [(item, _subject_words(item, pattern)) for item in stamped_pool if pattern.search(item)]
        for match in pattern.finditer(straight_draft):
            if inside(match.start(), skip):
                continue
            if not fresh_hits and not stamped_hits:
                found.append((match.start(), f"not-yet: {label}"))
                continue
            occ_words = _not_yet_context_words(straight_draft, match.start(), match.end(), pattern)
            if occ_words:
                fresh_overlaps = [occ_words & words for _item, words in fresh_hits if occ_words & words]
                stamped_overlaps = [occ_words & words for _item, words in stamped_hits if occ_words & words]
                best_fresh = max((len(overlap) for overlap in fresh_overlaps), default=0)
                best_stamped = max((len(overlap) for overlap in stamped_overlaps), default=0)
                if best_fresh > best_stamped:
                    continue
                if best_fresh > 0 and best_fresh == best_stamped:
                    best_fresh_sets = [overlap for overlap in fresh_overlaps if len(overlap) == best_fresh]
                    best_stamped_sets = [overlap for overlap in stamped_overlaps if len(overlap) == best_stamped]
                    if any(all(stamped <= fresh for stamped in best_stamped_sets) for fresh in best_fresh_sets):
                        continue
                    found.append((match.start(), f"stale-not-yet: {label}"))
                elif best_stamped > 0:
                    found.append((match.start(), f"stale-not-yet: {label}"))
                else:
                    found.append((match.start(), f"not-yet: {label}"))
            else:
                if fresh_hits and (not stamped_hits or any(not words for _item, words in fresh_hits)):
                    continue
                if stamped_hits:
                    found.append((match.start(), f"stale-not-yet: {label}"))
                else:
                    found.append((match.start(), f"not-yet: {label}"))
    return found


def _parse_fresh_date(raw):
    iso = ISO_RE.fullmatch(raw.strip())
    if iso:
        try:
            return datetime.date(int(iso.group(1)), int(iso.group(2)), int(iso.group(3)))
        except ValueError:
            return None
    dmy = DMY_RE.fullmatch(raw.strip())
    if dmy and dmy.group(3):
        month = month_of(dmy.group(2))
        day = day_of(dmy.group(1))
        year = year_of(dmy.group(3))
        if month and day and year:
            try:
                return datetime.date(year, month, day)
            except ValueError:
                return None
    mdy = MDY_RE.fullmatch(raw.strip())
    if mdy and mdy.group(3):
        month = month_of(mdy.group(1))
        day = day_of(mdy.group(2))
        year = year_of(mdy.group(3))
        if month and day and year:
            try:
                return datetime.date(year, month, day)
            except ValueError:
                return None
    return None


def freshness_gaps(draft, claims, window_days, today=None):
    """Flag explicit freshness markers older than window_days across draft and claims."""
    if window_days is None:
        return []
    ref_day = today if today is not None else datetime.date.today()
    found = []
    for doc_index, text in enumerate((draft, claims)):
        masked_lines = mask_fences(text)
        fresh_cols = None
        for line_index, line in enumerate(masked_lines):
            seen_spans = set()
            clean_line = _blank_links_and_paths(line)
            for match in AS_OF_MARKER_RE.finditer(clean_line):
                span = (match.start("date"), match.end("date"))
                if span in seen_spans:
                    continue
                seen_spans.add(span)
                raw_date = match.group("date").strip()
                parsed = _parse_fresh_date(raw_date)
                if parsed and (ref_day - parsed).days > window_days:
                    found.append((doc_index, line_index, span[0], f"stale: {raw_date} older than {window_days}d"))

            checked = CHECKED_MARKER_RE.search(line)
            if checked:
                tail = RESULT_TAIL_RE.sub("", line[checked.end() :])
                tail = _blank_links_and_paths(tail)
                base = checked.end()
                for match in FRESH_DATE_RE.finditer(tail):
                    span = (base + match.start(), base + match.end())
                    if span in seen_spans:
                        continue
                    seen_spans.add(span)
                    raw_date = match.group(0).strip()
                    parsed = _parse_fresh_date(raw_date)
                    if parsed and (ref_day - parsed).days > window_days:
                        found.append((doc_index, line_index, span[0], f"stale: {raw_date} older than {window_days}d"))

            cells = WORDS.table_cells(line)
            if cells is None:
                fresh_cols = None
                continue
            if WORDS.is_separator(cells):
                continue
            if fresh_cols is None:
                cols = [
                    idx
                    for idx, cell in enumerate(cells)
                    if cell.strip("*_` :").lower() in FRESH_TABLE_HEADERS
                ]
                fresh_cols = cols if cols else []
                continue
            for col in fresh_cols:
                if col >= len(cells):
                    continue
                cell = _blank_links_and_paths(RESULT_TAIL_RE.sub("", cells[col]))
                for match in FRESH_DATE_RE.finditer(cell):
                    raw_date = match.group(0).strip()
                    if any(raw_date == line[s:e].strip() for s, e in seen_spans):
                        continue
                    parsed = _parse_fresh_date(raw_date)
                    if parsed and (ref_day - parsed).days > window_days:
                        found.append((doc_index, line_index, 10000 + col, f"stale: {raw_date} older than {window_days}d"))
    found.sort(key=lambda item: (item[0], item[1], item[2], item[3]))
    return [line for _, _, _, line in found]


def gaps(draft, claims, extra=(), not_checked="", forbid=(), window_days=None, today=None):
    """Return the gaps in claims for this draft. Empty means the list is complete."""
    draft = newlines(draft)
    claims = newlines(claims)
    not_checked = newlines(not_checked)
    claim_keys, fresh_texts, stamped_texts = parse_claims(claims)
    nc_keys, nc_texts, nc_problems = parse_not_checked(not_checked)
    all_keys = claim_keys + nc_keys
    as_of_ranges = _as_of_date_ranges(draft)

    found = []
    for span in fact_spans(draft):
        if covered(span, all_keys, as_of_ranges=as_of_ranges):
            continue
        if step_citation(draft, span):
            continue
        found.append((span[0], f"{span[2]}: {span[3]}"))
    found.extend(not_yet_gaps(draft, fresh_texts, stamped_texts, nc_texts))
    found.extend(phrase_gaps(draft, extra, forbid))
    found.sort(key=lambda item: (item[0], item[1]))
    stale = freshness_gaps(draft, claims, window_days, today)
    return nc_problems + [line for _, line in found] + stale


def gaps_in_document(text, extra=(), forbid=(), window_days=None, today=None):
    draft, claims, not_checked, has_claims_heading = split_document(text)
    listed = []
    if not has_claims_heading:
        listed.append("missing: Claims heading")
    listed.extend(
        gaps(
            draft,
            claims,
            extra=extra,
            not_checked=not_checked,
            forbid=forbid,
            window_days=window_days,
            today=today,
        )
    )
    return listed


def read_text(path):
    try:
        return Path(path).read_text(encoding="utf-8")
    except OSError as error:
        print(f"claims check: {error}", file=sys.stderr)
        raise SystemExit(2) from error


def parse_today(value):
    if value is None:
        return None
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value.strip()):
        print(f"claims check: --today must be YYYY-MM-DD, got {value!r}", file=sys.stderr)
        raise SystemExit(2)
    try:
        return datetime.date.fromisoformat(value.strip())
    except ValueError as error:
        print(f"claims check: invalid --today date: {error}", file=sys.stderr)
        raise SystemExit(2) from error


def main(argv=None):
    parser = argparse.ArgumentParser(prog="claims_check.py")
    parser.add_argument("path", nargs="?")
    parser.add_argument("--draft")
    parser.add_argument("--claims")
    parser.add_argument("--voice", help="voice profile whose Words to avoid list adds open words")
    parser.add_argument("--forbid", help="bot setup or guide holding an optional Must not be written section")
    parser.add_argument("--window", type=int, help="maximum age in days for explicit freshness markers")
    parser.add_argument("--today", help="reference date YYYY-MM-DD for --window (defaults to today)")
    args = parser.parse_args(argv)
    if args.path and (args.draft or args.claims):
        parser.error("pass a file or --draft, not both")
    if args.claims and not args.draft:
        parser.error("--claims needs --draft")
    if args.window is not None and args.window < 0:
        parser.error("--window must be 0 or greater")

    today = parse_today(args.today)
    extra, voice_problems = [], []
    if args.voice:
        extra, voice_problems = extra_open_phrases(read_text(args.voice))
    forbid, forbid_problems = [], []
    if args.forbid:
        forbid, forbid_problems = forbid_phrases(read_text(args.forbid))

    if args.path:
        listed = gaps_in_document(
            read_text(args.path),
            extra=extra,
            forbid=forbid,
            window_days=args.window,
            today=today,
        )
    elif args.draft:
        draft_text = read_text(args.draft)
        if args.claims:
            draft_body, _inline_claims, draft_nc, _has_heading = split_document(draft_text)
            claims_raw = read_text(args.claims)
            claims_body, claims_split, claims_nc, claims_has_heading = split_document(claims_raw)
            claims_effective = claims_split if claims_has_heading else claims_body
            not_checked = "\n".join(part for part in (draft_nc, claims_nc) if part.strip())
            listed = gaps(
                draft_body,
                claims_effective,
                extra=extra,
                not_checked=not_checked,
                forbid=forbid,
                window_days=args.window,
                today=today,
            )
        else:
            listed = gaps_in_document(
                draft_text,
                extra=extra,
                forbid=forbid,
                window_days=args.window,
                today=today,
            )
    else:
        parser.error("pass a file or --draft")

    listed = voice_problems + forbid_problems + listed
    for line in listed:
        print(line)
    return 1 if listed else 0


if __name__ == "__main__":
    sys.exit(main())
