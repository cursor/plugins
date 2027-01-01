# GenMagic

Cursor plugin that connects agents to [GenMagic](https://genmagic.co) through GenMagic's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Make AI videos, images, music and speech in chat: one by one, in priced batches, or on a schedule with a routine. Seedance 2.6, Veo 3.1, Kling 4.5, Wan 3.0, Muse Video 2, Nano Banana 3, FLUX 3.1 and 450+ models on one pay-as-you-go account.

## Install

Open Cursor Settings -> Plugins, search for **GenMagic**, and click **Install**. Or run:

```
/add-plugin genmagic
```

## MCP

```json
{
  "mcpServers": {
    "genmagic": {
      "type": "http",
      "url": "https://genmagic.co/api/mcp"
    }
  }
}
```

GenMagic supports dynamic client registration (OAuth 2.1), so there is no client ID or API key to configure. Read-only discovery and estimation tools work publicly, and each person signs in with their own GenMagic account for generation tools.

## What agents can do

| Tool | Description |
| --- | --- |
| `list_models` | List the AI models GenMagic runs, newest first, with each one's id, price and key details (context window and capabilities for text, voices for speech, resolutions, clip lengths and sound for video). Pass a model's id as 'model' to generate_text, generate_image, generate_speech, generate_music or create_video. Filter by category and search; the model marked default is the one that runs when no model is named (for generate_text, when no type is given either). Needs no API key and costs nothing. |
| `list_use_cases` | List GenMagic's production video jobs and use cases (/use-cases/*), competitor switchers (/vs/*), most-requested model APIs (/models/*), developer integration guides (/integrations/*), developer model switchers (/compare/*), commercial visual generators (/generators/*) and AI video subscription alternatives (/alternatives/*) with verified served model IDs, starter prompts, and interactive cost calculator URLs. Needs no API key and costs nothing. |
| `estimate_agency_budget` | Compare 1 GenMagic API key (using live verified non-Kling video catalog prices) against paying 4+ separate studio subscriptions across team seats. Returns blended per-clip, monthly, and annual costs, projected annual savings, the best-fit monthly plan (Pro $18/mo, Studio $49/mo, Team $149/mo with up to 12% free credit, optional annual saving 2 months, or prepaid $50-$1,000 API volume packs), a copy-ready CFO approval memo, and the interactive planner URL (/tools/agency-batch-budget-planner). Needs no API key and costs nothing. |
| `estimate_prompt_credits` | Zero-cost, keyless prompt-to-storyboard and live credit-pack estimator on GenMagic. Pick aspect ratio (9:16, 16:9, 1:1), clip seconds, monthly volume, and archetype to return a 3-beat storyboard, copy-paste structured prompt, runnable POST /api/v1/videos JSON payload, exact live credit burn across verified served video models (Veo 3.1, Wan 3.0, Seedance 2.5, Runway Gen-4.5), and the best-value Monthly plan ($18/$49/$149/mo with up to 12% bonus credit) or non-expiring Stripe credit pack. |
| `estimate_ad_batch_roi` | Zero-cost, keyless 45-second ROI calculator on GenMagic comparing verified live batch video production cost (including a 25% retake buffer) against traditional video shoots and creator retainers. Returns monthly/annual savings, ROI multiple, executive CFO brief, and recommended Monthly plan ($18/$49/$149/mo with up to 12% bonus credit) or non-expiring Stripe credit pack. |
| `plan_storyboard_scene_costs` | Zero-cost, keyless 45-second storyboard scene cost planner on GenMagic. Pick ad length (15, 30, or 60 seconds), scene count (3-12), aspect ratio (9:16 or 16:9), monthly spot volume, and a live served video model to return a scene-by-scene shot list with 1-click /app launch links, exact credit burn, cheapest non-expiring Stripe pack, and Monthly Pro/Studio/Team ($18/$49/$149/mo) fit. |
| `estimate_api_batch_cost` | Zero-cost, keyless 45-second monthly API batch cost estimator on GenMagic. Pass monthly video clip count, clip duration, resolution (720p, 1080p, 4k), audio flag, monthly image count, and verified live video/image model IDs to compute exact monthly & annual API spend, per-clip cost, recommended Monthly Pro/Studio/Team ($18/$49/$149/mo) or non-expiring Stripe Credit Pack ($50/$100/$250/$500/$1,000), and ready-to-run cURL snippets. |
| `make_launch_film` | For someone who built a website or an app and needs a launch video, demo video or promo video of it (for Product Hunt, Show HN, a landing page or social posts). Pass the product's public web address and get back a link: opened in a browser, it makes the film by itself in about a minute, from photographs of the product's own pages, with its real name, logo, colours, typeface and words. Nothing is generated or invented, so no screen, button or claim in it is made up. The person watches the whole film free, without an account; the files (landscape, square and vertical MP4 with music, gallery pictures, thumbnail and logo) cost $29 once. Use this instead of create_video when the real product has to be on screen. The address must be reachable by a stranger, not localhost or behind a sign-in. Needs no API key and costs nothing to call. |
| `generate_text` | Generate text with GenMagic: copy, an answer, a draft, code, an SVG graphic, or a complete web page. Pass 'type' to make a specific artifact ("website" for a full self-contained HTML page, "svg" for a vector graphic, "code" for a code snippet, "writing" for prose); omit it for plain text. Attach files for the model to read via 'attachments' (PDF, Word/Excel/PowerPoint, CSV, text/code, images, audio); GenMagic converts anything a model cannot ingest natively. If the caller's account has brand personalization on, the output comes out on-brand automatically, and a website or svg also picks up the brand's palette and typeface. |
| `generate_image` | Generate an image, editable SVG vector (e.g. model "recraft/recraft-v4.1-vector"), or transparent background cutout (model "recraft/remove-background", pass 'image' with no prompt needed) with GenMagic. Pass 'image' (an https or data URL) to edit or transform THAT image instead of generating from scratch, and type "logo" to make a brand mark. Returns the image inline plus a hosted URL. On-brand automatically when the account has brand personalization on. |
| `remove_background` | Remove the background from any public https or data:image URL using Recraft Remove Background ($0.015 transparent WebP cutout, no prompt required). Returns the cutout inline plus a durable hosted URL. |
| `check_balance` | Read the authenticated GenMagic account's remaining USD credit balance, lifetime spend, generation count, and (when balance is low) a one-click top-up or monthly plan checkout URL so batch workflows never stall mid-run. Spends no credits. |
| `generate_speech` | Turn text into spoken audio with GenMagic. Returns the audio inline plus a hosted URL. The text is voiced verbatim. |
| `generate_music` | Generate an original music track from a text description with GenMagic. Returns the audio inline plus a hosted URL. On-brand in mood automatically when the account has brand personalization on. |
| `create_video` | Start generating a video from a text description with GenMagic (or animate an image: pass 'image' as the opening frame), with any text-to-video model, clip length, resolution and sound the model supports (list_models with category "video" shows them and the per-second price). Video is asynchronous, so this returns a job id immediately (nothing is charged yet). Poll it with the get_video tool every few seconds until the status is "completed" to get the hosted video URL. A failed render is never charged. On-brand automatically when the account has brand personalization on. |
| `get_video` | Check a video started with create_video. Returns "queued" or "processing" while it renders, "completed" with the hosted video URL when it is ready, or a terminal failure if the render failed. Poll every few seconds until it is either completed or failed (both are terminal: stop polling once you see one). The clip is charged once, on completion. |
| `add_pictures` | Get a link on which the person adds their own pictures (a photo, a product, a character, a logo) for GenMagic to use. Call it whenever they want something made from a picture they attached to this chat or have on their phone or computer: the attachment itself cannot reach GenMagic. The page needs no sign-in. Costs nothing. |
| `my_pictures` | The pictures the person added on the link from add_pictures, newest first: a small copy of each to look at, and its address. Pass the address on as it is, as 'image', 'last_frame', 'logo' or one of 'references'. Costs nothing. |
| `create_storyboard` | Turn a story, a script or an idea for a video of several scenes into 4, 6, 8 drawn frames with GenMagic, with the same character, clothes and places in every frame. Use it before filming anything longer than one clip: separate clips made from words alone change the character's face. It costs $0.10 whatever the number of scenes, takes about half a minute, and answers with the frames, what happens in each scene, the price of filming them all, and the exact arguments for create_batch that film every scene from its own frame. Show the person the frames and the price first, and film once they agree. |
| `join_videos` | Put finished GenMagic clips behind each other as one MP4, free: the scenes of a storyboard, every clip of a batch, or any clips of this account, 2 to 100 of them and up to 10 minutes. A voice or music can go over the whole film. Use it as the last step when the person wants one video and not separate clips. |
| `edit_video` | Change one thing in a finished GenMagic video of this account and keep the rest as it is: an object, the clothes, the weather, the light, the words on something, or a spoken line. Use it when the person likes a clip and wants something different in it, instead of making the clip again. It can also return the clip up to 3 times larger. Starts a job and says what it costs; read it with get_video. Charged only when the new clip is ready; the first clip stays as it is. |
| `create_batch` | Make many clips or pictures in one call with GenMagic: a clip of each picture in a set (a catalogue, a listing, a folder of photos), several versions of an ad, or every shot of a script. Use it instead of calling create_video or generate_image again and again: 8 are made at a time on GenMagic's side, and nobody has to wait or poll in between. Up to 12 items in one batch, up to 100 on a monthly plan. Call it first with estimate_only: true, tell the person the price, and start it once they agree. Each item is charged when it is done, and one that fails is not charged. When the balance runs out the rest wait and go on by themselves after a top-up. Then read it with get_batch. |
| `get_batch` | Read a batch started with create_batch: how many are ready, and the address of every finished clip or picture with your own custom_id. A batch of clips takes minutes: each call waits a little for the next one that is ready, and the batch goes on without you. |
| `plan_routine` | Plan videos or images on a schedule: the price of one run and of a month on this account, how long the balance lasts, what pays for it, and the text to save as the routine. Starts nothing and costs nothing. |
| `make_finished_video` | Hand over a whole video instead of one clip: an ad, product videos, a short film, a narrated video, a music video or a lesson. Answers with one link where the person sees all of it and its full price first, free and without an account. Needs no sign-in. |
| `make_picture_book` | Turn a children's story into an illustrated picture book. Answers with one link where the characters, the cover and the first page are painted free. Needs no sign-in. |

## Docs

- Website: https://genmagic.co
- MCP server URL: `https://genmagic.co/api/mcp`

Logo is the GenMagic logo from the vendor's plugin submission.

## License

MIT
