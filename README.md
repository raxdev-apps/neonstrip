# Neon Strip

Open-world 3D city game in the browser, on a real map of the Las Vegas Strip. By RAXDEV.

Version 0.2.1: one block around the lake. State and next steps: `NOTES.md`. Plan: `docs/NACRT.md`. Walk, drive, footbridges, lifts, fountains, traffic, day and night.

## Work on it

```
npm install
node build.mjs                 # writes index.html, game.js, fonts/ (committed, GitHub Pages serves them)
python3 tools/play.py /tmp/out # plays the game in a browser and reports
python3 tools/shot.py /tmp/out name:21.5:x,y,z:lookx,looky,lookz[:showSeconds]
```

Never edit `index.html` or `game.js` by hand. Edit `src/` and build.

| File | What it does |
|---|---|
| `src/main.js` | Loading, input, walking, driving, camera, HUD, speed test. `state` is plain data, `state.others` is reserved for online players |
| `src/text.js` | Slovenian and English |
| `src/audio.js` | All sound and the original music that drives the fountains |
| `src/world/city.js` | Buildings and one facade shader: windows, shops with rooms, night lights. `STYLE` holds the look of each resort |
| `src/world/ground.js` | Streets, pavements, bridges, stairs, lamps, signals, and where feet can stand |
| `src/world/landmarks.js` | Iron tower, arch, balloon, domes, orb, wheel, screens, signs |
| `src/world/water.js` | Lake and fountain choreography |
| `src/world/cars.js`, `crowd.js`, `people.js`, `flora.js`, `sky.js`, `post.js` | Traffic, people, plants, light, finish |

## The map

`tools/map/blok1.osm` is the OpenStreetMap export. `python3 tools/map/bake.py [folder of wider .osm tiles]` writes `map/`; without the folder the wider skyline is lost, so keep `far.json` and `far.jpg`. 1 unit is 1 metre, +x is east, +z is south, origin 36.1133 N 115.1730 W.

Map data © OpenStreetMap contributors, ODbL. The credit on the title screen and in the menu must stay. Materials: Poly Haven, CC0 (`tools/map/materials.py`). People: MakeHuman base mesh and targets, CC0 (`tools/people`: `bake.py` makes bodies, clothes and hair, `pack.mjs` writes `map/people.bin`; needs a clone of makehumancommunity/makehuman and `npm i --no-save meshoptimizer`).

All resort names, signs and adverts are invented. Do not add real names or logos.

## Speed rules

High: up to 150 draw calls in the main view, 60 fps. Medium: 100, 45 fps. Repeated things are instanced, city light is baked into `map/light.jpg`, resolution drops before the frame rate does.
