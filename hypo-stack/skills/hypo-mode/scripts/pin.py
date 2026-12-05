#!/usr/bin/env python3
"""Pin the data files an analysis reads, so a rerun can prove it read the same bytes.

  pin.py add PINFILE PATH...   record sha256, size, and line count of each file. Re-adding a path replaces its entry.
  pin.py check PINFILE         exit 1 if a pinned file is missing or changed

PINFILE is JSON. Paths in it are relative to the PINFILE's folder.
"""

import hashlib
import json
import os
import sys


def fingerprint(path):
    digest, size, lines = hashlib.sha256(), 0, 0
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            digest.update(chunk)
            size += len(chunk)
            lines += chunk.count(b"\n")
    return {"sha256": digest.hexdigest(), "bytes": size, "lines": lines}


def load(pinfile):
    if not os.path.exists(pinfile):
        return {}
    with open(pinfile, encoding="utf-8") as f:
        return json.load(f)


def add(pinfile, paths):
    base = os.path.dirname(os.path.abspath(pinfile))
    pins = load(pinfile)
    for path in paths:
        key = os.path.relpath(os.path.abspath(path), base).replace(os.sep, "/")
        pins[key] = fingerprint(path)
        print(f"pinned {key}: {pins[key]['lines']} lines, {pins[key]['bytes']} bytes")
    tmp = f"{pinfile}.tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(dict(sorted(pins.items())), f, indent=2)
        f.write("\n")
    os.replace(tmp, pinfile)


def check(pinfile):
    base = os.path.dirname(os.path.abspath(pinfile))
    pins = load(pinfile)
    if not pins:
        print(f"{pinfile} pins nothing", file=sys.stderr)
        sys.exit(1)
    bad = 0
    for key, want in pins.items():
        path = os.path.join(base, key)
        if not os.path.exists(path):
            print(f"MISSING {key}")
            bad += 1
            continue
        got = fingerprint(path)
        if got != want:
            print(f"CHANGED {key}: {want['lines']} -> {got['lines']} lines, {want['bytes']} -> {got['bytes']} bytes")
            bad += 1
    print(f"{len(pins) - bad} of {len(pins)} pins match")
    sys.exit(1 if bad else 0)


def main(argv):
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    if len(argv) >= 4 and argv[1] == "add":
        add(argv[2], argv[3:])
    elif len(argv) == 3 and argv[1] == "check":
        check(argv[2])
    else:
        print(__doc__, file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main(sys.argv)
