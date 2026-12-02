# Tasks

Claim a task before you start it: move it to **Doing** and add your name and branch.
Format: `- [ ] Task — @name — branch: name/feature`

## Doing
- [ ] In-match HUD: health bar, crosshair, round timer, score, kill feed, hit marker spot and the hotbar (gun slots 1–2, knife on Q), from the UI kit and Figma, with fake data and a dev key; shown only in matches, hidden while the lobby HUD shows; not hooked into rounds or weapons yet — @Jaketa12 (Claude) — branch: jake/match-hud — in review: https://github.com/Jaketa12/duel-game/pull/8 (built and tested in sap-test 2026-12-02; F4 in Studio shows a fake match). Decisions: [[Decisions]] "In-match HUD"
- [ ] 1v1 round system: two players in the arena, spawns, countdown, rounds to the match win, score UI, round reset, match end screen, leavers (placeholder kills until the knife) — @cafinnell — branch: friend/rounds — in review: https://github.com/Jaketa12/duel-game/pull/2 (PR 1 is merged, and this PR now targets main). Review fixes and Jaketa12's six decisions are committed (0e5f88e, 9f92c7e, c78b994), with PR 1's fixes merged in. Pushed 2026-12-02 without a play-test; the play-test and the PR comment are still to do. How it works: [[Rounds]]
- [ ] Knife combat: equip, swing, first- and third-person animation, server-checked hits, damage, sounds, hit marker, hit and kill effects, works while sliding and jumping, test dummy, own knife slot and hotbar — @Jaketa12 — branch: jake/knife — plan approved: [[Knife-Plan]]. No code until PR 1, PR 2 and friend/arms are merged into main
- [ ] First-person arms: your own blocky avatar arms with your shirt (as RIVALS does; replaced the realistic Blender meshes after the play-test), Blender-keyframed punches, a grip point and an animation hook the knife can use — @cafinnell — branch: friend/arms — in review: https://github.com/Jaketa12/duel-game/pull/3 (stacked on PR 2; retarget once PR 2 is merged). The fixed friend/rounds is merged in (c43fa95) and a new life starts with no punch playing (3ad9a74), pushed 2026-12-02 without a play-test. Reviewed by Jaketa12 (code only, no blockers): https://github.com/Jaketa12/duel-game/pull/3#issuecomment-7346880612. Before the knife, add `Viewmodel.isShown()`; change the base to `main` before merging. How it works: [[Arms]]
- [ ] Lobby HUD and menu overlays: no full-screen main menu; a lobby HUD over the 3D lobby (side buttons Play, Party, Shop, Loadout, Settings; coins, profile and rank; daily tasks and What's New), with Shop, Settings and Loadout as overlays that block moving and swinging, and the HUD hidden during matches. Placeholder data, settings saved on the player for the session, PC + phone + controller. Figma "Lobby HUD" frames first — @Jaketa12 (Claude) — branch: jake/menus — in review: https://github.com/Jaketa12/duel-game/pull/6 (built overnight; Jaketa12 to check, see [[Handoff]] 2026-12-02). Rules: [[UI-Plan]]

## Up next
- [ ] Answer the [[Economy]] open questions (Jaketa12), Q1 (pay-to-win in ranked) and Q32 (rarity) first, then record them in [[Decisions]]
- [ ] Listen to the [[Sound-Plan]] top picks (Creator Store page or a Sound in Studio) and answer its 8 questions; swap any pick that sounds wrong
- [ ] Look at the Figma phone frames P5–P10 (Jaketa12). Then, once the economy answers are in, update the mockups listed in [[Economy]] → Follow-ups (shop, crate, match end, loadout reroll, pass, timed offer, daily tasks)
- [ ] Figma fixes in existing frames: P2's score bar and hotbar text is under 20 px (P8 and P9 inherit it); P3's coin pill (70 px) and crate Buy (74 px) are under the 80 px tap minimum; 15b's CASUAL label is dark text on orange (UI-Plan rule 2); a phone Slider variant (520 px track, 52 px knob) on the Design System page for P5
- [ ] Confirm the [[Sniper-Plan]] Q1 reading (Jaketa12): the sniper is a primary, so a rolled sniper sits in gun slot 1. Building the sniper waits for the knife, PR 2, PR 3, PR 6 and PR 8 to merge.
- [ ] Hook the in-match HUD (PR 8) into rounds, together with PR 2 meeting it on main (until then a real match shows both HUDs):
  - feed it from `RoundState`: names, UserIds, HP, score, round and timer
  - hide RoundHud's top bar, `MyHealth` and dot
  - show the crosshair only during the fight
  - add a kill event for the kill feed
  - give the weapon controllers one shared HUD to call (hotbar and hit marker; see [[Knife-Plan]] → Feedback)
  - check the phone layouts on a real phone or emulator, and check reduced motion
  - add the old score number dropping out (only the new one drops in)
- [ ] Menus integration once PR 6 and the movement / knife branches meet: `MovementInput.blocked()` and the knife also check the `MenuOpen` player attribute (friend/movement turns Roblox's default controls off for good, so the menus can't stop it alone); agree the lobby camera rule (the camera branches lock first person in the lobby; the HUD frees the mouse while Left Alt is held)
- [ ] Make sure the UI images load in Randomized Duels: they belong to Jaketa12's account, not the group. If the account has Asset Privacy on, grant the game permission for all 46 (Creator Dashboard → Revamped Asset Manager bulk grant, or each image → Permissions). See [[Handoff]] 2026-12-02 "UI images uploaded"
- [ ] Look at the real UI art in sap-test (HUD, Play panel, Shop, Loadout, Settings, the kit preview): sizes, tints and the swap from stand-ins. Not seen in Studio yet
- [ ] Rounds replace `Router.play` (PLAY shows a "matchmaking isn't connected yet" toast) and set `RoundSlot`, which already hides the lobby HUD and closes the menus
- [ ] Save settings in a DataStore (they only live on the player for the session) and give them effects (sensitivity, FOV, volume)
- [ ] Polish the arm animations (punch timing and feel) and capture the vault and slide arm poses from a play-test; see [[Arms]]
- [ ] Build Jaketa12's round answers (Decisions.md, 2026-12-02, on friend/rounds). A leave before round 1's fight begins (the Intro, prepare or countdown) cancels the match, with no win or loss; after that, a leave is a forfeit. A fighter outside the arena gets a 3 s warning countdown, then is killed (this replaces the put-back to the pad). The other readings and values are confirmed as built
- [ ] Build Jaketa12's PR 1 answers 1, 6 and 7 (Decisions.md, 2026-12-02): a `Slide.Cooldown` above 0.8 so slide chains beat sprint by at most ~10% (~28.6 studs/s); when the avatar fails to load (`SpawnFailed`), fall back to the default blocky body with nothing on the HUD and no queue skip; a crawl pinned against a wall under a ceiling stops instead of slowly turning. Answers 2-5 already match the code
- [ ] Play-test rounds with two real players (Studio → Test → 2 players): a real leave mid-match, a bystander sent out of the arena at match start, the queue with two people
- [ ] When the knife deals damage: delete the placeholder punch (list in [[Rounds]] → For weapons). Every hit must pass `RoundService.canDamage(attacker, victim)` on the server right before `TakeDamage`, with nothing that yields in between
- [ ] When loadouts exist: set `Config.Rounds.RollTime` to 15 and fill the Roll phase
- [ ] Retest the play-test fixes (slide steering both ways, hands from a second player, shorter slide, slide-jump height, smoothness). The list is in [[Handoff]] (2026-12-01)
- [ ] Save PrototypeMap to `assets/maps/prototype.rbxm` and commit it to friend/movement (right-click → Save to File)
- [ ] Play-test the movement feel and tune `Config/Movement.luau` (list in [[Movement]] → What to try)
- [ ] Mobile movement controls: thumbstick plus jump, sprint and slide buttons (the default touch controls are off). Design: "P2 Phone — HUD (touch)" in the Figma file ([[UI-Plan]])
- [ ] Server movement check follow-ups: a blink under about 17-19 studs isn't put back (`ExcessDistance` 12 plus the server's smoothing); kick or log after repeated put-backs (the arena put-back would then need an exempt that keeps strikes); a sunk body at a 1.5-6 stud drop edge reads standing; swimmers get hover strikes. See [[Movement]] → Server checks
- [ ] Build the UI from the Figma designs as ScreenGuis in `src/client/UI` (after PR 1, PR 2 and friend/arms are merged). It restyles the placeholder round screens. Rules and the Figma link: [[UI-Plan]]
- [ ] Confirm the Sarpanch and Titillium Web weights in Studio's FontFace picker (see [[UI-Plan]] → Open questions)
- [ ] Turn the AI-generated R15 slide, vault and mantle clips (`ServerStorage.RBX_ASSISTANT_ANIMGEN` in the place) into real animations: trim each to the one move, remove root motion, publish to the group (needs a member with animation permission), paste the ids into `Config.Movement.Animations`
- [ ] Play-test R15 vault and mantle live, and look at the slide, vault and mantle poses from a second player (Studio → Test → 2 players)

