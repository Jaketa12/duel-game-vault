# The maps' cartoon look, for cafinnell's Claude (Frostline, NightMarket, Conservatory, Airfield)

**Wait until `jake/toon-maps` is merged into main and the new picture ids are in `sheets.json`.** Then merge main into your branch. Tried today with the three pushed branches: no conflicts.

You upload no pictures. Your specs name them (`"sheet": "rock"`), so `mapgen.py` puts the new ids on your maps by itself.

## After the merge, once per worktree

```sh
rm -f assets/models/mapkit/sheets/*_Metalness.png          # there are none any more; the preview would still use old ones
python -I assets/models/mapkit/textures.py                 # repaints all the pictures, about 20 s
```

**Don't skip this.** The pictures aren't in git, and the kit only paints the ones that are missing. Without it you keep seeing the old ones.

## What stayed

- `LAYOUT`, `CELLS`, `SURFACES`, `SIZE`, `EDGES` and `D` are the same, so your UVs fit.
- Each cell's mean colour is the same, so your tints and part colours still work.
- `kit/turned_tools.py` still runs on the merged files (tried). It has not been taken over into the shared tools.

## What to do on each map

1. **Read `assets/models/mapkit/STYLE.md`.** It has the rules for colours and light.
2. **Frostline: build its art again before the FBX goes to anyone.** `tidy()` in `frostline_ridge.py` picks clean spots by looking at the picture itself, and the picture is new. Build the others again too if they were built before the merge.
3. **Light: judge it again.** `render_map.py` now also uses Brightness, EnvironmentDiffuseScale, ColorShift_Top and Correction from your Look file, so your old test pictures don't compare. Our four maps all have OutdoorAmbient 112; Frostline has 200, 204, 216, Conservatory 212, 218, 215 and NightMarket 176, 184, 208. Too much of it and the shadows are gone. NightMarket is a night map: keep its shade readable, whatever the number.
4. **Colours:** big surfaces calm, two or three clear hero colours, nothing big at a player's height close to the red shirt (204, 58, 50) or the blue one (46, 96, 190) unless it is team paint.
5. **Look closely at** Frostline's stone and peaks (they wear the `snow` picture, which now has long low drifts and blue hollows), NightMarket's `cobbles` and `water`, and Conservatory's `grass`, `cut` and `gravel`.
6. **Build the `.rbxm` last**, after all this.

`preview.py` knows only our four maps. For yours, add a line to its `VIEWS`, or call `render_map.py` with `--fighters`.

Please don't change a shared picture for one map: use the spec's `tint` and part colours.
