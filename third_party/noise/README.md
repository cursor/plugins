# Noise

Cursor plugin that connects agents to [Noise](https://bringnoise.com) through Noise's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Podcast quotes you can check: the show, the episode, the exact second, a link that plays from there, and the speaker when known. Also episode summaries, similar shows and rising topics. Built to return excerpts, summaries and links, not whole transcripts. Read-only, no sign-in.

## Install

In Cursor Settings -> Plugins, search for Noise, click Install, and complete any sign-in prompt.

Or run `/add-plugin noise`.

## MCP

```json
{
  "mcpServers": {
    "noise": {
      "type": "http",
      "url": "https://api.bringnoise.com/mcp"
    }
  }
}
```

Noise is a public, read-only MCP server with no sign-in or API key required.

## What agents can do

| Tool | Description |
| --- | --- |
| `search` | Search podcasts for a question, a subject or a name: moments that were said in episodes, whole episodes, shows and the people heard on them. Returns results with an id for fetch, a title and the page to cite; a moment's page plays from that second. To filter by show, episode, speaker or time, use search_transcripts. |
| `fetch` | Read one result of search. A moment: the lines around it, with the episode's summary, chapters and quotes. An episode, a show or a person: what Noise has about it, with links. Never a whole transcript; the text links the page that has it. |
| `search_transcripts` | Find moments in podcast episodes where something was said, by words and by meaning, across every show or inside one show or episode. Returns who said it (name and host/guest role when known), the show and episode, the exact second, the line, a link that plays from that moment and a cite line. Best matches first. Machine-written transcripts. |
| `list_shows` | Shows on Noise, optionally filtered by a word in the name, tagline, category, topics or host names. Each comes with its newest episode and a page link. Up to 60 shows. |
| `get_show` | One show: hosts (with their person page when Noise has one), about text, category, topics, official links, how many episodes Noise has and the 10 newest with links. |
| `list_episodes` | Episodes of one show, newest first, with release date, length, guests, page link and cite line. Page with offset. |
| `get_episode` | One episode: show, release date, length, guests, the show notes text, chapters with links that play from each chapter, page link and cite line. Sponsor blurbs are left out. |
| `get_episode_summary` | What an episode is about, from its transcript: summary, key takeaways, chapters, notable quotes (each with a link that plays from it), the speakers, and the people, companies and topics mentioned most. Not every episode has one yet. |
| `search_people` | Hosts and guests who speak on shows on Noise: name, one-line headline, the shows they are heard on, how many episodes, when last heard, and their person page. |
| `get_person` | One person: headline, a short bio with its sources, official links, photo with credit, and every episode they speak in with one line they said there (link plays from it). Matched by AI, so it can be wrong. |
| `find_similar_shows` | Shows that talk about the same things as a given show, closest first, with a similarity score and page links. |
| `get_catalog_summary` | How much Noise has transcribed right now: episodes, transcript lines and shows, with episodes per show and links. Use it to tell whether a show is covered before searching. |
| `list_topics` | What podcasts are discussing: topics grouped by pillar (science, business, politics and more), each with how many episodes and shows covered it in the last 180 days, a 12-week line (distinct shows per week, never raw mentions) and its best recent moment. Also the topics most discussed this week and the stories rising now. Only topics with enough checked evidence are listed. |
| `get_topic` | One topic: weekly and monthly counts of shows and episodes, verbatim moments from this week, this month and earlier (the speaker's own line, a link that plays from that second, a cite line), landmark episodes, the voices and shows that cover it most, related topics. |
| `list_trends` | Stories rising in the share of podcasts talking about them (last 4 complete weeks against the 8 before, a show counts once a week): label (Breakout, Rising, Spike), lift, 12-week line and the earliest line in Noise's archive. Trends whose surge has passed are listed apart. |
| `get_trend` | One trend: its terms, weekly counts, the earliest line in Noise's archive and the first line of the current surge (verbatim, with link and cite), the shows that picked it up after with the days between, recent lines and related topics. Earliest means in this archive, not who said it first anywhere. |

## Docs

- Website: https://bringnoise.com
- MCP server (noise): https://api.bringnoise.com/mcp

Logo is the Noise logo from the vendor's plugin submission.

## License

MIT
