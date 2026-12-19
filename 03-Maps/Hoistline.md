# Hoistline
#map

A greybox duel arena on a Z-shaped roof. A solid building wing fills one side of each half, so the two halves only meet in the middle 28 studs, round a central hoist block. Three ways across: a cellar under each team's landing at floor level, and a walled gantry corridor over the hoist top at 7 that doglegs from one landing to the other. Turned 180 degrees about the centre. Greybox only: parts, no scripts.

- **Status:** greybox v1 (104 parts). Checked offline with `check_map.py`; not played in Studio yet. Not in the match rotation: `Config.Rounds.Arena.Path` is still `{ "Relay" }`. Added in the "Two greybox duel maps (not in rotation)" PR, branch `friend/duel-maps`.
- **Files:** `assets/maps/Hoistline.rbxm` (the model), `assets/maps/Hoistline.json` (the source spec), `assets/maps/mapgen.py` (builds the model), `assets/maps/check_map.py` (Relay's rules as a check). See [[#Editing and rebuilding]].
- **Based on:** [[Relay]] (its conventions, palette, materials and rules), [[Movement]], [[Rounds]], [[Knife-Plan]], [[Sniper-Plan]]. An original layout: the KT- and RV- notes in 03-Maps are genre references only.

![[Hoistline-plan.svg]]

## At a glance
- **Size:** the floor is 80 x 104. Each half's open floor is 52 x 50 (Red: x -38..14, z -50..0); the wing fills the rest. The two pads are 93.6 apart.
- **Build:** 104 anchored parts (56 in the spec, the rest made by the 180-degree turn), SmoothPlastic and Concrete only, Relay's palette, in one Workspace folder, `Hoistline`.
- **Symmetry:** turned 180 degrees about the centre (`rot180`). Red spawns at -Z (the bottom of the plan) with its open floor on the west; Blue spawns at +Z with its open floor on the east.
- **The middle:** the hoist block (12 x 12, top 7) with a 30-tall mast, a landing (top 7) on each side, a cellar under each landing and the corridor across the top.
- **Pacing** (offline graph, sprint 26):
  - The earliest the two players can see each other is 1.56 s after the start, about 52 studs apart, heads only, through the corridor.
  - Red is first past the half line at 1.83 s.
  - Pad to enemy pad: 3.65 s.
- **Longest lines:** 75.8 on a 0.5-stud grid and 76.3 off it, both diagonally through the corridor. 25 linked pairs (of 326,217) are 70 or longer; none is 80. Nothing runs from spawn yard to spawn yard.
- **Spawns:** no line from pad to pad; a fighter on the pad sees none of the enemy half, and the enemy sees at most a pad fighter's shins (from 2.39 s).

## Why this layout
- **A different shape from Relay.** Relay is a full rectangle with three lanes. Hoistline cuts each half down to a court on one side, so the fight is pulled to the middle: everything goes past the hoist.
- **Three crossings, all covered or raised.** The cellars are ground-level doors under the landings; the corridor is a raised route at 7. Each team's cellar leads out into the enemy half, so a push through it comes out beside the enemy's wing.
- **Turned, not mirrored.** Relay's open question 6 asked whether a later map should be rotation-symmetric; this one is. Red's court faces Blue's wing and the other way round, so both teams get the same map.
- **Close and mid range.** About 95% of linked pairs are under 50 studs. The only long looks are the diagonals through the corridor mouths.

## Layout
West is -X (left on the plan) and east is +X. Numbers are map-local studs: the origin is the centre of the floor's top, and y is the height above the floor. Red's half is described; Blue's is the same turned 180 degrees.

### Each spawn end
- **Pad:** an 8 x 8 pad (x -20..-12, z -48..-40), 1 tall, on the floor. The round system spawns the root at 4.2.
- **Lip:** a 26.6-degree lip (1 over 2) drops off the pad's front edge.
- **Shutter:** at z -34..-33, x -23.5..-8.5. Its hazard beam leaves a 13-wide slot (x -22.5..-9.5), 3.5 clear, under it. The shutter is one solid part from 5 to 22 (top 22, like the map's other never-climb parts), so it can't be stood on.
- **Leaving spawn:** slide under the shutter, or walk round either end: 14.5 wide to the west, 22.5 to the east.
- **Yard:** a tank (top 7, x 9..14, z -50..-45), a generator (top 6, x -4..2, z -45..-40), a 22-tall column against the wing (x 10..14, z -38..-35) and a 22-tall vent stack (x -1..1, z -37..-35).

### The court (west, x -38..-14)
- **Container:** top 7 (x -34..-26, z -30..-24), a mantle. A vent stack (x -23..-21, z -25..-23) stands off its east corner.
- **Crates:** top 6 (x -36..-31, z -18..-13), a mantle. A vent stack (x -25..-23, z -19..-17) stands between them and the middle.
- **Vault wall:** 3.5 tall (x -26..-18, z -15..-14).
- **Ramp:** 7 over 14 (26.6 degrees), x -28..-14, z -10..0, up to the landing.

### The middle (x -14..14)
- **Hoist block:** x -6..6, z -6..6, top 7, with a 2 x 2 mast to 30 and a landmark jib at 26 (x -20..20, out of reach).
- **Landing:** x -14..-6, z -10..0, a deck at 7 against the block's west face. Reached by the ramp, or by a 7 mantle from the floor south of it. A 22-tall wall runs along its north edge (the half line), with a 22-tall post at its north-west corner.
- **Corridor:** on the hoist top, between 22-tall walls along the block's south and north edges (inside z -5..5). An end wall on each side makes it a dogleg: Red's mouth is on the west at z -5..-1, Blue's on the east at z 1..5.
- **Cellar:** under the landing, 8 x 8, 6.5 clear. Its doors: east, 3 wide (z -9..-6, beside the block), onto Red's floor; north, 4 wide (x -14..-10, on the half line), into Blue's half.
- **Cover south of the block:** an AC unit (top 6, x 0..6, z -17..-12), a vault wall (3.5, x 5..14, z -12..-11), a crate stack against the wing (top 6, x 10..14, z -24..-19), a vent stack (x 5..7, z -22..-20), a vault wall (3.5, x -4..4, z -25..-24) and a second AC unit (top 6, x 4..10, z -32..-27).

### The half line (z = 0), west to east
| Feature | Where | Numbers | How you cross |
|---|---|---|---|
| Blue's wing | x -40..-14 | solid, 24 tall | no way through |
| Red's cellar north door | x -14..-10 | 4 wide, 6.5 tall, under the landing | walk |
| Red's landing wall | x -10..-6 | skirt to 6.5, wall 7..22 | no way through |
| Corridor | x -6..6 | on the hoist top at 7, dogleg | walk through, from a landing |
| Blue's landing wall | x 6..10 | | no way through |
| Blue's cellar south door | x 10..14 | 4 wide, 6.5 tall | walk |
| Red's wing | x 14..40 | solid, 24 tall | no way through |

### Edges
- **Walls:** a 2-tall parapet on the open sides, with a 3-tall ledge inside it. Invisible walls on the ledges and the screens above the parapets keep players off them, up to 28.
- **Lobby gates:** one at each end, x -21..-11 for Red. Each holds an `EntranceBarrier` (x -20..-12) and leads to a gate landing at |z| 52..54.
- **Wings:** solid 24-tall blocks, x 14..40 in Red's half and x -40..-14 in Blue's.
- **Backdrop:** a building body under the roof. No art yet.

## Movement features
Offline only: from the part list and Movement.luau's numbers, not yet tried with the real movement code.

| Move | Where | Numbers |
|---|---|---|
| Slide under (3.5) | shutter slot (x -22.5..-9.5) | 13 wide; the only slot |
| Vault (3.5) | court vault wall, the vault wall south of the block, the vault wall by the second AC | all 1 thick |
| Mantle (6-7) | crates, AC units, generator and crate stack (6); container, tank and landing (7) | the landing: from the floor south of it |
| Ramp slide | ramp to the landing, pad lip (both 26.6 degrees) | down the ramp from the landing toward the court |
| Walk under (6.5) | the cellars and their doors | Relay's dock door is 6.5 too: a jump inside bonks |

No rise between 1 and 1.25 anywhere. Headroom is 6.5 or more wherever a fighter stands under something (the cellars: exactly 6.5).

### Never-climb
- **What must not be stood on:** the corridor and landing walls, corner posts, vent stacks, yard columns and shutters (all top 22), the wings (24) and the mast (30). The gate tops (13) are too thin to stand on.
- **Reach from the top perch:** from the container, tank, landing or hoist top (7), a slide-jump lands up to 8.79 higher. The tightest margin is 6.21 (a vent stack, 22, against a perch at 7). Relay's is 3.2.
- **Impulse grenade:** a full launch rises about 14.5 (Gadgets.Impulse.Speed 80, gravity 220). The lowest top nobody reaches is 15 above a 7 perch, so it's out of reach with 0.5 to spare.

## Sightlines
**How it was checked.**
- **Offline only, with `check_map.py`** on the generated part list. Every pair of standing spots, one in each half, on a 0.5-stud grid: 18,526 sight spots, 86 million pairs, 0.38% linked. A pair counts as seeing each other if any ray from one's eye (4.5) reaches the other at 0.7, 1.2, 3.0 or 4.5. Random threads are hill-climbed for the longest off-grid line.
- **Not yet in Studio.**

**Spawns**
- From spawn yard to spawn yard (both feet past |z| 32): 0 lines.
- Pad to pad: 0 of 405,000 rays.
- A fighter on the pad sees none of the enemy half (0 of 1,185,664 pad-eye pairs).
- The enemy sees at most a pad fighter's shins (1.2 or lower): 49 pairs, the earliest at 2.39 s.

**Longest lines**
| | Length | Where |
|---|---|---|
| Longest on the grid | 75.8 | court crate top to the far court crate top, diagonally through both corridor mouths; full body both ways |
| Longest off the grid | 76.3 | the same family |
| 70 or more | 25 pairs | all the same diagonal |
| 78 or more | none | |

**Range bands** (share of linked pairs, all heights; 0.5-stud grid)
| 0-15 | 15-30 | 30-50 | 50-70 | 70+ |
|---|---|---|---|---|
| 27.4% | 38.2% | 28.9% | 5.4% | 0.0% |

**First contact** (both players sprinting from the pads)
- The earliest two players can see each other is 1.56 s, at about 52 studs: Red on its ramp (1.56 s) and Blue on its court vault wall (1.51 s), through both corridor mouths. Heads only (4.5).

| Band | 0-15 | 15-30 | 30-50 | 50-70 | 70+ |
|---|---|---|---|---|---|
| Earliest | 1.70 s | 1.56 s | 1.62 s | 1.56 s | 1.69 s |

**Power positions** (share of the enemy half's spots seen from the best spot; knife = the least time in view on the best approach from the enemy pad; 0.5-stud grid)
| Position | Best spot sees | Mean | Knife approach |
|---|---|---|---|
| Hoist top (in the corridor) | 15.6% | 4.6% | 0.01 s |
| Floor (at the cellar's north door) | 13.5% | 0.3% | 0.14 s |
| Vault wall south of the block | 1.6% | 1.2% | 0.25 s |
| AC units | 0.9-1.5% | | 0.27-0.30 s |
| Crate stack | 1.4% | 1.3% | 0.36 s |
| Landing | 1.2% | 0.4% | 0.01 s |
| Tank, generator, ramp, container, crates, other vault walls | 0.3-1.0% | | 0.02-0.45 s |

- The strongest spot, in the corridor, sees 15.6%: under half of Relay's dock (34%).
- Every perch has a knife approach with 0.45 s or less in view (the limit, from Relay, is 0.55).

## Routes and timings
Offline (the check's movement graph on the 0.5-stud grid, sprint 26), from the Red pad. Blue matches.

| Route | Time | Notes |
|---|---|---|
| Generator top | 0.88 s | |
| Container | 1.13 s | |
| AC unit (second) | 1.33 s | |
| Ramp | 1.38 s | |
| Tank | 1.44 s | |
| Court crates | 1.58 s | |
| Landing | 1.77 s | |
| Red first past the half line | 1.83 s | |
| Hoist top (corridor) | 2.06 s | |
| Enemy pad | 3.65 s | |

## Round system
- **Folder:** `Workspace.Hoistline` holds `Floor`, `SpawnRed`, `SpawnBlue` and two `EntranceBarrier` parts as direct children, everything `Arena.find` needs.
- **Bounds:** the floor's extents plus `BoundsMargin` 2 give |x| ≤ 42 and |z| ≤ 54, with the root up to 24 above the floor (`Arena.contains` tests the root, which is 3.2 over the feet, so the feet can reach about 20.8). The highest a root gets is 7 + 6.79 (a slide-jump) + 3.2 = 16.99.
- **Barriers:** both `EntranceBarrier` parts are invisible and off outside a match (CanCollide and CanQuery false), x -20..-12 at Red's end, 28 tall.
- **Spawns:** the root goes 3.2 above the pad top: 4.2.
- **Position:** the model sits at world (-400, 0, -400), so the floor spans x -440..-360 and z -452..-348. That's clear of Relay's parts and skyline art (which reach x -340), Skydeck, PrototypeMap and the Baseplate; the spec's `keepOut` boxes make mapgen fail if that changes.
- **Not in the rotation.** To fight a round on it in a local test, insert the `.rbxm` and point `Config.Rounds.Arena.Path` at `{ "Hoistline" }` (don't commit that).
- **Lobby link:** the gate landings (|z| 52..54) are a no-loiter zone; a lobby walkway should end at |z| ≥ 55.

## Play-test results
**Played in CAF-TEST on 2026-12-19** (cafinnell's Claude, [PR 178](https://github.com/Jaketa12/duel-game/pull/178)): real casual 1v1 rounds with `Arena.Path` pointed at the map locally, two players, routes driven through the game's own movement.
- **Pad to enemy pad:** 4.50 s by the cellar (half line at 2.32 s), 6.32 s by the corridor. The checker's 3.65 s takes corners perfectly. Nothing to snag on.
- **Sightlines** (real raycasts, 3-stud grid, 4 body heights, both ways): yard to yard 0 of 45,000, pad to pad 0 of 9,604, red pad to blue half 0 of 42,728. Longest eye line 71.6 on a 2-stud grid (2 lines over 70, 94.6% under 50).
- **Slides** under both shutters. **Climbs:** landing, container and tank (7), crates, AC units, generator and east stack (6). **Vaults:** all three 3.5 walls.
- **Cellars:** a jump stops at the ceiling (feet 2.35 up) and you walk on, no stall.
- **Never-climb tops:** about 12 tries with slide-jumps and held jumps from the 7 perches; best feet height 13.5, nobody got up. At 50 and 65 degrees to a shutter, Space only jumps.
- **Rounds:** spawns, barriers and the next round work, no script errors.
- **Not tested:** the impulse grenade, phone frame rate, and a real fight between people.

## Changes
### Design to v1
| Change | Why |
|---|---|
| Two 2 x 2 vent stacks per half, 22 tall: at x -25..-23, z -19..-17 (court) and x 5..7, z -22..-20 (south of the block) | Knife counter rule, 1-stud grid: the knife approaches to the court crates (0.88 s in view), the container (0.78 s) and the generator (0.98 s) were over Relay's 0.55. With them: 0.43, 0.17 and 0.44 s. |
| Two more per half: x -23..-21, z -25..-23 (off the container's east corner) and x -1..1, z -37..-35 (north of the generator) | The same rule on the 0.5-stud grid: the container's best spot moves to its east corner (0.78 s) and the generator's to its north-west corner (0.56 s). With them: 0.02 and 0.14 s. Each stands 3 or more from other parts, so there are no slits. |
| Roles on every part, unused palette keys dropped | Relay's spec style. |
| World origin -400,0,-400 and `keepOut` boxes (Relay's parts and art, Skydeck, PrototypeMap, the Baseplate) | The design gave no origin. Relay's skyline art reaches x -340..340. |

### Review fixes (PR #178)
| Change | Why |
|---|---|
| The shutter is one visible solid part from 5 to 22; its invisible cap (7.5 to 28, CanQuery off) is gone | The cap collided but couldn't be queried, and the ledge code (`Ledge.find`, `Room.canStand`, `Ledge.pathClear`) only sees queryable parts. The visible shutter stopped at 7.5, the mantle limit, so a mantle taken at an angle could land on its 1-deep top and leave the body inside the cap. 22, not 19, matches the map's other never-climb tops: a 19 top would be 12 over the container (7), inside a full impulse launch. |

## Editing and rebuilding
The spec `assets/maps/Hoistline.json` is the source of truth. Every part comes from it, and its Blue half is generated by the 180-degree turn (a name ending `_R` gets a `_B` twin). To change the map:
1. Edit `Hoistline.json`.
2. Run `python -I assets/maps/check_map.py assets/maps/Hoistline.json` (about 20 s; `--step 0.5` for the fine grid). Every rule must pass.
3. Run `python -I assets/maps/mapgen.py assets/maps/Hoistline.json <outdir> -400,0,-400`.
4. Run `rojo build <outdir>/Hoistline.project.json -o assets/maps/Hoistline.rbxm`.
5. To try it in Studio, insert the `.rbxm`, or run `build.luau` in the command bar.

Don't hand-edit the `.rbxm`.

## Open questions
1. **Into the rotation?** Only after a Studio play-test. Then: a fixed list, a vote, or random per match?
2. **The corridor diagonal:** crate top to crate top through both mouths (75.8, full body). Keep it as the map's one long look, or add a baffle in the corridor?
3. **Impulse grenade:** the 22 tops are out of a full launch's reach from a 7 perch by only 0.5. If the impulse gets stronger, raise them to 24.
4. **Vent stacks:** eight 22-tall stacks were added for the knife rule. In an art pass they could become flues or pipes; they must stay never-climb.
5. **Cellar headroom:** 6.5, like Relay's dock door. Check in Studio that jumps inside bonk only briefly.
6. **Art pass:** none yet. When it's dressed, run `check_art.py` against this greybox.

## Related
- [[Relay]]: the rules and conventions this map is held to
- [[KT-Rooftop-Arena-Central-Tower]]: one landmark in the middle with ramps and low cover round it, as the hoist and mast
- [[KT-Blockout-Arena-Cover-Layout]]: greybox cover spacing
- [[Rounds]]: how the round system uses an arena
- [[Movement]]: the moves this map is built for