## Done
- [x] Answer [[Sniper-Plan]] questions 1 to 9: rolled like every other weapon (Q1), body hit 50 with 100 HP (Q2), 3 to 9 as recommended; recorded in [[Decisions]] (2026-12-02) — @Jaketa12
- [x] Sound plan (no code): [[Sound-Plan]], 42 sounds with 3 free licensed Creator Store options each and a top pick; all 152 ids checked, none auditioned (2026-12-02) — @Jaketa12 (Claude) — branch: main (vault repo)
- [x] Economy and progression plan (no code): [[Economy]], earning, prices, crates, rerolls and VIP, pass, levels, daily tasks, ranked, rarity; 39 open questions (2026-12-02) — @Jaketa12 (Claude) — branch: main (vault repo)
- [x] Figma phone frames P5 Settings, P6 Loadout, P7 Play, P8 Round Start, P9 Round End, P10 Match End, with notes and prototype links (2026-12-02) — @Jaketa12 (Claude) — Figma only
- [x] Sniper plan (no code): [[Sniper-Plan]] in the same shape as [[Knife-Plan]], with 31 open questions and recommendations; questions 1 to 9 need Jaketa12's answers before code (2026-12-02) — @Jaketa12 (Claude) — branch: main (vault repo)
- [x] Movement + prototype map, now on R15 with one blocky body — @cafinnell — branch: friend/movement — in review: https://github.com/Jaketa12/duel-game/pull/1. Review fixes pushed (50e1651, 55f610b), with replies and a change list on the PR. Approved and merged into main on 2026-12-02 (merge commit 63a6565); follow-ups are in Up next (map file still to save)
- [x] Upload the UI art and put the ids in `Theme.Images`: the 33 glossy icons, four weapon silhouettes and nine line icons (the last two exported white from Figma into `04-UI/Weapons` and `04-UI/Line-Icons`) — @Jaketa12 (Claude) — branch: jake/menus (289aa36, PR 6)
- [x] Merge the fixed friend/rounds into friend/arms: the PR 1 config renames and the death reset in the arms viewmodel, `UniformBody` set by the retrying spawner — @cafinnell — branch: friend/arms (c43fa95, pushed 2026-12-02)
- [x] UI kit: reusable components in `src/client/UI/Components` matching the Figma design system, one theme module and a Studio-only preview (press U) — @Jaketa12 (Claude) — branch: jake/ui-kit, merged in https://github.com/Jaketa12/duel-game/pull/4
- [x] UI design pass: sort the Murder Duels UI references (MD- notes), write [[UI-Breakdown]] and [[UI-Plan]], and build the Figma file "Duel Game UI" (design system page and 8 mockups) — @Jaketa12 (Claude) — branch: main (vault repo), no game code
- [x] Icons 1–33 from [[Icon-Art-Brief]] (#33 `shop-wraps` is on the shop's Wraps tab in Figma): made in ChatGPT, trimmed to 512 px masters and 256 px Roblox copies in `04-UI/Icons` — @Jaketa12 (Claude) — vault only
- [x] Figma upgrade pass: every mockup checked, icon art in the menus and shop, 6 new screens (settings, map vote, season pass, party & friends, what's new, timed offer), 3 phone screens and a click-through prototype — @Jaketa12 (Claude) — vault and Figma only, no game code
- [x] Rarity tiers renamed Common, Rare, Epic, Legendary, Mythic (grey, blue, purple, gold, red) in Figma, [[UI-Plan]] and [[Skin-Design-Guide]] — @Jaketa12 (Claude) — vault and Figma only
- [x] Reference polish pass: chunky raised buttons, outlined text, red close buttons, glowing item cards, skin-tinted weapons, map thumbnails, settings rows and sliders; the rules are in [[UI-Plan]] — @Jaketa12 (Claude) — vault and Figma only, no game code
- [x] Play-test fixes: slide steers and leans both ways, no hand jitter on other players, slide 30% shorter, slide-jump 18% higher, smoother motion — @cafinnell — branch: friend/movement (commit 2ba1554)
- [x] Sort the references inbox (17 screenshots, 100-skin list) into topic notes — @cafinnell — branch: main (vault repo)
- [x] Link the two skin reference sets (Skin-Refs per game ↔ Skins/References per skin) and log where they disagree — @cafinnell — branch: main (vault repo)
