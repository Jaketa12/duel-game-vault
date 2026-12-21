# Skydeck
#map #lobby

The lobby: where players spawn before matches and come back to after them. It is the roof of the tallest tower in Relay's city, a concrete terrace 120 studs above the street with a glass rail all round. You spawn at the back and look down a runway of mode pads at the skyline, with the Mast (a white tower with orange bands and a red beacon) left of your character. On the left are five sniper booths shooting across the street at dummies on the next roofs, and a knife yard. On the right, two ramps drop 10 studs to a lower roof, the Test Track, for slides, vaults, mantles and gap jumps. Greybox only: parts, no scripts.

- **Status:** finished art on the greybox from PR 17 (its 190 parts, spawns, pads and markers are unchanged). Built and play-tested in CAF-TEST on 2026-12-10, [PR 99](https://github.com/Jaketa12/duel-game/pull/99), branch `friend/skydeck-lobby`. See [[#Art]]. It goes into a place by hand (see [[#Follow-ups]] → Place setup).
- **Files:** `assets/maps/Skydeck.rbxm` (the model), `assets/maps/Skydeck.json` (the spec) and `assets/maps/mapgen.py` (builds the model; the PR adds lobby support). See [[#Editing and rebuilding]].
- **Based on:** [[vision|Vision]], [[Core]], [[UI-Plan]] (the lobby HUD keeps the middle of the screen clear), [[Decisions]] 2026-12-02 "Lobby camera" (third person), [[Movement]], [[Knife-Plan]], [[Sniper-Plan]], [[Relay]].

![[Skydeck-art-spawn.jpg]]
*The finished lobby from a spawn (CAF-TEST, play mode, 2026-12-10).*

![[Skydeck-art-overview.jpg]]
*The whole deck and its city.*

The greybox it was built on:

![[Skydeck-spawn.jpg]]
*From LobbySpawn6 with the real lobby HUD (CAF-TEST, play mode). The Mast, the TEST TRACK sign and the pads sit in the clear middle.*

![[Skydeck-plan.svg]]

![[Skydeck-overview.jpg]]

## At a glance
- **Where:** world origin (0, 120, -900), clear of Relay, PrototypeMap and the Baseplate (mapgen checks these keep-out boxes). Lobby-local coordinates below are world minus (0, 120, -900).
- **Two decks:** Deck A, the terrace (96 x 112, floor at y 0), and Deck B, the Test Track (80 x 104, floor at y -10, on the right as you spawn).
- **Spawns:** 10 SpawnLocations in two rows at the back of the plaza, each turned to frame the view.
- **Mode pads:** 10 pads along a runway, casual on the left (teal) and ranked on the right (gold): 1v1, 2v2, 3v3, 4v4, FFA. Standing on a 1v1 pad queues you (PR 79); the others say their mode isn't open yet.
- **Sniper range:** 5 booths behind a glass panel, targets at 25, 50, 75, 100, 117, 150, 200 and 300, a hidden dummy behind a wall, and a 20-stud spread board.
- **Knife yard:** 6 dummies on pads, plus a vault-in wall. Two more knife dummies are on the Test Track: one at the end of the slide lane, one you drop onto from Deck A.
- **Test Track:** a slide ramp into two slide-under gates, a vault lane (2, 3, 3 thick, 4, 4.4), mantle blocks (4, 6, 7.4), and a gap run (12 level, then 16 with a 4 rise that needs the boosted slide-jump).
- **Landmarks:** the Mast (at the 300 target), a second tower with an orange crown (F2), and about 28 plain backdrop towers.
- **Build:** 181 Parts, 10 SpawnLocations, 2 WedgeParts (193 in all since PR 191), anchored, in one Workspace folder, `Skydeck`. 56 surface labels.

## Art
Added 2026-12-10, in Relay's style: 64 models made in Blender, used 145 times, with one 2048 texture (its top-left quarter is Relay's).
- **What's there:** stone paving with a compass at spawn, framed mode pads with projector signs, sniper booths with a weapon rack and lamps, a dojo-style knife yard with a tatami floor and red gates, hazard-striped hurdles and containers on the Test Track, the lift tower with a big SKYDECK sign, string lights, planters, bleachers, and a full city with streets, the target roofs and a far skyline.
- **What moves** (`src/client/Lobby/SkydeckAmbience.client.luau`, on each client only): pad glows pulse, signs bob, flags sway, tower beacons blink, steam rises, and a blimp, drones, cars and birds go round. It stops when the camera is more than 250 studs from the decks, and the Reduced Motion setting freezes it.
- **What it can't touch:** all art is no-collide, no-query and no-touch. `check_art.py` fails if a greybox part changes in anything but its colour, material, transparency or label look, if art sticks into walkable space, if a wall is hidden, or if art blocks a line from a booth to a target.
- **Light:** a few lamps carry small lights, but the sky and sun come from `MapLighting.server.luau`, as on Relay; the floors are mid-grey so they don't glare.
- **Cost:** about 172,000 triangles and 191 draw calls from a spawn with 17 dummies in view, 4.6 ms of render CPU on cafinnell's PC. Not measured on a phone.
- **To change it:** placement and colours are in `assets/models/skydeck/deck_art.json` and `city_art.json`, models in `deck_meshes.py` and `city_meshes.py`. `assets/maps/README.md` has the commands. A changed model needs a new import to Soft Sky Studio and its new id in `Skydeck.json`.

## Why this layout
I drew three designs from different angles and had each one judged by two independent reviewers who re-ran the numbers:
- **Skydeck (rooftop terrace), picked.** Scored 65 and 68.
- **Runway Hub:** one flat slab with a long straight range and the best drills. Scored 62 and 65. It looked plain, the view was through tinted glass, and its tower crowded the top of the screen.
- **Cascade (courtyard):** three levels joined by mantles and ramps, the best hangout. Scored 60 and 57. Its 7-stud faces kept pulling the third-person camera in, and its spawn frame was busy behind the HUD.

Skydeck won on the thing the lobby is for: what you see and feel at spawn with the HUD on.
- **A spot that looks good behind the HUD.** The lobby HUD has columns on the left and right and keeps the middle clear. From every spawn the Mast sits left of your character and F2 to the right, both inside the clear middle band, and the low blocks fall on the right under the What's New column. The horizon sits on the upper third, and the runway leads the eye out. Every spawn is checked against the real HUD columns at 16:9 (FOV 70, 80, 90, 100) and 16:10 (FOV 80), for camera zoom 8, 12.5 and 24 and pitch 15 and 0.
- **Spawn area.** 10 spawns on a plaza with 24-30 studs of open floor behind them, so the third-person camera never meets a wall. The nearest pad ring is about 13 studs ahead and the FFA pads under 3 seconds away at a sprint.
- **Training dummies.** The sniper range uses every distance the [[Sniper-Plan]] asks for, including the thin wall with a gap at 117, on real roofs across a real street. The knife yard is next to the booths, out of their lines.
- **Room to test movement.** The Test Track is its own lower deck, so a crowd at the pads never blocks a slide. Two of its gaps are copies of gaps measured on Relay (12 level; 16 with a 4 rise), so what you learn there carries into matches.
- **Fits the vision** ("flashy, smooth, fast, techie"): it continues Relay's rooftop city, palette and Mast, and queueing happens in the world, front and centre, with casual and ranked side by side.

Taken from the other two designs: the hidden dummy that must never be hit, the vault-in and drop-in knife dummies, the RUN stripe and "16 BOOST" label, the spread board, a reserved weapon-rack strip, 1-stud bleachers, neon pad rings, and 10 small spawns instead of 8 big ones.

**What it trades away:**
- The Test Track isn't in the spawn shot. It's lower and to the right, under the HUD's right column, so the skyline owns the frame. The TEST TRACK sign over the slide ramp is in the clear middle from every spawn.
- The glass rail puts a line across the view (it must stand 10 above any floor near it).
- No covered or indoor spaces: they'd pull the camera in.
- The sniper targets are fixed, and there are 5 booths and 8 knife dummies for up to 60 players.
- It's asymmetric, and the skyline is plain boxes.

**Rejected:** a balcony spawn at the front glass (crowds the glass, no runway), a raised spawn platform (more parts for little gain), the movement deck in front of the terrace (in the sniper lanes and the view).

## Zones (lobby-local)
### Spawn plaza and bleachers
- **LobbySpawn1-4** at z 28.75 (x 10, 16, 22, 28) and **LobbySpawn5-10** at z 34.5 (x 4, 10, 16, 22, 28, 34). 5 x 0.1 x 5, white, Neutral, no force field (Duration 0), `AllowTeamChangeOnTouch` off.
- Each spawn has its own turn (rotY) so the view and the HUD line up:

| spawn | x, z | rotY |
|---|---|---|
| LobbySpawn1 | 10, 28.75 | -20 |
| LobbySpawn2 | 16, 28.75 | -16 |
| LobbySpawn3 | 22, 28.75 | -6.5 |
| LobbySpawn4 | 28, 28.75 | +1.5 |
| LobbySpawn5 | 4, 34.5 | -27 |
| LobbySpawn6 | 10, 34.5 | -20 |
| LobbySpawn7 | 16, 34.5 | -16 |
| LobbySpawn8 | 22, 34.5 | -8.5 |
| LobbySpawn9 | 28, 34.5 | -4 |
| LobbySpawn10 | 34, 34.5 | +2 |

- **Bleachers** behind the spawns (x 0..40, z 42..53): three 1-stud steps facing the skyline. 1 stud is under the vault's 1.25 minimum, so they never trigger a vault or pull the camera in.
- **Lift core** in the back-left corner with the LEADERBOARD board and a LIFT door (both just paint for now).

### Mode pads and runway
- Casual pads at x 11, ranked at x 29, rows at z 8 (1v1), -4 (2v2), -16 (3v3), -28 (4v4), -40 (FFA). 8 x 8 pads on 10 x 10 neon rings, with floating signs above them and CASUAL / RANKED painted at the head of each column.
- The runway between them (x 16..24, 68 long) is long enough to build the slide boost (1.6 s) and slide to the front.
- `server/Rounds/ModePads` reads the pads (PR 79). J and QUEUE also join.

### Sniper range
- **Booths:** 5 stands at x -43, -35, -27, -19, -11, z -50, split by see-through dividers (no collision). The front glass there is a separate part, **RangeGlass** (x -48..-6), so the sniper's world ray can leave it out.
- **Targets** (markers, see [[#Markers]]): DummySniper10 on a steel post in front of booth 3 (for the Sawed-Off, [PR 191](https://github.com/Jaketa12/duel-game/pull/191)), then DummySniper25, 50, 75, 100, 117, 150, 200, 300, on roofs and ledges across the street. 117 shows only through the gap in the thin billboard wall (ThinWallA/B). **DummySniperHidden** stands fully behind ThinWallA: the server must never register a hit on it, so it doubles as a line-of-sight check.
- **SpreadBoard20:** a board 20 studs out from booth 1, for the [[Sniper-Plan]]'s unscoped spread check. It's outside every booth-to-target line.
- **WEAPON RACKS - RESERVED:** floor paint along the left glass behind the booths, for the try-out range idea. Anything placed there must be non-colliding or under 1.25 tall.

### Knife yard
- **DummyKnife1-6** on pads in two staggered columns (x -36 and -22, z -14 to 26), all facing +X (toward the plaza).
- **KnifeVaultWall** (VAULT): a 3.6-tall, 1-thick wall 6 studs from DummyKnife4 on the plaza side. A vault toward the dummy lands about 3.7 from it, inside knife reach (7).

### Test Track (Deck B)
- **Getting down and up:** RampSlide (at the front, by the view) and RampBack (at the back), 26.6° and 17 wide, run from Deck A's edge (x 48) down to Deck B. Between them the open edge (hazard stripe) is a 10-stud drop. **ClimbStep** (CLIMB) is a 3-tall block against the face: mantle onto it, then mantle 7 onto Deck A.
- **Slide lane** (along RampSlide, z -39): slide off the ramp crest, under two SLIDE gates (3.5 slots, at x 76.5 and 90.5), and stab **DummySlide** at the end. Walking or sprinting into a gate is blocked; only a slide passes.
- **Vault lane** (x 72..84, run toward the front): bars 2, 3, 3 (3.5 thick), 4 and 4.4 tall, labelled with their height.
- **Mantle row** (x 90..102): blocks 4, 6 and 7.4 tall (the mantle limit is 7.5).
- **Gap run** (x 108..120, run toward the front): Gap1 with a RUN stripe, then a 12 gap (level, a sprint jump) to Gap2, then a 16 gap with a 4 rise to Gap3 ("16 BOOST"): only a boosted slide-jump makes it. The boost needs 1.6 s on the ground since your last slide, so don't slide the 12 gap.
- **Drop-in:** **DummyDrop** on the DROP IN mat (x 52..62), facing away from Deck A. Walk or sprint off the edge and you land 3.6-6 behind it.

## Markers
Dummy markers are invisible, non-colliding, non-query 2 x 2 x 1 parts at a dummy's root position (feet + 3), facing where the dummy should face. Nothing reads them yet (see [[#Follow-ups]]).

| marker | lobby-local x, y, z | yaw | for |
|---|---|---|---|
| DummyKnife1-6 | x -36 / -22, y 3.2, z -14, -6, 2, 10, 18, 26 | 270 (faces +X) | knife |
| DummySlide | 106, -6.8, -39 | 90 | knife at the end of a slide |
| DummyDrop | 60, -6.9, 16 | 270 | knife after a drop |
| DummySniper10 | -27, -5, -60 | 180 | Sawed-Off, from booths 2 to 4 |
| DummySniper25 | -20, -3, -75 | 180 | sniper |
| DummySniper50 | -36, -5, -100 | 180 | sniper |
| DummySniper75 | -16, -5, -125 | 180 | sniper |
| DummySniper100 | -40, 1, -150 | 180 | sniper |
| DummySniper117 | -26, 1, -167 | 180 | sniper, through the gap |
| DummySniper150 | -14, 8, -200 | 180 | sniper |
| DummySniper200 | -44, 11, -250 | 180 | sniper |
| DummySniper300 | -30, 15, -350 | 180 | sniper, at the Mast |
| DummySniperHidden | -34, 1, -161 | 180 | must never be hit |

World position = lobby-local + (0, 120, -900). For example DummyKnife1 is at world (-36, 123.2, -914).

## Safety and camera rules
- **Glass:** every barrier is CanCollide glass at transparency 0.8. Every floor within 12 studs of a barrier is at least 10 below its top. The rear glass (behind the spawns and bleachers) is 22 tall, so a 3-player stack can't get over it. The front and side glass are 13 tall for the view: a 2-player stack peaks at about its top, so the lobby needs a fall respawn ([[#Follow-ups]]).
- **No climbing out:** a scan of every standing spot near the glass, every direction, on the ground and in the air (about 5 million samples, using a copy of the game's Ledge and Room checks) finds no vault or mantle that lands a body in or past the glass.
- **CanQuery does nothing on a CanCollide part.** Raycasts, block casts and overlap checks still hit it. That's why the range glass is its own part: the sniper code has to leave it out by name.
- **Camera:** Roblox's camera (Popper) only pulls in for parts under 0.25 transparency, so the glass never moves it. The slide-gate beams are 0.3 for the same reason. The spawn plaza, pads, booths and runway give the camera its full zoom (24) everywhere; the knife yard at least 20. It pulls in only against solid walls: Deck A's 10-stud face near ClimbStep and DummyDrop, and next to the lift core.

## Play-test results (CAF-TEST, 2026-12-03)
Studio was in the background, so the game ran at about 15 fps (rendering about 10). Movement passes are good evidence; misses could be the frame rate.
- **Build:** the inserted model matches the spec, 190 of 190 parts (name, class, size, position, turn). The rbxm's spawns, labels and fonts were also checked in the file itself.
- **Spawns:** 16 respawns landed on 8 of the 10 pads, all on Skydeck, facing the pad's turn, root about 3 above it. The start camera is pitched 15° down, 12.5 back, FOV 80. The screenshot above is that view with the real HUD: the Mast, F2's crown and TEST TRACK sit in the clear middle.
- **Dummies:** a Studio dummy rig on every marker stands flush on its floor (gap 0.00). The knife's TrainingDummy, moved to DummyKnife1 for the test: a body hit took 100 to 65 and healed after 3 s; a head hit killed it and it came back.
- **Sniper sightlines** (server raycasts from booth eyes to each dummy's head, torso and foot):
  - As built, with the game's current rules, **0 of 45** lines per target are clear: RangeGlass stops them. This is the sniper follow-up below.
  - With RangeGlass left out: 25, 50, 75, 100, 117 and 300 are 45 of 45 clear. 150 is 40 of 45 and 200 is 30 of 45: only the foot is blocked, by the lip of its own roof (head, torso and legs are clear). The hidden dummy is 0 of 45, as it should be.
- **Match round trip:** joined the queue, the Studio dummy joined, 5 rounds on Relay (PR 14's `Arena.Path`), match end, back to Skydeck at LobbySpawn9.
- **Movement:**
  - Vaults 5 of 5 (2, 3, 3 thick, 4, 4.4), each over in about 0.33 s.
  - Mantles 3 of 3 (4, 6, 7.4).
  - Slide from Deck A: down the ramp, under gate 1 at 1.47 s and gate 2 at 1.93 s. Walking or sprinting into gate 1 is blocked; a flat slide passes.
  - Gap 12: a sprint jump makes it only from the very edge (0.4 to spare). Two of three runs that took off 1.3-1.6 studs early landed about 1 short.
  - Gap 16 + 4: the boosted slide-jump landed 2 of 2; the unboosted one falls short, as intended.
  - ClimbStep to Deck A in two mantles; walk-off and sprint-off land on the DROP IN mat; RampBack walks up; the knife vault wall vaults.
- **Camera:** checked in play at every zone (see the camera rule above).
- Afterwards CAF-TEST was put back as it was, plus the Skydeck folder (unsaved).

## Follow-ups
None of these change the map; all are game code or place setup.
- **Sniper: leave RangeGlass out of the world ray** (and its back-check) in the sniper's server code, by name or a `ShotPassable` tag. Until then every booth shot stops at the glass. Movement and the camera keep seeing it.
- **Third-person sniping in the lobby:** PR 16 has no scoping in the third-person lobby ([[Decisions]] "The sniper is built"), and the shot origin must be within 3 of the eye. Decide whether the booths switch to first person or a shoulder camera.
- **Dummies from the markers:** code that puts a training dummy on every `Dummy*` marker. Until then, point `Knife.TrainingDummy` at DummyKnife1: world (-36, 123.2, -914), yaw 270. PR 13's dummy is Studio-only, so the live lobby has none yet.
- **Mode pads:** wired in PR 79.
- **Lobby fall respawn:** respawn a lobby player whose root drops below about world y 90 (Deck B floor - 20), in case a 2-player stack gets over the 13-stud front glass. Or raise the front and side glass to about 14.5 (more frame in the view).
- **Place setup:** insert `Skydeck.rbxm` into Workspace, and disable or delete the default SpawnLocation (and any PrototypeMap spawns), or players can spawn there too.
- **Re-run the movement tests at 60 fps** with Studio in front, mainly the 12 gap.
- **Minor:** LobbySpawn1 misses the HUD band by up to 3.5° at 16:10 with FOV 70 (and at 3:2); with the camera level at zoom 8 your own avatar covers the TEST TRACK sign; the pad-top labels are hard to read from the spawns (the floating signs carry the mode).

## Editing and rebuilding
The spec `assets/maps/Skydeck.json` is the source; never hand-edit the rbxm. From the repo root:
```
python -I assets/maps/mapgen.py assets/maps/Skydeck.json <outdir> 0,120,-900
rojo build <outdir>/Skydeck.project.json -o assets/maps/Skydeck.rbxm
```
mapgen checks the spec (`kind: "lobby"`: spawns, labels, keep-out boxes) and writes `parts.json`, a Rojo model and a `build.luau` you can paste into Studio's command bar. The lobby additions to mapgen: SpawnLocations, text labels on a part face, and keep-out boxes. Relay rebuilds byte-identical. Two independent review rounds of the mapgen change found 15 issues in the new code, none affecting Relay or Skydeck as built, all fixed in PR 17: label text in `build.luau` uses Luau `\u{XXXX}` escapes, mirrored labels keep their side, keep-out uses an exact test, and a bad label, duration or name prints a problem and writes nothing. The design scripts that produced the spec and ran the checks above (sightlines, HUD, glass, camera, labels) are in Claude's scratch folder, not the repo.

## Related
- [[Relay]]: the match map; same city, palette and Mast.
- [[UI-Plan]]: the lobby HUD layout.
- [[Sniper-Plan]], [[Knife-Plan]]: what the dummies are for.
- [[Movement]]: the limits the Test Track is built to.
