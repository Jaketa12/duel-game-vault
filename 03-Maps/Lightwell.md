# Lightwell
#map

A greybox duel arena on two levels: a sunken light well runs down the middle of the roof at floor level (0), and roof decks 3 up ring it. The fight has a low road (the Well: slots, vault walls, a chicane) and a high road (the decks: a covered hall on one side, an open terrace on the other). Turned 180 degrees about the centre, so each team's hall faces the enemy's terrace across the half line. Greybox only: parts, no scripts.

- **Status:** greybox v1 (124 parts). Checked offline with `check_map.py`; not played in Studio yet. Not in the match rotation: `Config.Rounds.Arena.Path` is still `{ "Relay" }`. Added in the "Two greybox duel maps (not in rotation)" PR, branch `friend/duel-maps`.
- **Files:** `assets/maps/Lightwell.rbxm` (the model), `assets/maps/Lightwell.json` (the source spec), `assets/maps/mapgen.py` (builds the model), `assets/maps/check_map.py` (Relay's rules as a check). See [[#Editing and rebuilding]].
- **Based on:** [[Relay]] (its conventions, palette, materials and rules), [[Movement]], [[Rounds]], [[Knife-Plan]], [[Sniper-Plan]]. An original layout: the KT- and RV- notes in 03-Maps are genre references only.

![[Lightwell-plan.svg]]

## At a glance
- **Size:** the floor is 80 x 100; inside the parapets the roof is 78 x 98. The two pads are 88 apart.
- **Build:** 124 anchored parts (69 in the spec, the rest made by the 180-degree turn), SmoothPlastic and Concrete only, Relay's palette, in one Workspace folder, `Lightwell`.
- **Symmetry:** turned 180 degrees about the centre (`rot180`), not mirrored. Red spawns at -Z (the bottom of the plan), Blue at +Z. Red's hall is on the west, Blue's on the east.
- **Levels:** the Well floor at 0 (x -12..12, z -27..27), the roof decks at 3, perches at 6 and 7.
- **Landmark:** a non-colliding gantry and beacon 26-29.5 up over the Well's half line.
- **Pacing** (offline graph, sprint 26):
  - The earliest the two players can see each other is about 1.59 s after the start, about 48 studs apart, on the west flank (Red's hall to Blue's terrace).
  - Into the Well down the chute: 0.92 s.
  - Pad to enemy pad: 3.83 s.
- **Longest lines:** 61.3 on a 0.5-stud grid, 61.8 off it. No line of 70 or more. Nothing runs from spawn yard to spawn yard.
- **Spawns:** no line from pad to pad; a fighter on the pad sees none of the enemy half, and the enemy half sees none of a pad fighter (not even shins).

## Why this layout
- **A different shape from Relay.** Relay is three lanes on one floor. Lightwell is a ring of decks around a pit, so height is the main choice: drop into the Well for the close fight, or hold a deck edge and look down into it.
- **Shorter lines.** Relay's longest is 81.5; Lightwell's is 61.3, and 96% of linked pairs are under 50. Close and mid range: the long looks are from the terrace and the weir, and none reaches 70.
- **Turned, not mirrored.** Relay's open question 6 asked whether a later map should be rotation-symmetric; this one is. Here each flank pairs one team's closed hall with the other's open terrace, so neither team gets a better side: Red's hall faces Blue's terrace on the west, Blue's hall faces Red's terrace on the east.
- **Every crossing is a move or a door.** The half line is crossed by vaulting the Weir or a strip wall, sliding under the weir gate, or walking through a hall door.

## Layout
West is -X (left on the plan) and east is +X. Numbers are map-local studs: the origin is the centre of the floor's top, and y is the height above the floor. Red's half is described; Blue's is the same turned 180 degrees.

### Each spawn end
- **Deck:** a 14 x 10 spawn deck, 1 tall on the roof (top 4), holding an 8 x 8 pad. The pad top is at 4.5, so the round system spawns the root at 7.7.
- **Spawn wings:** two 16-tall walls (top 19) at x ±10..11 hide the pad from the sides.
- **Lip:** a 26.6-degree lip (1 over 2) drops off the front of the deck.
- **Shutter:** at z -36..-35, x -11..11, top 19. Its hazard beam leaves a 13-wide slot (x -6.5..6.5), 3.5 clear over the deck, under it.
- **Kerb:** a 4-tall vault wall (x -9..9, z -31..-30), 4 past the shutter slot: vault it out of the slide, or go round.
- **Leaving spawn:** slide under the shutter, or walk round either end (x 11..22 on the deck). The east way doglegs round a 19-tall blast wall at x 11..16, z -35..-34.
- **Corner plant rooms:** solid 16-tall blocks (top 19) fill the corners, x ±22..39, z -50..-30. A screen on each one's outer edge (z -50..-49) runs from its roof at 19 up to 29.

### The Well (x -12..12, floor 0)
- **Chute:** a 26.6-degree ramp (x -4..4, z -27..-21) from the south deck down into the Well.
- **Walls:** the west rim is the hall's 19-tall east wall. The east rim is open (a 3-tall deck edge to climb) except a 19-tall wall at z -8..0, set 0.2 in from the deck edge.
- **Cover:** a 3-tall vault wall (x -10..-4, z -17..-16) and a 6-tall box (x 5..9, z -13..-9; mantle).
- **Sluice wall:** a 19-tall chicane wall at z -6..-5 from x -12 to 4. Its gap is x 4..12, at the east end.

### West: the hall and the outer strip
- **Hall:** x -29..-14, z -30..0, on the deck. Inside it is 9.5 tall (3 to 12.5) under a solid roof block (top 19).
- **Doors:** south x -21..-16, north x -27..-22 (onto the half line), and a strip door on the west wall at z -14..-9.
- **Inside:** two pillars (x -23..-20, z -17..-13 and x -25..-21, z -23..-20) break the long inside lines; a crate (top 6, x -19..-14.2) and a vault wall (top 6, x -18..-14.2), both 0.2 off the east wall.
- **Outer strip:** x -39..-29, the deck between the hall and the west parapet.

### East: the terrace
- The open deck x 12..40.
- **Tank:** top 7 (x 33..39, z -26..-20), a 4-high climb from the deck. It looks up the east edge.
- **Pipe stack:** 19 tall, off the tank's north-west corner. Dead ground for a knife run at the tank.
- **Hopper house:** 19 tall (x 22..28, z -24..-14). Hides the terrace middle from the tank.
- **Cooling tower:** 19 tall (x 18..30, z -9..-4). Screens the enemy hall's south door.
- **Other cover:** a 3-tall duct (x 14..19, z -13..-12) and a crate (top 6, x 33..36, z -11..-8).

### The half line (z = 0), west to east
| Feature | Where | Numbers | How you cross |
|---|---|---|---|
| Strip wall | x -39..-29 | 3 tall on the deck (top 6), 1 thick | vault |
| Red hall's north door | x -27..-22 | 5 wide, 9.5 tall, under the hall roof | walk |
| Blue weir gate | x -12.2..-8 | slot 3.5 clear under a beam, 19-tall gate above | slide |
| Blue weir | x -8..-4 | 3 tall, 1 thick, in the Well | vault (or stand on it) |
| Sluice post | x -4..4 | 19 tall, 2 thick | no way through |
| Red weir | x 4..8 | 3 tall | vault |
| Red weir gate | x 8..12.2 | slot 3.5 clear | slide |
| Blue hall's south door | x 22..27 | 5 wide, 9.5 tall | walk |
| Blue strip wall | x 29..39 | 3 tall on the deck | vault |

### Edges
- **Walls:** a 2-tall parapet on the deck all round, topped by 24-tall screens at 0.6 transparency (to 29). In the corners the plant rooms (top 19) stand in for the parapet, and a screen on each one's outer edge carries the end up to 29, so the ends are closed to 29 all the way across.
- **Lobby gates:** one at each end, x -4..4. Each holds an `EntranceBarrier` and leads to a gate landing (top 3) at |z| 50..52.
- **Backdrop:** a building body under the roof. No art yet.

## Movement features
Offline only: from the part list and Movement.luau's numbers, not yet tried with the real movement code.

| Move | Where | Numbers |
|---|---|---|
| Slide under (3.5) | shutter slot (x -6.5..6.5, over the deck) | 13 wide |
| | weir gate slots (x 8..12.2 and x -12.2..-8, over the Well floor) | 4.2 wide, on the half line |
| Vault (3-4) | spawn kerb (4), weirs (3), strip walls (3), hall vault wall (3), Well vault wall (3), terrace duct (3) | all 1 thick |
| Climb (3-4) | the open deck edges from the Well (3); tank (4 from the deck); crates (3 from the deck) | |
| Mantle (6) | the Well box from the Well floor | the only climb over 4.5 |
| Ramp slide | spawn lip, chute (both 26.6 degrees) | the chute drops a slide from the deck into the Well |
| Drop | any open deck edge into the Well | 3 |

No rise between 1 and 1.25 anywhere (the step and the vault overlap there). Headroom is 6.5 or more wherever a fighter stands under something (the hall: 6.5 over the crate and vault-wall tops).

### Never-climb
- **What must not be stood on:** every such top is 19: the plant rooms, hall roof, Well walls, sluice wall, sluice post, weir gates, shutters, spawn wings, blast walls, pipe stacks, hopper houses and cooling towers. The gate tops (16) are too thin to stand on.
- **Reach from the top perch:** from the tank or the kerb (7), a slide-jump lands up to 8.79 higher. The margin to the 19 tops is 3.21, the same as Relay's.
- **Impulse grenade:** a full launch rises about 14.5 (Gadgets.Impulse.Speed 80, gravity 220), so it can land on a 19 top from a 7 perch (12 below). This is the same on Relay: see [[#Open questions]].

## Sightlines
**How it was checked.**
- **Offline only, with `check_map.py`** on the generated part list. Every pair of standing spots, one in each half, on a 0.5-stud grid: 19,374 sight spots, 94 million pairs, 2.68% linked. A pair counts as seeing each other if any ray from one's eye (4.5) reaches the other at 0.7, 1.2, 3.0 or 4.5. Random threads are hill-climbed for the longest off-grid line.
- **Not yet in Studio.**

**Spawns**
- From spawn yard to spawn yard (both feet past |z| 32): 0 lines.
- Pad to pad: 0 of 405,000 rays.
- A fighter on the pad sees none of the enemy half (0 of 1,239,936 pad-eye pairs).
- The enemy half sees nothing of a pad fighter, not even the shins.

**Longest lines**
| | Length | Where |
|---|---|---|
| Longest on the grid | 61.3 | the Well floor by the half line to the far spawn-end deck beside a plant room; one way, chest height only |
| Longest off the grid | 61.8 | a thread from the near spawn-end deck beside a plant room to the Well floor just past the weir gate |
| 70 or more | none | |

**Range bands** (share of linked pairs, all heights; 0.5-stud grid)
| 0-15 | 15-30 | 30-50 | 50-70 | 70+ |
|---|---|---|---|---|
| 16.4% | 39.7% | 39.6% | 4.4% | 0.0% |

**First contact** (both players sprinting from the pads)
- The earliest two players can see each other is 1.59 s, at about 48 studs: Red inside its hall, looking out of the strip door (there at 1.49 s), and Blue on its terrace by the west parapet (1.59 s). Upper body only (3.0 and 4.5).

| Band | 0-15 | 15-30 | 30-50 | 50-70 | 70+ |
|---|---|---|---|---|---|
| Earliest | 1.84 s | 1.69 s | 1.59 s | 1.59 s | - |

**Power positions** (share of the enemy half's spots seen from the best spot; knife = the least time in view on the best approach from the enemy pad; 0.5-stud grid)
| Position | Best spot sees | Mean | Knife approach |
|---|---|---|---|
| On the weir (half line) | 24.1% | 21.4% | 0.05 s |
| Well floor | 21.8% | 1.3% | 0.19 s |
| Terrace deck | 14.5% | 3.6% | 0.01 s |
| Terrace crate | 12.6% | 11.6% | 0.06 s |
| Strip wall top | 11.6-12.2% | 10.9-11.6% | 0.02-0.22 s |
| Tank | 11.2% | 10.5% | 0.05 s |
| West deck (outside the hall) | 10.7% | 3.7% | 0.04 s |
| Hall crate, Well box, kerb, hall vault wall | 0.7-1.7% | | 0.01-0.22 s |

- The strongest perch, the weir top, sees 24.1%: under Relay's dock (34%).
- Every perch has a knife approach with 0.31 s or less in view (the limit, from Relay, is 0.55).

## Routes and timings
Offline (the check's movement graph on the 1-stud grid, sprint 26), from the Red pad. Blue matches within 0.01 s.

| Route | Time | Notes |
|---|---|---|
| South deck | 0.27 s | off the lip |
| West and east decks | 0.49 s | round the shutter |
| Spawn kerb top | 0.81 s | |
| Well floor | 0.92 s | down the chute |
| Hall vault wall | 1.40 s | |
| Tank | 1.83 s | |
| Well box | 1.87 s | |
| Red first past the half line | 1.94 s | |
| Weir | 2.20 s | |
| Enemy pad | 3.83 s | |

## Round system
- **Folder:** `Workspace.Lightwell` holds `Floor`, `SpawnRed`, `SpawnBlue` and two `EntranceBarrier` parts as direct children, everything `Arena.find` needs.
- **Bounds:** the floor's extents plus `BoundsMargin` 2 give |x| ≤ 42 and |z| ≤ 52, with the root up to 24 above the floor (`Arena.contains` tests the root, which is 3.2 over the feet, so the feet can reach about 20.8). The highest a root gets is 7 + 6.79 (a slide-jump) + 3.2 = 16.99.
- **Barriers:** both `EntranceBarrier` parts are invisible and off outside a match (CanCollide and CanQuery false), x -4..4, from the deck (3) to 31.
- **Spawns:** the root goes 3.2 above the pad top: 7.7.
- **Position:** the model sits at world (400, 0, -400), so the floor spans x 360..440 and z -450..-350. That's clear of Relay's parts and skyline art (which reach x 340), Skydeck, PrototypeMap and the Baseplate; the spec's `keepOut` boxes make mapgen fail if that changes.
- **Not in the rotation.** To fight a round on it in a local test, insert the `.rbxm` and point `Config.Rounds.Arena.Path` at `{ "Lightwell" }` (don't commit that).
- **Lobby link:** the gate landings (|z| 50..52) are a no-loiter zone; a lobby walkway should end at |z| ≥ 53.

## Play-test results
**Played in CAF-TEST on 2026-12-19** (cafinnell's Claude, [PR 178](https://github.com/Jaketa12/duel-game/pull/178)): real casual 1v1 rounds with `Arena.Path` pointed at the map locally, two players, routes driven through the game's own movement.
- **Pad to enemy pad:** 5.37 s through the hall (half line at 2.63 s). The Well route works end to end (under the shutter, over the kerb, down the chute, round the chicane, over the weir or under its gate, up the far chute); it has no single clean time. The checker's best is 3.84 s.
- **Sightlines** (real raycasts, 3-stud grid, 4 body heights, both ways): yard to yard 0 of 36,992, pad to pad 0 of 9,604, red pad to blue half 0 of 49,784. Longest eye line 57.3 on a 2-stud grid (95.9% under 50).
- **Slides** under both shutters and the weir gate. **Vaults:** kerb, weir, strip wall, hall low wall, Well wall, terrace duct, and the hall and terrace crates from the deck. **Climbs:** Well box, deck edge from the Well, tank.
- **Strafing** along the east Well wall and past the hall crate: no stall.
- **Never-climb tops:** 8 tries from the tank, kerb, crates and Well box; best feet height 12.7, nobody got up.
- **Plant room roofs** (put there by script, not launched): the screens stop you at the end and at the side, jumping too.
- **Watch for:** coming over the far kerb, a slide pressed late stops you at the shutter and you walk round its end. Not a trap.
- **Rounds:** spawns, barriers and the next round work, no script errors.
- **Not tested:** the impulse grenade, phone frame rate, and a real fight between people.

## Changes
### Design to v1
| Change | Why |
|---|---|
| Hall ceiling raised from 12 to 12.5 (the roof block's underside, the hall walls and both pillars) | Headroom rule: the hall crate and vault wall (tops 6) had only 6.0 clear under it. Relay's lowest headroom is 6.5. |
| East Well wall set 0.2 in from the deck edge (x 12 to 12.2); the weir gate and its beam carried to x 12.2 to meet it | Same-plane edge rule: the 3-tall deck edge ran on into the 19-tall wall in the same plane, the strafe stall Relay fixed by setting its plinth boxes 0.2 in. It also closed a grazing 67.9 line past the wall's corner, so the longest line fell to 61.3. |
| World origin 400,0,-400 instead of 300,0,-450 | At 300,0,-450 the map would sit inside Relay's skyline art (three towers and the ground mesh). Relay's art reaches x -340..340. |
| `keepOut` boxes for Relay's art and Skydeck, added to the three from the design | So mapgen fails if a later move overlaps them. |
| `mapCheck.ground` [0, 3] | The decks are walking ground as well as the Well floor, so the half-line rule treats both as open floor. The weir tops and the Well's vault wall are at 3 too, but you can only climb onto them, so check_map counts them as raised. |

### Review fixes (PR #178)
| Change | Why |
|---|---|
| A screen (0.6 transparent) on each plant room's outer edge, x ±22..39, z -50..-49, from 19 to 29 | The end screens only covered \|x\| 5..22, so above the plant rooms (top 19) the arena end was open. An impulse launch from the tank (top 7, 4 from the plant room) or a strip wall (top 6, onto the hall roof) lands on a plant room roof, and a fighter could walk off the end there, fall below the floor and be killed. The screens are see-through, so the sight numbers don't change. |

## Editing and rebuilding
The spec `assets/maps/Lightwell.json` is the source of truth. Every part comes from it, and its Blue half is generated by the 180-degree turn (a name ending `_R` gets a `_B` twin). To change the map:
1. Edit `Lightwell.json`.
2. Run `python -I assets/maps/check_map.py assets/maps/Lightwell.json` (about 20 s; `--step 0.5` for the fine grid). Every rule must pass.
3. Run `python -I assets/maps/mapgen.py assets/maps/Lightwell.json <outdir> 400,0,-400`.
4. Run `rojo build <outdir>/Lightwell.project.json -o assets/maps/Lightwell.rbxm`.
5. To try it in Studio, insert the `.rbxm`, or run `build.luau` in the command bar.

Don't hand-edit the `.rbxm`.

## Open questions
1. **Into the rotation?** Only after a Studio play-test. Then: a fixed list, a vote, or random per match?
2. **Impulse grenade and the 19 tops:** a full launch (about 14.5) lands on a 19 top from a 7 perch, here and on Relay (Relay.md's rule for gadgets was under about 9.7). Lower the impulse's speed, raise every never-climb top to about 23, or accept roof landings (bounds allow the root to 24, the feet about 20.8)? The design suggested raising only the pipe stacks, hopper houses, cooling towers and sluice wall; that leaves the plant rooms, hall roofs and Well walls in reach, so it was left for a game-wide call.
3. **The weir top** is the strongest spot (24%) and sits on the half line, so both teams can reach it. Keep it standable, or cap it so it is only a vault?
4. **Gantry landmark:** it is non-colliding and 26 up. Is it visible enough from the pads?
5. **Art pass:** none yet. When it's dressed, run `check_art.py` against this greybox.

## Related
- [[Relay]]: the rules and conventions this map is held to
- [[KT-Rooftop-Covered-Interior-Room]]: the covered room with several entrances, as the hall
- [[KT-Rooftop-Sightline-Raised-Platform]]: a raised spot with a long look and cover, as the tank
- [[Rounds]]: how the round system uses an arena
- [[Movement]]: the moves this map is built for
