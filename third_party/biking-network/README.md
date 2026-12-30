# Biking Network

Cursor plugin that connects agents to [Biking Network](https://biking.network) through Biking Network's hosted [Model Context Protocol](https://modelcontextprotocol.io/) server.

Plan bike rides and multi-day tours on real roads, search global bike races and triathlons with course climb analysis, and compare bikes, frame sizes, geometry, recalls, and parts across 855 bikes. Free, no account and no key.

## Install

In Cursor Settings -> Plugins, search for Biking Network, click Install, and complete any sign-in prompt.

Or run `/add-plugin biking-network`.

## MCP

```json
{
  "mcpServers": {
    "biking-network-routes": {
      "type": "http",
      "url": "https://biking.network/mcp/routes"
    },
    "biking-network-races": {
      "type": "http",
      "url": "https://biking.network/mcp/races"
    },
    "biking-network-bikes": {
      "type": "http",
      "url": "https://biking.network/mcp/bikes"
    }
  }
}
```

Biking Network's three MCP servers (routes, races, and bikes) are public and require no account or API key.

## What agents can do

### Biking Network Routes

| Tool | Description |
| --- | --- |
| `plan_route` | Use this when the user wants a bike route from one place to another, through certain places, or there and back. Plans on real roads and paths anywhere in the world, up to about 600 km, by where cyclists ride, traffic, surface, bike paths and hills. Returns route_id, a summary, distance, climbing, riding time, towns on the way, surface, warnings, map_link (interactive 2D/3D map) and GPX and FIT files. alternatives gives truly different roads to choose from. Needs a destination or places to ride through, not only a distance. |
| `suggest_loops` | Use this when the user wants a round bike ride from one place: "60 km from Girona", "two hours of gravel near me". Finds up to 3 different loops of the wanted length or riding time on roads cyclists use, with little repeated road. Returns for every loop a route_id, a summary, what it is best for, the towns it passes, climbing, surface, warnings and its own map_link, plus one map_link with all of them. |
| `edit_route` | Use this when anything about an existing route should change. Operations run in order and only the touched part is planned again. Returns a new route_id; the old one still works, so going back to it is undo. Kilometres are measured on the route as it is when the operation runs. - go_through: lead the route through a place. avoid: ride around a place with radius_km - add_point: extend to a place (at "end" or "start"; mode "straight" without roads). move_point, remove_point: by index from analyze_route include "points" - add_stop: a stop with name, type (water, food, shop, sleep, viewpoint, danger, info) and minutes, shown on the map and the bike computer and counted in arrival times. remove_stop: by index - reroute: plan from_km-to_km again. cut: take that part out. crop: keep only it - reverse, out_and_back, close_loop (returns by other roads), start_at (start a loop at a km or place) - set_preferences: plan everything again with the bike, surface, traffic and other fields given next to operations - set_days, rename, append_route (another route_id at the end) - snap_to_roads: put a recorded line on roads. flatten, fix_elevation: repair heights |
| `analyze_route` | Use this when the user asks about the road itself: how steep, what surface, how much traffic, what is dangerous. Gives every climb, surface, bike paths, busy roads and bad places with kilometres. include picks the parts: climbs, surface, bike_paths, traffic, bad_places (default): bad_places lists unpaved pieces on a road bike, main roads, steps, ferries, tunnels, locked gates and spots with several recorded cyclist accidents, with Street View links. Also popularity, splits (table every split_km with time), profile (elevation samples), points (numbers for edit_route), turns, stops. |
| `compare_routes` | Use this when the user has to choose between routes made here. Puts 2-6 routes side by side: distance, climbing, time, steepest climb, surface, bike paths, popular and busy roads, and names the best in each. |
| `find_along_route` | Use this when the user asks where to drink, eat, sleep, repair the bike or catch a train on a route. Lists places in riding order with km, detour, arrival time, opening hours, whether they are open on arrival (needs start_time on the route), phone, website and a Google Maps link, and the longest gap without each kind. add_to_route saves the best spaced ones on a new version of the route. |
| `plan_days` | Use this when a route takes several days: bikepacking, touring, a weekend away. Splits it by number of days or by the most km, hours or climbing a day, and moves the end of each day to places with beds. Returns every day with distance, climbing, time, climbs, where to sleep and its own files, and a new route_id. |
| `import_route` | Use this when the user already has a route: a file attached in the chat, its text, a link to a GPX, TCX, FIT, KML or GeoJSON file, a Google Maps directions link (its stops are planned again for a bike), a biking.network route link, or the course of a race. Afterwards it can be analysed, edited, shown and exported like any other route. |
| `show_route` | Use this when the user wants to see, share or embed a route, or to see it differently: from above, in 3D relief, as a flight along the road; on a clean, bike path, surface, heat, topographic or satellite map; coloured by steepness, surface or popularity; whole, one day or one climb. Up to 6 routes together. Instant, nothing is planned again. Where the assistant supports interactive apps the map opens in the chat; map_link works everywhere. Also returns embed_html (an iframe for a website) and image_url (a PNG). |
| `export_route` | Use this when the user wants the route on a Garmin, Wahoo, Hammerhead or Coros, or in Komoot, Strava or RideWithGPS. Returns GPX, TCX and FIT download links, whole or one day, with or without turn cues, and how to load them. inline returns the GPX text itself. |
| `area_overview` | Use this when the user asks whether a place is good for cycling, where to stay, or which way to ride. Bike paths, lanes, cycle streets, cobbles and gravel around a place in km, and the directions with the most bike paths and popular roads. |

### Biking Network Races

| Tool | Description |
| --- | --- |
| `search_races` | Find bike races and triathlons around the world, past and upcoming: road, gran fondo, gravel, mountain bike, cyclocross, track, IRONMAN and other triathlon. The catalogue is refreshed every day from organisers, federations and race series. Filters: words from the name, a place with a radius, country, dates, type, distance, climbing and unpaved share. The words may have typos or be in another language. Order: by date, by distance from a place, or by climbing, difficulty, length, gradient, race-day weather or how well known the race is. Each result gives the date and how certain it is, the place, the distances with climbing, the terrain, the hardest climb, typical weather, links to the organiser and to the race page, and a calendar link for the whole list. |
| `get_race` | One race in full: every edition by year with the sources that list each date and the confirmation level; every start of the event (road, gravel, MTB, triathlon, duathlon and so on, with its distance or triathlon size, format such as relay or time trial, and the categories it names: women, men, juniors, masters, para, e-bike); the course for each distance (distance, climbing, highest point, unpaved share, loop or point-to-point, every climb with length, average and steepest gradient and Strava-style category, a GPX download link); the organiser's time limit with the average speed and FTP it takes, and for big events the start waves, cut-off points and feed stations by kilometre; how hard the course is next to similar races; start time, entry fee and registration/results links from the organiser's site; race-day weather from ten years of history and, within two weeks of the start, the forecast; Wikipedia intro; location. |
| `get_race_course` | The elevation profile of one distance of a race as evenly spaced samples (km, elevation, gradient over the previous sample), with climbs and the GPX link. Good for answering "where are the hard parts", "how steep is the last climb", or for pacing plans. |
| `races_near_race` | Other races close to a given race in place and time (default 150 km and ±45 days): for planning a trip with two events, or a tune-up race before the target. |
| `list_race_categories` | The catalogue sections with race counts and upcoming editions, the data sources with when each was last read, and how many races have course maps. |
| `race_calendar` | A season overview: for each month in a period (default the next 12 months), how many races there are by type and the top races of that month (best-known first, or by climbing, length, weather…). Filters: place and radius, country, type, series, distance, climbing, unpaved share. Returns an .ics link for the whole selection. Good for "plan my 2027 season near Munich" or "when is gravel season in Spain". |
| `compare_races` | Compare 2-8 races in one table: next date and confirmation, place, main distance, climbing, climbing per km, terrain, unpaved share, highest point, hardest and steepest climb, race-day weather history (high, rain, wind), start time, entry fee, organiser time limit, course map. Marks the extreme in each row (most climbing, warmest…). |
| `estimate_race_time` | Physics model of one race distance on its real elevation profile: from the rider's power (or FTP), weight, bike and position it computes the finish time, average speed, time and speed on every climb, the speed on the steepest ramp and the lowest gear needed to keep a chosen cadence there (with common chainring/cassette setups), the energy in kJ, and carbs and fluids per hour adjusted to race-day weather history, and whether that beats the organiser's time limit when it is known. Answers "how long will the Marmotte take me at 220 W", "is 34×30 enough for the Mortirolo", "how much should I eat at Unbound". Without a course track it falls back to distance and climbing from the organiser site (rougher, flagged in the result). |
| `search_climbs` | Index of every climb detected on the course files of all races: find and rank climbs by difficulty (FIETS score), length, average or maximum gradient, height gain or summit altitude, filtered by place (near + radius), country, race type, dates and climb category (4…HC). Each row has the race, the distance it is on, where it starts (km), length, gain, average and max gradient, summit altitude, category and km left to the finish from the top. Answers "the hardest climbs in gran fondos near Girona", "races with a climb longer than 15 km in July", "gravel races with a 10 % wall". |
| `analyze_course` | Deep analysis of one race distance from its course file: total and per-km climbing, character (flat, rolling, hilly, mountainous), how many km are at each gradient band, the steepest 500 m, 1 km and 5 km, where the climbing is (by quarter of the race), every climb with category and FIETS score, how the race finishes (summit finish or km after the last top), surface split when known, the course cut into climb, descent, rolling and flat sections, splits every 1/5/10 km with gain, loss, gradient and elevation, and drinking water: marked taps and fountains by kilometre and the longest stretch without one. |
| `bike_for_race` | Checks one bike from the catalogue against one race: is it the right type for the course (by gradient, gravel share and triathlon rules), does its tyre clearance take the recommended tyre width, is its lowest gear low enough for the steepest ramp at the rider's power and cadence (and what to change if not), and the finish-time estimate on the real course with this bike's weight and riding position. Compare with another bike of the same category to see the time difference. |
| `famous_routes` | Classic climbs (Stelvio, Mont Ventoux, Alpe d'Huez), roads of the great races and long-distance cycle routes (Danube, EuroVelo 6, Great Divide), each checked and described by us: every side or stage with distance, climbing, highest point and unpaved kilometres, its climbs with gradients, towns, water, trains and sights by kilometre, and the page with the map, GPX and 3D flight. Search by name, country, place, length, climbing or summit height. One match returns everything; several return a list. |
| `gearing` | Full gear table for a bike from the catalogue or any chainrings and cassette: every ratio, gear inches, metres per crank turn, speed at 60/80/90/100 rpm, step between gears, overlapping gears, range, and the steepest gradient each lowest gear can climb at the rider's power without dropping below the chosen cadence. Can compare two setups (e.g. 50/34 × 11-34 vs 48/35 × 10-36). |
| `speed_power` | Physics calculator: speed at a power (or power needed for a speed) on a gradient, with weight, position (air drag) and rolling resistance; and what a change saves over a distance, e.g. 500 g lighter wheels, a more aero position or helmet (−0.01 m² CdA), faster tyres (−0.001 Crr). Answers "are aero wheels worth it for me". |

### Biking Network Bikes

| Tool | Description |
| --- | --- |
| `search_bikes` | Search a large, growing catalogue of current complete bikes (road, gravel, triathlon, MTB, city, cyclocross, e-bikes) from the makers' own spec pages by any mix of words and numbers: brand, type, groupset, weight, tyre clearance, suspension travel, motor torque, battery, lowest gear, system weight limit, price, open safety recall. A price comes with the day it was seen on the maker's website. Bikes whose maker does not publish a value are left out when you filter by it. |
| `get_bike` | One bike in full: typed specs with units, the geometry table for every size (stack, reach, angles, trail, cockpit sizes), every component down to axles, rotors, bearings and spokes with weights where published, tightening torques and limits from the maker's PDF manuals with page links, photos and similar bikes. Also the open safety recall, if there is one, the maker's price with the day it was seen, and what sets the model apart from the market with its trade-off. Ask only for the sections you need. |
| `compare_bikes` | Side by side for 2-6 bikes: dozens of typed fields with the better value marked where one direction is better, geometry at chosen sizes, and components slot by slot with a note where they are identical. |
| `find_bikes_by_fit` | Find bikes and the right size by target stack and reach (for example copied from a bike that already fits), by rider height, or both. Returns the closest size of each model with the difference in millimetres. Height ranges are the makers' own (Canyon, BMC, Cervélo, Santa Cruz, Argon 18, Cube Aerium); other brands do not publish them. |
| `search_bike_parts` | Search every component fitted to the bikes in the catalogue (derailleurs, wheels, tyres, forks, shocks, saddles, bottom brackets…) and see which bikes use it and its weight where a maker publishes one. |
| `search_bike_manuals` | Facts taken from makers' own PDFs (manuals, assembly guides, technical guides), each with a word-for-word quote and a link to the exact page: tightening torques with bolt and tool, tyre, rotor and chainring limits, seatpost insertion, bearings, axles, weight limits, spare part numbers. The maker's manual for the exact bike has the last word. |
| `bike_recalls` | Safety recalls of bikes, forks and wheels that are open now and touch current models: what can fail, which serial numbers or sale dates are affected, what to do, the official notice, the page where the maker checks a serial number, and the catalogue bikes concerned. Give a bike, or a brand, or nothing for all of them. A bike without a recall here can still have one we have not entered: the regulator's and maker's sites decide. |
| `bike_catalogue_overview` | Brands, types, groupsets and document counts in the bike catalogue, and the dictionary of all fields, geometry measurements, component slots and document topics with units. |
| `get_bike_size` | Everything that depends on the frame size, for one size of one bike: every geometry number of that size, the parts that change with size (crank length, handlebar width, stem length, seatpost and dropper length, rotors), the maker's rider-height range (or our estimate, marked), the handlebar position relative to the bottom bracket, the suggested saddle height for the rider's inseam, and how it differs from the sizes either side. Pick the size directly, or give the rider's height and it picks the size. |
| `match_bike_position` | Bike-swap calculator: where are my hands on the bike I ride now (frame stack, reach, head angle + my spacers and stem), and which size of another bike, with which stem length, stem angle and spacer stack, puts the handlebar in the same place. Returns the best combinations for every size of the target bike with the remaining error in mm. Also works with raw numbers when the current bike is not in the catalogue. |
| `bike_standing` | Where one bike stands among similar bikes of the same category (road with road, MTB with MTB, e-bikes with e-bikes): percentile for weight, price, tyre clearance, easiest gear, gear range, rim depth, suspension travel, battery, motor torque and system weight limit, with the minimum, median and maximum of the group. |
| `get_component` | Everything the catalogue knows about one component model (groupset part, wheelset, tyre, fork, shock, saddle, power meter, cockpit…): every spec the bike makers list for it (axle, width, depth, travel, cage length, gearing, weight), size-dependent versions (e.g. crank length or bar width per frame size), and every bike it comes on, grouped by category, with links. |
| `search_gear` | Bike accessories we have compared: rear radars, front lights, GPS computers, electric pumps, tyres, power meters, smart trainers, heart-rate monitors, helmets, glasses and wheels. Facts keep the maker's claim apart from what a named tester or lab measured (radar range, battery hours, lux, tyre rolling resistance, Virginia Tech helmet rating). Give an id, or a query that leaves one or two models, to get the verdict, who should buy or skip it, pros, cons and sources; a wider search returns a list with the key numbers. |
| `gearing` | Full gear table for a bike from the catalogue or any chainrings and cassette: every ratio, gear inches, metres per crank turn, speed at 60/80/90/100 rpm, step between gears, overlapping gears, range, and the steepest gradient each lowest gear can climb at the rider's power without dropping below the chosen cadence. Can compare two setups (e.g. 50/34 × 11-34 vs 48/35 × 10-36). |
| `tyre_pressure` | Front and rear tyre pressure for about 15 % tyre drop (Frank Berto method) from rider and bike weight, tyre width and surface, with tubeless, wet and hookless (5 bar cap) adjustments. Also checks the tyre against the rim's inner width. Give a bike id to take its tyres and rims. |
| `list_categories` | Product categories on biking.network with their spec fields (units, which value is better) and score criteria with weights used for the overall score. |
| `search_products` | Products we have reviewed and scored ourselves, a small part of the bike catalogue. Find reviewed bikes, wheels and power meters by free text, category, brand, max price or min score. Returns specs, scores and page links, best overall score first. |
| `get_product` | Full data for one product: specs with labels, weighted scores, verdict, pros and cons, manufacturer documents (spec sheets, manuals, press PDFs) and facts taken from them with page numbers, plus related reviews and comparisons. |
| `compare_products` | Side-by-side comparison of 2-6 products from the same or different categories: each spec and score in a row, with the best value marked where a better direction is defined. |
| `list_articles` | Published reviews (one product in depth) and comparisons (several products), newest first, optionally filtered by product id or category. |
| `get_article` | Full text (markdown) of a review or comparison. Pass lang for another language than English. |

## Docs

- Website: https://biking.network
- MCP server (biking-network-routes): https://biking.network/mcp/routes
- MCP server (biking-network-races): https://biking.network/mcp/races
- MCP server (biking-network-bikes): https://biking.network/mcp/bikes

Logo is the Biking Network logo from the vendor's plugin submission.

## License

MIT
