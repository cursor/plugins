#!/usr/bin/env python3
"""Check a draft against closed-form Check lines.

Three closed forms are supported:
  Check: at most <N> words [(<note>)].
  Check: sections in order: <S1>, <S2>, ...
  Check: at most <N> decision[s] [(<note>)].

    python3 output_check.py --spec SPEC [--spec SPEC ...] --draft DRAFT
    python3 output_check.py --draft DRAFT [--max-words N] [--sections "A, B"] [--max-decisions N]

Prints one line per failure. Exits 0 when all checks pass, 1 when any check
fails or a Check line does not match one of the three closed forms, and 2 on
read error.
"""

import argparse
import re
import sys
from pathlib import Path

CHECK_LINE_RE = re.compile(r"^\s*(?:[-*]\s+)?Check:\s*(.+?)\s*$")
WORDS_FORM_RE = re.compile(r"^at\s+most\s+(\d+)\s+words?$", re.IGNORECASE)
DECISIONS_FORM_RE = re.compile(r"^at\s+most\s+(\d+)\s+decisions?$", re.IGNORECASE)
SECTIONS_FORM_RE = re.compile(r"^sections\s+in\s+order:\s*(.+)$", re.IGNORECASE)
WORD_TOKEN_RE = re.compile(r"\S*\w\S*")
QUESTION_LINE_RE = re.compile(
    r"^\s*(?:[-*]\s+|\d+\.\s+)?(?:\*\*Question[.:]?\*\*|Question:)",
    re.IGNORECASE,
)
DECISION_LINE_RE = re.compile(
    r"^\s*(?:#{1,6}\s+|[-*]\s+|\d+\.\s+)?(?:\*\*Decision(?:\s+\d+)?[.:]?\*\*|Decision(?:\s+\d+)?:)",
    re.IGNORECASE,
)
DECISIONS_HEADING_RE = re.compile(
    r"^\s*(#{1,6})\s+(?:\*\*)?Decisions(?:\b[^*]*)?(?:\*\*)?[.:]?\s*$",
    re.IGNORECASE,
)
DECISIONS_LABEL_RE = re.compile(
    r"^\s*(?:\*\*Decisions(?:\b[^*]*)?[.:]?\*\*[.:]?|Decisions(?:\s+[A-Za-z]+){0,3}:)\s*$",
    re.IGNORECASE,
)
SECTION_OPENER_RE = re.compile(r"^(?:\*\*[^*]+\*\*[.:]?|[A-Z][A-Za-z ]+:)(?:\s|$)")
DECISION_SUBFIELD_RE = re.compile(
    r"^(?:\*\*)?(?:Recommended|On yes|Cutoff|Source)[.:]?(?:\*\*)?[.:]?(?:\s|$)",
    re.IGNORECASE,
)
LIST_ITEM_RE = re.compile(r"^(\s*)(?:\d+\.|[-*])\s+(.+?)\s*$")
EMPTY_ITEM_RE = re.compile(r"^(?:none|nothing)[.!]?$", re.IGNORECASE)


def straighten(text):
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    return (
        text.replace("\u2018", "'")
        .replace("\u2019", "'")
        .replace("\u201c", '"')
        .replace("\u201d", '"')
    )


def mask_fences(text):
    """Replace lines inside fenced code blocks with blanks, keeping line numbers."""
    lines = text.split("\n")
    fence = None
    out = []
    for line in lines:
        match = re.match(r"^\s*(```+|~~~+)", line)
        if match:
            mark = match.group(1)[0]
            if fence is None:
                fence = mark
            elif fence == mark:
                fence = None
            out.append("")
            continue
        out.append("" if fence is not None else line)
    return out


def is_claims_heading(line):
    stripped = re.sub(r"^#{1,6}\s*", "", line.strip())
    stripped = stripped.strip("*").strip()
    return stripped.lower() == "claims"


def strip_claims(text):
    """Drop a trailing Claims section outside fenced code blocks."""
    text = straighten(text)
    lines = text.split("\n")
    masked = mask_fences(text)
    for index, line in enumerate(masked):
        if is_claims_heading(line):
            return "\n".join(lines[:index])
    return text


