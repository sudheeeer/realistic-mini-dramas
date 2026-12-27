#!/usr/bin/env python3
"""Regenerate playbook/part-*.md from PLAYBOOK.md.

Maintenance helper only — the production agent never runs it. Usage:

    python3 tools/split_playbook.py

The four parts hold exactly the same text as PLAYBOOK.md, split before
Sections 3, 5 and 7, each with a short navigation header.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "sudheeeer/realistic-mini-dramas"
RAW = f"https://raw.githubusercontent.com/{REPO}/main/playbook"
PARTS = [
    ("part-1-rules-intake-script.md", 0, "1 of 4", "Sections 0–2"),
    ("part-2-style-and-character.md", 3, "2 of 4", "Sections 3–4"),
    ("part-3-shots-and-prompts.md", 5, "3 of 4", "Sections 5–6"),
    ("part-4-edit-deliver-troubleshoot.md", 7, "4 of 4", "Sections 7–9"),
]
STARTS = ["## 0.", "## 3.", "## 5.", "## 7."]


def main() -> None:
    text = (ROOT / "PLAYBOOK.md").read_text(encoding="utf-8")
    if not text.rstrip().endswith("complete."):
        raise SystemExit("PLAYBOOK.md is truncated: its END OF PLAYBOOK line is missing.")
    marks = [0]
    for start in STARTS[1:]:
        idx = text.find("\n" + start)
        if idx < 0:
            raise SystemExit(f"PLAYBOOK.md: section heading not found: {start}")
        marks.append(idx + 1)
    marks.append(len(text))
    links = " · ".join(
        f"[{name.split('-')[1]}]({RAW}/{name})" for name, *_ in PARTS
    )
    out_dir = ROOT / "playbook"
    out_dir.mkdir(exist_ok=True)
    for i, (name, _sec, number, sections) in enumerate(PARTS):
        body = text[marks[i]:marks[i + 1]]
        if not body.endswith("\n"):
            body += "\n"
        header = (
            "<!-- Generated from PLAYBOOK.md by tools/split_playbook.py. Do not edit by hand. -->\n\n"
            f"# Playbook part {number} ({sections}): Realistic Mini Dramas\n\n"
            "This is one part of the full playbook. All four parts together equal PLAYBOOK.md. "
            f"Parts: {links}\n\n---\n\n"
        )
        (out_dir / name).write_text(header + body, encoding="utf-8")
        print(f"wrote playbook/{name} ({len(body.splitlines())} body lines)")


if __name__ == "__main__":
    main()
