# Roadmap
#roadmap

This note lists everything missing between main and a real game. It compares [[vision|Vision]], [[Core]], [[Economy]], [[Tasks]] and the Figma frames listed in [[UI-Plan]] (plus the plan notes they link to) against main at af1f6ee, with PR 28 merged, on 2026-12-07. Each sub-area is a table. **Who** lists people in the order they act. **Waits on** names the open questions the way each note numbers them, then "art:" for new art. **Now** means Claude can build it today, with no decision and no art.

## Who does what
- **Claude** = code.
- **OpenCode** = Blender models and textures.
- **Jake** = design decisions, Figma, 2D art, prices.
- **cafinnell** = map, movement and asset calls, Studio steps, group uploads, live and two-person tests.

An arrow chain like "Jake → OpenCode → Claude" means the order people act. Where a row says Jake, cafinnell can make the call instead if Jake hands it over.

## Where main is now
- **Rounds:** 1v1 matches, first to 5, on one greybox arena, [[Relay]]. You queue with J, gamepad Y or a touch button.
- **Weapons:** the knife plus 4 guns. Gun1 rolls the sniper, assault rifle or shotgun; Gun2 is always the pistol. The knife and sniper have real models; the other three are greybox.
- **Movement:** sprint, slide, slide-jump, vault and mantle, with a server movement check.
- **The roll:** a 15 s window before each round, 1 free reroll, and 400-coin rerolls with odds shown first. Paid rerolls are hidden and refused for restricted players.
- **Data saving:** coins, level, XP, Elo per mode, owned and equipped items and settings, with session locks and retries.
- **Rewards:** coins and XP after each match, 3 daily tasks, and 10 knife and sniper wraps sold for coins from a 6-wrap daily row.
- **Lobby HUD and menus:** the Play panel, Shop (Featured tab), Loadout and Settings, all reading saved data.
- **In-match HUD:** HP, score, timer, kill feed, hit marker and hotbar, hooked into rounds.
- **[[Skydeck]]:** a greybox lobby with 10 spawns, mode pads (paint only), 17 live training dummies, a sniper range and the Test Track.

