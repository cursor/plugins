---
name: kling-ai-generate-audio
description: Write Kling AI / 可灵 audio prompts for speech, dialogue, sound effects, ambience, and music, prepare fast or professional Audio 1.0 settings and voice bindings for approval, and submit authorized text-to-audio, professional audio-edit, or on-demand MP3/WAV stem download requests in Cursor.
license: MIT
---

# Kling AI audio generation and editing

For existing task status or downloads, go directly to the relevant steps below. For a new creative objective, including prompt-only requests, follow [official workflow routing](../kling-ai/references/workflow-routing.md) before applying the creative rules below. If an official Skill is already active or is selected, stop using this Skill and its references for that objective; follow the official package instead. If the catalog is absent or unmatched, continue with the bundled workflow unless the user explicitly required an official Skill. A catalog/read failure does not permit fallback.

If routing selects or retains `direct`, stop here and use the routing reference's direct execution path. None of the prompt guidance, workflow steps, mode preferences, or quality defaults below apply. Continue an existing `bundled` route without rediscovering the catalog.

Deliver the user's current step. Use the execution workflow only when preparing or submitting generation or editing. The [core Kling Skill](../kling-ai/SKILL.md) owns OAuth, billing, task identity, voice-library operations, and result handling.

## Choose the current step

- **Audio prompt or script only:** use [audio prompting and modes](references/audio-prompting-and-modes.md) to write or refine speech, dialogue, sound-effect, ambience, or music prompts. Deliver the requested text. Leave out account queries, uploads, unsolicited submission settings, and invitations to generate.
- **Final settings for approval:** discover compatible audio capabilities and resolve any requested voices or source work, present a complete proposal, and wait for approval.
- **Authorized generation or edit:** run the workflow below and honor approval already given for those settings.
- **On-demand MP3 / WAV or stem ZIP download:** query the completed task's latest `workRef` and `audioDownload.formats`, then call `query_tasks` once per requested format with `download: {workRef, format}`. Never submit a new generation to download an existing result.
- **Continue after recharging:** follow the [resume workflow](../kling-ai/references/tool-workflows.md#resuming-after-a-credit-pause) first. Preserve the tool, model, mode, count, prompt, source work, and voice bindings.
- **Existing task:** follow the core status workflow and query the known `generationId` once.

When preparing generation or editing with a missing required input — such as an unrecorded voice sample for a new personal voice or an unspecified source work for `audio_edit` — ask only for that missing item and explain its role before discovery or upload.

For personal or official voice discovery, creation, renaming, deletion, or local media uploads, read the core [asset workflows](../kling-ai/references/asset-workflows.md).

## Workflow

1. **Capture the request.** Record whether the user wants new audio (`text_to_audio`) or edits to an existing professional work (`audio_edit`), along with speech/dialogue lines, sound/ambience/music layers, fast vs professional mode, output count, reference voices, and any requested download format (`MP3` or `WAV`). Clarify only unresolved choices that materially change the result or edit eligibility. Create or reuse the UUIDv7 `taskTraceId` under the core Skill.
2. **Discover candidates.** Follow [capability discovery](../kling-ai/references/capability-discovery.md). Query `who_am_i` for `text_to_audio` or `audio_edit` (when discovered in `tools/list`) and confirm that the account returns a compatible model such as `kling-audio-v1_0` with the needed arguments and `VOICE_ID`-capable input slots.
3. **Resolve voices or the source work.**
   - If the user wants specific or browsable voices, use `voice_list` (personal `userVoices` and official `ttsVoices`). To create a new personal voice from user-supplied audio or video, follow [voice library workflows](../kling-ai/references/asset-workflows.md#voice-library-and-personal-voices) (`file_upload` when local, then `voice_create`). Do not pass raw media URLs directly to `text_to_audio` or `audio_edit` slots that accept only `VOICE_ID`.
   - For `audio_edit`, verify through `query_tasks` that the selected completed audio work has `canEdit=true` and take its latest `workRef` for `source_work`. Fast-mode audio (`canEdit=false`) cannot be edited; explain that professional mode (`mode=pro`) is required for editable works rather than submitting a doomed edit.
4. **Choose mode and bind slots.** Read the selected tool's complete `inputSchema`, [model parameters](../kling-ai/references/model-parameters.md), and [audio prompting and modes](references/audio-prompting-and-modes.md):
   - **`text_to_audio`:** default `mode=fast` accepts 0–3 reference voices (`audio_1`..`audio_3`) and delivers a single full-mix file; `mode=pro` accepts 0–10 reference voices (`audio_1`..`audio_10`), delivers a four-track stem ZIP (`mix`, `voice`, `sfx`, `music`), and produces works eligible for `audio_edit`. Recommend `pro` when the user needs >3 voices, separated stems, or follow-up editing. Number supplied voices consecutively from `audio_1` and bind them in the prompt with `<<<audio_N>>>`.
   - **`audio_edit`:** pass `source_work` in `arguments[]` (the source occupies `audio_1`; reference it as `<<<audio_1>>>` when needed). Number newly added voices consecutively from `voice_2` through `voice_11` with `{name: "voice_N", inputType: "VOICE_ID", voiceId}` and bind them in the prompt with `<<<voice_N>>>`.
   - Keep user-supplied spoken lines verbatim unless edits were requested, and verify weighted prompt length against `maxWeightedLength` when declared.
5. **Present final settings for approval.** Before any credit-consuming submission without prior approval for these exact settings, summarize the tool (`text_to_audio` or `audio_edit`), canonical model ID, mode (`fast` or `pro`), count, prompt, source work (for edits), and each bound voice (`slot` → voice name and ID). Wait for explicit user confirmation.
6. **Check balance and submit once.** Follow the [generation workflow](../kling-ai/references/tool-workflows.md#generation): call `query_membership_and_credits` immediately before calling `text_to_audio` or `audio_edit` once. Never retry automatically.
7. **Deliver playback and downloads.** Let a rendered MCP App (`ui://kling/work-viewer.html`) own live status refresh and interactive stem/format downloads. Without a rendered App, poll `query_tasks` under the core rules, report available full-mix links (`audio_mp3` / `audio_wav`), `durationMs`, `canEdit`, and `audioDownload` (`kind` and `formats`), and execute `query_tasks` with `download: {workRef, format}` one format at a time when the user requests a specific `MP3` or `WAV` file or four-track ZIP.
