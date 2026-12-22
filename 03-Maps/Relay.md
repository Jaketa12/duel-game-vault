# Relay
#map

Our first duel map: a small rooftop arena for 1v1 knife and sniper fights, mirrored end to end. Every way across the half line runs through a slot, a door, a ramp or a ledge. The fast ways are moves: slides, vaults and mantles. Greybox only: parts, no scripts.

- **Status:** greybox v2e (158 parts). Built and play-tested in CAF-TEST on 2026-12-02 and 2026-12-03. Merged in [PR 11](https://github.com/Jaketa12/duel-game/pull/11). The match arena since [PR 14](https://github.com/Jaketa12/duel-game/pull/14) (`Arena.Path` = `{ "Relay" }`).
- **Files:** `assets/maps/Relay.rbxm` (the model), `assets/maps/Relay.json` (the source spec), `assets/maps/mapgen.py` (builds the model from the spec). See [[#Editing and rebuilding]].
- **Based on:** [[vision|Vision]], [[Core]], [[Movement]], [[Rounds]], [[Knife-Plan]], [[Sniper-Plan]], and the rooftop references in 03-Maps.

![[Relay-plan.svg]]

![[Relay-overview.jpg]]

## At a glance
- **Size:** the floor is 74 x 110 and the walkable area 72 x 108. The two pads are 96 apart.
- **Build:** 158 anchored parts, SmoothPlastic and Concrete only, in one Workspace folder, `Relay`.
- **Symmetry:** mirrored across the half line (z = 0). Red spawns at -Z (the bottom of the plan), Blue at +Z.
- **Lanes:** three per half. West is close range, the centre mid range and the east long range.
- **Landmark:** a 50-stud mast in the middle.
- **Pacing** (sprint 26):
  - The earliest the two players can see each other is about 1.25 s after the start, about 61 studs apart, upper body only over the plinth.
  - A boosted slide from the pad reaches the plinth top in 1.48 s.
  - Pad to enemy pad takes 4.3 s.
- **Longest lines:** 81.5 on a 0.5-stud grid (upper body, over the plinth) and 73.4 for legs only. Off the grid, the longest thin thread is 82.7. Nothing runs from spawn yard to spawn yard.
- **Spawns:** no line from pad to pad, and a fighter on the pad sees none of the enemy half.

## Why this layout
I built three designs, each from a different angle:
- **Skidway** (movement first): raised spawn decks, a slide chute and a catwalk.
- **Cistern** (weapon fairness first): a covered pump room ringed by short, mid and long zones.
- **Relay** (landmark and readability first, in the style of the Knife Tools rooftops).

Three judges scored them. Their lenses were movement, weapon fairness and pacing, and round-system fit and readability.

| Design | Movement | Fairness and pacing | Round fit and readability | Total |
|---|---|---|---|---|
| **Relay** | 7 | **8** | 7 | **22** |
| Cistern | 5.5 | 6 | **8** | 19.5 |
| Skidway | **6** | 4 | 5 | 15 |

Relay won two of the three judges. Skidway was the most open map: 42% of its floor faced a line of 80+ studs, which hands the map to the sniper. The final version keeps Relay's layout, fixes everything the judges and play-tests flagged, and takes a few ideas from the other two:
- From Skidway: real 26.6° slide ramps, and one slide-jump gap tuned on the real movement code.
- From Cistern:
  - a walk-round next to every slide slot, so slides stay optional;
  - a covered flank onto the sniper perch;
  - the rule that never-climb tops sit well above jump reach.

**It fits our movement**
- Every crossing of the half line passes a slot, a door, a ramp or a ledge. There's no flat open-floor lane between the halves.
  - The fast crossings are moves: slide through a pump vent or a duct, vault the pump baffle, mantle a generator ledge or the dock face.
  - The pump doors, the dock door, the plinth top and the dock ramps are walks.
- Every vault wall is 3 to 4 tall and at most 4 thick. The wider low blocks (the corner crate, and the crate step from the south) are mantles.
- Every high perch is a mantle, 6 or 7 tall, inside the 7.5 limit. The low walls and the baffle can be stood on (eye 7.5 to 8.5).
- Everything taller is 19 or more, so no jump reaches it ([[#Never-climb]]).
- Slide-under slots are 3.5 clear. You slide under them; walking is meant to be blocked (a walking body could squeeze under two of them until [PR 33](https://github.com/Jaketa12/duel-game/pull/33), see [[#Code issues found]]).
- Every ramp is 26.6°. A slide down one holds or gains speed: the dock ramp is worth about +11 against flat ground.
- The 16-stud gap from the plinth to the dock needs a boosted slide-jump.

**It is fair to knife and sniper**
- **The east side is the sniper's.** The dock (7 tall) is the strongest perch, and the longest lines run there.
- **The west side is the knife's.** It has close cover and a roofed room, the Pump House, and its lines are short.
- **The centre is the mid fight**, at the plinth and around the mast.
- **Each perch has a counter.**
  - The dock's west face is dead ground: a knife player reaches the foot of it through the east duct or the dock door without being seen.
  - The least-exposed knife approach onto the dock is 0.40 s in view.
- **Range mix:** of all the lines between the halves, 8% are under 15 studs, 33% are 15-30, 37% are 30-50, 22% are 50-70 and under 1% are 70+ (see [[#Sightlines]]). The longest line, about 83, is well inside the sniper's 4x zoom range (about 117).

**It is readable**
- The mast reads from the yards and the lanes. From the pads at eye level the shutter hides it; it shows when you look up about 25°.
- Each end has a team-coloured shutter, hut, spawn wings and floor paint, so you always know which half you're in.
- First contact comes early, which suits 2-minute rounds ([[Core]]).

## Layout
West is -X (left on the plan) and east is +X. Numbers are map-local studs: the origin is the centre of the floor's top, and y is the height above the floor.

### Each spawn end
- **Deck:** 16 x 11 and 1.5 tall, holding an 8 x 8 pad. The pad top is at 2, so the round system spawns the root at 5.2.
- **Spawn wings:** two 19-tall walls at x ±8..9 hide the pad from the sides.
- **Lip:** a 26.6° ramp drops off the front of the deck. A boosted slide holds about 37.6 over it, which is about 2.5 more than flat ground: a small boost, not a launch.
- **Shutter:** a team-coloured shutter stands at z -31..-30. Its hazard beam leaves a 13-wide slot, 3.5 clear, under it.
- **Leaving spawn:** slide under the shutter, or walk round either end (4.5 wide to the west, 5 to the east).

### West lane (x -36..-17): close range
| Part | Where | Height | Move |
|---|---|---|---|
| Corner crate | x -31..-26, z -48..-43 | 3 | mantle (diagonal vaults over its corners only) |
| Crate step | x -27..-24, z -35.5..-31 | 3 | mantle from the south, vault from the side. It sits 1 back from the crates' west face, so a body sliding along that face doesn't catch on it. |
| Crates | x -28..-23, z -31..-26 | 6 | mantle |
| Tank | x -36..-31, z -25..-20, against the wall | 7 | mantle |
| Vault wall | x -30..-22, z -15..-14 | 3 | vault |

**The hut** (x -17..-12, z -32..-12, 19 tall) separates the west lane from the centre lane. Its walk-through door at z -29..-24 is 5 wide and 7.5 tall.
- North of the hut's tip (z -12), a 7-wide corridor (x -18..-11) runs between the Pump House's east wall and the plinth to the west duct.
- From the west lane you enter the corridor round the hut's NW corner, a 3.16-wide bend: you have to head at least 21° east of north.
- From the centre lane you drop off the plinth's west edge.
- A 1 x 1 post fills the gap between the hut's NE tip and the plinth corner (v2c, see [[#Changes]]).

### Centre lane (x -12..12.5)
- **AC cabinets** (7 tall, mantle): one at x -12..-3 and the other at x 3..12.5, both at z -23..-19.
- **AC gap:** the 6-wide gap between the cabinets lines up with the plinth ramp.
- **Billboard** (x 12.5..13.5, 19 tall): separates the centre lane from the east lane. It is solid to the floor except for a 6-long slide slot at z -19..-13, near the plinth end.
- **Billboard tip post** (x 11..12.5, z -12..-11, 19 tall): fills the diagonal slot between the plinth's SE corner and the billboard's north leg (v2d, see [[#Changes]]).

### East lane (x 13.5..36): long range
| Part | Where | Height | Move |
|---|---|---|---|
| Container | x 13.5..21, z -33..-24 | 9.5, then 19 | never climbable |
| Vault wall | x 21..27, z -27..-26 | 3 | vault |
| AC unit | x 21..27.3, z -20..-15 | 6 | mantle |
| Dock ramp | x 27..36, z -25..-11 | rises 0 to 7 at 26.6° | run or slide up |

### The half line (z = 0), west to east
| Feature | Where | Numbers | How you cross |
|---|---|---|---|
| **Pump House** | x -36..-18, z -9..9 | 16 x 16 room, 11 tall, under a 19-tall roof block | doors (4.4 x 7.5) at x -30..-25.6, slide vents (4 x 3.5) at x -23..-19 |
| Pump machine | x -30..-25, z -2.5..2.5 | floor to ceiling | blocks the door-to-door line |
| Pump baffle | x -25.3..-18.7, z ±0.5 | 4 tall, 1 thick | vault it between the vents, or go round the machine's west side |
| Pump door jambs | x -25.6..-24.7 | 7.5 tall | narrow each door to 4.4 |
| **West duct** | slot x -17..-12.3 | 4.7 wide, 3.5 clear, under a pipe and a 19-tall sign | slide |
| Duct posts | x -18.3..-17 and x -12.3..-10.7 | 3.8 tall | one at each end of the slot, to block long low lines |
| **Plinth** | x -11..11, z -11..11 | 3 tall, ramps north and south, 4-tall boxes near the corners (set 0.2 in from the plinth's faces, with a thin filler sealing each box corner against its tip post) | walk, vault |
| Mast | x -4..4 | 50 tall, with orange bands and a red beacon | the landmark |
| **Generator** | x 9..15, z -4..4 | 7 tall | mantle a ledge |
| Generator stacks | GenStack z -1..1, GenStackW x 9..10 | 19 tall | split the top into two 5 x 3 ledges, one facing each half |
| **East duct** | slot x 17.5..22 | 4.5 wide, 3.5 clear | slide |
| East duct post | x 14.7..17.5 | 3.8 tall | blocks the duct's leg-height line |
| **Dock door** | x 22..27 | 5 wide, 6.5 tall (the lintel's underside) | walk |
| **Dock** | x 27..36, z -11..11 | 7 tall | mantle its west face, or take a ramp |
| Dock post | x 27..28, z -1.5..1.5 | 12 above the dock top | cover at the half line |

### Edges
- **Walls:** a 2-tall parapet runs all round, topped by 28-tall screens at 0.6 transparency. You can see the skyline through them, but they block players and bullets. The end screens meet the side screens, so the corners are closed.
- **Lobby gates:** one at each end, x -4..4. Each holds an `EntranceBarrier` and leads to a gate landing at |z| 55..57.
- **Backdrop:** non-colliding skyline towers outside, and a building body under the roof.

## Movement features
All of these were play-tested in CAF-TEST against the real movement code (see [[#Play-test results]]).

| Move | Where | What was measured |
|---|---|---|
| Slide under (3.5) | shutter slot (x -6.5..6.5) | A boosted slide goes 38 → 36.1 under the beam and reaches the plinth ramp in 1.22 s. Slides at x ±5.4 stop on the cabinet faces. |
| | billboard slot (z ±13..19, x 12.5..13.5) | Boosted both ways about 35.7 in and 35 out; plain about 24 → 23. Clean from z -18 to -14. A slide into the filled part stops safely and backs out. |
| | west duct (x -17..-12.3) | Clean band x -16.0..-13.3 (2.7). Aim within about 10° of straight. Boosted 33.8 → 32.4. A slide that ends under the pipe crawls out in about 1 stud. |
| | east duct (x 17.5..22) and the dock door next to it | Slide band x 18.5..26. Boosted 32.6 → 30.6. |
| | pump vents (x -23..-19) | Band x -22..-20. A boosted slide in through the south vent stops at the baffle. |
| Vault (3-4) | vault walls, plinth boxes (from the plinth top), crate step (from the side), pump baffle | Baffle: a standing vault exits at 22, a sprint vault at 26. Vaulting the baffle mid-slide exits at 31.5; the window is the last 2.5 studs before the baffle (about 0.1 s). From the plinth top, both boxes vault straight on. About a third of straight-on runs, the ones nearest the tip post, refuse, because there is no room to land beside the post. Crate step from the west or east: a vault, landing about 3 past it (run 17). |
| Mantle (6-7) | dock face, generator ledges, cabinets, tank, AC unit, crates, corner crate, crate step from the south | Generator: about 0.45 s onto a ledge from its south (Red) or north (Blue) face, or its east face at \|z\| ≥ 2.5. The west face is blocked by GenStackW. The dock face mantles anywhere except within 0.9 of the dock post (\|z\| < 2.4 straight on, up to 3.1 at 45°). Plinth boxes from the floor: a mantle straight on; at 30° off it's a coin flip, and from about 38° toward the post it refuses (the ledge check lands on the plinth beside the box). |
| Ramp slide | spawn lip, plinth ramps, dock ramps (all 26.6°) | Down the dock ramp a boosted slide gains 3.0 (+11.6 against flat), a plain one +4.1. Down the plinth ramp it is about +4.5 against flat, and the spawn lip about +2.5. Up a ramp a slide ends partway, and you stand and sprint on. |
| Gap: plinth to dock | 16 studs, from the plinth's east edge (x 11) between the corner box and the generator (body centre z -8..-5) | Needs about 29 speed at the jump. A boosted slide-jump with an air-mantle made it 5 of 5 (Red and Blue). An unboosted slide-jump lands at x 25, a sprint jump at x 24: short, as designed. A sprint jump off the corner box top makes it 2 of 6 (about a 15 ms window). |
| Gap: generator to dock | 12 studs, from the ledge's east edge (x 15) | A sprint jump makes it, landing or with an air-mantle, in about 0.7 s. A walk jump needs the air-mantle, and a standing jump falls short. Take off at least 2.5 from the half line, or the dock post bonks you. The reverse, a boosted slide-jump from the dock onto the ledge, works too. |
| Perch on the baffle | Pump House | You can stand on the 4-tall baffle top (eye 8.5, under the 11 roof). It overlooks only the closed room and leaves you open to both doors. |
| Jump up | any top up to 7 | A plain jump lands up to 7.8 above take-off, so the 6-7 perches can also be jumped onto (run 17: the plinth boxes from the floor). The mantle is the reliable way up. |
| Don't jump into the dock door | dock door (6.5 clear) | A jump carries through only if it starts close: a sprint jump within 1.1 of the lintel face, a boosted slide-jump within 2. From further out the head meets the lintel. In Studio the bonk is short: a sprint jump from 3.75 out was back to 26 within 0.07 s. A standing jump in the doorway tops out at 5.28 (8.70 on open floor). Walking and sliding through are clean. The pump doors (7.5) are roomier. |

Small grazes: touching a duct post, the east duct post, a vent post or a door jamb costs 0.03-0.13 s, and every case recovers without stopping. The clean ranges are the bands above.

### Never-climb
- **What must not be stood on:** every such part is 19 tall: the hut, billboard, shutter, container top, signs, generator stacks, dock post (top 19), Pump House roof and spawn wings. The gate tops are 13.
- **Reach from the top perch:** from the highest perch (7), the slide-jump's landing (8.79 above take-off) sets the reach, not the air-mantle (7.5).
  - Margin to the 19-tall tops: 3.2 (4.2 for a plain jump).
  - The tightest margin on the map is the 13-tall gate tops against a slide-jump off the pad: 2.2. They are also only about 0.6 deep.
- **Tested:** 22 attempts from every perch, with sprint jumps, slide-jumps, air-mantles and one chain, all failed. The highest root anywhere was 16.7 (feet 13.7, a slide-jump off the dock). The highest standing root was 10.5.
- **Rule for later gadgets:** an impulse grenade or launcher must keep the rise under about 9.7 from a 7-tall top and under about 8.7 from the pad, or tops become reachable. The impulse breaks this rule: thrown straight down at your own feet it lifts you 14.4 studs since [PR 201](https://github.com/Jaketa12/duel-game/pull/201) (7.6 before), so the 19-tall tops are in reach from a 7-tall top, and the 13-tall gate tops from the pad. What to do about it is open: [[Lightwell]] → Open questions 2.

## Sightlines
**How it was checked.**
- **Offline, on the generated part list:**
  - Every pair of standing spots, one in each half, on a 0.5-stud grid: 22,840 spots. A pair counts as seeing each other if any ray from one's eye (4.5) reaches the other at 0.7, 1.2, 3.0 or 4.5.
  - 60 million random lines, hill-climbed to find the longest thin threads.
  - Silhouette: how much of a 1.8-wide body is visible along a line.
- **In Studio:** a 3-stud sample with real raycasts.

**Spawns**
- From spawn yard to spawn yard (both feet past |z| 32): 0 lines, on the grid, off it and in Studio.
- Pad to pad: 0 of 52,488 rays (Studio: 0 of 7,500).
- A fighter on the pad sees none of the enemy half.
- The only thing of a pad fighter the enemy can see is the shins: up to about 1.2 above the pad, under the shutter beam. They show to 228 floor spots just past the plinth, at 60-67 studs, and the earliest an enemy gets there is 1.31 s.

**Longest lines**
| | Length | Where |
|---|---|---|
| Longest on the grid | 81.5 | upper body only, from the far CabinetW top to the near SE yard, over the plinth; 10.5% of a body shows |
| Longest off the grid | 82.7 | a thin thread over the plinth |
| Longest with a quarter of a body showing | 76.8 | east floor to the far CabinetE top |
| Longest with 40% showing | 76.2 | enemy spawn deck to the far CabinetW top |
| Through the dock door | 51.1 | |
| East duct / west duct | 77.2 / 72.1 | |
| Legs only | 73.4 | |

- No line of 78 or more shows a quarter of a body.
- Of the 4.9 million linked pairs, 6 are 80 or longer, all over the plinth. 34,616 (0.7%) are 70 or longer, and 30,636 of those run over the plinth.

**Range bands** (share of linked pairs, all heights)
| 0-15 | 15-30 | 30-50 | 50-70 | 70+ |
|---|---|---|---|---|
| 8.4% | 32.7% | 36.8% | 21.5% | 0.7% |

By lane, with both ends in the lane (measured on v2d, before the corner fillers):
- **West:** 20 / 38 / 39 / 3 / 0%, longest 60.7. The knife lane.
- **Centre:** 9.5 / 36 / 39 / 13.5 / 2%, longest 76.8.
- **East:** 8 / 33 / 34 / 25 / 0.1%, longest 76.3. The sniper lane.

**First contact** (both players sprinting from the pads)
- The earliest two players can see each other is about 1.25 s, at about 61 studs, upper body only, over the plinth.
- The earliest by range band:

| Band | 0-15 | 15-30 | 30-50 | 50-70 | 70+ |
|---|---|---|---|---|---|
| Earliest | 1.59 s | 1.31 s | 1.26 s | 1.24 s | 1.28 s |

- Pre-aim: of the spots an enemy can reach by 1.6 s, 11.5% can be pre-aimed from a spot you can reach by then. That rises to 26% by 2.0 s and 34% by 2.5 s.

**Power positions** (share of the enemy half's standing spots seen from the best spot; knife = the least time in view on the best approach)
| Position | Best spot sees | Longest line | Knife approach |
|---|---|---|---|
| Dock | 34% (mean 23%) | 67 | 0.40 s |
| Dock ramp | 24% | 72 | 0.20 s |
| AC unit top | 14% | 73 | 0.49 s |
| Pump room floor | 10% | 65 | 0.02 s |
| Plinth boxes | 9% | 70 | 0.02-0.19 s |
| Cabinets | 7-8% | 77-82 | 0.10-0.23 s |
| Tank, crates, crate step, corner crate | 0.9-1.4% | 55-74 | 0.06-0.54 s |
| Generator ledge | 0.1% | 17 | 0.06 s |

**Accepted lines**
- 73.2 past the hut's NW corner, from the west lane to the far centre (about half a body).
- The over-the-plinth lines between the cabinet tops and the far yards (76-82). The plinth and mast are meant to be the mid fight.
- **Studio sample** (3-stud grid, real raycasts): the longest line is 73.3, cabinet top to far floor, and 2,573 of 93,936 sampled pairs are linked (2.7%). Nothing runs from yard to yard, and 0 of 7,500 rays go pad to pad.

## Routes and timings
Measured in Studio from the Red pad, sprint 26, 60 fps. Blue mirrors within 0.02 s.

| Route | Time | Notes |
|---|---|---|
| Boosted slide to the plinth top | 1.48 s | through the shutter slot and the AC gap; v1 also 1.48 |
| Sprint to the plinth | 1.86 s | v1 |
| Pump room via the south vent (boosted slide) | 1.87 s | v1 1.88 |
| Pump room via the south door | 2.16 s | v1 2.16 |
| West duct, through the hut door | 2.33 s | v1 2.33 |
| Dock, Red end | 2.37 s | v1 |
| Enemy pad | 4.34 s | v1 |
| Pump House vent to vent: slide, vault the baffle mid-slide, slide | 0.78 s | the fast line |
| Pump House vent to vent: slide, stop, vault, slide | 1.09 s | |
| Pump House, walk round the machine's west side | 1.35 s | walk 18 |
| Generator ledge to dock (sprint jump) | 0.70 s | take-off to landing |

## Round system
- **Folder:** `Workspace.Relay` holds `Floor`, `SpawnRed`, `SpawnBlue` and two `EntranceBarrier` parts as direct children, which is everything `Arena.find` needs.
- **Bounds:** the floor's extents plus `BoundsMargin` 2 give |x| ≤ 39 and |z| ≤ 57, with feet allowed up to 24 above the floor. Tested: no jump, slide-jump or chain got past them (the highest feet were 13.7, the furthest |x| 37.1).
- **Barriers:** both `EntranceBarrier` parts are invisible and off (CanCollide and CanQuery false) outside a match. The server turns them on during a match. Tested: on in every phase from Intro to MatchEnd and off again in Waiting. The gate blocked every attempt during a fight, and 9,918 rays per gate opening hit the barrier.
- **Spawns:** tested at every countdown of a six-round match: the root is placed 3.2 above the pad top (5.2), facing the other end.
- **Turning it on:** done in [PR 14](https://github.com/Jaketa12/duel-game/pull/14): `Config.Rounds.Arena.Path` is `{ "Relay" }`.
- **Position:** the model sits at world (0, 0, -400), so the floor spans x -37..37 and z -455..-345 with its top at y 0. That's clear of the default Baseplate and SpawnLocation at the origin, matching CAF-TEST.
  - To move it after inserting it (a Folder has no pivot), move every part by the same offset, measured from the floor:
    ```lua
    local r = workspace.Relay
    local offset = Vector3.new(0, -1, -400) - r.Floor.Position -- the new Floor centre goes on the left
    for _, p in r:GetChildren() do p.CFrame += offset end
    ```
- **Lobby link:** outside a match the gate is open and leads off the gate landing into the void, since CAF-TEST has no lobby walkway. The gate landings (|z| 55..57) are a no-loiter zone, because the bystander sweep sends lobby players there back, so a lobby walkway should end at |z| ≥ 58.
- **`Arena.find` runs once, at server start.** The map must be in the place before you press Play.

## Play-test results
Everything ran in CAF-TEST with main's code loaded from a temporary copy (no Rojo), against the Studio practice dummy. The place was never saved, and after every run the place inventory was checked byte for byte against the one taken before.

| Run | Geometry | What | Result |
|---|---|---|---|
| 11 | v1 | rounds, spawns, barriers, route timings | all pass; Blue mirrors Red within 0.02 s |
| 12 | v1 | slide-unders, vaults, ramps, dock, mantles, pump room | all pass except the walk-squeeze (a code issue) |
| – | v2 | Studio sightline sample (3-stud grid) | 0 yard-to-yard pairs, 0 of 7,500 pad-to-pad rays |
| 14 | v2b | a six-round match; billboard slot, both ducts, dock door, Pump House, generator, timings, stuck spots | all pass except the walk-squeeze; post grazes cost up to 0.1 s |
| 15 | v2b | gap jumps, never-climb, boundary, seams, sightline spot checks, readability | found the hut-tip hang, the billboard-leg and shutter-beam z-fighting, and the slide-jump wall rebound; everything else passes |
| 16 | v2c | re-test of the v2c fixes, door jumps, sightline spot checks | hut-tip hang fixed (44+ attempts, longest still spell 0.02 s); the 96 and 82 threads closed; z-fighting gone. Found the box-end snag on the plinth faces (stalls 0.3-1.07 s). |
| 17 | v2d | box-end strafes, the 0.2 lip, box mantles and vaults, east and hut-tip corners (40+ attempts), crate step, gap jump, Studio sightline sample | box-end stalls down to 0.067 s walking and 0.15 s sprinting; no hangs; lip touches let go within 0.22 s. The offline audit then found the corner gaps, which led to v2e. |
| 18 | main vs [PR 10](https://github.com/Jaketa12/duel-game/pull/10) | the freeze/boost fix | see [[#Code issues found]] |
| 19 | v2e | the four corner fillers: strafes into every corner, corner hangs, lip, box-top corner, mantles, Studio sightline sample | At 60 fps: strafes stop at the filler (about 0.3 before the post), with no stall there, no hangs, and a leave within 0.02 s; box-end stalls 0.032 s walking and 0.134 s sprinting; 36 corner-hang attempts with none. The Studio sample is unchanged or slightly closed. The lip, box-top and mantle tests ran with Studio's render throttled to 15 fps, so they only count as indicative: see the note below. |
| 20 | v2e | the same lip, box-top and mantle tests at 60 fps | not run: Studio stayed throttled to 15 fps (its window was in the background) |

**Still to re-check at 60 fps** (seen only at 15 fps in run 19; the harness is ready):
- A late jump against the west box's south face once stood on the plinth edge in front of the box for 1.0 s while W was held (its Blue twin 0.2 s). Run 17, at 60 fps, saw lip touches let go within 0.22 s. Offline, that spot sees nothing the plinth top and the floor beside it don't, so it isn't a new vantage.
- A straight-on mantle onto the west box's south face, 0.6 from the corner, clipped HutTipPost and became a jump on both sides, while the east box's corner mantled. The offline ledge model expects straight-on mantles next to a post to be refused on about a fifth of each face.

**Offline audits** (Python, on the generated part list) checked each version before and after the play-tests:
- dense sightline grids (0.5 studs) and up to 60 million random off-grid lines;
- reach and jump arcs, never-climb, pockets, and gaps a body can squeeze through;
- nav times.

They found the long thin lines the coarse Studio sample missed. Those lines led to the duct posts, the jambs, the lintel, the hut-tip post and the corner fillers.

### Code issues found
None of these is a map problem, and none needs a map change. The four movement bugs are fixed in [PR 33](https://github.com/Jaketa12/duel-game/pull/33) (ready to merge), and play-tested on Relay and Skydeck. A slide-jump at a glancing angle along a wall still carries slide speed sideways; that's older than PR 33 and still open.

| Issue | Seen at | Suggested fix |
|---|---|---|
| **Walk-squeeze:** a walking or sprinting body can squeeze under a 3.5 slot, because only the root and torso collide. The root gets pushed down to about 2.2 and you walk on. | billboard slot east to west (3 of 3), the south pump vent from outside; v1 run 12 too | **Fixed in PR 33:** walking or sprinting into a gap only a slide fits stops at its face like a wall. Slides still pass under. |
| **Slide-jump into a wall throws you backward**, up to 9.6 studs at about 26 studs/s. | dock post, east screen | **Fixed in PR 33:** slide speed is only carried into a jump when the body isn't moving back against the slide. |
| **Vault overshoot on long frames:** during a 170-370 ms Studio hitch the vault carried the root to 11.5-12.8, inside the pump room roof with collision off. It still landed normally. | pump baffle | **Fixed in PR 33:** the root is put back on the planned vault path after physics each frame. |
| **The practice dummy sticks** at the shutter beam's north face. | Red shutter | Studio-only. Route the dummy round the beam. |
| **The sprinting torso reaches over low walls:** while sprinting, the posed UpperTorso leans about 26° forward and reaches 1.25 ahead of the root. It catches on a taller part set less than about 0.7 behind a low wall you are pressed against. | plinth box ends: stalls of 0.10-0.15 s in 4 of 16 sprint strafes along the plinth faces (walking: 0.067 s or less) | **Fixed in PR 33:** the UpperTorso doesn't collide while alive (`Rig.PassThroughGroup`); it collides again on death. |
| **Freeze/boost clash:** a fighter who spends the slide boost during the respawn body swap starts the fight without it. | round countdown | Fixed in [PR 10](https://github.com/Jaketa12/duel-game/pull/10): the boost now refills during the countdown freeze. |

## Changes
### v1 to v2
| Change | Why |
|---|---|
| Duct post, east duct post and pump baffle on the half line | In v1, 3.5-tall slots let leg-height lines run from spawn yard to spawn yard (96-107 studs), so first contact could come at 0.69 s. |
| Billboard filled to the floor except a 6-long slot at z ±13..19 | A slide under most of the old 17-long beam dead-ended into the container or cabinet. |
| GenStackW, a 19-tall fin on the generator's west edge | The ledges weren't one-sided at their west end: they saw 12% of the enemy half, out to 65 studs. |
| Pump door jambs, dock-door lintel, second duct post | The dense check found three thin threads after the first fixes: a 93-stud leg line from yard to yard over the baffle, a 95 leg line through the dock door, and a 91 chest line through the west duct. |
| Hut north end cut back 1.5, then restored | Cutting it to ease the west-corridor bend opened 73-stud lines past its tip, so it went back to z ±12. The restore trims that family but doesn't close it: in v2c it went from 689 to 209 upper-body pairs over 70 studs, and its longest line, 73.2 past the hut's NW corner, stays open. That line runs from the west lane to the far centre, not from yard to yard. |
| End screens widened to the side screens | Closed four 0.5 x 0.5 corner gaps. |

### v2 to v2c
| Change | Why |
|---|---|
| **Hut-tip post** (x -12..-11, z ±(11..12), 19 tall) | In run 15 a fighter hung in the air, still, for up to 4.3 s in the 1 x 1 diagonal gap between the hut's NE corner and the plinth corner, after walking off the corner box or jumping in. Red and Blue both hung. The post fills the gap and adds no standable top. |
| **Dock-door lintel lowered**: its underside went from 7 to 6.5 | An off-grid leg-height line of 96 studs still ran just under the old lintel. Walking headroom is 6.5, above the 5.3 needed. |
| Z-fighting trims: billboard legs now stop at 5, the shutter beam ends at the legs, plus the billboard fill and beam ends, the Pump House top wall and GenStackW | The billboard legs and the shutter beam ends flickered in the pad views. Collision is unchanged, checked on a 0.1-stud grid. 74 hidden or minor coplanar overlaps remain, for the art pass. |

### v2c to v2d
| Change | Why |
|---|---|
| **Plinth boxes set in**: 1.8 x 4 x 1.8, their outer faces 0.2 in from the plinth's faces (they were 2 x 4 x 2, flush) | In run 16, a fighter strafing along a plinth face with W held into it caught their upper torso on the box's side edge above the plinth top: stalls of 0.3-0.45 s, and over 1 s on two Blue faces. A low wall that runs on into a taller part in the same plane does this; the scan found two such spots. |
| **Crate step moved off the crates' plane**: x -27..-24 (it was -28..-24) | The same shape: the step's west face ran on into the crates' west face. It now leaves a plain 1-stud inside corner. |
| **Billboard tip post** (x 11..12.5, z ±(11..12), 19 tall) | The 1.8 diagonal slot between the plinth's SE corner and the billboard's north leg had the same shape as the hut-tip slot where a fighter hung in run 15. It also closes the side-on strafe squeeze through that slot, which was never a route, and the over-the-dock lines past 74 (the old 82-83 threads). Side effects: the sprint jump from the generator ledge onto the near cabinet now bonks on it, and straight-on mantles onto the east plinth box are blocked near the post, as at the west box. |

### v2d to v2e
| Change | Why |
|---|---|
| **Corner fillers** (0.35 x 7 x 0.35) at each plinth corner, sealing the box, the plinth corner and the tip post | Setting the boxes in left a 0.28 diagonal gap between each box corner and its post. The audit found thin upper-body lines through it, up to 83 studs through the dock door, and the old 74 west-duct line came back. The fillers close them all: the dock-door maximum drops to 51, and lines of 80+ go from 58 pairs to 6. They end at the box top, so they add no standable top; they stick 0.05 out of the plinth faces only in the last 0.3 before the post, where the post stops you anyway. |

## Editing and rebuilding
The spec `assets/maps/Relay.json` is the source of truth. Every part comes from it, and its Blue half is generated by mirroring. To change the map:
1. Edit `Relay.json`.
2. Run `python -I assets/maps/mapgen.py assets/maps/Relay.json <outdir> 0,0,-400`. It checks the spec (round-system parts, symmetry, materials) and writes `parts.json`, `Relay.model.json`, `Relay.project.json` and `build.luau`.
3. Run `rojo build <outdir>/Relay.project.json -o assets/maps/Relay.rbxm`.
4. To try it in Studio, insert the `.rbxm`, or run `build.luau` in the command bar.

Don't hand-edit the `.rbxm`. Changes made in Studio are lost the next time it's rebuilt from the spec.

## Open questions
1. **Turning Relay on:** switch `Config.Rounds.Arena.Path` to `{ "Relay" }`, or make it an ordered list (Relay first, PrototypeMap as fallback)? And should that happen now or with the map vote? → answered: `{ "Relay" }`, in [PR 14](https://github.com/Jaketa12/duel-game/pull/14).
2. **Where Relay goes in Randomized Duels:** it needs a spot clear of the lobby, and a lobby walkway to each gate that ends at |z| ≥ 58.
3. **The dock is the strongest position:** its best spot sees about 34% of the enemy half. Keep it as the sniper's perch with the knife counters above, or cut its view? Decide once the sniper exists.
4. **Sniper zoom:** the 4x zoom is tuned for about 117 studs, and the longest line here is about 83. Is a zoom that over-covers a 1v1 map fine?
5. **Pad legs through the shutter slot:** a fighter on the pad shows shins only (up to about 1.2 above the pad), at 60-67 studs, to an enemy on the floor just past the plinth, from 1.31 s. That's harmless with one life per round. Revisit if a mode adds respawns.
6. **Handedness:** the map is mirrored, not rotated, so the dock is on Red's left and Blue's right. Is that fine, or should a later map be rotation-symmetric?
7. **Gadgets:** keep an impulse launcher's rise under about 9.7 from a 7-tall top and 8.7 from the pad (see [[#Never-climb]]). The impulse breaks this since [PR 201](https://github.com/Jaketa12/duel-game/pull/201): it lifts you 14.4 studs at your own feet. What to do about it is open: [[Lightwell]] → Open questions 2.
8. **Bigger modes:** Relay is sized for 1v1. 2v2 or 4v4 needs its own map.
9. **Mast from the pads:** the shutter hides the mast at eye level from the pads. Raise it, or give it a brighter cap?
10. **Art pass:** 78 hidden or minor coplanar overlaps remain (gate posts against the end screens, the vent edge strip, and the corner fillers' tops against the box tops, which are the same colour). Fix them when the greybox gets dressed.

## Related
- [[KT-Rooftop-Arena-Central-Tower]]: one landmark ringed by ramps and low cover
- [[KT-Rooftop-Covered-Interior-Room]]: the covered room with 2+ entrances, as the Pump House
- [[KT-Rooftop-Sightline-Raised-Platform]]: one long line with a high perch and cover, as the dock
- [[KT-Rooftop-Arena-Skyline-Edge]]: a simple skyline backdrop past the edge
- [[KT-Blockout-Arena-Cover-Layout]]: greybox cover spacing
- [[Rounds]]: how the round system uses the arena
- [[Movement]]: the moves this map is built for