**Big gaps:**
- **One match per server.** `RoundService.luau` holds one arena and one match, so a full lobby has two fighters at a time.
- **No Robux.** There's no `MarketplaceService` code. Every Robux button is a "coming soon" toast.
- **No gadgets.** No gadget slot, code or model.
- **Phones can't move.** Movement turns off Roblox's touch controls and reads only keyboard and gamepad.
- **Wraps change nothing.** Weapons always clone the base model, so a bought wrap shows only in menus. (Fixed as a colour tint in [PR 103](https://github.com/Jaketa12/duel-game/pull/103); the baked textures are still to come.)
- **Elo never moves.** `PlayerData.setElo` has no callers, so everyone shows Silver III.

## Biggest blockers
These decisions block the most rows below.
1. **How matches run beyond one per server.** The "global matchmaking" reading (Decisions 2026-12-01) and Core Q5 (lobby server size). Nothing in the vault picks in-server arena copies or reserved match servers. Unblocks: more matches per server, per-mode queues, parties, team modes, ranked free-for-all, Play again, Elo pairing, soft shutdown and server sizes.
2. **The launch map list.** The vault never sets a map count; Relay Open 6 and Open 8 touch it. cafinnell's call on shipping maps through Rojo sits next to it. Unblocks: new duel, team and free-for-all maps, the map loader, the map vote and the 30-minute rotation.
3. **Platforms: Core Q11,** with UI-Plan open question "Touch controls". Unblocks: touch movement and weapons, controller aim and aim assist, the lighting budget, the experience page's devices and performance targets.
4. **The gadget plan and Core Q13,** with UI-Plan open question "Gadget key". No gadget plan exists yet. Unblocks: the gadget slot and throw, all four gadgets, the med-stim test, gadget models, throw animations, gadget skins and gadget daily tasks.
5. **The weapon list: Skin-Design-Guide Q1 and Guns-Plan Q1,** plus Guns-Plan Q2-Q12. Unblocks: 3 more secondaries, 2 more primaries, pairing rules, the balance pass, the launch skins and wraps for the new guns.
6. **The Economy questions,** Q1 and Q32 first ([[Tasks]]). Unblocks: every Robux product, crates, VIP, the season pass, level rewards, the streak, the ranked rules, the shop tabs and the roll window's token and VIP rows.
7. **The Sound-Plan listening pass:** Sound-Plan Q1-Q8. Unblocks: the shared audio module and every sound row (knife, guns, hits, movement, UI, rounds, music).
8. **Skin-Design-Guide Q6 and Q14 for wraps,** with Skin-Design-Guide Q3, Core Q16, Core Q17 and Economy Q35. Unblocks: one item catalog with per-weapon equip, wraps and skins showing on weapons, the Blender node library and universal wraps.

**Answered 2026-12-08** ([[Decisions]] 2026-12-08 night): 1 (reserved match servers), 3 (platforms), 5 (weapon list, picked), 6 (Economy, picked) and 8 (wraps per weapon) are settled. 2 is settled for 1v1s (a given map, about 10 maps); themes and team and free-for-all maps are still open. 4 settles cooldowns only. 7 (sounds) is still open.

## Unblocked by the 2026-12-08 answers
Every item Jaketa12's answers to design questions 1-14 unblock ([[Decisions]] 2026-12-08 night). **Status** says who has it in [[Tasks]], or what it still waits on. "Claude (Jake)" is Jaketa12's Claude; "cafinnell" is cafinnell's Claude.

| Answer | Item | Who | Status |
|---|---|---|---|
| 1 | Cross-server matchmaking: a queue every lobby server shares (MemoryStoreService), and a reserved match server per match (TeleportService). Match servers run one match and send both players back to a lobby | Claude → cafinnell | **Built, off: [PR 102](https://github.com/Jaketa12/duel-game/pull/102)** (`jake/match-servers`). Turn on `Config/Rounds` → `MatchServers.Enabled` in the published game to try it; teleports can't run in Studio |
| 1 | Lobby servers hold about 30 (Max Players) | cafinnell | Place setting in Randomized Duels |
| 1 | Per-mode queues and real "N playing" counts, read from the shared queue | Claude | After the cross-server queue |
| 1 | Play again and Queue next across servers; soft shutdown sends players back to a lobby | Claude | After the cross-server queue |
| 2 | A map list for 1v1s: each match gets a random map from the pool (no vote) | Claude → cafinnell | Waits on cafinnell's call on maps in Rojo, and touches `Arena` and `RoundService` (cafinnell's ranked work) |
| 2 | Build duel maps toward about 10, Relay-style | Claude → cafinnell → OpenCode | Themes and names still open |
| 3 | Phone auto-shoot: a gun fires while the crosshair is on an enemy in range | Claude | Next for Claude (Jake), after the PRs below |
| 3 | Aim assist on phones and controllers: the turn slows near an enemy, with a light pull | Claude → cafinnell | Next for Claude (Jake). Needs a real controller and phone check |
| 3 | Controller look speed tuning | Claude → cafinnell | With aim assist |
| 3 | Phone layouts for the menus and HUD | Claude | Jaketa12: later |
| 4 | Write the gadgets plan, with a cooldown per gadget | Claude → Jake | **Written and OK'd: [[Gadgets-Plan]]** (2026-12-09, "All OK"). Next: its build order, step 1 first |
| 4 | Gadget slot, cooldowns and the four gadgets | Claude → OpenCode | After the plan is answered |
| 5 | Five more guns as greybox: SMG and LMG (Gun1), Revolver, Machine Pistol and Sawed-Off (Gun2), in the roll | Claude | **In review: [PR 60](https://github.com/Jaketa12/duel-game/pull/60)** (`jake/more-guns`) |
| 5 | Real models, hotbar silhouettes and sounds for the five | OpenCode, Jake, cafinnell | Silhouettes from Jaketa12; sounds after the listening pass (7) |
| 5 | Wraps and skins for the new guns | Jake → OpenCode | After their models |
| 6 | ProcessReceipt, the product list with Economy's prices, coin packs | cafinnell | **cafinnell: `friend/receipts`** |
| 6 | Crates (wraps only, 60/30/10, coins or Robux, duplicates to coins) | cafinnell | **cafinnell: `friend/crates`** |
| 6 | Reroll tokens bought in the lobby shop, spent in the roll window | cafinnell | **cafinnell: `friend/reroll-tokens`** |
| 6 | Ranked: at most 1 paid or VIP reroll a round, on top of the free one | Claude | After `friend/ranked` and `friend/reroll-tokens` |
| 6 | VIP, VIP Lite and the upgrade pass, and VIP's perks (+25% coins and XP, a free reroll) | Claude → cafinnell | After `friend/receipts` (shares its product list); cafinnell creates the passes |
| 6 | Shop tabs: COINS (packs), VIP, CRATES | Claude | After the receipts and crates PRs; copies of the Shop's own cards |
| 6 | Starter pack, Robux skins, bundles, season pass | Jake → OpenCode → Claude | Wait on skin art and season content |
| 8 | Per-weapon equip: `Equipped` keyed by weapon, and the Loadout's Primary and Secondary list each gun's wraps under its own header | Claude | Next for Claude (Jake). Touches `PlayerData` (cafinnell's crates grant wraps): say in [[Tasks]] first |
| 8 | An equipped wrap shows on the weapon in first and third person | Claude → cafinnell | Waits on one baked wrap per weapon (OpenCode) |
| 8 | A launch set of wraps for every gun | Jake → OpenCode | Art |
| 9 | Toggle scope, ended by a shot, reload, vault or menu | cafinnell | **cafinnell: `friend/toggle-scope`** |
| 9 | Settings defaults (80, white, 1.0×) | — | Done: the interim defaults are final, no code |
| 10 | Hide the shop's fake bundle and crate | — | **Done** in PR 50 (the Shop shows only the real daily offers) |
| 11 | "Unranked" before your first ranked match in a mode | cafinnell → Claude | Server side in **cafinnell: `friend/ranked`**; the rank chip and Play panel text after it |
| 11 | A one-handed third-person pistol hold | cafinnell | **cafinnell: `friend/pistol-hold`** |
| 11 | First-join hints: one toast each at your first join, first roll and first match end, once per account | Claude | **In review: [PR 61](https://github.com/Jaketa12/duel-game/pull/61)** (`jake/first-join-hints`) |
| 12 | Reduced motion turns off every camera effect (bob, sway, roll, slide lean, landing dip, FOV kicks) | cafinnell | **cafinnell: `friend/reduced-motion-camera`**, now with the answer |
| 13 | Mouse sensitivity slider 0.1 to 3.0 | Claude | **In review: [PR 58](https://github.com/Jaketa12/duel-game/pull/58)** (`jake/sensitivity-range`) |
| 14 | Loadout: the knife row header says KNIFE, and each card says SKIN or WRAP | Claude | **In review: [PR 59](https://github.com/Jaketa12/duel-game/pull/59)** (`jake/loadout-labels`) |

## Content

### Maps
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Decide the launch map list | No map count, themes or names. Figma's three map thumbnails are stand-ins. A three-card vote needs 3 duel maps; casual free-for-all needs a rotation pool. | Jake → cafinnell | Relay Open 8; the count has no question id |
| Build at least two more 1v1 duel maps | Relay is the only arena. Each needs Floor, spawn and EntranceBarrier parts, and Relay-style sightline and reach audits. | Jake → Claude → cafinnell → OpenCode | launch map list; Relay Open 6 (mirror or rotate); art: props, materials |
| Build team-mode maps for 2v2 to 4v4 | No map is sized for teams. Relay has one 8x8 pad per side. | Jake → Claude → cafinnell → OpenCode | launch map list; Relay Open 8; Sniper-Plan Q21 (zoom on bigger maps); art: props and materials |
| Build free-for-all maps | None exist. Ranked free-for-all needs room for about 12; casual needs a 30-minute rotation pool with many respawn points. | Jake → Claude → cafinnell → OpenCode | launch map list; Core Q3, Q5, Q7; art: large-map props |
| Dress Relay: art pass on the greybox | Plain SmoothPlastic and Concrete: no props, textures or lights. 78 overlaps wait for this pass; the audits re-run after. | Jake → OpenCode → Claude → cafinnell | Relay Open 9, Open 10; the sky row; art: rooftop props, facades |
| Set the sky, atmosphere and post effects | `default.project.json` sets place-wide Lighting only: no Sky, Atmosphere, Bloom or ColorCorrection. Per-map lighting would need swapping each match. | Jake → Claude → cafinnell | Core Q11 (how heavy); Skin-Design-Guide Q16 (Bloom); art: skybox |
| Re-balance Relay for the full gun roll | Relay was audited for the knife and sniper only. The rifle owns 20-80 studs, and the range audit hasn't been re-run. | Jake → cafinnell → Claude | Relay Open 3, 4, 5, 6, 7 |
| Ship maps through Rojo and load one per match | Maps go in by hand. `Arena.find()` runs once at start; bounds come only from the Floor. No map registry. | Claude → cafinnell | cafinnell: maps in Rojo, against [[Rounds]] "lives in the place"? Jake: how a 1v1 map is picked |
| Retire the PrototypeMap leftovers | `Config/Rounds.luau` FallbackBarriers still sit at PrototypeMap's entrance. [[Rounds]] and [[Notes-for-Jake]] still describe `PrototypeMap.Arena1v1`. | cafinnell → Claude | cafinnell: keep PrototypeMap as a test map, or drop it |

### Lobby
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Dress Skydeck: art pass on the lobby greybox | A plain-box skyline, neon-ring pads, painted LEADERBOARD and LIFT, and no booth or yard props. | Jake → OpenCode → Claude → cafinnell | the lobby look (never specified); the sky row; art: pad models, facades, props, signs |
| Respawn lobby players who fall off Skydeck | A fall over the front glass drops to the -500 void: about 7 s. Fighters must be skipped (Relay's floor is y 0). | Claude → cafinnell | **Built:** [PR 30](https://github.com/Jaketa12/duel-game/pull/30), ready to merge |
| Build a weapon try-out range | The sniper and pistol are built in PR 100 (every lobby player gets them). The rest of the pool isn't, and the rack strip is paint. | Jake → Claude → OpenCode | a Core suggestion only; Tasks: the booth camera; art: racks |
| Fix Skydeck's minor framing and label issues | LobbySpawn1 misses the HUD's clear band by up to 3.5°. Your avatar covers the TEST TRACK sign. Pad-top labels are hard to read. | Claude → cafinnell | cafinnell: which fixes, if any |

### More guns
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Answer the 12 Guns-Plan questions | The pistol, rifle and shotgun shipped on the recommendations (PR 28). Ammo for them is also still formally open. | Jake → Claude | Guns-Plan Q1-Q12; Core Q12 |
| Add 2 more primaries | Gun1 rolls 3 of the planned 5 (`Roll.luau`). A new mechanic like burst or spin-up needs new code. | Jake → Claude → OpenCode | Skin-Design-Guide Q1; Guns-Plan Q1; art: models, silhouettes, sounds, arm clips |
| Add 3 more secondaries | Gun2 is only the pistol, so a reroll never changes slot 2. No secondary is named in the vault. | Jake → Claude → OpenCode | Skin-Design-Guide Q1; Guns-Plan Q1; art: models, silhouettes, sounds, arm clips |
| Add role tags and stats for the roll reveal | No config has a role field. Guns-Plan drafts tags for three guns and none for the sniper. | Jake → Claude | role tags are a Core suggestion; which stats Figma 07 shows |
| Decide whether the roll needs pairing rules | Each slot rolls on its own, so a sniper could roll with no close-range backup once Gun2 grows. | Jake → Claude | no question id (Sniper-Plan → Later); more secondaries first |

### Gadgets
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Write the gadgets plan and get it answered | **Written and OK'd: [[Gadgets-Plan]]** (2026-12-09, "All OK"), with numbers for the four and the server check for a throw. | Claude → Jake | Core Q13; UI-Plan open question "Gadget key"; Skin-Design-Guide Q20, Q21 |
| Add the gadget slot, roll pool and throw system | `Loadout.GunSlots` holds Gun1 and Gun2 only. No gadget pool, key, hotbar slot, throw, charges or cooldown. | Jake → Claude | gadgets plan; Core Q13; "Gadget key"; art: gadget hotbar slot and silhouettes |
| Build the frag grenade | Not built. Area damage needs `RoundService.canDamage` extended: it refuses self-damage and covers only the 1v1 pair. | Jake → Claude → OpenCode | gadgets plan; Core Q13; art: model, explosion VFX, sounds, kill-feed icon |
| Build the smoke grenade | Not built. Server shots stop only on CanCollide parts, so smoke would block no shot today. | Jake → Claude → OpenCode | gadgets plan (does smoke stop hitscan?); Core Q13; art: model, cloud VFX, sounds |
| Build the flashbang | Not built. It needs a server-decided blind by sight and facing, a fading whiteout and a reduced-motion version. | Jake → Claude → OpenCode | gadgets plan; Core Q13; art: model, flash VFX, sounds |
| Build the impulse grenade | Not built. Only hooks exist: `MovementGuard.exempt` with launch on, and a `jumpTopY` note in `MovementController`. | Jake → Claude → OpenCode | gadgets plan; Core Q13; Relay Open 7; art: model, burst VFX, sound |
| Prototype and test the med-stim | Not built. Core says "to test later": a heal swings the health time-out, and guns have no regen. | Jake → Claude → OpenCode | a play-test of the four launch gadgets; art: model, animation, VFX, sound |

### Weapon models
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Replace the greybox rifle, shotgun and pistol with real models | All three are `.model.json` Parts without the template's Core, rail and MagazineAttach attachments. Grips get re-tuned after. | OpenCode → cafinnell → Claude | Skin-Design-Guide Q8, Q14, Q15 (recommendations usable now); art: 3 meshes, 4 maps each |
| Build a skin template and moving-part rig per base weapon | No template .blend for any weapon. The knife lacks GripR and Guard; the sniper's moving parts have no Motor6D rig. | Jake → OpenCode → Claude | Skin-Design-Guide Q8, Q15; real gun models; art: a template .blend per weapon |
| Model the four base gadgets | No gadget model, not even greybox. Each needs a Pin part, a type band, and Core and ThrowPoint attachments. | Jake → OpenCode → cafinnell → Claude | gadgets plan; Skin-Design-Guide Q8, Q15, Q20; art: 4 meshes and textures |

### Skins and wraps
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Write the real skin catalog | `FakeData.slots` invents knife "skins" that are tinted silhouettes, so wraps by the Decided line. No real ids, tiers, sources or card art. | Jake → Claude | Skin-Design-Guide Q1, Q3, Q5, Q12, Q18; Economy Q5, Q7, Q8; art: card thumbnails |
| Set up the Blender node library and the wrap and skin folders | No shared node library, no `assets/wraps/` or `assets/skins/`, no Rojo spot for prebuilt SurfaceAppearances. | cafinnell → OpenCode → Claude | Skin-Design-Guide Q14 (Git LFS too); art: the node-group library |
| Pick and bake the launch wraps for the knife and sniper | The 10 wraps on sale are names and card tints only, none from W1-W15. | Jake → OpenCode → cafinnell → Claude | Skin-Design-Guide Q3, Q4, Q5, Q16, Q19; Economy Q10; art: 4 maps per wrap |
| Add wraps for the rifle, pistol and shotgun | `Catalog.Weapon` is Knife or Sniper only. The three guns have no UVs to bake on. | Jake → OpenCode → cafinnell → Claude | Guns-Plan Q1; Economy Q10; real models first; art: wrap bakes |
| Build the first skin end to end (a knife skin) | No skin model or `SkinModels` template. The guide suggests Pomade Flick to prove the pipeline. | Jake → OpenCode → cafinnell → Claude | Skin-Design-Guide Q3, Q5, Q8; a way to grant it; art: model and maps |
| Model the rest of the launch skins | Concepts only. Four have a base weapon now, four need guns we don't have, and gadget skins wait on gadgets. | Jake → OpenCode → cafinnell → Claude | Skin-Design-Guide Q1, Q3, Q8, Q18; Guns-Plan Q1; art: a model per skin |
| Add gadget skins and wraps, with type bands | No gadgets, so nothing to skin. The Loadout shows a fake "Impulse Grenade" from FakeData. | Jake → OpenCode → Claude | Skin-Design-Guide Q11, Q20; Core Q13, Q17; art: base and skin models |
| Decide which other cosmetic slots launch | Only skins and wraps are planned. Figma's pass shows two kill effects that Economy says to drop until this is settled. | Jake | Core Q15 |

### Sounds
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Audition the Sound-Plan picks and answer its 8 questions | None of the 42 picks has been heard. The 7 wired sniper picks and the gun stand-ins have guessed trims. | Jake → cafinnell | Sound-Plan Q1-Q8 |
| Build a shared audio module with Music and Effects groups | Only an Effects group exists, inside `HitFeedback.luau`, which cuts sounds after 5 s. No Music group or `Config/Sounds.luau`. Default character sounds may still play. | Claude | Jake: the listening pass and Sound-Plan Q3, Q4, Q6 |
| Wire the kill confirm, headshot ding and impact layers | Hit, kill and headshot kill all play the same old id, 12222208. | Jake → Claude | Sound-Plan Q1, Q2, Q8; the listening pass; audio module |
| Swap the knife and hurt sounds to the Sound-Plan picks | The knife uses old Roblox library sounds. Hurt is the engine's `ouch.ogg` for every weapon. | Jake → Claude | Sound-Plan Q2; the listening pass |
| Pick and wire real gun sounds | Sound-Plan has no pistol, rifle or shotgun rows. No distant shots or sniper equip; the sniper reload skips the bolt. | Claude → Jake → cafinnell | Sound-Plan Q7; do others hear reloads? (not in the vault); art: new sounds |
| Add movement sounds | No footsteps, slide, jump, land or vault sounds, for you or for others. Hooks exist in `MovementController`. | Jake → Claude | Sound-Plan Q6; the listening pass; audio module |
| Add UI sounds | No screen plays a sound: no click, hover, panel, toggle, purchase, error, reward, level-up or rank-up sound. | Jake → Claude | the listening pass; audio module; a rank-change moment |
| Add round and match cues | Rounds are silent: no 3-2-1 tick, GO, stings, last-10 tick, out-of-arena warning or match-found sound. | Jake → Claude | Sound-Plan Q4; the listening pass; audio module |
| Add lobby music with a fade into matches | No music plays. The Music volume is saved but unused. | Jake → Claude | Sound-Plan Q3, Q4, Q5; audio module |
| Decide on and add ambience for Skydeck and Relay | Neither map has ambient sound, and the vault never mentions it. | Jake → Claude | whether to have ambience, and how loud (not in the vault); art: licensed loops |

### Animations
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Give the pistol, rifle and shotgun their own arm clips | All three borrow the sniper's clips sped up; the shotgun pump is a bolt pull. Only 7 clips are baked. | Jake → OpenCode → cafinnell → Claude | Guns-Plan Q9; real gun models; art: clips in `build_arms.py` |
| Finish and publish the R15 slide, vault and mantle animations | Empty ids in `Config/Movement.luau`, so others see code poses. The AI clips exist only in the place. Then fix the rifle hold's lean. | Claude → cafinnell | art: trim the 3 clips, publish to the group |
| Rig and animate the moving gun parts | No Motor6D rig, so the sniper bolt and magazine, shotgun pump and pistol slide never move. | OpenCode → Claude | Skin-Design-Guide Q15; real gun models first; art: moving-part meshes and keyframes |
| Give the pistol its own third-person hold | Every gun uses the two-handed `RIFLE_HOLD` in `CharacterPoser`, so the pistol sits at the shoulder. Grips were never checked by eye. | Claude → cafinnell | cafinnell or Jake: one-handed or two-handed pistol hold, and who signs off the grips |
| Add third-person fire, reload and pump motion | Only the knife has a third-person action layer. Opponents see a static gun hold. | Jake → Claude | never asked in the vault |
| Polish the knife clips and capture vault and slide arm poses | KnifeEquip and KnifeSwing are unchanged since PR 13. The Studio dummy's third-person swing isn't posed. | cafinnell → Claude | cafinnell's play-test notes |
| Decide on and build inspect animations | No inspect for any weapon. F, the usual key, is the reroll key. | Jake → Claude | Skin-Design-Guide Q17; inspect at all, and its key; art: a clip per weapon |
| Make the gadget throw animations | No pin-pull, throw or third-person throw pose. | Claude | gadgets plan (cooking, quick-throw, press or release); Core Q13; art: clips in `build_arms.py` |

### VFX
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Decide and build how a death looks | Default death breaks the body apart; the camera stays on the corpse. A ragdoll must start after Died, since the Ragdoll state is off. | Jake → Claude | Core Q15; Skin-Design-Guide Q10; ragdoll, dissolve or kill cam (undecided) |
| Make impacts match the surface, with sounds | Every world hit makes the same dust puff. The Shot message carries no material or normal. No impact sounds. | Jake → Claude | only "dust, no holes" is set; art: impact sounds per surface |
| Add near-miss whizz and shell casings | Neither exists. Sniper-Plan lists both under Later. | Jake → OpenCode → Claude | never decided (a whizz also gives away a sniper); art: sounds, casing meshes |
| Build skin effects within the budgets | No code places skin effects: muzzle garnish, equip bursts, slash trails, kill effects at the feet, or the per-weapon limits. | Jake → Claude → OpenCode | Skin-Design-Guide Q4, Q9, Q10, Q21; Core Q15, Q19; art: effect textures and sounds |

## Systems

### UI screens
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Rebuild the roll window as the Figma 07 loadout reveal | A Gotham text box: no rolled cards, VIP row, odds sheet, READY, opponent status, roll animation or sounds. | Jake → Claude | UI-Plan open question "Opponent during the roll window"; Economy Q15, Q33; Core Q9; art: cards, sounds |
| Restyle the round start countdown (04, P8) | Pre-Figma Gotham placeholder; the pop ignores reduced motion. P8's dimmed buttons need touch controls first. Desktop 04 can go first. | Claude | Jake's look at P8 ([[Tasks]]); font weights |
| Restyle the round-end banner (05, P9) with reroll counts | The recap never names weapons. Missing: ROUND WON band, pips, both rolls, timer. Reroll counts are cleared when the window closes. | Jake → Claude | UI-Plan open question "Draw versions"; Economy Q15; Jake's look at P9 |
| Restyle the match end screen (06, P10) | Gotham text with 48 px buttons. Missing: VICTORY title, stat cards, round history, XP bar, ELO change, P10's 80 px targets. | Jake → Claude | UI-Plan open question "Draw versions"; Economy Q16, Q24, Q25; Jake's look at P10 |
| Build the What's New pop-up (13) | The lobby card shows FakeData text and an unread dot that's always on. No patch notes, GOT IT or saved last-seen version. | Jake → Claude | UI-Plan open question "Other placeholder content"; no phone frame; opens by itself or not |
| Finish the Shop tabs and replace FakeData.shop | Only FEATURED is built. WRAPS, KNIFE SKINS, CRATES, COINS and VIP say "Coming soon". | Jake → OpenCode → Claude → cafinnell | Economy Q2, Q3, Q6, Q8, Q9, Q10, Q14, Q35; art: knife skins, gun wraps |
| Design and build a profile and ranks screen | The rank and profile chips do nothing when clicked. No ranks, profile or leaderboard screen. | Jake → Claude | UI-Plan open question "Not designed yet"; Economy Q24; art: 17 rank badges |
| Build the Season Pass screen (11) and a way into it | No pass screen or `PassTier` component. The lobby rail has no pass tile. | Jake → Claude | Economy Q18; Core Q15; Figma 11 follow-ups; no phone frame |
| Turn the Loadout into a per-weapon collection screen | One card per slot, so the three primaries can't be dressed apart. No 3D or first-person preview, no weapon stats. | Jake → Claude | a Core suggestion; Skin-Design-Guide Q6; art: Figma frames, preview backdrop |
| Build the team HUD and result screens for 2-4 a side | `MatchHud` draws one plate per side: no team total health or player tiles. Figma has only a 2v2 bar. | Jake → Claude | UI-Plan open question "Draw versions"; 3v3, 4v4 and phone bars undesigned |
| Show the killer's skin or wrap in the kill feed and hotbar | Feed rows carry only the weapon name and draw the plain silhouette. | Jake → Claude | Skin-Design-Guide Q7 against UI-Plan rule 1; art: per-skin hotbar icons |
| Fix the Figma frames and review P5-P10 | P2 text is under 20 px; P3's coin pill and crate Buy are under 80 px; no phone Slider variant. | Jake | the Economy answers, for the mockup updates; art: Figma edits |

### Settings
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Give the saved settings their effects | Sensitivity, FOV and crosshair colour are saved but unread. The camera uses FOV 80, the setting 90. Reduced motion skips no camera effect. | Jake → Claude | **Partly built:** [PR 35](https://github.com/Jaketa12/duel-game/pull/35), ready to merge: mouse sensitivity, FOV and crosshair colour take effect, with interim defaults (1.0×, 80, white). Left: question 9 (defaults, dot or plus); which camera effects Reduced motion calms (question 12); Sound-Plan Q3 (music); gamepad and touch sensitivity |
| Make the in-game Reduced motion toggle drive the UI | `Util.reducedMotion` reads only `GuiService`, so the toggle does nothing. `RoundHud`'s pop ignores both. | Claude | **Built:** [PR 32](https://github.com/Jaketa12/duel-game/pull/32), ready to merge |
| Add the toggle-scope setting | Scope is hold-only. Sniper-Plan Q22 decided "a toggle in Settings later". | Claude | Answered (9): a shot, reload, vault or menu ends it. **cafinnell: `friend/toggle-scope`** |
| Design and build the Controls tab | "Coming soon". The key-binds card is display only, with a fake G gadget key and Tab "Scoreboard". No sprint-mode setting. | Jake → Claude | UI-Plan open question "Gadget key"; Core Q11; Auto Sprint (a suggestion); rebinding never decided |
| Design and build the Video and Accessibility tabs | Both say "coming soon". No performance toggles for phones. | Jake → Claude | not designed; Core Q19 |

### Phone and controller
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Add touch movement controls (P2) | Phones can't move: `MovementInput` turns off Roblox's touch controls and reads only keyboard and gamepad. | Jake → Claude → cafinnell | Core Q11; UI-Plan open question "Touch controls"; art: jump, slide, sprint icons |
| Add touch weapon controls | Phones can't swing, shoot, scope or reload. Hotbar taps aren't wired in `MatchHud`. | Jake → Claude → cafinnell | Core Q11; Guns-Plan Q4; UI-Plan open question "Touch controls"; art: FIRE, AIM, RELOAD icons |
| Tune controller aim and decide on aim assist | The right stick uses Roblox's default speed; only the mouse slows while scoped. No aim assist. | Jake → Claude | Core Q11 |
| Add ping, pause and in-match settings (P2 extras) | Left out of the in-match HUD. `Router.open` refuses while `RoundSlot` is set, so no device can change settings mid-match. | Jake → Claude | what pause does in a duel, and Settings mid-match (not in the vault) |
| Match the phone overlays to P5 and P6 | Sliders use desktop sizes on phones. The phone Loadout is one scroll built before P6. | Jake → Claude | Jake's look at P5-P10 ([[Tasks]]); the phone Slider variant |
| Play-test the whole game on a real controller | Bindings exist, but nothing had a real-controller test. No Select or Start binding reaches the lobby HUD. | cafinnell → Claude | — |
| Check every screen on real phones | Checked only with touch forced in Studio. `RoundHud` scales itself to 0.5, so its 48 px buttons fall under the 80 px rule. | cafinnell → Claude | touch controls, for the match screens |

### Modes and matchmaking
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Make PLAY join the queue for Casual 1v1 | Both PLAY buttons show PR 6's "isn't connected yet" toast (`Router.luau`). Only J, Y and the touch button queue you. | Claude | **Built:** [PR 29](https://github.com/Jaketa12/duel-game/pull/29), ready to merge |
| Make the Skydeck mode pads queue you | Standing on a pad does nothing, and the one queue has no modes. The casual 1v1 pad could go first. | Jake → Claude | Core Q22; Economy Q31; does stepping off leave? (not in the vault) |
| Add one queue per mode and casual/ranked, with real counts | One queue for everything; `JoinQueue` has no mode. The Play panel's "N playing" counts are fake. | Jake → Claude | the "global" reading (Decisions 2026-12-01); several queues at once? |
| Run more than one match per server | One arena, one match and slots A and B per server, with all match state global. Needs arena copies or reserved servers. | Jake → Claude → cafinnell | the "global" reading (Decisions 2026-12-01); Core Q5 |
| Add the map vote before each match | No vote in code. Frame 10 and MapCard exist only in Figma. | Jake → Claude → cafinnell | UI-Plan open question "Map vote tie"; where the vote runs; more maps; art: thumbnails, phone frame, sting |
| Build 2v2, 3v3 and 4v4 team matches | One fighter per side: `canDamage`, rewards and `RoundState` know only slots A and B. | Jake → Claude → cafinnell | friendly fire, late spawns, team cancels, DrawLimit (not in the vault); Economy Q16, Q30 |
| Add team spawns and per-team pads in Arena | `Arena.luau` holds one pad per slot. | Jake → Claude | team spawn and Prepare rules, teammate visibility (not in the vault) |
| Build casual free-for-all, always on in each lobby | No FFA arena, join, respawn loop, placement, damage gate or HUD. The FFA pad and Play row do nothing. | Jake → Claude → cafinnell | Core Q3, Q5; respawns, arena spot and HUD (not designed) |
| Add free-for-all respawn spawns and protection | No mode respawns mid-fight. Needs spawns away from enemies, a delay and spawn protection. | Jake → Claude | Core Q3; delay and protection length (not in the vault) |
| Reroll every FFA player's loadout every minute | `RollService` rolls only in a team round's Roll phase. No paid or VIP reroll window after the minute roll. | Jake → Claude | Core Q1, Q2, Q9, Q12; Economy Q13, Q14 |
| Pay casual free-for-all by placement | `MatchRewards` pays only a finished 1v1. No kill pay, window pay or FFA task progress. | Jake → Claude | Core Q4, Q21; Economy Q17, Q18, Q20 |
| Rotate the casual FFA map every 30 minutes | No rotation timer or FFA map pool. | cafinnell → Jake → Claude | Core Q4; which FFA maps; placement at the change |
| Build ranked free-for-all: 12 players, one 5-minute round | No ranked FFA. `RoundTime` is 120 for every mode. | Jake → Claude → cafinnell | Core Q1, Q2, Q3, Q6, Q7; Economy Q26, Q37 |
| Make Play again work per mode, per party and across servers | Play again rejoins the one 1v1 queue, at the back. | Jake → Claude | the "global" reading; how a party requeues (not in the vault) |
| Handle idle players in the queue and in matches | No ready check or accept. An idle fighter hands the opponent free wins. | Jake → Claude | an idle rule (not in the vault) |
| Confirm the round and HUD readings Claude made | Six readings in [[Rounds]] and the "In-match HUD" entry (Decisions 2026-12-02) still need Jake's OK. | Jake | Rounds → "Readings made while building" |
| Split RoundService and RoundHud into smaller modules | 1,221 and 1,086 lines. Multi-arena, team and FFA work all need the global match state pulled apart. | Claude | deferred: the team-mode shape isn't designed (see Building now) |

### Parties and social
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Build parties: invite, leader queue, READY, ranked limits | No party code. The PARTY tile says "coming soon". | Jake → Claude → cafinnell | party size; the "global" reading; Economy Q36, Q37; no phone frame |
| Add the friends list and Roblox invite | Figma 12's friends half and invite button are missing. No `SocialService` code. | Jake → Claude | the "global" reading (who counts as "In the lobby") |
| Join or watch friends' duels, and add a promo-code board | No spectating or follow-a-friend join; bystanders are swept out. No code board. | Jake → Claude | Core Q23; UI-Plan open question "Watching friends"; art: spectate overlay |
| Add clans: tag, group and leaderboard | No clan code. Clan names need text filtering, and src has none. | Jake → Claude | clan size, roles and tag rules (not in the vault); no Figma frame |

### Ranked
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Build ranked queues with Elo changes in every mode | No ranked play; `setElo` and `addRankedMatch` have no callers. No ELO line, level gate or paid-reroll cap. | Jake → Claude → cafinnell | Economy Q1 b, Q24, Q25, Q31; Core Q22 |
| Show "Unranked" and settle what the rank chip shows | A new player shows Silver III at 1,000. `RankedPlayed` isn't on an attribute. The chip shows the picked mode. | Jake → Claude | Jake: "Unranked" and the Elo line; picked or best mode ([[Tasks]]); Economy Q25 |
| Make the 17 rank badges and show them | None exist. The rank chip always shows `MenuRank`. | Jake → cafinnell → Claude | Economy Q24; Core Q8; art: 17 badge PNGs |
| Pair ranked players by Elo | The queue takes the first two in line. | Jake → Claude | Economy Q25; the Elo window (not in the vault) |
| Handle ranked odd endings and leaver cooldowns | No Elo result for forfeits, double leaves, draws or crashes. No leave history. | Jake → Claude | Economy Q30 |
| Add Apex: a top-100 leaderboard per mode | No `OrderedDataStore`; ranks top out at Master. | Jake → Claude | Core Q8; Economy Q27, Q28 |
| Put a leaderboard wall in Skydeck | The lobby board is paint. | Jake → Claude | a Core suggestion; Apex data |
| Add ranked decay and seasons | No decay, reset or season rewards. | Jake → Claude | Economy Q28, Q29; art: rank banners and titles, an Epic universal wrap |

### Crates
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Sell crates: odds, server roll, duplicates, restricted refusal | The crate card is FakeData (five odds up to Mythic, 750). No contents, product, server roll or odds screen. | Jake → OpenCode → Claude → cafinnell | Economy Q2, Q3, Q4, Q8; Core Q18; Skin-Design-Guide Q3; art: crate wraps |
| Decide what a duplicate crate wrap gives | `grantSkin` refuses owned ids, so a duplicate gives nothing. The platform rule needs every outcome to give a benefit. | Jake → Claude | Core Q18; Economy Q4 (recommended: coins) |
| Add a crate opening reveal | No reveal screen or animation, no Figma frame and no sound. | Jake → Claude | never designed; art: Figma frame, reveal sounds, maybe a 3D crate |

### Robux products
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| One server PolicyService result for every paid random item | The Shop runs its own client check and shows crates until it answers. `RollService` has a separate server check. | Claude → cafinnell | **Built:** [PR 31](https://github.com/Jaketa12/duel-game/pull/31), ready to merge |
| Build ProcessReceipt with idempotent receipt records | No `MarketplaceService` code and no receipt log in saved data. | Claude → cafinnell | Jake: which products launch first (Economy Q8, Q9, Q33); cafinnell: product ids |
| Prompt Robux purchases and show Roblox's live prices | Every Robux button is a toast. Prices are hard-coded: 399, 750, R$ 15. | Claude | Jake: which items ship first (Economy Q3, Q8, Q9, Q14, Q33); cafinnell: ids |
| Create the products and passes in Randomized Duels | No product or pass ids exist. Paid random items need declaring in the maturity questionnaire. | Jake → cafinnell → Claude | Economy Q8, Q9, Q14, Q18, Q33; Core Q10 |
| Sell reroll tokens and spend them in the roll window | No token balance or product. The TOKENS button is a toast under a hard-coded R$ 15. | Jake → cafinnell → Claude | Economy Q1 b, Q8, Q11, Q33 |
| Sell coin packs in the COINS tab | The tab says "Coming soon" and the coin pill toasts. The four coin icons are uploaded. | Jake → cafinnell → Claude | Economy Q8, Q9; no COINS tab in Figma |
| Sell VIP, VIP Lite and the VIP upgrade | No passes and no `UserOwnsGamePassAsync`. The VIP tab says "Coming soon". | Jake → cafinnell → Claude | Core Q10; Economy Q14 |
| Sell skins for Robux in the KNIFE SKINS tab | No skin catalog or products; `grantSkin` takes any string. | Jake → OpenCode → Claude → cafinnell | Economy Q5, Q7, Q8; Skin-Design-Guide Q3, Q13; art: skin models |
| Sell real bundles and timed offers (Figma 14) | The featured bundle is FakeData with a fake -33% and a frozen timer. Frame 14 isn't built. | Jake → OpenCode → Claude | Economy Q6, Q7, Q8, Q38; Skin-Design-Guide Q18; art: bundle skins |
| Sell a starter pack once per account | Nothing exists. The placeholder "STARTER BUNDLE" has a countdown, which a permanent pack can't have. | Jake → OpenCode → Claude | Economy Q6, Q8, Q35; art: an Epic knife skin, a universal wrap |
| Take FakeData's fake offers out of the shop | Featured shows a fake discount, a frozen timer, a Mythic skin priced in coins and a crate that doesn't exist. | Claude | **Done** in PR 50: the Shop shows only the real daily offers (Jake answer 10: hide) |
| Add Roblox's rounding note to rounded odds | Reroll odds round to 0.1% with no note. With 3 options that's 33.3%, which every Gun2 roll shows once PR 60 merges (4 secondaries). | Claude | Jake: the note's text and place; 33.3% or 33.333% |

### Progression
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Answer the Economy open questions | Only Q12, Q1 b's free reroll, Q11's 400 coins, Q33's lobby tokens and Q24's divisions are settled. Q16, Q19, Q20 and Q24 run on Recommended values. | Jake | Economy, Q1 and Q32 first ([[Tasks]]) |
| Give VIP its perks | No coin or XP bonus and no extra reroll. Daily tasks count paid XP, so a bonus would also speed tasks. | Jake → Claude | Core Q9, Q10; Economy Q1 b, Q13, Q14, Q34 |
| Build season pass progression and the paid track | No season config, pass XP, claimed tiers or paid pass. | Jake → Claude → cafinnell | Economy Q8, Q18, Q34; Core Q21 |
| Fill the Season 1 reward tracks | No reward list for the 50 tiers on either track. | Jake → OpenCode → Claude | Economy Q18, Q19, Q39; Core Q15; Skin-Design-Guide Q3; art: season skins, wraps, banners |
| Pay account level rewards and show the next one | Levelling pays nothing, and nothing saves which levels were paid. The 100 coins a level can ship first. | Jake → Claude → OpenCode | Economy Q19, Q31, Q35; Core Q16; art: level skins, banners |
| Add the 7-step daily streak | No streak field, logic or UI. `MenuStreak` is uploaded but unused. | Jake → Claude | Economy Q21, Q22; Core Q24; no Figma frame |
| Finish daily tasks: free swap, To queue, all modes | No swap or To queue button. Gadget tasks wait on gadgets, only 1v1 counts, and the XP reward isn't shown. | Jake → Claude | Economy Q20 |
| Add contracts (long-term goals) | Nothing in code, and no UI designed. | Jake → Claude | Core Q20, Q25; Economy Q23 (recommended: after launch) |
| Add titles and banners | No ids, saved fields, shop items or display. | Jake → Claude | Economy Q19, Q39; what a banner is (not in the vault); art: banner images |
| Build the Wraps tab and the other coin sinks | Only 6 of the 10 wraps are buyable on a given day. No universal wraps, titles, banners or coin crates. | Jake → Claude | Economy Q2, Q3, Q10, Q35, Q39; Core Q16, Q17; no Figma Wraps tab |
| Decide weapon mastery and free random rewards | Nothing on main for either. It shapes the streak and contracts. | Jake | Core Q24, Q25 |

### Wraps on weapons
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Build one item catalog with per-weapon ownership | Skins come from FakeData, `grantSkin` takes any id, and equips are per slot, so a sniper wrap in Primary means nothing when the shotgun rolls. [PR 38](https://github.com/Jaketa12/duel-game/pull/38) checks an equip's slot against `Shop/Catalog`. | Claude → Jake | Skin-Design-Guide Q6, Q11; Core Q16, Q17; Economy Q35 |
| Make the Loadout list the wraps the shop sells | The Loadout builds rows from FakeData, so bought wraps never show. Shop cards draw the sniper as the rifle (fixed in [PR 37](https://github.com/Jaketa12/duel-game/pull/37)). | Claude | **Knife slot built:** [PR 38](https://github.com/Jaketa12/duel-game/pull/38), ready to merge. Primary: Jake: how Primary lists wraps for three weapons; per-weapon equip first |
| Make an equipped wrap change the weapon's look for everyone | Weapons clone the base template by name, in first and third person, so wraps change nothing. | Claude → cafinnell | Skin-Design-Guide Q4, Q6, Q14; per-weapon equip; art: one baked wrap per weapon |
| Swap in a skin's whole model in first and third person | The same clone sites mean a skin model can never appear. | Claude → cafinnell | Skin-Design-Guide Q6, Q9, Q14; art: a first skin to test |
| Add universal wraps and "Equip to all" | Every Catalog item has one weapon. Concrete and Frost are sold twice, like a universal wrap split in two. | Jake → OpenCode → Claude | Economy Q35; Core Q17; Skin-Design-Guide Q11; art: one bake per wrap and weapon |

### Live game
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Set up the live place with Skydeck and Relay | Maps aren't in Rojo, so both `.rbxm` files go in by hand. Spawns, the Baseplate and Max Players need setting. | cafinnell → Jake | Relay Open 2; Core Q5 |
| Set lobby and match server sizes | No size is chosen. Casual FFA has no cap of its own, so Max Players is the real cap. | Jake → cafinnell | Core Q5; the matchmaking shape |
| Build a release pipeline from main to the live place | No build script, publish step, staging place or version number. | Claude → cafinnell | who publishes, staging and versions (not in the vault); maps in Rojo |
| Add analytics | No `AnalyticsService`: no economy events, onboarding or shop funnels, or weapon and mode stats. | Jake → Claude | which events and funnels (not in the vault) |
| Monitor errors and exploits on live servers | Only `warn()` and `print()`. No `ScriptContext` or `LogService` hooks. | Claude → cafinnell | where reports go and who reads them (not in the vault) |
| Act on repeat movement offenders and close the known gaps | The guard puts you back but never kicks or logs. Four gaps are listed in [[Movement]] → Known limits. | Jake → Claude | kick or log, and the threshold (not in the vault) |
| Check scoped movement speed on the server | Only the client caps scoped speed, so a modified client can sprint while scoped. | Jake → Claude | the scoped air speed call (PR 16 review item 4) |
| Add a soft shutdown for a running match | `BindToClose` saves data only. An update ends a match with no result or pay. No `TeleportService`. | Jake → Claude → cafinnell | pay it like a crash? (not in the vault); the matchmaking shape |
| Test data saving under live conditions | Not covered: retry loops, many players at shutdown, the session-lock handover between servers, the 200-player autosave budget. | cafinnell → Claude | the live place set up |
| Handle right-to-erasure requests | No runbook or script to delete a player's `PlayerData` record. | Claude → cafinnell | **Built:** [PR 36](https://github.com/Jaketa12/duel-game/pull/36), ready to merge: `server/Data/Erasure` and [[Erasure-Runbook]]. Still open: who watches the group owner's Roblox messages; whether to set up Roblox's RTBF templates as well |
| Settle private server rules beyond pay | Private servers already pay nothing. Ranked, price and FFA in them aren't decided. | Jake → cafinnell → Claude | Economy Q16; ranked; the matchmaking shape |

## Polish

### Game feel
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Fix the movement bugs found while testing Relay | Four bugs: a walking body squeezes under 3.5-stud slots, a slide-jump rebounds off walls, the vault overshoots on long frames, and the sprint lean catches on box ends. | Claude → cafinnell | **Built:** [PR 33](https://github.com/Jaketa12/duel-game/pull/33), ready to merge |
| Play-test and tune the movement feel at 60 fps | `Config/Movement.luau` is untuned since PR 1 and PR 9. The Test Track gap and two Relay cases were seen only at 15 fps. | cafinnell → Jake → Claude | feel calls for Jake and cafinnell |
| Decide the C-tap low hitbox and Slide.MinEntrySpeed 21 | Tapping C holds a slide-height hitbox at 23-25 studs/s, and the guard's low check can't tell. | Jake → Claude | the PR 9 open questions |
| Decide the scoped air speed | In the air, scoping only drags speed down slowly, so a slide-jump is fully scoped at about 40 studs/s. | Jake → Claude | PR 16 review item 4 ([[Tasks]]); Sniper-Plan Q18, Q19, Q20 |
| Run a weapon balance pass | Every gun number is a starting point, never tuned against real players. | cafinnell → Jake → Claude | a two-player and lag test; Guns-Plan Q2, Q6, Q7 |
| Tune recoil and decide on screen shake | Recoil is a pitch-only camera kick. No yaw, viewmodel kick or screen shake. | cafinnell → Jake → Claude | [[_Feel]] open question on recoil; screen shake never mentioned |
| Decide on a spread crosshair for the bloom guns | The pistol and rifle bloom, but the crosshair stays a fixed dot. | Jake → Claude | an exception to UI-Plan rule 6 |

### Effects
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Add damage numbers and a hit flash on the enemy | The Damage numbers toggle is saved, but nothing draws a number. The enemy's body never flashes. | Jake → Claude | only suggested; no Figma frame |
| Add a kill confirm popup: Eliminated name and XP lines | Nothing pops up on a kill. XP shows only on the end screen. | Jake → Claude | the "Eliminated" conflict; Economy Q16; art: a sound per XP line |
| Add a low-health vignette and damage direction | Every hit shows the same full-screen edge flash. Low health only reddens the HP bar. | Jake → Claude | UI-Plan rule 6; never decided |

### Menus
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Finish the menu motion rules | Panels don't fade, Settings tabs don't cross-fade, and the old score number doesn't drop out. | Claude | **Built:** [PR 32](https://github.com/Jaketa12/duel-game/pull/32), ready to merge |
| Redo the queue banner, out-of-arena warning and toasts | Pre-Figma placeholders. The banner has no mode, timer or mouse and gamepad cancel; PLAY never turns into CANCEL. Toasts don't move. | Jake → Claude | no Figma frame; PLAY into CANCEL is a Core suggestion; PLAY queuing first |
| Make the Shop tile's unseen-items dot real | It stays lit until the Shop first opens each session (`LobbyHud.luau`). | Jake → Claude | Economy Q38; what counts as "unseen" |

### Onboarding
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Design and build the first-join flow and hints | A new player gets no welcome, control hints or roll explanation. The only hint is "Press J to join the queue". | Jake → Claude | onboarding is not in the vault |
| Add guided training at the dummies and the Test Track | Skydeck has dummies, a range and the Test Track, but no goals, prompts or try-out of the pool. | Jake → Claude | Economy Q31; the try-out range row |
| Add a loading screen | No `ReplicatedFirst` script, so Roblox's default shows. The HUD shows dashes until data loads. | Jake → Claude | UI-Plan open question "Game name and logo"; art: logo, loading art |

### Launch checks
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Play-test rounds with two real players | Never done: real leaves, the bystander sweep, the two-person queue, Play again from both sides, late bodies, forfeit pay. | cafinnell → Claude | — |
| Test every weapon with two players and lag | Guns were tested only against the dummy. The lag numbers in `Weapons/Shots` were never checked live. | cafinnell → Claude | Sniper-Plan Q6 (`RewindMax`), Q9 (knife rewind) |
| Test every purchase live | No purchase path yet. Needed: two accounts, a restricted account, a re-fired receipt, a buy while data loads. | cafinnell → Claude | ProcessReceipt, the policy module and the products |
| Do a performance pass on phones and low-end PCs | No profiling of a full lobby, a Relay match, weapon textures, Voxel shadows or network load. | cafinnell → Claude | touch controls; no frame-rate target in the vault |
| Check the UI art and font weights in Studio | The real UI art and the Sarpanch and Titillium weights were never checked in Studio. | cafinnell → Jake | — |
| Run a luau-lsp strict check over the weapon code | No luau-lsp run is recorded for the weapon PRs (PR 16 onward). | Jake → Claude | luau-lsp isn't installed on cafinnell's machine: Jake runs it, or cafinnell OKs installing it |
| Add CI on pull requests | No `.github` and no CI. Jake's luau-lsp run found 313 errors on main. | Claude → Jake | Jake: enable Actions; block on a baseline, warn only, or fix first? |
| Write one launch test plan and release checklist | Test lists are scattered across PRs, [[Notes-for-Jake]], Tasks and the plans. | Claude → cafinnell | cafinnell: the release process to Randomized Duels |
| Set up the experience page and Dashboard settings | No real name, logo, icon, thumbnails, description, device list or maturity questionnaire. | Jake → cafinnell | UI-Plan open question "Game name and logo"; Core Q11; art: logo, icon, thumbnails |

## Built
Code Claude built from this roadmap, with no new art or decisions, one PR each. Each was play-tested in Untitled Experience, reviewed, and posted READY TO MERGE. All ten merge into main (af1f6ee) together with no conflicts; PRs 34-38 were play-tested in one build with PRs 29-33.
- [PR 29](https://github.com/Jaketa12/duel-game/pull/29) `friend/play-queue`: PLAY joins the Casual 1v1 queue. If you're already in it, PLAY shows your place instead of leaving.
- [PR 30](https://github.com/Jaketa12/duel-game/pull/30) `friend/lobby-fall`: a lobby player who falls off Skydeck is put back on a lobby spawn. Fighters are skipped.
- [PR 31](https://github.com/Jaketa12/duel-game/pull/31) `friend/policy`: one server PolicyService check (`Data/Policy`) for every paid random item. It fails closed, and the Shop and roll window read it.
- [PR 32](https://github.com/Jaketa12/duel-game/pull/32) `friend/menu-motion`: the Reduced motion toggle drives the UI. Panels fade, Settings tabs cross-fade, and the old score number drops out.
- [PR 33](https://github.com/Jaketa12/duel-game/pull/33) `friend/movement-fixes`: the four Relay movement bugs.
- [PR 34](https://github.com/Jaketa12/duel-game/pull/34) `friend/policy-private`: the paid random items answer goes only to its own player, on a remote, not a Player attribute. Stacked on PR 31: merge PR 31 first.
- [PR 35](https://github.com/Jaketa12/duel-game/pull/35) `friend/settings-effects`: mouse sensitivity, field of view and crosshair colour take effect, with interim defaults until question 9. Stacked on PR 32: merge PR 32 first.
- [PR 36](https://github.com/Jaketa12/duel-game/pull/36) `friend/erasure`: a right-to-erasure tool for one player's saved data, with [[Erasure-Runbook]].
- [PR 37](https://github.com/Jaketa12/duel-game/pull/37) `friend/stale-text`: the Shop's sniper wrap cards draw the sniper; stale comments and the maps README fixed.
- [PR 38](https://github.com/Jaketa12/duel-game/pull/38) `friend/loadout-knife-wraps`: the Loadout's Knife slot lists bought knife wraps, and the server checks a wrap's slot.

Deferred, though buildable: splitting `RoundService` and `RoundHud`. It would conflict with every round PR, and the team-mode shape isn't designed yet.

Found while building, not fixed:
- Untitled Experience has an enabled `Workspace.SpawnLocation` at (0, 0.5, 0) that isn't part of Skydeck, so about 1 lobby spawn in 11 lands there. **Disabled** in Studio on 2026-12-07 (`Enabled = false`), **not saved yet** (cafinnell: save or publish the place, and check Randomized Duels).
- **Built in [PR 34](https://github.com/Jaketa12/duel-game/pull/34).** The `PaidRandomItemsRestricted` attribute replicated to every client, so other players could read who is restricted. Now the answer goes only to its own player, on `DataRemotes.PolicyResult`.
- A slide-jump at a glancing angle along a wall still carries slide speed sideways. It was like this before PR 33 (Claude, after Jake or cafinnell's feel call).
- Settings' Reduced motion row says "Fewer camera shakes and flashes", but it calms no camera effect (Jake: which ones; [[Handoff]] question 12).
- Accounts that pressed APPLY before PR 35 have Figma's placeholders saved (mouse 0.42, FOV 90, Cyan), which PR 35 makes take effect. Testers: RESET TO DEFAULT, then APPLY.
- The Loadout's knife row header says "KNIFE SKINS · N OWNED" while its cards say KNIFE WRAP (Jake: the word).
- Every Play logs `ContentId: rbxassetid://203785492 failed due to: Asset type does not match requested type`. The id isn't in `src/`; where it comes from isn't known.

## Stale vault notes found
Bullets marked **Fixed** were corrected in the vault on 2026-12-07. The rest still need an edit or a call.
- **Fixed.** **[[Tasks]] → Up next:** still lists the Skydeck "Sniper range" (RangeGlass) and "Training dummies" items. Both shipped in PR 23, as Tasks' own Done list says.
- **Fixed.** **[[Tasks]] → Up next:** "set `Config.Rounds.RollTime` to 15 … done in PR 25" is still open. It's done.
- **Fixed.** **[[Tasks]] → Up next:** "Save PrototypeMap … to friend/movement" names a branch merged long ago. Whether to keep PrototypeMap is now the Maps row.
- **Fixed.** **[[Tasks]] → Up next:** "Rounds replace `Router.play` … and set `RoundSlot`". The `RoundSlot` half is done; only PLAY is left.
- **Fixed.** **[[Tasks]] → Up next:** "match rewards are in PR 24" is history. Line 41, "Build the UI from the Figma designs", is mostly done; the round screens and six unbuilt screens are left.
- **[[UI-Plan]] → Status:** "Designs only. Nothing is built in Roblox yet." The UI kit (PR 4), lobby HUD and menus (PR 6), in-match HUD (PR 8) and HUD hookup (PR 15) are on main.
- **[[UI-Plan]] rule 3:** says `Util.screen` sets the canvas. `RoundHud` doesn't use it; it has its own UIScale down to 0.5.
- **[[Sound-Plan]] → Rules:** "SoundGroups match the sliders" says nothing reads the volume settings. `HitFeedback` applies Master × Effects since PR 16; only Music is unread. "Where sounds play" says your own sounds use `PlayLocalSound`; they're Sounds in the Effects group.
- **[[Arms]] status line:** "in review, PR #3 … Not merged yet". It merged on 2026-12-02.
- **Fixed.** **[[Movement]] → Camera:** says PR 12 is in review, so main is first person everywhere. It's merged.
- **[[Sniper-Plan]] → Known limits:** glass blocks shots "until a `ShotPassable` tag exists". `Weapons/ShotPassable` exists (PR 23).
- **Fixed** (`Roll.luau`'s comments in [PR 37](https://github.com/Jaketa12/duel-game/pull/37)). **[[Roll-Plan]] → What is rolled:** Gun1 is the sniper only and Gun2 is empty. Main rolls the sniper, rifle or shotgun in Gun1 and the pistol in Gun2 (PR 28). `Roll.luau` also still calls the free reroll, 400-coin price and no-repeat rule "Recommended", though Decisions 2026-12-06 settled them.
- **[[Skydeck]] status:** "In review PR 17" and "Not in any place yet". It's merged, and the dummies are live. Its Follow-ups still list the dummies and RangeGlass.
- **Fixed.** **[[Relay]] status:** "In review PR 11", and `Arena.Path` is still the PrototypeMap path. It's `{ "Relay" }` since PR 14, so Relay Open 1 is answered.
- **Fixed** in [PR 37](https://github.com/Jaketa12/duel-game/pull/37). **`assets/maps/README.md` on main:** says nothing reads the `Dummy*` markers and booth shots stop at RangeGlass. Both are done.
- **[[Rounds]] and [[Notes-for-Jake]]:** the arena setup still describes `PrototypeMap.Arena1v1`. (**Fixed:** [[Rounds]] no longer calls J and Y a stand-in, and its other 2026-12-02 rules are marked Decided.)
- **Fixed.** **[[Handoff]] merge status:** lists PR 28 as open. Main has it (af1f6ee).
- **[[Core]] Q12:** ammo for "other guns" is open, but [[Guns-Plan]] gives all three the sniper's rule with no Decisions entry.
- **[[Core]] Q22:** still open, but Skydeck already built option a (a ranked pad per mode).
- **[[Knife-Plan]]:** "Skipped: skin ownership … and the shop." Ownership and the coin shop exist (PR 19, PR 24); a per-weapon skin attribute doesn't.
- **[[Economy]] → Follow-ups:** points at FakeData task and profile lines that PR 20 and PR 24 removed. Only the shop bundle and crate are left.
- **"Eliminated" text:** UI-Plan rule 6 and Knife-Plan Feedback say none. Knife-Plan Later, [[_Feel]] and Skin-Design-Guide rule 7 list an "Eliminated" banner.
- **Kill feed colours:** Skin-Design-Guide rule 5 and Q7 put the skin's colours in the feed. UI-Plan rule 1 keeps the fight HUD white.
- **Fixed** in [PR 35](https://github.com/Jaketa12/duel-game/pull/35) (Settings defaults to 80, interim). **FOV default:** Settings defaults to 90 (`SettingsStore.luau`), while the camera and [[Movement]] use 80.
- **`FakeData.whatsNew`:** tells players "Ranked free-for-all is live". No free-for-all or ranked queue exists. `FakeData.modes` shows fake "N playing" counts.
- **`FakeData.shop`:** prices a Mythic knife skin in coins (skins are Robux, Decided) and gives the crate Legendary and Mythic odds (Economy Q3 recommends wraps only, up to Epic).
- **Settings key-binds card:** lists "Scoreboard: Tab". There's no scoreboard; Tab switches Casual and Ranked in the Play panel.

## Related
[[Core]], [[Economy]], [[UI-Plan]], [[Tasks]], [[Decisions]], [[Guns-Plan]], [[Sound-Plan]], [[Skin-Design-Guide]], [[Relay]], [[Skydeck]], [[Handoff]]
