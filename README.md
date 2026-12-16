# GTA 6 Field Guide

A fan-made static site with two tools:

- `guide/` – interactive quest guide for the Prologue through Chapter 5. Mission data lives in `guide/d-ch1.js` … `d-ch5.js`, sources in `d-common.js`.
- `collectibles/`, `exploration/`, `discoveries/` and `clothing/` – checklists laid out like the in-game Progress menu, on a zoomable Leonida map. One shared page template and data file (`map/data.js`); tiles in `map/tiles/` (YANIS community map v18, CC BY 4.0, via gtadb.org).
- `vehicles/` – sortable stock-stats table for 552 vehicles. Data in `vehicles/veh.js`.
- `weapons/` – sortable Ammu-Nation stats for 210 weapons. Data in `weapons/wep.js`.

No build step: open `index.html` or serve the folder with GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

Unofficial and not affiliated with Rockstar Games. Data compiled from community walkthroughs and databases credited on each page.
