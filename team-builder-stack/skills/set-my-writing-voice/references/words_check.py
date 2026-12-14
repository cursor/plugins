#!/usr/bin/env python3
"""Flag avoided terms from the voice skill.

Words to use and Words to avoid are the person's list. A Words to use row
gives the preferred term, the terms to avoid, and a one-line meaning. A
Words to avoid row uses the columns in the writing voice template. An empty
row adds nothing. An empty list flags nothing. Once the list has entries, a
draft that uses an avoided term is flagged. Those tables are not a use.
This check does not read a second copy.

    python3 words_check.py --voice VOICE --draft DRAFT
    python3 words_check.py VOICE

With one file, the tables are in that file, and the check skips those
sections. With two files, the tables are in the voice file and the draft is
scanned in full. Prints one line per use. Exits 0 when nothing is flagged,
and 1 when a use is flagged.
"""

import argparse
import re
import sys
from pathlib import Path

HEADINGS = ("## Words to use", "## Words to avoid")
USE_COLUMNS = ["preferred term", "terms to avoid", "meaning"]
AVOID_COLUMNS = ["word or phrase", "what to use instead", "reason"]
SLOT = re.compile(r"^<[^>]+>$")
SEPARATOR = re.compile(r"^:?-{3,}:?$")


def straighten(text):
    return (
        text.replace("\u2018", "'")
        .replace("\u2019", "'")
        .replace("\u201c", '"')
        .replace("\u201d", '"')
    )


def table_cells(line):
    trimmed = line.strip()
    if not trimmed.startswith("|") or not trimmed.endswith("|") or trimmed.count("|") < 2:
        return None
    return [cell.strip() for cell in trimmed[1:-1].split("|")]


def is_separator(cells):
    return bool(cells) and all(SEPARATOR.match(cell) for cell in cells)


def is_slot(cell):
    return bool(SLOT.match(cell.strip()))


def avoid_terms(cell):
    """Terms in one cell, split on commas. A slot or a blank is not an entry."""
    if is_slot(cell):
        return []
    found = []
    for part in cell.split(","):
        term = part.strip().strip("\"'`").strip()
        if is_slot(term) or len(term) < 2 or not re.search(r"\w", term):
            continue
        found.append(term)
    return found


def section_span(text, heading):
    """Line range of a heading's section, end exclusive. None when absent."""
    lines = text.splitlines()
    start = next((index for index, line in enumerate(lines) if line.strip() == heading), None)
    if start is None:
        return None
    end = len(lines)
    for index in range(start + 1, len(lines)):
        if lines[index].startswith("## "):
            end = index
            break
    return start, end


def section_body(text, heading):
    span = section_span(text, heading)
    if span is None:
        return None
    start, end = span
    return "\n".join(text.splitlines()[start + 1 : end])


def sentence(text):
    text = text.strip()
    if not text:
        return ""
    if text[-1] not in ".!?":
        text += "."
    return " " + text


def term_pattern(term):
    parts = [re.escape(part) for part in term.split()]
    return re.compile(r"(?<!\w)" + r"\s+".join(parts) + r"(?!\w)", re.IGNORECASE)


def expected_columns(heading):
    """The header this section must use, and the line a wrong header prints."""
    if heading == "## Words to use":
        return USE_COLUMNS, "Preferred term, Terms to avoid, and Meaning"
    if heading == "## Words to avoid":
        return AVOID_COLUMNS, "Word or phrase, What to use instead, and Reason"
    return None, ""


def rows_in(body, heading):
    """Entries and problems for one section body. No table is an empty list."""
    rows = body.splitlines()
    header_at = next((index for index, line in enumerate(rows) if table_cells(line)), None)
    if header_at is None:
        return [], []
    expected, label = expected_columns(heading)
    header = [cell.lower() for cell in table_cells(rows[header_at])]
    if expected is None or header != expected:
        name = heading.lstrip("#").strip()
        return [], [f"{name} columns must be {label}"]
    avoid_at = 0 if heading == "## Words to avoid" else 1
    preferred_at = 1 if avoid_at == 0 else 0
    entries = []
    for line in rows[header_at + 1 :]:
        cells = table_cells(line)
        if cells is None:
            break
        if is_separator(cells) or len(cells) < 3:
            continue
        preferred = "" if is_slot(cells[preferred_at]) else cells[preferred_at].strip()
        meaning = "" if is_slot(cells[2]) else cells[2].strip()
        for term in avoid_terms(cells[avoid_at]):
            entries.append({"avoid": term, "preferred": preferred, "meaning": meaning})
    return entries, []


def load_terms(text):
    """(entries, problems). Missing sections, or tables with no filled rows, are an empty list."""
    text = straighten(text)
    entries, problems = [], []
    for heading in HEADINGS:
        body = section_body(text, heading)
        if body is None:
            continue
        found, trouble = rows_in(body, heading)
        entries.extend(found)
        problems.extend(trouble)
    return entries, problems


def format_flag(line_no, used, entry):
    say = f' Say "{entry["preferred"]}".' if entry["preferred"] else ""
    return f'line {line_no} uses "{used}".{say}{sentence(entry["meaning"])}'


def in_span(index, skip):
    if not skip:
        return False
    return any(start <= index < end for start, end in skip)


def flags(draft, entries, skip=None):
    """One line per use. An empty entry list flags nothing."""
    if not entries:
        return []
    lines = straighten(draft).splitlines()
    compiled = [(entry, term_pattern(entry["avoid"])) for entry in entries]
    found = []
    seen = set()
    for index, line in enumerate(lines):
        if in_span(index, skip):
            continue
        for entry, pattern in compiled:
            for match in pattern.finditer(line):
                key = (index, match.start(), entry["avoid"].casefold(), entry["preferred"].casefold())
                if key in seen:
                    continue
                seen.add(key)
                found.append(format_flag(index + 1, match.group(0), entry))
    return found


def flag_draft(voice, draft):
    """Flags in a draft, using the list in the voice text."""
    entries, problems = load_terms(voice)
    return problems + flags(draft, entries)


def flag_file(text):
    """Flags in one file. Words to use and Words to avoid are the list, and they are not scanned."""
    text = straighten(text)
    entries, problems = load_terms(text)
    spans = []
    for heading in HEADINGS:
        span = section_span(text, heading)
        if span:
            spans.append(span)
    return problems + flags(text, entries, skip=spans)


def read_text(path):
    try:
        return Path(path).read_text(encoding="utf-8")
    except OSError as error:
        print(f"words check: {error}", file=sys.stderr)
        raise SystemExit(2) from error


def main(argv=None):
    parser = argparse.ArgumentParser(prog="words_check.py")
    parser.add_argument("path", nargs="?")
    parser.add_argument("--voice")
    parser.add_argument("--draft")
    args = parser.parse_args(argv)
    if args.path and (args.voice or args.draft):
        parser.error("pass a file or --voice, not both")
    if args.voice and not args.draft:
        parser.error("--voice needs --draft")
    if args.draft and not args.voice:
        parser.error("--draft needs --voice")
    if args.path:
        listed = flag_file(read_text(args.path))
    elif args.voice:
        listed = flag_draft(read_text(args.voice), read_text(args.draft))
    else:
        parser.error("pass a file or --voice and --draft")
    for line in listed:
        print(line)
    return 1 if listed else 0


if __name__ == "__main__":
    sys.exit(main())
