# Tasks

Claim a task before you start it: move it to **Doing** and add your name and branch.
Format: `- [ ] Task — @name — branch: name/feature`

## Doing
- [ ] Movement + prototype map, now on R15 with one blocky body — @cafinnell — branch: friend/movement — in review: https://github.com/Jaketa12/duel-game/pull/1 (map file still to save)

## Up next
- [ ] Save PrototypeMap to `assets/maps/prototype.rbxm` and commit it to friend/movement (right-click → Save to File)
- [ ] Play-test the movement feel and tune `Config/Movement.luau` (list in [[Movement]] → What to try)
- [ ] Mobile movement controls: thumbstick plus jump, sprint and slide buttons (the default touch controls are off)
- [ ] Server movement check: catch a single short teleport made while standing still (today it earns 2 of 3 strikes)
- [ ] Turn the AI-generated R15 slide, vault and mantle clips (`ServerStorage.RBX_ASSISTANT_ANIMGEN` in the place) into real animations: trim each to the one move, remove root motion, publish to the group (needs a member with animation permission), paste the ids into `Config.Movement.Animations`
- [ ] Play-test R15 vault and mantle live, and look at the slide, vault and mantle poses from a second player (Studio → Test → 2 players)

## Done
- [x] Sort the references inbox (17 screenshots, 100-skin list) into topic notes — @cafinnell — branch: main (vault repo)
- [x] Link the two skin reference sets (Skin-Refs per game ↔ Skins/References per skin) and log where they disagree — @cafinnell — branch: main (vault repo)
