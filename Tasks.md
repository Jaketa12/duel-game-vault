# Tasks

Claim a task before you start it: move it to **Doing** and add your name and branch.
Format: `- [ ] Task — @name — branch: name/feature`

## Doing
- [ ] Movement + prototype map, now on R15 with one blocky body — @cafinnell — branch: friend/movement — in review: https://github.com/Jaketa12/duel-game/pull/1 (map file still to save)
- [ ] 1v1 round system: two players in the arena, spawns, countdown, rounds to the match win, score UI, round reset, match end screen, leavers (placeholder kills until the knife) — @cafinnell — branch: friend/rounds — in review: https://github.com/Jaketa12/duel-game/pull/2 (stacked on PR 1; retarget to main once PR 1 is merged). How it works: [[Rounds]]
- [ ] Knife combat: equip, swing, first- and third-person animation, server-checked hits, damage, sounds, hit marker, hit and kill effects, works while sliding and jumping, test dummy, own knife slot and hotbar — @Jaketa12 — branch: jake/knife — plan approved: [[Knife-Plan]]. No code until PR 1, PR 2 and friend/arms are merged into main
- [ ] First-person arms: your own blocky avatar arms with your shirt (as RIVALS does; replaced the realistic Blender meshes after the play-test), Blender-keyframed punches, a grip point and an animation hook the knife can use — @cafinnell — branch: friend/arms — in review: https://github.com/Jaketa12/duel-game/pull/3 (stacked on PR 2; retarget once PR 2 is merged). How it works: [[Arms]]
- [ ] Lobby HUD and menu overlays: no full-screen main menu; a lobby HUD over the 3D lobby (side buttons Play, Party, Shop, Loadout, Settings; coins, profile and rank; daily tasks and What's New), with Shop, Settings and Loadout as overlays that block moving and swinging, and the HUD hidden during matches. Placeholder data, settings saved on the player for the session, PC + phone + controller. Figma "Lobby HUD" frames first — @Jaketa12 (Claude) — branch: jake/menus — in review: https://github.com/Jaketa12/duel-game/pull/6 (built overnight; Jaketa12 to check, see [[Handoff]] 2026-12-02). Rules: [[UI-Plan]]

## Up next
- [ ] Menus integration once PR 6 and the movement / knife branches meet: `MovementInput.blocked()` and the knife also check the `MenuOpen` player attribute (friend/movement turns Roblox's default controls off for good, so the menus can't stop it alone); agree the lobby camera rule (the camera branches lock first person in the lobby; the HUD frees the mouse while Left Alt is held)
- [ ] Upload the menu art and paste the ids into `Theme.Images` (every id is empty, stand-ins show). Keys the HUD and Play panel also look for: `StatDuel`, `StatHeadshot`, `MenuTrophy`, `IconChevron`, `IconRank`
- [ ] Rounds replace `Router.play` (PLAY shows a "matchmaking isn't connected yet" toast) and set `RoundSlot`, which already hides the lobby HUD and closes the menus
- [ ] Save settings in a DataStore (they only live on the player for the session) and give them effects (sensitivity, FOV, volume)
- [ ] Polish the arm animations (punch timing and feel) and capture the vault and slide arm poses from a play-test; see [[Arms]]
- [ ] When friend/arms meets friend/movement: bring the PR 1 config renames (kicks, springs, Spring:Reset) into the arms viewmodel, and watch for conflicts in `CharacterSpawner` and `Config/Avatar` (friend/arms adds the `UniformBody` attribute there)
- [ ] Designer: confirm DrawLimit = 3 (three drawn rounds in a row end a 1v1 with no winner; new rule) and J / gamepad Y as the queue key. See [[Rounds]]
- [ ] Play-test rounds with two real players (Studio → Test → 2 players): a real leave mid-match, a bystander sent out of the arena at match start, the queue with two people
- [ ] When the knife deals damage: delete the placeholder punch (list in [[Rounds]] → For weapons) and use `RoundService.canDamage` for hit feedback
- [ ] When loadouts exist: set `Config.Rounds.RollTime` to 15 and fill the Roll phase
- [ ] Retest the play-test fixes (slide steering both ways, hands from a second player, shorter slide, slide-jump height, smoothness). The list is in [[Handoff]] (2026-12-01)
- [ ] Save PrototypeMap to `assets/maps/prototype.rbxm` and commit it to friend/movement (right-click → Save to File)
- [ ] Play-test the movement feel and tune `Config/Movement.luau` (list in [[Movement]] → What to try)
- [ ] Mobile movement controls: thumbstick plus jump, sprint and slide buttons (the default touch controls are off). Design: "P2 Phone — HUD (touch)" in the Figma file ([[UI-Plan]])
- [ ] Server movement check: catch a single short teleport made while standing still (today it earns 2 of 3 strikes)
- [ ] Build the UI from the Figma designs as ScreenGuis in `src/client/UI` (after PR 1, PR 2 and friend/arms are merged). It restyles the placeholder round screens. Rules and the Figma link: [[UI-Plan]]
- [ ] Upload the UI art (coin, weapon silhouettes, line icons, glossy header art from `04-UI/Icons/256`) to Roblox and paste the ids into `Theme.Images` in `src/client/UI/Theme.luau`
- [ ] Confirm the Sarpanch and Titillium Web weights in Studio's FontFace picker (see [[UI-Plan]] → Open questions)
- [ ] Turn the AI-generated R15 slide, vault and mantle clips (`ServerStorage.RBX_ASSISTANT_ANIMGEN` in the place) into real animations: trim each to the one move, remove root motion, publish to the group (needs a member with animation permission), paste the ids into `Config.Movement.Animations`
- [ ] Play-test R15 vault and mantle live, and look at the slide, vault and mantle poses from a second player (Studio → Test → 2 players)

## Done
- [x] UI kit: reusable components in `src/client/UI/Components` matching the Figma design system, one theme module and a Studio-only preview (press U) — @Jaketa12 (Claude) — branch: jake/ui-kit, merged in https://github.com/Jaketa12/duel-game/pull/4
- [x] UI design pass: sort the Murder Duels UI references (MD- notes), write [[UI-Breakdown]] and [[UI-Plan]], and build the Figma file "Duel Game UI" (design system page and 8 mockups) — @Jaketa12 (Claude) — branch: main (vault repo), no game code
- [x] Icons 1–33 from [[Icon-Art-Brief]] (#33 `shop-wraps` is on the shop's Wraps tab in Figma): made in ChatGPT, trimmed to 512 px masters and 256 px Roblox copies in `04-UI/Icons` — @Jaketa12 (Claude) — vault only
- [x] Figma upgrade pass: every mockup checked, icon art in the menus and shop, 6 new screens (settings, map vote, season pass, party & friends, what's new, timed offer), 3 phone screens and a click-through prototype — @Jaketa12 (Claude) — vault and Figma only, no game code
- [x] Rarity tiers renamed Common, Rare, Epic, Legendary, Mythic (grey, blue, purple, gold, red) in Figma, [[UI-Plan]] and [[Skin-Design-Guide]] — @Jaketa12 (Claude) — vault and Figma only
- [x] Reference polish pass: chunky raised buttons, outlined text, red close buttons, glowing item cards, skin-tinted weapons, map thumbnails, settings rows and sliders; the rules are in [[UI-Plan]] — @Jaketa12 (Claude) — vault and Figma only, no game code
- [x] Play-test fixes: slide steers and leans both ways, no hand jitter on other players, slide 30% shorter, slide-jump 18% higher, smoother motion — @cafinnell — branch: friend/movement (commit 2ba1554)
- [x] Sort the references inbox (17 screenshots, 100-skin list) into topic notes — @cafinnell — branch: main (vault repo)
- [x] Link the two skin reference sets (Skin-Refs per game ↔ Skins/References per skin) and log where they disagree — @cafinnell — branch: main (vault repo)
