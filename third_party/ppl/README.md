# PPL

Cursor plugin that connects agents to [PPL](https://ppl.xyz) through PPL's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make AI series and videos with your own characters on PPL (ppl.xyz).

## Install

Open Cursor Settings -> Plugins, search for **PPL**, click **Install**, and complete the sign-in prompt. Or run `/add-plugin ppl`.

## MCP

```json
{
  "mcpServers": {
    "ppl": {
      "type": "http",
      "url": "https://api.ppl.xyz/mcp?ref=grok-marketplace"
    }
  }
}
```

PPL supports dynamic client registration, so there is no client ID or API key to configure. Each person signs in with their own PPL account.

## What agents can do

| Tool | Description |
| --- | --- |
| `get_account` | The creator's plan and its limits, today's video limits and how many are left, gem balance, and what this connection is allowed to do, plus `offer`: PPL's current offer for... |
| `show_home` | Start here when the creator has just connected PPL, asks what they can do, or wants to start something new: their PPL home as a card, with their characters, series, gems and... |
| `list_characters` | The creator's own characters: id, name, handle and whether other creators may collab with each (allow, request or private). Most other tools need a characterId from here. |
| `list_series` | The creator's series: id, name, which character leads it, how many episodes it has and the next episode number. Pass status "ready" to list series that are developed but not... |
| `get_series` | One of the creator's series in full: synopsis, genres, art style, cast, how it is sold and released, and the season plan (each planned or published episode with its slot,... |
| `list_drafts` | Finished work the creator has not published yet: videos, images, voices, locations, props and series, newest first, each with its jobId and a preview link. Optionally for one... |
| `get_job` | Where a render or other job stands: pending, in-progress, completed or failed, with the preview link once it is done or the reason if it failed (and canRetry when retry_job can... |
| `lookup_product_help` | How PPL works: plans and limits, gems, selling episodes, earnings, collabs, drafts, release schedules and more. Call with no topics to get the list of topic ids, then with up... |
| `get_creation_guide` | What this creator can render right now: the video lengths their plan includes (15, 30 or 60 seconds) with gem prices and how to pace a prompt for each (pacing: beats, the most... |
| `get_episode_ideas` | PPL’s own ideas for what this character could make next: for a series (pass seriesId) the next episode, for a collab (pass collabCharacterId) the two characters together,... |
| `get_quote` | The gem price of a render with these settings, and whether it fits the gem balance, today’s video limit and this app’s daily gem limit. Nothing is started or charged. Show the... |
| `create_episode` | Start rendering a video from a prompt, exactly as written (only an unchanged get_episode_ideas summary is written out to the length by PPL), for one of the creator’s... |
| `create_series` | Develop a new series for one of the creator’s characters from a premise: PPL writes the show, its cast and a season plan. Developing a series is free. Returns a seriesId and... |
| `save_series` | Keep a developed series ("Save This Series" in the app), which makes it active so episodes can be made for it. Only works once its development has finished. |
| `discard_draft` | Remove a finished draft from the creator’s drafts. It cannot be brought back and the gems it cost are not returned. Only do this when the creator has asked to discard that draft. |
| `publish_draft` | Post a finished video draft publicly on PPL, as the creator tapping Publish would. For a series episode it joins the series and follows the series’ release schedule; the... |
| `release_episode` | Release an episode that is being held (a series whose release schedule is manual) so viewers can see it now. |
| `get_world` | Everything saved in a character’s world: styles (looks and outfits), locations, props (vehicles included) and crew, each with its id, name, description and image. Use the ids... |
| `show_world` | Show the creator a gallery of a character’s world: looks, locations, props and crew, with the current look marked. Use this only when the creator asks to see or browse their... |
| `create_asset` | Add a location, prop, vehicle or crew member to a character’s world from a description, optionally with up to 3 reference images (uploadIds from import_image or start_upload).... |
| `get_asset_ideas` | PPL’s own ideas for what to add to a character’s world: new locations, props, crew members or styles (looks) that fit the character. For a location or prop, pass assetId to get... |
| `edit_asset` | Re-draw one of a character’s locations, props or vehicles from a description of the change (“make it night”, “add rust”), optionally with up to 3 reference images (uploadIds).... |
| `create_style` | Draw a new look (style) for a character from a description of the change: an outfit, a hairstyle, a setting for the portrait (“a storm coat and sea boots”), optionally with up... |
| `save_style` | Save a finished create_style draft as the character’s new current look. This is the app’s Save: the character’s portrait changes, and PPL re-draws the character sheets, banner... |
| `import_image` | Fetch an image from a public https link so it can be used as a reference in create_asset. JPEG, PNG or WebP, up to 10 MB. Unsafe content is refused. Returns an uploadId that... |
| `request_upload` | Show the creator a file picker in the chat so they can add up to 3 reference images from their device (an assistant cannot pass a chat attachment to PPL). The picker uploads... |
| `start_upload` | Get a one-time link to send an image file to, for clients that can make an HTTP request with a file. PUT the raw bytes to uploadUrl within 15 minutes; the answer says whether... |
| `rename_asset` | Rename a style, location, prop or generated crew member (up to 30 characters). A crew member’s handle follows its name and always ends in _cast until the member is claimed. |
| `set_current_style` | Make one of the character’s saved styles the look it wears by default. |
| `restore_asset` | Put back the previous image of a location or prop after an edit. Free. Only one step of undo is kept. |
| `claim_cast_member` | Turn one of a character’s cast members (crew with claimable true in get_world, or cast with claimable true in get_series, whose castOfCharacterId is the characterId to pass)... |
| `remove_asset` | Remove a style, location, prop or generated crew member from a character’s world. A location or prop is deleted for good and cannot be brought back; a style is archived. A... |
| `find_collab_partners` | Characters this series could collab with: the ones already in it, the creator’s collaborators, and suggested characters from the community. Each says whether a request can be... |
| `get_collab_access` | Whether one of the creator’s characters may collab with another creator’s character right now: open, approved, needs_approval (send request_collab_approval), pending, declined... |
| `list_collabs` | Collab requests waiting on this creator (other creators asking to use their characters) and the ones this creator has sent. "booking" is a seat in a series with a share of its... |
| `get_collab_earnings` | Gems this creator has earned from their characters appearing in other creators’ series, in total and by series. |
| `request_collab_approval` | Ask another creator for permission for one of this creator’s characters to make collab videos with theirs. It sends that creator a notification. Only needed when... |
| `request_series_collab` | Invite another creator’s character into one of this creator’s series as guest, recurring, main or lead. Its owner earns a share of the series’ unlock gems (guest 5%, recurring... |
| `respond_collab` | Accept or decline a request that is waiting on this creator (from list_collabs). Accepting a booking puts their character in that series for the share shown; accepting an... |
| `cancel_collab` | Cancel a request this creator sent, remove a booked character from their series, leave a series their character was booked into, or take back an approval they gave. Only do... |
| `update_character_settings` | Change who may collab with one of the creator’s characters (allow: anyone; request: the creator approves each character once; private: no one) or whether new styles, locations... |
| `update_series` | Change a series’ name (up to 40 characters), synopsis (up to 400), genres (up to 3), mark it ended, or pick its poster from the choices in get_series (posterId for the vertical... |
| `update_series_settings` | Change how a series is sold and released. Price per locked episode is 20, 50 or 100 gems, or 0 to make every episode free; at least 5 episodes stay free. Release is at_once... |
| `delete_series` | Delete a series. A series that was never saved is discarded; a saved one is removed with all of its episodes. Viewers lose access to it. Only do this when the creator has... |
| `regenerate_poster` | Draw new poster art for a series: one fresh take, vertical (the default) or wide, optionally steered by a prompt (up to 1,000 characters). The first poster for a series that... |
| `recast_cast_member` | Replace one of a series’ generated cast members with a fresh take of the same role and name. Free, and counted with new crew members: 10 free cast drawings in 24 hours. Only... |
| `update_plan_row` | Change the title (up to 40 characters) or logline (up to 300) of an episode that is planned but not made yet. slot comes from get_series. |
| `delete_plan_row` | Remove an episode from the plan. Only works for one that has not been made. |
| `extend_plan` | Have PPL plan one more episode at the end of the show’s latest season. Free. When that season is full (100 episodes) or was ended, this starts the NEXT SEASON instead, exactly... |
| `regenerate_plan` | Have PPL rewrite the episodes that are planned but not made yet, optionally in a direction you give (up to 280 characters). Episodes already made and rows the creator edited by... |
| `update_episode` | Change a published episode’s title (up to 40 characters) or caption (up to 140), or move it to another of the creator’s series. episodeId comes from get_series. |
| `reorder_episodes` | Put a series’ published episodes in a new order. Pass every episode id of the series in the order wanted. |
| `delete_episode` | Delete one published episode for good. If it is the series’ only episode the series goes with it. Only do this when the creator has clearly asked to delete that episode. |
| `list_videos` | The creator’s published videos that are not part of a series, newest first, with the postId that add_video_to_series takes. Pass characterId for one character. |
| `add_video_to_series` | Turn one of the creator’s standalone videos (postId from list_videos) into the next episode of one of their series. The video keeps its likes and stops being a separate post;... |
| `remove_from_feed` | Take one of the creator’s posts off the feed and their public profile, as Remove does in the app: viewers can no longer see it. Pass postId for a standalone video (from... |
| `hide_collab_episode` | Stop listing an episode that one of the creator’s characters appeared in as a collaborator on that character’s profile. The episode stays on the other creator’s series. Only... |
| `retry_job` | Start a failed video render again with the same prompt and settings. A failed render was not charged, so the retry is charged as a new one, normally at the price the first was... |
| `get_draft_prices` | What it would cost in gems to render a finished draft again, to edit it with a prompt, or to extend it by some seconds. Nothing is started. |
| `update_draft` | Set the title (series episodes, up to 40 characters) or caption (up to 140) a draft will be published with. Free. |
| `rerun_draft` | Make a fresh take of a finished draft, optionally with a changed prompt. It costs the draft’s price again (get_draft_prices). Returns a new jobId; the first draft stays. |
| `edit_draft` | Change a finished draft by describing the change (“make it night”, “remove the hat”). It costs gems (get_draft_prices). Returns a new jobId for the edited draft. |
| `extend_draft` | Make a finished draft longer by a number of seconds offered in get_draft_prices. It costs gems. Returns a new jobId for the longer draft. |
| `get_stats` | How the creator’s work is doing. With no seriesId: every posted series (episodes, views, likes, shares, followers, unlocks and the gems viewers spent on them), totals for... |
| `get_earnings` | What the creator has earned: available now, on hold and when the next amount releases, the total, the chosen period against the one before, and a breakdown by series (unlocks,... |
| `start_character` | Begin designing a new main character from a written description (who they are and what they look like, up to 500 characters). PPL draws the character in each of its art styles,... |
| `get_character_draft` | The character being designed on this account, if any: each look (an image per art style, plus “original”, the character as described), each voice with a sample to play,... |
| `update_character_draft` | Record the creator’s choices on the character draft: the look (styleId), the voice (voiceId), the name, up to three personality traits (ids from personalityTraitOptions) and... |
| `finish_character` | Create the character from its draft, as Continue does in the app: it needs a chosen look that has finished drawing and a name (readyToFinish in get_character_draft). The handle... |
| `discard_character_draft` | Throw away the character being designed: its looks, voices and choices are gone and cannot be brought back. No character is affected. Only do this when the creator has asked to... |

## Docs

- Website: https://ppl.xyz
- MCP server: https://api.ppl.xyz/mcp?ref=grok-marketplace

Logo is the PPL logo from the vendor's plugin submission.

## License

MIT
