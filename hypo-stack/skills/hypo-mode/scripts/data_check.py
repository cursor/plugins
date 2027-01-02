#!/usr/bin/env python3
"""Checks that catch silent data damage: rows lost between steps, join keys that don't match, and text or blanks in
columns that should hold numbers. Each check prints what it found and fails loudly.

Command line (CSV, or JSON / GeoJSON whose features carry properties):

  data_check.py rows BEFORE AFTER [--max-drop 0.05]                  BEFORE and AFTER are files or row counts
  data_check.py join LEFT RIGHT --key COL [--right-key COL] [--min-match 0.95]
  data_check.py numeric FILE --cols COL[,COL...]

Exit 1 when a check fails.

In a notebook, put this folder on sys.path and call the same checks. A failure raises CheckFailed, which stops the cell:

  from data_check import rows, join, numeric
  rows("dropna", len(raw), len(clean), max_drop=0.05)
  join(ports.to_dict("records"), countries.to_dict("records"), "country", right_key="NAME")
  numeric(ports.to_dict("records"), ["throughput"])
"""

import argparse
import csv
import json
import sys


class CheckFailed(AssertionError):
    pass


def read_rows(path):
    if path.lower().endswith((".json", ".geojson")):
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
        if isinstance(data, dict) and "features" in data:
            return [feat.get("properties") or {} for feat in data["features"]]
        return data
    with open(path, encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def rows(label, before, after, max_drop=0.0):
    """Fail when a step loses more than max_drop of its rows."""
    drop = (before - after) / before if before else 0.0
    print(f"rows {label}: {before} -> {after} ({after - before:+d})")
    if drop > max_drop:
        raise CheckFailed(f"{label} lost {before - after} of {before} rows ({drop:.1%}), more than {max_drop:.1%}")


def join(left, right, key, right_key=None, min_match=1.0, show=10):
    """Fail when fewer than min_match of the left rows find a match on the right. Lists the unmatched keys on both sides."""
    right_key = right_key or key
    left_keys = [r.get(key) for r in left]
    right_set = {r.get(right_key) for r in right}
    left_set = set(left_keys)
    missing = sorted({k for k in left_keys if k not in right_set}, key=str)
    matched = sum(k in right_set for k in left_keys) / len(left_keys) if left_keys else 1.0
    print(f"join {key} -> {right_key}: {matched:.1%} of {len(left_keys)} left rows match")
    if missing:
        print(f"  left keys with no match ({len(missing)}): {', '.join(map(str, missing[:show]))}")
        unused = sorted((k for k in right_set if k not in left_set), key=str)
        print(f"  right keys never used ({len(unused)}): {', '.join(map(str, unused[:show]))}")
    if matched < min_match:
        raise CheckFailed(f"join on {key} matched {matched:.1%}, less than {min_match:.1%}")


def numeric(records, columns, show=5):
    """Fail when a column meant to hold numbers holds blanks or text."""
    bad = False
    for col in columns:
        blank, text = 0, {}
        for r in records:
            v = r.get(col)
            if v is None or (isinstance(v, float) and v != v):
                blank += 1
            elif isinstance(v, (int, float)):
                continue
            elif not str(v).strip():
                blank += 1
            else:
                try:
                    float(str(v).replace(",", ""))
                except ValueError:
                    text[str(v)] = text.get(str(v), 0) + 1
        print(f"numeric {col}: {len(records)} rows, {blank} blank, {sum(text.values())} text")
        if text:
            print(f"  text values: {', '.join(f'{v!r} x{n}' for v, n in list(text.items())[:show])}")
        bad = bad or blank > 0 or bool(text)
    if bad:
        raise CheckFailed(f"blanks or text in {', '.join(columns)}. Decide how to treat them before you compute.")


def count(arg):
    return int(arg) if arg.isdigit() else len(read_rows(arg))


def main(argv):
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("rows")
    p.add_argument("before")
    p.add_argument("after")
    p.add_argument("--max-drop", type=float, default=0.0)
    p = sub.add_parser("join")
    p.add_argument("left")
    p.add_argument("right")
    p.add_argument("--key", required=True)
    p.add_argument("--right-key")
    p.add_argument("--min-match", type=float, default=1.0)
    p = sub.add_parser("numeric")
    p.add_argument("file")
    p.add_argument("--cols", required=True)
    args = parser.parse_args(argv[1:])
    try:
        if args.cmd == "rows":
            rows(f"{args.before} -> {args.after}", count(args.before), count(args.after), args.max_drop)
        elif args.cmd == "join":
            join(read_rows(args.left), read_rows(args.right), args.key, args.right_key, args.min_match)
        else:
            numeric(read_rows(args.file), args.cols.split(","))
    except CheckFailed as e:
        print(f"FAIL {e}", file=sys.stderr)
        sys.exit(1)
    print("ok")


if __name__ == "__main__":
    main(sys.argv)
