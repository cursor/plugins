# Skill rules

This folder is the format for a person's own skill rules. It ships the format and an empty template. It does not ship anyone's rules.

Copy [template.json](template.json) to the computer the bots share, then fill it in. The spec check reads that copy only when the check is given that file, as the [spec check reference](../spec-check/README.md#check-a-draft) says.

The file is a JSON object with two lists, terms and sections, and a words pointer. Leave a list empty when you have none.

The voice skill is the only list of the person's words. Words to use and Words to avoid live there. A Words to use row gives the preferred term, the terms to avoid, and a one-line meaning. A Words to avoid row uses the columns in the [writing voice template](../../../set-my-writing-voice/references/template.md). A check that flags an avoided term reads the voice skill.

## Terms

A term is a skill-structure pattern. It flags a shape in a skill, not a word the person wants said or avoided. Each term has:

- id, a short name, unique in the file.
- pattern, a regular expression.
- flags, optional. Use `i` to match any case. Leave it out to match the case in the pattern.
- reason, the line the check prints, so the fix is clear.
- marker, optional, a short lowercase name. The check skips a line when that line or the next line has `<!-- <marker>: reason -->` and the reason is not empty. A marker with no reason does not count. The marker allows only that term.

```json
{
  "id": "sample-shape",
  "pattern": "\\bplaceholder\\b",
  "flags": "i",
  "reason": "Replace a placeholder before the skill is saved.",
  "marker": "rules-ok"
}
```

## Sections

A section is a heading the skill must have, with text under it. Each section has:

- id, a short name, unique in the file.
- heading, the heading line, such as `## Sample section`.
- types, optional. A list of `workflow skill`, `utility skill`, or `standard skill`. Leave it out to require the section on every skill. A heading inside a code fence does not count, and an empty section does not count.
- reason, the line the check prints.

```json
{
  "id": "sample-section",
  "heading": "## Sample section",
  "types": ["workflow skill"],
  "reason": "A workflow skill includes this section, and the section is not empty."
}
```

## Words

`words` is the string `voice skill`. It points at the person's writing voice skill. It is not a list. Banned and preferred words are rows in that skill.
