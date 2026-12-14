#!/usr/bin/env python3
"""Format the canonical Checked stamp line using the machine clock.

Single home for the Checked stamp format and home-zone timestamping so
models never hand-write timestamps or time-zone conversions.

    python3 stamp.py \\
      --checker "fresh checker" \\
      --source "https://crm.example.invalid/deals/1" \\
      --as-of "2026-12-09" \\
      --result "/workspace/records/check-1.md" \\
      --tz "America/New_York" \\
      [--row "row-42"]

Prints one canonical Checked line. Exits 0 on success and 2 on invalid input.
"""

import argparse
import datetime
import re
import sys
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

ISO_DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
RUNS_FOLDER_RE = re.compile(r"(?:^|/)runs(?:/|$)", re.IGNORECASE)


def _require_non_blank(name, value):
    if value is None or not str(value).strip():
        raise ValueError(f"--{name} must not be blank")
    text = str(value).strip()
    if "\n" in text or "\r" in text:
        raise ValueError(f"--{name} must be a single line")
    return text


def _validate_as_of(value):
    text = _require_non_blank("as-of", value)
    if not ISO_DATE_RE.match(text):
        raise ValueError(f"--as-of must be YYYY-MM-DD, got {text!r}")
    try:
        datetime.date.fromisoformat(text)
    except ValueError as error:
        raise ValueError(f"--as-of is not a valid calendar date: {text!r}") from error
    return text


def _validate_result(value):
    text = _require_non_blank("result", value)
    normalized = text.replace("\\", "/")
    if RUNS_FOLDER_RE.search(normalized):
        raise ValueError(f"--result must not point inside a /runs/ folder: {text!r}")
    return text


def _load_zone(value):
    text = _require_non_blank("tz", value)
    if text.startswith("/") or ".." in text.split("/"):
        raise ValueError(f"--tz must be an IANA time zone name: {text!r}")
    try:
        return ZoneInfo(text)
    except (ZoneInfoNotFoundError, KeyError, ValueError) as error:
        raise ValueError(f"unknown IANA time zone: {text!r}") from error


def format_stamp(checker, source, as_of, result, tz, row=None, now=None):
    """Return one canonical Checked stamp line.

    `now` is a test-only parameter for deterministic unit tests and is never
    exposed on the CLI.
    """
    checker_clean = _require_non_blank("checker", checker)
    source_clean = _require_non_blank("source", source)
    as_of_clean = _validate_as_of(as_of)
    result_clean = _validate_result(result)
    zone = _load_zone(tz)

    row_clean = None
    if row is not None:
        row_clean = _require_non_blank("row", row)

    if now is None:
        local_now = datetime.datetime.now(zone)
    elif now.tzinfo is None:
        local_now = now.replace(tzinfo=datetime.timezone.utc).astimezone(zone)
    else:
        local_now = now.astimezone(zone)

    tz_label = local_now.tzname() or local_now.strftime("%z")
    stamp_time = local_now.strftime("%Y-%m-%d %H:%M") + f" {tz_label}"
    as_of_part = f"as of {as_of_clean}, row {row_clean}" if row_clean else f"as of {as_of_clean}"
    return f"Checked: {checker_clean} {stamp_time} against {source_clean} ({as_of_part}); result {result_clean}"


def main(argv=None):
    parser = argparse.ArgumentParser(prog="stamp.py")
    parser.add_argument("--checker", required=True, help="who ran the check")
    parser.add_argument("--source", required=True, help="source link checked against")
    parser.add_argument("--as-of", required=True, dest="as_of", help="source date as YYYY-MM-DD")
    parser.add_argument("--result", required=True, help="path to the saved check result file")
    parser.add_argument("--tz", required=True, help="IANA home time zone, e.g. America/New_York")
    parser.add_argument("--row", default=None, help="optional row id for single-row lookups")
    args = parser.parse_args(argv)
    try:
        line = format_stamp(
            checker=args.checker,
            source=args.source,
            as_of=args.as_of,
            result=args.result,
            tz=args.tz,
            row=args.row,
        )
    except ValueError as error:
        print(f"stamp: {error}", file=sys.stderr)
        return 2
    print(line)
    return 0


if __name__ == "__main__":
    sys.exit(main())