def strip_trailing_note(text):
    """Remove one balanced trailing parenthetical note such as '(chat summary)'."""
    s = text.strip()
    if not s.endswith(")"):
        return s
    depth = 0
    start = None
    for index in range(len(s) - 1, -1, -1):
        ch = s[index]
        if ch == ")":
            depth += 1
        elif ch == "(":
            depth -= 1
            if depth == 0:
                start = index
                break
    if start is None or start == 0:
        return s
    return s[:start].strip()


def parse_sections_list(raw):
    parts = [part.strip() for part in raw.split(",")]
    if not parts or any(not part for part in parts):
        return None
    return parts


def parse_check_line(raw_body, line_no):
    body = raw_body.strip()
    if body.endswith("."):
        body = body[:-1].strip()
    core = strip_trailing_note(body)

    words_match = WORDS_FORM_RE.match(core)
    if words_match:
        limit = int(words_match.group(1))
        if limit < 1:
            return None, f"spec: line {line_no}: word cap must be at least 1: Check: {raw_body}"
        return {"kind": "words", "limit": limit, "line": line_no}, None

    decisions_match = DECISIONS_FORM_RE.match(core)
    if decisions_match:
        limit = int(decisions_match.group(1))
        return {"kind": "decisions", "limit": limit, "line": line_no}, None

    sections_match = SECTIONS_FORM_RE.match(body)
    if sections_match:
        sections = parse_sections_list(sections_match.group(1))
        if sections is None:
            return None, f"spec: line {line_no}: empty section name: Check: {raw_body}"
        return {"kind": "sections", "sections": sections, "line": line_no}, None

    return None, f"spec: line {line_no}: unknown check form: Check: {raw_body}"


def parse_checks(spec_text):
    """Parse all Check lines outside code fences and blockquotes.

    Returns (checks, problems).
    """
    text = straighten(spec_text)
    masked = mask_fences(text)
    checks = []
    problems = []
    for index, line in enumerate(masked):
        if line.lstrip().startswith(">"):
            continue
        match = CHECK_LINE_RE.match(line)
        if not match:
            continue
        rule, problem = parse_check_line(match.group(1), index + 1)
        if problem:
            problems.append(problem)
        else:
            checks.append(rule)
    return checks, problems


def count_words(draft_text):
    body = strip_claims(draft_text)
    return len(WORD_TOKEN_RE.findall(body))


def section_pattern(name):
    escaped = r"\s+".join(re.escape(part) for part in name.split())
    return re.compile(
        rf"^\s*(?:"
        rf"#{{1,6}}\s+(?:\d+\.\s+)?(?:\*\*)?{escaped}(?:\*\*)?[.:]?\s*$"
        rf"|\d+\.\s+(?:\*\*{escaped}[.:]?\*\*[.:]?|{escaped}[.:])(?:\s|$)"
        rf"|[-*]\s+(?:\*\*{escaped}[.:]?\*\*[.:]?|{escaped}[.:])(?:\s|$)"
        rf"|(?:\*\*{escaped}[.:]?\*\*[.:]?|{escaped}:)(?:\s|$)"
        rf")",
        re.IGNORECASE,
    )


def find_section_line(masked_lines, name):
    pattern = section_pattern(name)
    for index, line in enumerate(masked_lines):
        if pattern.match(line):
            return index + 1
    return None


def check_sections(draft_text, sections):
    body = strip_claims(draft_text)
    masked = mask_fences(body)
    failures = []
    found = []
    for name in sections:
        line_no = find_section_line(masked, name)
        if line_no is None:
            failures.append(f'sections: missing "{name}"')
        else:
            found.append((name, line_no))
    last_name = None
    last_line = 0
    for name, line_no in found:
        if line_no <= last_line:
            failures.append(
                f'sections: "{name}" (line {line_no}) appears before "{last_name}" (line {last_line})'
            )
            continue
        last_name = name
        last_line = line_no
    return failures


