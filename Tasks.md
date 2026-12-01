# Tasks

Claim a task before you start it: move it to **Doing** and add your name and branch.
Format: `- [ ] Task — @name — branch: name/feature`

## Doing
- [ ] Movement + prototype map, now on R15 with one blocky body — @cafinnell — branch: friend/movement — in review: https://github.com/Jaketa12/duel-game/pull/1 (map file still to save)
- [ ] 1v1 round system: two players in the arena, spawns, countdown, rounds to the match win, score UI, round reset, match end screen, leavers (placeholder kills until the knife) — @cafinnell — branch: friend/rounds — planning

## Up next
- [ ] Retest the play-test fixes (slide steering both ways, hands from a second player, shorter slide, slide-jump height, smoothness). The list is in [[Handoff]] (2026-12-01)
- [ ] First-person arms that look like real arms: pick an option (Blender mesh, AI-generated mesh, or rounded parts), then build it
- [ ] Save PrototypeMap to `assets/maps/prototype.rbxm` and commit it to friend/movement (right-click → Save to File)
- [ ] Play-test the movement feel and tune `Config/Movement.luau` (list in [[Movement]] → What to try)
- [ ] Mobile movement controls: thumbstick plus jump, sprint and slide buttons (the default touch controls are off)
- [ ] Server movement check: catch a single short teleport made while standing still (today it earns 2 of 3 strikes)
- [ ] Turn the AI-generated R15 slide, vault and mantle clips (`ServerStorage.RBX_ASSISTANT_ANIMGEN` in the place) into real animations: trim each to the one move, remove root motion, publish to the group (needs a member with animation permission), paste the ids into `Config.Movement.Animations`
- [ ] Play-test R15 vault and mantle live, and look at the slide, vault and mantle poses from a second player (Studio → Test → 2 players)

## Done
- [x] Play-test fixes: slide steers and leans both ways, no hand jitter on other players, slide 30% shorter, slide-jump 18% higher, smoother motion — @cafinnell — branch: friend/movement (commit 2ba1554)
- [x] Sort the references inbox (17 screenshots, 100-skin list) into topic notes — @cafinnell — branch: main (vault repo)
- [x] Link the two skin reference sets (Skin-Refs per game ↔ Skins/References per skin) and log where they disagree — @cafinnell — branch: main (vault repo)
