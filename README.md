# Living Kornos

Explore Kornos (Κόρνος), a village in the foothills of Cyprus, through an interactive 3D map. Follow a road from the village centre to a picnic site, find a pottery workshop, or compare the model with photographs taken at street level.

**Interface language** · Greek and English (Greek by default)  
**Platform** · Desktop and mobile browsers with WebGL  
**Edition** · Static site for GitHub Pages

## Features

**The village in 3D**

- Stylised 3D buildings, terrain, rocks, trees seen from afar, bridges and power pylons.
- Live day and night with the real sun and moon, shadows and clouds.
- Season and weather previews: spring, summer, autumn, snow, rain and fog.
- Underground (x-ray) view, miniature tilt-shift focus, and an ambient “film” mode that tours the village on its own.

**Move around**

- Pan, zoom, rotate and tilt, with mouse, touch or keyboard (WASD, Q/E, R/F, N for north).
- **Walk** at street level: look around, double-click the ground to go there, see street photographs (Mapillary, with links to Google Street View), and talk to the villagers (invented dialogue, with voices).
- **Drive** a car on the roads and across the fields: headlights, horn, chase and bonnet cameras, crash damage, and a live street-name readout. Get out and take any other car, or drag the **Drive** button onto the map to start there.
- Touch controls for walking and driving on phones, upright or sideways.
- Search by place name, open **Places & saved views**, ask **Where am I**, or return home with the title.

**Live now** (refreshed every 15 seconds)

- Weather stations from the Cyprus Department of Meteorology.
- Air quality from CyNAP.
- Buses with live positions and the next buses due at each stop (GTFS).
- Aircraft passing overhead (ADS-B / adsb.fi) — click one to ride along.
- Fires (NASA FIRMS) and lightning (EUMETSAT).
- Rain radar overlay, tide and sea state.
- A **Happening now** feed window, with optional notifications for severe weather and major disruptions.
- **On the phone** the map can be installed as an app (Settings → Install) and can send notifications when it is closed: severe weather and lightning, fires, and aircraft passing over. On iPhone it must first be added to the Home Screen (iOS 16.4 or newer).

**Maps and layers**

- Layer toggles: street names, photograph of the ground, people, cats, traffic, clouds, radar and more.
- Time of day and playback, and the village across the years — the aerial view from 1963 and buildings not yet built.
- Land registry plots: click the ground for a plot’s area, sheet and plan, and planning zone.
- Parking areas, shop signs, bus stops and street names.

**Life in the village** (simulated)

- Moving traffic and parked cars, people walking and sitting, and cats.
- Ambient sound: wind, rain, traffic, a rooster, cats and villager voices.

**Extras**

- **Kouza Hunt** (Κυνήγι Κούζας): find the ten clay jars hidden in the village, on foot or by car. Each one is near a place the people of Kornos know, on the road or a little off it, and comes with a clue: that place, which way from it, and the street. **Help** shows an arrow, the distance and a sign over the jar. Every game hides them somewhere else. Progress is kept in the browser, and a certificate with the number of jars, how many on foot and how many by car, the time and for how many jars help was asked can be downloaded or shared. On a phone the picture goes straight to Instagram, Facebook, LinkedIn or any other app; on a computer, the Facebook or LinkedIn post opens with the certificate already in it.
- A hidden-jar hunt game with questions about the village.
- A **Corrections** tool to suggest fixes by email.
- Sound on/off, settings and an about panel.

## Explore the village

- **Start with a landmark.** Search for a local place name or select a church, workshop or other point of interest to read its details.
- **Look around.** Drag to move across the map, scroll to zoom and right-drag to rotate or tilt. On a touchscreen, use one finger to move and two to zoom or turn.
- **Visit the streets.** Switch to walking mode and explore at ground level. Street photographs are available at selected locations.
- **Check the sources.** Open the information panel to see where the map data comes from.

## What changes over time?

The village model, places and photographs are a snapshot. They change when a new edition is published. Weather and air quality depend on external services and may be unavailable. The 3D buildings are stylised, and the people and conversations are fictional.

## Suggest a correction

Open **Διορθώσεις** (Corrections) on the map, mark the spot and describe what is wrong. Your own email program opens with the message ready to send to mariosmsk@gmail.com. Nothing is published, and a suggestion appears on the map only in a later edition.

## Languages

The map is available in both Greek and English. It opens in Greek by default; press **EN** beside its title for English, **ΕΛ** to switch back, or open the site with `?lang=en`. Names that have no English form are written in Latin letters. Signs inside the map and the voices of the villagers stay Greek.

## Weather stations and roadworks

A browser may not read the Department of Meteorology, CyNAP, the buses, the aircraft, the fires (NASA FIRMS) or the lightning (EUMETSAT) directly from another site. A small service on Vercel (`api/live.mjs`) reads them, and the map asks it every 15 seconds. Its address is in `city/live.json`. A second one (`api/stops.mjs`) reads the bus timetables (GTFS) for the next buses at each stop, and is kept for six hours. If Vercel is not used, empty `endpoint` there and run the workflow `.github/workflows/live.yml` by hand: it keeps the weather stations and roadworks in one file on the branch `live`.

## Run locally

This repository contains the published website. It needs no build step or API keys. From the repository root, serve the files over HTTP with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local map](http://127.0.0.1:8000/). Opening index.html directly from the file system can prevent the browser from loading map tiles.

## Publish on GitHub Pages

Keep index.html, .nojekyll, .gitattributes and the asset folders at the repository root. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Use the site URL shown by GitHub once deployment finishes.

Shared certificates of the Kouza Hunt need the Cloudflare Worker in `worker/`, which gives each one a public page for a year: `cd worker`, then `npx wrangler deploy`. The pages are the 600 in `k/`, written by `python worker/pages.py`; when all are in use, the worker shows its own. Without it the player adds the picture to the post.

### Many players

Whoever walks or drives gets a number (“Bot 4821”), or the name they choose, is seen by the others and by those who look at the map, and can play the Kouza Hunt with them. The same worker connects them (`worker/play.js`): run `npx wrangler deploy` before the site is published.

### Notifications on phones

The same worker sends them (`worker/push.js`). Once a minute it reads `api/live.mjs` and, every five minutes, the orange and red warnings of MeteoAlarm. `npx wrangler deploy` is all it needs: it makes its own keys the first time. Do not delete the Durable Object `Push`, or every phone has to turn its notifications on again. It keeps, for each phone, only the address its browser gave, the language and what was asked for, until the notifications are turned off.

The app has no versions to update: `sw.js` keeps no files, so the installed map is always the one that is published.

## Credits and licences

Living Kornos is based on [Living Boston](https://github.com/RealMithrandir/living-boston). The [MIT licence](LICENSE.txt) covers the original code. See also the [Three.js licence](three-LICENSE.txt) and [font licences](fonts-LICENSE.txt).

The upstream code stays under its MIT terms, but the new work added for Living Kornos — its own code, features, text and media — is © 2026– Marios S. Kyriakou, all rights reserved, and is not licensed for reuse. See [COPYRIGHT](COPYRIGHT) for the full layered terms.

Map data, imagery, photographs and recordings have their own terms. See the [source and attribution register](licences.html) for the full credits, including OpenStreetMap contributors, Overture Maps Foundation, Copernicus and Mapillary contributors.