def count_decisions_in_section(masked_lines):
    total = 0
    index = 0
    n = len(masked_lines)
    while index < n:
        line = masked_lines[index]
        heading_match = DECISIONS_HEADING_RE.match(line)
        label_match = None if heading_match else DECISIONS_LABEL_RE.match(line)
        if not heading_match and not label_match:
            index += 1
            continue
        level = len(heading_match.group(1)) if heading_match else None
        index += 1
        items = []
        while index < n:
            cur = masked_lines[index]
            next_heading = re.match(r"^\s*(#{1,6})\s+", cur)
            if next_heading:
                if level is None or len(next_heading.group(1)) <= level:
                    break
            elif level is None and SECTION_OPENER_RE.match(cur) and not DECISION_SUBFIELD_RE.match(cur):
                break
            item_match = LIST_ITEM_RE.match(cur)
            if item_match:
                indent = len(item_match.group(1).expandtabs(4))
                text = item_match.group(2).strip()
                items.append((indent, text))
            index += 1
        if items:
            min_indent = min(indent for indent, _ in items)
            top_items = [text for indent, text in items if indent == min_indent]
            for text in top_items:
                if EMPTY_ITEM_RE.match(text):
                    continue
                total += 1
    return total


def count_decisions(draft_text):
    body = strip_claims(draft_text)
    masked = mask_fences(body)
    question_count = sum(1 for line in masked if QUESTION_LINE_RE.match(line))
    if question_count > 0:
        return question_count
    explicit_count = sum(1 for line in masked if DECISION_LINE_RE.match(line))
    if explicit_count > 0:
        return explicit_count
    return count_decisions_in_section(masked)


def run_checks(draft_text, checks):
    failures = []
    for rule in checks:
        kind = rule["kind"]
        if kind == "words":
            words = count_words(draft_text)
            if words > rule["limit"]:
                failures.append(f"words: {words} exceeds cap of {rule['limit']}")
        elif kind == "sections":
            failures.extend(check_sections(draft_text, rule["sections"]))
        elif kind == "decisions":
            decisions = count_decisions(draft_text)
            if decisions > rule["limit"]:
                failures.append(f"decisions: {decisions} exceeds cap of {rule['limit']}")
    return failures


def check_draft(draft_text, spec_texts=(), extra_checks=()):
    """Check draft_text against Check lines from spec_texts plus extra_checks."""
    checks = []
    problems = []
    for spec_text in spec_texts:
        parsed, spec_problems = parse_checks(spec_text)
        checks.extend(parsed)
        problems.extend(spec_problems)
    checks.extend(extra_checks)
    return problems + run_checks(draft_text, checks)


def read_text(path):
    try:
        return Path(path).read_text(encoding="utf-8")
    except OSError as error:
        print(f"output check: {error}", file=sys.stderr)
        raise SystemExit(2) from error


def main(argv=None):
    parser = argparse.ArgumentParser(prog="output_check.py")
    parser.add_argument("--draft", required=True, help="draft file to check")
    parser.add_argument(
        "--spec",
        action="append",
        default=[],
        help="skill or template file holding Check lines (repeatable)",
    )
    parser.add_argument("--max-words", type=int, help="word cap for the draft")
    parser.add_argument(
        "--sections",
        help="comma-separated section names required in order",
    )
    parser.add_argument(
        "--max-decisions",
        type=int,
        help="decision cap for the draft",
    )
    args = parser.parse_args(argv)

    extra_checks = []
    if args.max_words is not None:
        if args.max_words < 1:
            parser.error("--max-words must be at least 1")
        extra_checks.append({"kind": "words", "limit": args.max_words})
    if args.sections is not None:
        sections = parse_sections_list(args.sections)
        if sections is None:
            parser.error("--sections must list at least one non-empty section name")
        extra_checks.append({"kind": "sections", "sections": sections})
    if args.max_decisions is not None:
        if args.max_decisions < 0:
            parser.error("--max-decisions must be 0 or greater")
        extra_checks.append({"kind": "decisions", "limit": args.max_decisions})

    if not args.spec and not extra_checks:
        parser.error("pass --spec or at least one of --max-words, --sections, --max-decisions")

    draft_text = read_text(args.draft)
    spec_texts = [read_text(path) for path in args.spec]
    listed = check_draft(draft_text, spec_texts, extra_checks)
    for line in listed:
        print(line)
    return 1 if listed else 0


if __name__ == "__main__":
    sys.exit(main())
