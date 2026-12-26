# Roadmap
#roadmap

This note lists everything missing between main and a real game. It compares [[vision|Vision]], [[Core]], [[Economy]], [[Tasks]] and the Figma frames listed in [[UI-Plan]] (plus the plan notes they link to) against main at af1f6ee, with PR 28 merged, on 2026-12-07. Every row was checked again on 2026-12-14, against main at 035a3d1 (PR 144): a row marked **Built** or **Partly built** names its PRs, and its Missing on main says only what's left. Each sub-area is a table. **Who** lists people in the order they act. **Waits on** names the open questions the way each note numbers them, then "art:" for new art. **Now** means Claude can build it today, with no decision and no art.

## Who does what
- **Claude** = code.
- **OpenCode** = Blender models and textures.
- **Jake** = design decisions, Figma, 2D art, prices.
- **cafinnell** = map, movement and asset calls, Studio steps, group uploads, live and two-person tests.

An arrow chain like "Jake → OpenCode → Claude" means the order people act. Where a row says Jake, cafinnell can make the call instead if Jake hands it over.

## Where main is now
Main is at 2c51257 (2026-12-21). The lines below were written at 035a3d1 (2026-12-14). Added since: a Season 1 pass with free and paid tracks, VIP perks (their passes aren't made, so NOT ON SALE), promo codes, skins in the daily shop, player tags in chat, a profile with recent matches, a rank-up moment, the ranked board on the Skydeck wall, every gun at the sniper booths, scoped and aimed move speed, shots and throws that wait for a fast-moving shooter's eye, and a CI check on every PR. [[Handoff]] has each one; [[Launch-Test-Plan]] lists what is still untested.
The 12 PRs merged on 2026-12-21 added: bots that move and aim like players, with legs that fit the floor; smooth other bodies and spectating; no freeze at round start; a 0.04 s player rewind, facing rewind and strafing shots traced from the eye; bot footsteps; the no-scope tracer; CANCEL QUEUE on phones; weapon anti-cheat flags; two greybox duel maps, Hoistline and Lightwell, not in rotation; and a booth dummy for the Sawed-Off.
- **Matches:** casual and ranked 1v1 to 4v4, first to 5, on the big maps in `assets/maps/pool` (Relay, Depot, Harbor and Quarry; four more are being made): a random one for a 1v1, a vote between three for teams. Bots fill empty casual seats after 10 s, and Roblox friends in the same queue stay on one team. Each server runs one match; reserved match servers are built but off.
- **Weapons:** the knife, 5 primaries, 4 secondaries and 4 gadgets (frag, smoke, flashbang, impulse), all with real models. The roll gives 1 free reroll a match and 400-coin rerolls, and at most 1 paid reroll a round in ranked.
- **Feel:** ragdolls, damage numbers, surface impacts, a reload per gun, sounds for combat, movement and rounds, and lobby music. Phones and controllers get aim assist, and phones can auto-shoot.
- **Ranked:** Elo per mode, "Unranked" before your first match, and a top-25 leaderboard per mode.
- **Economy:** coins and XP per match, 100 coins a level, a 7-day streak, 3 daily tasks and win drops. 58 wraps that fit every item and 20 full-model skins. The Shop sells coin packs, reroll tokens, a Robux skin crate, a coin wrap crate and 6 daily wraps.
- **Menus:** Jaketa12's real UI for the HUD, Shop, Loadout, Settings (6 tabs), Profile, What's New and Friends.
- **Lobby:** [[Skydeck]] and Relay have their art pass. The mode pads queue you, except free-for-all.

**Big gaps:**
- **No free-for-all maps.** Every mode plays on the same four big maps.
- **One match per server** until match servers are turned on and tested in the published game.
- **No free-for-all.** It isn't designed yet.
- **Anti-cheat is off:** `MovementGuard` `ENFORCE = false` ([PR 133](https://github.com/Jaketa12/duel-game/pull/133)), so nobody is put back or kicked.
- **No VIP.** (Reroll tokens can be spent in the roll window since [PR 164](https://github.com/Jaketa12/duel-game/pull/164), 2026-12-19.)
- **Not play-tested yet:** PRs 132-139. INVITE and JOIN ([PR 144](https://github.com/Jaketa12/duel-game/pull/144)) can only be tested in the published game.

PRs 145-149 (look speed, daily skins, promo codes, VIP perks, the leaderboard wall) merged 2026-12-15.

## Biggest blockers
These block the most rows below today.
1. **Play-testing, above all in the published game.** PRs 132-139 haven't been play-tested. Match servers, INVITE and JOIN, purchases and saving under load can only be tested in the published game. Unblocks: turning on match servers, the purchase and data tests, and the balance pass.
2. **Match servers are off** ([PR 102](https://github.com/Jaketa12/duel-game/pull/102), `MatchServers.Enabled`). Unblocks: more than one match per server, counts across lobbies, Play again across servers, moving players on a shutdown, and server sizes.
3. **The launch map list.** About 10 maps are decided for 1v1s. Themes, names, and team and free-for-all maps are still open, and so is cafinnell's call on shipping maps through Rojo. Unblocks: new duel, team and free-for-all maps, the map loader, the vote and the rotation.
4. **A free-for-all design.** Respawns, the arena spot, the HUD and the pay aren't designed (Core Q1-Q7, Economy Q17, Q26 and Q37). Unblocks: every casual and ranked free-for-all row.
5. **The Sound-Plan listening pass** (Sound-Plan Q1-Q8). The gun sounds are unheard stand-ins and being hurt is still `ouch.ogg`. Unblocks: the sound rows marked Partly built.
6. **The VIP passes.** VIP, VIP Lite and the upgrade don't exist yet (cafinnell makes them), and the perks aren't merged ([PR 148](https://github.com/Jaketa12/duel-game/pull/148)). Unblocks: selling VIP, its perks and the roll window's VIP row.
7. **Anti-cheat is off** until the game is done (Jaketa12, [PR 133](https://github.com/Jaketa12/duel-game/pull/133)). `friend/anticheat-fixes` and `friend/exploit-monitor` are in progress. Unblocks: acting on repeat offenders and exploit reports.
8. **The remaining Economy answers (Q6, Q18, Q19, Q27-Q29, Q34 and Q39) and art.** Unblocks: the season pass, starter pack, bundles, titles and banners, the 17 rank badges, Apex and ranked seasons.

The 2026-12-07 blockers on platforms, gadgets, the weapon list, crates and wraps are answered ([[Decisions]] 2026-12-08 night) and built.

## Unblocked by the 2026-12-08 answers
Every item Jaketa12's answers to design questions 1-14 unblock ([[Decisions]] 2026-12-08 night). **Status** says who has it in [[Tasks]], or what it still waits on. "Claude (Jake)" is Jaketa12's Claude; "cafinnell" is cafinnell's Claude.

| Answer | Item | Who | Status |
|---|---|---|---|
| 1 | Cross-server matchmaking: a queue every lobby server shares (MemoryStoreService), and a reserved match server per match (TeleportService). Match servers run one match and send both players back to a lobby | Claude → cafinnell | **Built, off: [PR 102](https://github.com/Jaketa12/duel-game/pull/102)** (`jake/match-servers`). Turn on `Config/Rounds` → `MatchServers.Enabled` in the published game to try it; teleports can't run in Studio |
| 1 | Lobby servers hold about 30 (Max Players) | cafinnell | Place setting in Randomized Duels |
| 1 | Per-mode queues and real "N playing" counts, read from the shared queue | Claude | **Partly built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78), [PR 103](https://github.com/Jaketa12/duel-game/pull/103) and [PR 137](https://github.com/Jaketa12/duel-game/pull/137): Casual and Ranked queues for 1v1 to 4v4, with real counts. Left: each server counts only its own players, not the shared queue |
| 1 | Play again and Queue next across servers; soft shutdown sends players back to a lobby | Claude | **Partly built:** [PR 102](https://github.com/Jaketa12/duel-game/pull/102) queues players again across servers, but it's off. [PR 123](https://github.com/Jaketa12/duel-game/pull/123) pays a match a shutdown cuts short. Left: moving players to a lobby on a shutdown |
| 2 | A map list for 1v1s: each match gets a random map from the pool (no vote) | Claude → cafinnell | Waits on cafinnell's call on maps in Rojo, and touches `Arena` and `RoundService` (cafinnell's ranked work) |
| 2 | Build duel maps toward about 10, Relay-style | Claude → cafinnell → OpenCode | Themes and names still open |
| 3 | Phone auto-shoot: a gun fires while the crosshair is on an enemy in range | Claude | **Built:** [PR 62](https://github.com/Jaketa12/duel-game/pull/62) |
| 3 | Aim assist on phones and controllers: the turn slows near an enemy, with a light pull | Claude → cafinnell | **Built:** [PR 64](https://github.com/Jaketa12/duel-game/pull/64) (phones) and [PR 85](https://github.com/Jaketa12/duel-game/pull/85) (controllers). Still needs a real controller and phone check |
| 3 | Controller look speed tuning | Claude → cafinnell | With aim assist |
| 3 | Phone layouts for the menus and HUD | Claude | Jaketa12: later |
| 4 | Write the gadgets plan, with a cooldown per gadget | Claude → Jake | **Written and OK'd: [[Gadgets-Plan]]** (2026-12-09, "All OK"), and built in PRs 67, 87 and 93 |
| 4 | Gadget slot, cooldowns and the four gadgets | Claude → OpenCode | **Built:** [PR 67](https://github.com/Jaketa12/duel-game/pull/67) (slot, throw and cooldowns), [PR 87](https://github.com/Jaketa12/duel-game/pull/87) (frag) and [PR 93](https://github.com/Jaketa12/duel-game/pull/93) (smoke, flashbang, impulse and the models) |
| 5 | Five more guns as greybox: SMG and LMG (Gun1), Revolver, Machine Pistol and Sawed-Off (Gun2), in the roll | Claude | **Built:** [PR 60](https://github.com/Jaketa12/duel-game/pull/60) |
| 5 | Real models, hotbar silhouettes and sounds for the five | OpenCode, Jake, cafinnell | **Partly built:** [PR 65](https://github.com/Jaketa12/duel-game/pull/65) and [PR 68](https://github.com/Jaketa12/duel-game/pull/68) (models), [PR 109](https://github.com/Jaketa12/duel-game/pull/109) (hotbar pictures). Left: their sounds are stand-ins nobody has listened to |
| 5 | Wraps and skins for the new guns | Jake → OpenCode | **Built:** [PR 125](https://github.com/Jaketa12/duel-game/pull/125) (wraps) and [PR 126](https://github.com/Jaketa12/duel-game/pull/126) (skins) |
| 6 | ProcessReceipt, the product list with Economy's prices, coin packs | cafinnell | **Built:** [PR 75](https://github.com/Jaketa12/duel-game/pull/75), [PR 129](https://github.com/Jaketa12/duel-game/pull/129) (product ids) and [PR 132](https://github.com/Jaketa12/duel-game/pull/132) (the Shop's COIN PACKS) |
| 6 | Crates (wraps only, 60/30/10, coins or Robux, duplicates to coins) | cafinnell | **Built:** [PR 76](https://github.com/Jaketa12/duel-game/pull/76), [PR 128](https://github.com/Jaketa12/duel-game/pull/128), [PR 129](https://github.com/Jaketa12/duel-game/pull/129), [PR 130](https://github.com/Jaketa12/duel-game/pull/130), [PR 131](https://github.com/Jaketa12/duel-game/pull/131). The rules changed on 2026-12-12 and 2026-12-13 ([[Decisions]]): the Robux crate gives skins, the coin crate gives wraps |
| 6 | Reroll tokens bought in the lobby shop, spent in the roll window | cafinnell | **Partly built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 77) and [PR 132](https://github.com/Jaketa12/duel-game/pull/132) (the Shop's REROLL TOKENS). Left: the roll window's TOKENS button only says "coming soon" and never spends one |
| 6 | Ranked: at most 1 paid or VIP reroll a round, on top of the free one | Claude | **Built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78) |
| 6 | VIP, VIP Lite and the upgrade pass, and VIP's perks (+25% coins and XP, a free reroll) | Claude → cafinnell | After `friend/receipts` (shares its product list); cafinnell creates the passes |
| 6 | Shop tabs: COINS (packs), VIP, CRATES | Claude | **Partly built:** [PR 130](https://github.com/Jaketa12/duel-game/pull/130), [PR 131](https://github.com/Jaketa12/duel-game/pull/131), [PR 132](https://github.com/Jaketa12/duel-game/pull/132): coin packs, tokens and crates are in the Shop. Left: VIP shows SOON |
| 6 | Starter pack, Robux skins, bundles, season pass | Jake → OpenCode → Claude | Wait on skin art and season content |
| 8 | Per-weapon equip: `Equipped` keyed by weapon, and the Loadout's Primary and Secondary list each gun's wraps under its own header | Claude | **Built:** [PR 63](https://github.com/Jaketa12/duel-game/pull/63) |
| 8 | An equipped wrap shows on the weapon in first and third person | Claude → cafinnell | **Built:** [PR 119](https://github.com/Jaketa12/duel-game/pull/119), [PR 125](https://github.com/Jaketa12/duel-game/pull/125) |
| 8 | A launch set of wraps for every gun | Jake → OpenCode | **Built:** [PR 125](https://github.com/Jaketa12/duel-game/pull/125), 58 wraps in all, and every wrap fits every item ([PR 121](https://github.com/Jaketa12/duel-game/pull/121)) |
| 9 | Toggle scope, ended by a shot, reload, vault or menu | cafinnell | **Built:** [PR 84](https://github.com/Jaketa12/duel-game/pull/84), merged in [PR 104](https://github.com/Jaketa12/duel-game/pull/104) |
| 9 | Settings defaults (80, white, 1.0×) | — | Done: the interim defaults are final, no code |
| 10 | Hide the shop's fake bundle and crate | — | **Done** in PR 50 (the Shop shows only the real daily offers) |
| 11 | "Unranked" before your first ranked match in a mode | cafinnell → Claude | **Built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78) |
| 11 | A one-handed third-person pistol hold | cafinnell | **Built:** [PR 71](https://github.com/Jaketa12/duel-game/pull/71) (the Sawed-Off) and [PR 163](https://github.com/Jaketa12/duel-game/pull/163) (the Pistol, Revolver and Machine Pistol), merged 2026-12-19 |
| 11 | First-join hints: one toast each at your first join, first roll and first match end, once per account | Claude | **Built:** [PR 61](https://github.com/Jaketa12/duel-game/pull/61) |
| 12 | Reduced motion turns off every camera effect (bob, sway, roll, slide lean, landing dip, FOV kicks) | cafinnell | **Built:** [PR 83](https://github.com/Jaketa12/duel-game/pull/83) |
| 13 | Mouse sensitivity slider 0.1 to 3.0 | Claude | **Built:** [PR 58](https://github.com/Jaketa12/duel-game/pull/58) |
| 14 | Loadout: the knife row header says KNIFE, and each card says SKIN or WRAP | Claude | **Built:** [PR 59](https://github.com/Jaketa12/duel-game/pull/59) |

## Content

### Maps
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Decide the launch map list | No themes or names, and no list of team or free-for-all maps. Figma's three map thumbnails are stand-ins. A three-card vote needs 3 duel maps; casual free-for-all needs a rotation pool. | Jake → cafinnell | **Partly decided:** about 10 maps, and each 1v1 gets a random one with no vote ([[Decisions]] 2026-12-08, answer 2). Left: Relay Open 8; the rest of the list |
| Build at least two more 1v1 duel maps | Relay is the only arena. Each needs Floor, spawn and EntranceBarrier parts, and Relay-style sightline and reach audits. | Jake → Claude → cafinnell → OpenCode | launch map list; Relay Open 6 (mirror or rotate); art: props, materials |
| Build team-mode maps for 2v2 to 4v4 | No map is sized for teams. Relay has one 8x8 pad per side. | Jake → Claude → cafinnell → OpenCode | launch map list; Relay Open 8; Sniper-Plan Q21 (zoom on bigger maps); art: props and materials |
| Build free-for-all maps | None exist. Ranked free-for-all needs room for about 12; casual needs a 30-minute rotation pool with many respawn points. | Jake → Claude → cafinnell → OpenCode | launch map list; Core Q3, Q5, Q7; art: large-map props |
| Dress Relay: art pass on the greybox | Nothing. | Jake → OpenCode → Claude → cafinnell | **Built:** [PR 95](https://github.com/Jaketa12/duel-game/pull/95), [PR 96](https://github.com/Jaketa12/duel-game/pull/96) |
| Set the sky, atmosphere and post effects | Nothing for now. Relay and Skydeck share one look (`server/MapLighting`), so a map with its own look would need swapping each match. | Jake → Claude → cafinnell | **Built:** [PR 95](https://github.com/Jaketa12/duel-game/pull/95) |
| Re-balance Relay for the full gun roll | Relay was audited for the knife and sniper only. The rifle owns 20-80 studs, and the range audit hasn't been re-run. | Jake → cafinnell → Claude | Relay Open 3, 4, 5, 6, 7 |
| Ship maps through Rojo and load one per match | Done in [412](https://github.com/Jaketa12/duel-game/pull/412): pool maps sync to `ServerStorage.Maps` and one is picked per match. Relay and Skydeck still go in by hand. | Claude → cafinnell | cafinnell: maps in Rojo, against [[Rounds]] "lives in the place"? Jake: how a 1v1 map is picked |
| Retire the PrototypeMap leftovers | `FallbackBarriers` is gone from `Config/Rounds.luau`. [[Rounds]] and [[Notes-for-Jake]] still describe `PrototypeMap.Arena1v1`. | cafinnell → Claude | cafinnell: keep PrototypeMap as a test map, or drop it |

### Lobby
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Dress Skydeck: art pass on the lobby greybox | Nothing. | Jake → OpenCode → Claude → cafinnell | **Built:** [PR 99](https://github.com/Jaketa12/duel-game/pull/99) |
| Respawn lobby players who fall off Skydeck | Nothing. | Claude → cafinnell | **Built:** [PR 30](https://github.com/Jaketa12/duel-game/pull/30) |
| Build a weapon try-out range | You can try the knife on the weapon mats, and the sniper and pistol in the booths, where they only hurt the dummies. The rest of the pool and the gadgets can't be tried. | Jake → Claude → OpenCode | **Partly built:** [PR 100](https://github.com/Jaketa12/duel-game/pull/100) (sniper and pistol), [PR 113](https://github.com/Jaketa12/duel-game/pull/113) (weapon mats). Every gun of the roll: [PR 180](https://github.com/Jaketa12/duel-game/pull/180), played in sap test and merged 2026-12-16. Left: gadgets (none at launch, Gadgets-Plan Q9); art: racks |
| Fix Skydeck's minor framing and label issues | LobbySpawn1 misses the HUD's clear band by up to 3.5°. Your avatar covers the TEST TRACK sign. Neither is confirmed fixed with the new art. | Claude → cafinnell | **Partly built:** [PR 99](https://github.com/Jaketa12/duel-game/pull/99) (readable pad labels). Left: cafinnell: the other two |

### More guns
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Answer the 12 Guns-Plan questions | Nothing: the plan's recommendations are the rules. | Jake → Claude | **Answered:** [[Decisions]] 2026-12-08 (answer 5) |
| Add 2 more primaries | Nothing: the SMG and LMG are in the roll. | Jake → Claude → OpenCode | **Built:** [PR 60](https://github.com/Jaketa12/duel-game/pull/60) |
| Add 3 more secondaries | Nothing: the Revolver, Machine Pistol and Sawed-Off are in the roll. | Jake → Claude → OpenCode | **Built:** [PR 60](https://github.com/Jaketa12/duel-game/pull/60) |
| Add role tags and stats for the roll reveal | No config has a role field. Guns-Plan drafts tags for three guns and none for the sniper. | Jake → Claude | role tags are a Core suggestion; which stats Figma 07 shows |
| Decide whether the roll needs pairing rules | Nothing: each slot rolls on its own. | Jake → Claude | **Decided:** none for now ([[Decisions]] 2026-12-08, answer 5). Revisit after two-player play-tests |

### Gadgets
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Write the gadgets plan and get it answered | Nothing: [[Gadgets-Plan]] has numbers for the four and the server check for a throw. | Claude → Jake | **Answered** 2026-12-09 ("All OK") |
| Add the gadget slot, roll pool and throw system | Nothing. | Jake → Claude | **Built:** [PR 67](https://github.com/Jaketa12/duel-game/pull/67) |
| Build the frag grenade | Nothing. | Jake → Claude → OpenCode | **Built:** [PR 87](https://github.com/Jaketa12/duel-game/pull/87) |
| Build the smoke grenade | Nothing: shots go through it (Decided 2026-12-09). | Jake → Claude → OpenCode | **Built:** [PR 93](https://github.com/Jaketa12/duel-game/pull/93) |
| Build the flashbang | Nothing. | Jake → Claude → OpenCode | **Built:** [PR 93](https://github.com/Jaketa12/duel-game/pull/93) |
| Build the impulse grenade | Nothing. | Jake → Claude → OpenCode | **Built:** [PR 93](https://github.com/Jaketa12/duel-game/pull/93) |
| Prototype and test the med-stim | Not built. Core says "to test later": a heal swings the health time-out, and guns have no regen. | Jake → Claude → OpenCode | a play-test of the four launch gadgets; art: model, animation, VFX, sound |

### Weapon models
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Replace the greybox rifle, shotgun and pistol with real models | Nothing. | OpenCode → cafinnell → Claude | **Built:** [PR 65](https://github.com/Jaketa12/duel-game/pull/65), [PR 68](https://github.com/Jaketa12/duel-game/pull/68) |
| Build a skin template and moving-part rig per base weapon | No Motor6D rig, so gun parts move only during reloads, in code. | Jake → OpenCode → Claude | **Partly built:** [PR 126](https://github.com/Jaketa12/duel-game/pull/126) (a skin swaps a weapon's parts by name) and [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (moving parts in reloads). Left: Skin-Design-Guide Q15 |
| Model the four base gadgets | Nothing. | Jake → OpenCode → cafinnell → Claude | **Built:** [PR 93](https://github.com/Jaketa12/duel-game/pull/93) |

### Skins and wraps
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Write the real skin catalog | Nothing: 20 skins in `Shop/Skins` and 58 wraps in `Shop/Catalog`. | Jake → Claude | **Built:** [PR 125](https://github.com/Jaketa12/duel-game/pull/125), [PR 126](https://github.com/Jaketa12/duel-game/pull/126) |
| Set up the Blender node library and the wrap and skin folders | No shared node library, and no Git LFS. `assets/wraps/`, `assets/skins/` and their Rojo folders (`WrapLooks`, `SkinModels`) exist. | cafinnell → OpenCode → Claude | **Partly built:** [PR 125](https://github.com/Jaketa12/duel-game/pull/125), [PR 126](https://github.com/Jaketa12/duel-game/pull/126). Left: Skin-Design-Guide Q14 (Git LFS too); art: the node-group library |
| Pick and bake the launch wraps for the knife and sniper | Nothing for the 50 baked wraps. 8 older ones are still only a colour tint. | Jake → OpenCode → cafinnell → Claude | **Built:** [PR 119](https://github.com/Jaketa12/duel-game/pull/119), [PR 125](https://github.com/Jaketa12/duel-game/pull/125) |
| Add wraps for the rifle, pistol and shotgun | Nothing: every wrap fits every item. | Jake → OpenCode → cafinnell → Claude | **Built:** [PR 121](https://github.com/Jaketa12/duel-game/pull/121), [PR 125](https://github.com/Jaketa12/duel-game/pull/125) |
| Build the first skin end to end (a knife skin) | Nothing. | Jake → OpenCode → cafinnell → Claude | **Built:** [PR 126](https://github.com/Jaketa12/duel-game/pull/126) |
| Model the rest of the launch skins | Nothing: all 20 launch skins are in. | Jake → OpenCode → cafinnell → Claude | **Built:** [PR 126](https://github.com/Jaketa12/duel-game/pull/126) |
| Add gadget skins and wraps, with type bands | Nothing. | Jake → OpenCode → Claude | **Built:** [PR 121](https://github.com/Jaketa12/duel-game/pull/121), [PR 126](https://github.com/Jaketa12/duel-game/pull/126) |
| Decide which other cosmetic slots launch | Only skins and wraps are planned. Figma's pass shows two kill effects that Economy says to drop until this is settled. | Jake | Core Q15 |

### Sounds
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Audition the Sound-Plan picks and answer its 8 questions | None of the 42 picks has been heard. The 7 wired sniper picks and the gun stand-ins have guessed trims. | Jake → cafinnell | Sound-Plan Q1-Q8 |
| Build a shared audio module with Music and Effects groups | Nothing. | Claude | **Built:** [PR 72](https://github.com/Jaketa12/duel-game/pull/72) (`client/Audio` and `Config/Sounds`) |
| Wire the kill confirm, headshot ding and impact layers | The impact layers. | Jake → Claude | **Partly built:** [PR 72](https://github.com/Jaketa12/duel-game/pull/72), [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (hits, headshots and kills each have their own sound). Left: Sound-Plan Q1, Q2, Q8; the listening pass |
| Swap the knife and hurt sounds to the Sound-Plan picks | Being hurt is still the engine's `ouch.ogg` for every weapon. | Jake → Claude | **Partly built:** [PR 72](https://github.com/Jaketa12/duel-game/pull/72) (the knife). Left: Sound-Plan Q2; the listening pass |
| Pick and wire real gun sounds | Every gun's sounds are stand-ins nobody has listened to. No distant shots. | Claude → Jake → cafinnell | **Partly built:** [PR 72](https://github.com/Jaketa12/duel-game/pull/72) (stand-ins, and the sniper's bolt after a reload). Left: Sound-Plan Q7; do others hear reloads? (not in the vault); art: new sounds |
| Add movement sounds | Nothing. | Jake → Claude | **Built:** [PR 73](https://github.com/Jaketa12/duel-game/pull/73) |
| Add UI sounds | No sound for closing a panel, toggles or notifications. | Jake → Claude | **Partly built:** crates, wrap reveals, menu hover and the Shop ([PR 131](https://github.com/Jaketa12/duel-game/pull/131), [PR 132](https://github.com/Jaketa12/duel-game/pull/132)) and level-ups ([PR 143](https://github.com/Jaketa12/duel-game/pull/143)). Left: the listening pass |
| Add round and match cues | Nothing. | Jake → Claude | **Built:** [PR 74](https://github.com/Jaketa12/duel-game/pull/74) |
| Add lobby music with a fade into matches | Nothing. | Jake → Claude | **Built:** [PR 74](https://github.com/Jaketa12/duel-game/pull/74) |
| Decide on and add ambience for Skydeck and Relay | Neither map has ambient sound, and the vault never mentions it. | Jake → Claude | whether to have ambience, and how loud (not in the vault); art: licensed loops |

### Animations
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Give the pistol, rifle and shotgun their own arm clips | Equip and fire still use the sniper's clips, and the shotgun's pump is the sniper's bolt pull. | Jake → OpenCode → cafinnell → Claude | **Partly built:** [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (each gun's own reload, drawn in code). Left: art: clips in `build_arms.py` |
| Finish and publish the R15 slide, vault and mantle animations | Empty ids in `Config/Movement.luau`, so others see code poses. The AI clips exist only in the place. Then fix the rifle hold's lean. | Claude → cafinnell | art: trim the 3 clips, publish to the group |
| Rig and animate the moving gun parts | Parts move only during reloads, in code: magazines, slides, the revolver's cylinder, the pump, the sniper's bolt and the Sawed-Off's barrels. Nothing moves after a shot, and there's no Motor6D rig. | OpenCode → Claude | **Partly built:** [PR 110](https://github.com/Jaketa12/duel-game/pull/110). Left: Skin-Design-Guide Q15; art: moving-part meshes and keyframes |
| Give the pistol its own third-person hold | The Pistol, Revolver and Machine Pistol still use the two-handed rifle hold. | Claude → cafinnell | **Built:** [PR 71](https://github.com/Jaketa12/duel-game/pull/71) (the Sawed-Off) and [PR 163](https://github.com/Jaketa12/duel-game/pull/163) (the Pistol, Revolver and Machine Pistol), merged 2026-12-19 |
| Add third-person fire, reload and pump motion | Others don't see the shotgun pumped between shots. | Jake → Claude | **Partly built:** [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (a fire kick and each gun's reload) |
| Polish the knife clips and capture vault and slide arm poses | KnifeEquip and KnifeSwing are unchanged since PR 13. The Studio dummy's third-person swing isn't posed. | cafinnell → Claude | cafinnell's play-test notes |
| Decide on and build inspect animations | No inspect for any weapon. F, the usual key, is the reroll key. | Jake → Claude | Skin-Design-Guide Q17; inspect at all, and its key; art: a clip per weapon |
| Make the gadget throw animations | No throw or pin pull in first person. Others see a throw. | Claude | **Partly built:** [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (the third-person throw). Left: art: clips in `build_arms.py` |

### VFX
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Decide and build how a death looks | Nothing: bodies go limp, and the dead spectate. | Jake → Claude | **Built:** [PR 107](https://github.com/Jaketa12/duel-game/pull/107) (ragdoll) and [PR 108](https://github.com/Jaketa12/duel-game/pull/108) (spectating) |
| Make impacts match the surface, with sounds | No impact sounds. | Jake → Claude | **Partly built:** [PR 107](https://github.com/Jaketa12/duel-game/pull/107) (dust in the surface's colour, sparks off metal). Left: art: impact sounds per surface |
| Add near-miss whizz and shell casings | Neither exists. Sniper-Plan lists both under Later. | Jake → OpenCode → Claude | **Shells built:** [PR 452](https://github.com/Jaketa12/duel-game/pull/452). The whizz: never decided (a whizz also gives away a sniper); art: sounds, casing meshes |
| Build skin effects within the budgets | Nothing checks the per-weapon limits. | Jake → Claude → OpenCode | **Partly built:** [PR 126](https://github.com/Jaketa12/duel-game/pull/126) (effects on equip, fire or swing, kills and gadget bursts) |

## Systems

### UI screens
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Rebuild the roll window as the Figma 07 loadout reveal | No VIP row and no opponent status. The TOKENS button only says "coming soon". | Jake → Claude | **Partly built:** [PR 98](https://github.com/Jaketa12/duel-game/pull/98) (reels with the real guns and odds, READY, free and coin rerolls). Left: UI-Plan open question "Opponent during the roll window"; VIP |
| Restyle the round start countdown (04, P8) | Nothing: it's Jaketa12's real UI. | Claude | **Built:** [PR 52](https://github.com/Jaketa12/duel-game/pull/52) |
| Restyle the round-end banner (05, P9) with reroll counts | It doesn't show either side's roll or reroll count. | Jake → Claude | **Partly built:** [PR 109](https://github.com/Jaketa12/duel-game/pull/109) (who won the round, the score and how it ended). Left: Economy Q15 |
| Restyle the match end screen (06, P10) | Nothing: it's Jaketa12's real UI, with round wins, both teams, XP, coins, level-ups and the Elo change. | Jake → Claude | **Built:** [PR 53](https://github.com/Jaketa12/duel-game/pull/53), [PR 70](https://github.com/Jaketa12/duel-game/pull/70), [PR 94](https://github.com/Jaketa12/duel-game/pull/94), [PR 137](https://github.com/Jaketa12/duel-game/pull/137) |
| Build the What's New pop-up (13) | Nothing. | Jake → Claude | **Built:** [PR 141](https://github.com/Jaketa12/duel-game/pull/141) |
| Finish the Shop tabs and replace FakeData.shop | VIP shows SOON, and no row sells skins on their own. | Jake → OpenCode → Claude → cafinnell | **Partly built:** [PR 130](https://github.com/Jaketa12/duel-game/pull/130), [PR 131](https://github.com/Jaketa12/duel-game/pull/131), [PR 132](https://github.com/Jaketa12/duel-game/pull/132) (coin packs, tokens, crates and the daily wraps). Left: the VIP passes; a skins row |
| Design and build a profile and ranks screen | The 17 rank badges. | Jake → Claude | **Partly built:** [PR 140](https://github.com/Jaketa12/duel-game/pull/140) (level, coins, tokens, stats, and rank and Elo per mode) and [PR 103](https://github.com/Jaketa12/duel-game/pull/103) (leaderboards). Left: art: 17 rank badges |
| Build the Season Pass screen (11) and a way into it | No pass screen or `PassTier` component. The lobby rail has no pass tile. | Jake → Claude | **Built:** [PR 152](https://github.com/Jaketa12/duel-game/pull/152) (Season 1 pass, free and paid tracks). The paid track's product isn't made yet ([[Launch-Test-Plan]] P4) |
| Turn the Loadout into a per-weapon collection screen | No weapon stats or first-person preview. | Jake → Claude | **Partly built:** [PR 63](https://github.com/Jaketa12/duel-game/pull/63) (wraps per weapon) and [PR 136](https://github.com/Jaketa12/duel-game/pull/136) (SKINS and WRAPS tabs). Left: a Core suggestion |
| Build the team HUD and result screens for 2-4 a side | No player tiles, and no health total for your own team. | Jake → Claude | **Partly built:** [PR 137](https://github.com/Jaketa12/duel-game/pull/137) (the enemy team's health and players left, teammate names, both teams on the end screen). Left: UI-Plan open question "Draw versions" |
| Show the killer's skin or wrap in the kill feed and hotbar | The kill feed shows only the weapon's name. | Jake → Claude | **Partly built:** [PR 136](https://github.com/Jaketa12/duel-game/pull/136) (your hotbar shows your skin and wrap). Left: Skin-Design-Guide Q7 against UI-Plan rule 1 |
| Fix the Figma frames and review P5-P10 | P2 text is under 20 px; P3's coin pill and crate Buy are under 80 px; no phone Slider variant. | Jake | the Economy answers, for the mockup updates; art: Figma edits |

### Settings
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Give the saved settings their effects | No look speed for controllers or touch. | Jake → Claude | **Partly built:** [PR 35](https://github.com/Jaketa12/duel-game/pull/35) (mouse, FOV, crosshair colour), [PR 83](https://github.com/Jaketa12/duel-game/pull/83) (Reduced motion stops every camera effect), [PR 104](https://github.com/Jaketa12/duel-game/pull/104) (music, effects and the toggles) and [PR 116](https://github.com/Jaketa12/duel-game/pull/116) (crosshair shape). Left: look speed, built in [PR 145](https://github.com/Jaketa12/duel-game/pull/145) but not merged |
| Make the in-game Reduced motion toggle drive the UI | Nothing. | Claude | **Built:** [PR 32](https://github.com/Jaketa12/duel-game/pull/32), merged with [PR 35](https://github.com/Jaketa12/duel-game/pull/35) |
| Add the toggle-scope setting | Nothing: a shot, reload, vault or menu ends it. | Claude | **Built:** [PR 84](https://github.com/Jaketa12/duel-game/pull/84), merged in [PR 104](https://github.com/Jaketa12/duel-game/pull/104) |
| Design and build the Controls tab | Nothing: 8 keys can be rebound, and sprint can toggle. | Jake → Claude | **Built:** [PR 104](https://github.com/Jaketa12/duel-game/pull/104) |
| Design and build the Video and Accessibility tabs | Nothing. | Jake → Claude | **Built:** [PR 104](https://github.com/Jaketa12/duel-game/pull/104) |

### Phone and controller
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Add touch movement controls (P2) | Nothing. | Jake → Claude → cafinnell | **Built:** [PR 57](https://github.com/Jaketa12/duel-game/pull/57) |
| Add touch weapon controls | Nothing. | Jake → Claude → cafinnell | **Built:** [PR 57](https://github.com/Jaketa12/duel-game/pull/57), [PR 67](https://github.com/Jaketa12/duel-game/pull/67) |
| Tune controller aim and decide on aim assist | The stick still turns at Roblox's default speed, and only the mouse slows while scoped. Never tried on a real controller. | Jake → Claude | **Partly built:** [PR 64](https://github.com/Jaketa12/duel-game/pull/64), [PR 85](https://github.com/Jaketa12/duel-game/pull/85) (aim assist on phones and controllers, Decided 2026-12-09). Left: look speed, built in [PR 145](https://github.com/Jaketa12/duel-game/pull/145) but not merged; a real controller check |
| Add ping, pause and in-match settings (P2 extras) | No pause. Settings can't open during a match: `Router.open` refuses while `RoundSlot` is set. | Jake → Claude | **Partly built:** [PR 135](https://github.com/Jaketa12/duel-game/pull/135) (ping and FPS). Left: what pause does in a duel, and Settings mid-match (not in the vault) |
| Match the phone overlays to P5 and P6 | Sliders use desktop sizes on phones. The phone Loadout is one scroll built before P6. | Jake → Claude | Jake's look at P5-P10 ([[Tasks]]); the phone Slider variant |
| Play-test the whole game on a real controller | Bindings exist, but nothing had a real-controller test. No Select or Start binding reaches the lobby HUD. | cafinnell → Claude | — |
| Check every screen on real phones | Checked only with touch forced in Studio. `RoundHud` scales itself to 0.5, so its 48 px buttons fall under the 80 px rule. | cafinnell → Claude | touch controls, for the match screens |

### Modes and matchmaking
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Make PLAY join the queue for Casual 1v1 | Nothing. | Claude | **Built:** [PR 29](https://github.com/Jaketa12/duel-game/pull/29) |
| Make the Skydeck mode pads queue you | Nothing. The free-for-all pad stays closed until that mode exists. | Jake → Claude | **Built:** [PR 79](https://github.com/Jaketa12/duel-game/pull/79), [PR 101](https://github.com/Jaketa12/duel-game/pull/101) |
| Add one queue per mode and casual/ranked, with real counts | Nothing on one server. Each server counts only its own players. | Jake → Claude | **Built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78), [PR 103](https://github.com/Jaketa12/duel-game/pull/103) and [PR 137](https://github.com/Jaketa12/duel-game/pull/137) |
| Run more than one match per server | Match servers are built but switched off, so each server still runs one match. | Jake → Claude → cafinnell | **Partly built:** [PR 102](https://github.com/Jaketa12/duel-game/pull/102) (`MatchServers.Enabled = false`). Left: turn it on and test it in the published game; team modes are only paired within one lobby |
| Add the map vote before each match | Done for team matches ([PR 427](https://github.com/Jaketa12/duel-game/pull/427)). | Jake → Claude → cafinnell | UI-Plan open question "Map vote tie"; where the vote runs; more maps; art: thumbnails, phone frame, sting |
| Build 2v2, 3v3 and 4v4 team matches | Nothing. | Jake → Claude → cafinnell | **Built:** [PR 137](https://github.com/Jaketa12/duel-game/pull/137) |
| Add team spawns and per-team pads in Arena | Nothing: each Relay pad spawns up to 4. | Jake → Claude | **Built:** [PR 137](https://github.com/Jaketa12/duel-game/pull/137) |
| Build casual free-for-all, always on in each lobby | No FFA arena, join, respawn loop, placement, damage gate or HUD. The FFA pad and Play row do nothing. | Jake → Claude → cafinnell | Core Q3, Q5; respawns, arena spot and HUD (not designed) |
| Add free-for-all respawn spawns and protection | No mode respawns mid-fight. Needs spawns away from enemies, a delay and spawn protection. | Jake → Claude | Core Q3; delay and protection length (not in the vault) |
| Reroll every FFA player's loadout every minute | `RollService` rolls only in a team round's Roll phase. No paid or VIP reroll window after the minute roll. | Jake → Claude | Core Q1, Q2, Q9, Q12; Economy Q13, Q14 |
| Pay casual free-for-all by placement | `MatchRewards` pays only a finished 1v1. No kill pay, window pay or FFA task progress. | Jake → Claude | Core Q4, Q21; Economy Q17, Q18, Q20 |
| Rotate the casual FFA map every 30 minutes | No rotation timer or FFA map pool. | cafinnell → Jake → Claude | Core Q4; which FFA maps; placement at the change |
| Build ranked free-for-all: 12 players, one 5-minute round | No ranked FFA. `RoundTime` is 120 for every mode. | Jake → Claude → cafinnell | Core Q1, Q2, Q3, Q6, Q7; Economy Q26, Q37 |
| Make Play again work per mode, per party and across servers | Only Roblox friends stay together, and it works across servers only once match servers are on. | Jake → Claude | **Partly built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78: Play again queues you in the same mode), [PR 102](https://github.com/Jaketa12/duel-game/pull/102) (off) and [PR 137](https://github.com/Jaketa12/duel-game/pull/137). Left: turn match servers on; how a party requeues (not in the vault) |
| Handle idle players in the queue and in matches | No ready check or accept. An idle fighter hands the opponent free wins. | Jake → Claude | an idle rule (not in the vault) |
| Confirm the round and HUD readings Claude made | Six readings in [[Rounds]] and the "In-match HUD" entry (Decisions 2026-12-02) still need Jake's OK. | Jake | Rounds → "Readings made while building" |
| Split RoundService and RoundHud into smaller modules | 1,221 and 1,086 lines. Multi-arena, team and FFA work all need the global match state pulled apart. | Claude | deferred: the team-mode shape isn't designed (see Building now) |

### Parties and social
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Build parties: invite, leader queue, READY, ranked limits | No party screen, leader, READY or ranked limits. Roblox friends in the same queue just land on the same team. | Jake → Claude → cafinnell | **Partly built:** [PR 137](https://github.com/Jaketa12/duel-game/pull/137). Left: party size; the "global" reading; Economy Q36, Q37; no phone frame |
| Add the friends list and Roblox invite | Nothing. INVITE still needs a test in the published game. | Jake → Claude | **Built:** [PR 144](https://github.com/Jaketa12/duel-game/pull/144) |
| Join or watch friends' duels, and add a promo-code board | You can't watch a friend's duel. Promo codes aren't merged. | Jake → Claude | **Partly built:** [PR 144](https://github.com/Jaketa12/duel-game/pull/144) (join a friend's server). Left: UI-Plan open question "Watching friends"; codes, built in [PR 147](https://github.com/Jaketa12/duel-game/pull/147) but not merged |
| Add clans: tag, group and leaderboard | No clan code. Clan names need text filtering, and src has none. | Jake → Claude | clan size, roles and tag rules (not in the vault); no Figma frame |

### Ranked
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Build ranked queues with Elo changes in every mode | Nothing, except ranked free-for-all (its own row). | Jake → Claude → cafinnell | **Built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78) and [PR 137](https://github.com/Jaketa12/duel-game/pull/137) |
| Show "Unranked" and settle what the rank chip shows | Nothing: the chip shows the mode picked in the Play panel ([[Decisions]] 2026-12-08, answer 11). | Jake → Claude | **Built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78) |
| Make the 17 rank badges and show them | None exist. The rank chip always shows `MenuRank`. | Jake → cafinnell → Claude | Economy Q24; Core Q8; art: 17 badge PNGs |
| Pair ranked players by Elo | The queue takes the first two in line. | Jake → Claude | Economy Q25; the Elo window (not in the vault) |
| Handle ranked odd endings and leaver cooldowns | No leaver cooldowns or leave history, and no rule against farming forfeit wins off one player. | Jake → Claude | **Partly built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78: forfeits, double leaves, draws, cancels and crashes) and [PR 123](https://github.com/Jaketa12/duel-game/pull/123) (a shutdown changes no Elo). Left: Economy Q30 |
| Add Apex: a top-100 leaderboard per mode | No Apex rank, and the board holds 25 players, not 100. | Jake → Claude | **Partly built:** [PR 103](https://github.com/Jaketa12/duel-game/pull/103) (a leaderboard per mode in the lobby). Left: Core Q8; Economy Q27, Q28 |
| Put a leaderboard wall in Skydeck | The lobby board is paint. | Jake → Claude | **Built:** [PR 149](https://github.com/Jaketa12/duel-game/pull/149) (the ranked board on the Skydeck wall) |
| Add ranked decay and seasons | No decay, reset or season rewards. | Jake → Claude | Economy Q28, Q29; art: rank banners and titles, an Epic universal wrap |

### Crates
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Sell crates: odds, server roll, duplicates, restricted refusal | Nothing. | Jake → OpenCode → Claude → cafinnell | **Built:** [PR 76](https://github.com/Jaketa12/duel-game/pull/76), [PR 128](https://github.com/Jaketa12/duel-game/pull/128), [PR 129](https://github.com/Jaketa12/duel-game/pull/129), [PR 130](https://github.com/Jaketa12/duel-game/pull/130), [PR 131](https://github.com/Jaketa12/duel-game/pull/131) |
| Decide what a duplicate crate wrap gives | Nothing: a duplicate pays coins, by tier. | Jake → Claude | **Built:** [PR 76](https://github.com/Jaketa12/duel-game/pull/76) ([[Decisions]] 2026-12-12 and 2026-12-13) |
| Add a crate opening reveal | Nothing. | Jake → Claude | **Built:** [PR 130](https://github.com/Jaketa12/duel-game/pull/130), [PR 131](https://github.com/Jaketa12/duel-game/pull/131) |

### Robux products
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| One server PolicyService result for every paid random item | Nothing. | Claude → cafinnell | **Built:** [PR 31](https://github.com/Jaketa12/duel-game/pull/31), merged with [PR 34](https://github.com/Jaketa12/duel-game/pull/34) |
| Build ProcessReceipt with idempotent receipt records | Nothing. | Claude → cafinnell | **Built:** [PR 75](https://github.com/Jaketa12/duel-game/pull/75) |
| Prompt Robux purchases and show Roblox's live prices | Nothing. A product with no id says NOT ON SALE. | Claude | **Built:** [PR 75](https://github.com/Jaketa12/duel-game/pull/75), [PR 132](https://github.com/Jaketa12/duel-game/pull/132) |
| Create the products and passes in Randomized Duels | The three VIP passes. The test place has no product ids. Paid random items need declaring in the maturity questionnaire, and the vault doesn't say that's done. | Jake → cafinnell → Claude | **Partly built:** [PR 129](https://github.com/Jaketa12/duel-game/pull/129) (7 products: 4 coin packs, 2 token packs and the skin crate). Left: Core Q10 |
| Sell reroll tokens and spend them in the roll window | The roll window's TOKENS button only says "coming soon", so a bought token can't be spent. The server already accepts one. | Jake → cafinnell → Claude | **Built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 77), [PR 132](https://github.com/Jaketa12/duel-game/pull/132) (the Shop row) and [PR 164](https://github.com/Jaketa12/duel-game/pull/164) (spend a token in the roll window), merged 2026-12-19 |
| Sell coin packs in the COINS tab | Nothing. | Jake → cafinnell → Claude | **Built:** [PR 75](https://github.com/Jaketa12/duel-game/pull/75), [PR 129](https://github.com/Jaketa12/duel-game/pull/129), [PR 132](https://github.com/Jaketa12/duel-game/pull/132) |
| Sell VIP, VIP Lite and the VIP upgrade | No passes and no `UserOwnsGamePassAsync`. The VIP tab says "Coming soon". | Jake → cafinnell → Claude | Core Q10; Economy Q14 |
| Sell skins for Robux in the KNIFE SKINS tab | No skin is sold on its own. Each has a list price, but no product or Shop row; they come only from the skin crate. | Jake → OpenCode → Claude → cafinnell | **Partly built:** [PR 126](https://github.com/Jaketa12/duel-game/pull/126) (the skins) and [PR 76](https://github.com/Jaketa12/duel-game/pull/76) (the skin crate). **[PR 185](https://github.com/Jaketa12/duel-game/pull/185) (merged, main 57f2e50)** builds the products (id 0, NOT ON SALE until cafinnell makes the 18) and a SKINS row in the Shop. Daily skins for coins: [PR 146](https://github.com/Jaketa12/duel-game/pull/146), merged |
| Sell real bundles and timed offers (Figma 14) | The featured bundle is FakeData with a fake -33% and a frozen timer. Frame 14 isn't built. | Jake → OpenCode → Claude | Economy Q6, Q7, Q8, Q38; Skin-Design-Guide Q18; art: bundle skins |
| Sell a starter pack once per account | Nothing exists. The placeholder "STARTER BUNDLE" has a countdown, which a permanent pack can't have. | Jake → OpenCode → Claude | Economy Q6, Q8, Q35; art: an Epic knife skin, a universal wrap |
| Take FakeData's fake offers out of the shop | Featured shows a fake discount, a frozen timer, a Mythic skin priced in coins and a crate that doesn't exist. | Claude | **Done** in PR 50: the Shop shows only the real daily offers (Jake answer 10: hide) |
| Add Roblox's rounding note to rounded odds | Reroll odds round to 0.1% with no note. With 3 options that's 33.3%, which every Gun2 roll shows once PR 60 merges (4 secondaries). | Claude | Jake: the note's text and place; 33.3% or 33.333% |

### Progression
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Answer the Economy open questions | The rest of the 39 are open, such as the season pass (Q18, Q34), titles and banners (Q39) and ranked free-for-all (Q26). Q16, Q19, Q20 and Q24 run on Recommended values. | Jake | **Partly answered:** [[Decisions]] 2026-12-08 (answer 6) settled Q1-Q5, Q7-Q9, Q14, Q32 and Q33; 2026-12-12 settled win drops (Q22) |
| Give VIP its perks | No coin or XP bonus and no extra reroll. Daily tasks count paid XP, so a bonus would also speed tasks. | Jake → Claude | Core Q9, Q10; Economy Q1 b, Q13, Q14, Q34 |
| Build season pass progression and the paid track | No season config, pass XP, claimed tiers or paid pass. | Jake → Claude → cafinnell | Economy Q8, Q18, Q34; Core Q21 |
| Fill the Season 1 reward tracks | No reward list for the 50 tiers on either track. | Jake → OpenCode → Claude | Economy Q18, Q19, Q39; Core Q15; Skin-Design-Guide Q3; art: season skins, wraps, banners |
| Pay account level rewards and show the next one | Nothing shows the next reward, and levels pay only coins. | Jake → Claude → OpenCode | **Partly built:** [PR 143](https://github.com/Jaketa12/duel-game/pull/143) (100 coins a level). Left: Economy Q19, Q31, Q35; Core Q16; art: level skins, banners |
| Add the 7-step daily streak | Nothing. | Jake → Claude | **Built:** [PR 143](https://github.com/Jaketa12/duel-game/pull/143) |
| Finish daily tasks: free swap, To queue, all modes | No free swap, To queue button or gadget tasks, and the XP reward isn't shown. | Jake → Claude | **Partly built:** [PR 137](https://github.com/Jaketa12/duel-game/pull/137) (every mode counts, unless the match had bots). Left: Economy Q20 |
| Add contracts (long-term goals) | Nothing in code, and no UI designed. | Jake → Claude | Core Q20, Q25; Economy Q23 (recommended: after launch) |
| Add titles and banners | No ids, saved fields, shop items or display. | Jake → Claude | Economy Q19, Q39; what a banner is (not in the vault); art: banner images |
| Build the Wraps tab and the other coin sinks | No Wraps tab: the Shop sells 6 wraps a day. No titles or banners. | Jake → Claude | **Partly built:** [PR 76](https://github.com/Jaketa12/duel-game/pull/76) (a coin wrap crate), [PR 121](https://github.com/Jaketa12/duel-game/pull/121) (every wrap fits every item, and win drops) and [PR 125](https://github.com/Jaketa12/duel-game/pull/125) (58 wraps). Left: Economy Q10, Q39. Daily skins for coins are built in [PR 146](https://github.com/Jaketa12/duel-game/pull/146) but not merged |
| Decide weapon mastery and free random rewards | Weapon mastery. | Jake | **Partly decided:** win drops, built in [PR 121](https://github.com/Jaketa12/duel-game/pull/121) ([[Decisions]] 2026-12-12). Left: Core Q25 |

### Wraps on weapons
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Build one item catalog with per-weapon ownership | Nothing: you own a wrap once and pick it for each weapon. | Claude → Jake | **Built:** [PR 63](https://github.com/Jaketa12/duel-game/pull/63), [PR 121](https://github.com/Jaketa12/duel-game/pull/121), [PR 126](https://github.com/Jaketa12/duel-game/pull/126) |
| Make the Loadout list the wraps the shop sells | Nothing. | Claude | **Built:** [PR 38](https://github.com/Jaketa12/duel-game/pull/38), [PR 63](https://github.com/Jaketa12/duel-game/pull/63), [PR 136](https://github.com/Jaketa12/duel-game/pull/136) |
| Make an equipped wrap change the weapon's look for everyone | Nothing. | Claude → cafinnell | **Built:** [PR 119](https://github.com/Jaketa12/duel-game/pull/119), [PR 125](https://github.com/Jaketa12/duel-game/pull/125) |
| Swap in a skin's whole model in first and third person | Nothing. | Claude → cafinnell | **Built:** [PR 126](https://github.com/Jaketa12/duel-game/pull/126) |
| Add universal wraps and "Equip to all" | No "Equip to all". | Jake → OpenCode → Claude | **Partly built:** [PR 121](https://github.com/Jaketa12/duel-game/pull/121) (every wrap fits all 14 items). Left: Economy Q35 |

### Live game
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Set up the live place with Skydeck and Relay | Max Players isn't recorded as set. | cafinnell → Jake | **Partly built:** both maps went into Team Create on 2026-12-10 ([[Handoff]]). Left: Relay Open 2 |
| Set lobby and match server sizes | Max Players isn't recorded as set to that. Casual FFA has no cap of its own, so Max Players is the real cap. | Jake → cafinnell | **Partly decided:** a lobby server holds about 30 ([[Decisions]] 2026-12-08, answer 1). Left: free-for-all's cap |
| Build a release pipeline from main to the live place | No build script, publish step, staging place or version number. | Claude → cafinnell | who publishes, staging and versions (not in the vault); maps in Rojo |
| Add analytics | No `AnalyticsService`: no economy events, onboarding or shop funnels, or weapon and mode stats. | Jake → Claude | **[PR 186](https://github.com/Jaketa12/duel-game/pull/186) (merged, main 15e323b)**: economy events for coins and tokens, each with an item name since [PR 215](https://github.com/Jaketa12/duel-game/pull/215), and a 5-step new-player onboarding funnel (Claude's pick of events; Jaketa12 can cut any). Left: a shop funnel, weapon and mode stats |
| Monitor errors and exploits on live servers | Only `warn()` and `print()`. No `ScriptContext` or `LogService` hooks. | Claude → cafinnell | **Partly built:** [PR 171](https://github.com/Jaketa12/duel-game/pull/171), merged 2026-12-19: anti-cheat refusals counted per player, sent to the Creator Dashboard and saved for lookup; script errors already go to the Error Report. Its weapon hooks are in too ([PR 189](https://github.com/Jaketa12/duel-game/pull/189), merged 2026-12-21) |
| Act on repeat movement offenders and close the known gaps | The guard is off until the game is done (Jaketa12), so nobody is put back or kicked. More gaps are listed in [[Movement]] → Known limits. | Jake → Claude | **Partly built:** [PR 81](https://github.com/Jaketa12/duel-game/pull/81) (kicks repeat offenders) and [PR 122](https://github.com/Jaketa12/duel-game/pull/122) (catches short teleports), switched off in [PR 133](https://github.com/Jaketa12/duel-game/pull/133) (`ENFORCE = false`). Left: turn it back on; `friend/anticheat-fixes` |
| Check scoped movement speed on the server | Only the client caps scoped speed, so a modified client can sprint while scoped. | Jake → Claude | **Built:** [PR 124](https://github.com/Jaketa12/duel-game/pull/124), merged 2026-12-19 (`Weapons/AimSpeed`: an aimed or scoped shot faster than an honest aimed player gets the unaimed spread) |
| Add a soft shutdown for a running match | Players aren't moved to a lobby. | Jake → Claude → cafinnell | **Partly built:** [PR 123](https://github.com/Jaketa12/duel-game/pull/123) (a shutdown pays the match like a crash). Left: match servers on |
| Test data saving under live conditions | Not covered: retry loops, many players at shutdown, the session-lock handover between servers, the 200-player autosave budget. | cafinnell → Claude | the live place set up |
| Handle right-to-erasure requests | Nothing in code. | Claude → cafinnell | **Built:** [PR 36](https://github.com/Jaketa12/duel-game/pull/36): `server/Data/Erasure` and [[Erasure-Runbook]]. Still open: who watches the group owner's Roblox messages; whether to set up Roblox's RTBF templates as well |
| Settle private server rules beyond pay | Price and free-for-all in private servers aren't decided. | Jake → cafinnell → Claude | **Partly built:** [PR 94](https://github.com/Jaketa12/duel-game/pull/94) (with PR 78) refuses ranked in private servers. Left: Economy Q16; the matchmaking shape |

## Polish

### Game feel
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Fix the movement bugs found while testing Relay | Nothing. | Claude → cafinnell | **Built:** [PR 33](https://github.com/Jaketa12/duel-game/pull/33) |
| Play-test and tune the movement feel at 60 fps | `Config/Movement.luau` is untuned since PR 1 and PR 9. The Test Track gap and two Relay cases were seen only at 15 fps. | cafinnell → Jake → Claude | feel calls for Jake and cafinnell |
| Decide the C-tap low hitbox and Slide.MinEntrySpeed 21 | Tapping C holds a slide-height hitbox at 23-25 studs/s, and the guard's low check can't tell. | Jake → Claude | the PR 9 open questions |
| Decide the scoped air speed | In the air, scoping only drags speed down slowly, so a slide-jump is fully scoped at about 40 studs/s. | Jake → Claude | **Decided:** keep it ([[Decisions]] 2026-12-03); scoped and aimed speed since [PR 124](https://github.com/Jaketa12/duel-game/pull/124) |
| Run a weapon balance pass | No test with real lag yet. | cafinnell → Jake → Claude | **Partly built:** [PR 69](https://github.com/Jaketa12/duel-game/pull/69) (only the sniper kills with one headshot), [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (softer automatics), [PR 112](https://github.com/Jaketa12/duel-game/pull/112) (150 health, two knife hits, wide no-scopes) and [PR 138](https://github.com/Jaketa12/duel-game/pull/138) (easier hits, stronger shotguns). Left: a two-player and lag test |
| Tune recoil and decide on screen shake | Recoil still kicks only up, with no yaw, and shots don't shake the screen. | cafinnell → Jake → Claude | **Partly built:** [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (softer automatics, and a kick others see); explosions shake the camera since [PR 87](https://github.com/Jaketa12/duel-game/pull/87). Left: [[_Feel]] open question on recoil |
| Decide on a spread crosshair for the bloom guns | The pistol and rifle bloom, but the crosshair stays a fixed dot. | Jake → Claude | **Built:** [PR 452](https://github.com/Jaketa12/duel-game/pull/452), with a switch in Settings |

### Effects
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Add damage numbers and a hit flash on the enemy | Nothing. | Jake → Claude | **Built:** [PR 86](https://github.com/Jaketa12/duel-game/pull/86), [PR 110](https://github.com/Jaketa12/duel-game/pull/110) |
| Add a kill confirm popup: Eliminated name and XP lines | Nothing pops up on a kill. XP shows only on the end screen. | Jake → Claude | the "Eliminated" conflict; Economy Q16; art: a sound per XP line |
| Add a low-health vignette and damage direction | No damage direction. | Jake → Claude | **Partly built:** [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (the hurt edges get redder as your health drops). Left: UI-Plan rule 6 |

### Menus
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Finish the menu motion rules | Nothing. | Claude | **Built:** [PR 32](https://github.com/Jaketa12/duel-game/pull/32), merged with [PR 35](https://github.com/Jaketa12/duel-game/pull/35) |
| Redo the queue banner, out-of-arena warning and toasts | No queue timer, and toasts don't move. | Jake → Claude | **Partly built:** [PR 52](https://github.com/Jaketa12/duel-game/pull/52), [PR 54](https://github.com/Jaketa12/duel-game/pull/54) (Jaketa12's real UI; the queue line shows the mode, your place and CANCEL) |
| Make the Shop tile's unseen-items dot real | It stays lit until the Shop first opens each session (`LobbyHud.luau`). | Jake → Claude | Economy Q38; what counts as "unseen" |

### Onboarding
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Design and build the first-join flow and hints | Nothing: the decision is three one-time toasts, with no tutorial ([[Decisions]] 2026-12-08, answer 11). | Jake → Claude | **Built:** [PR 61](https://github.com/Jaketa12/duel-game/pull/61) |
| Add guided training at the dummies and the Test Track | Skydeck has dummies, a range and the Test Track, but no goals, prompts or try-out of the pool. | Jake → Claude | Economy Q31; the try-out range row |
| Add a loading screen | No `ReplicatedFirst` script, so Roblox's default shows. The HUD shows dashes until data loads. | Jake → Claude | UI-Plan open question "Game name and logo"; art: logo, loading art |

### Launch checks
| Item | Missing on main | Who | Waits on |
|---|---|---|---|
| Play-test rounds with two real players | **Done in Studio with test clients 2026-12-21:** a leave, the bystander sweep, Play again from both sides, late bodies, forfeit pay ([[Launch-Test-Plan]] M2). Left: two real people on a live server. | cafinnell → Claude | — |
| Test every weapon with two players and lag | **Done in Studio at 6 and 113 ms 2026-12-21:** all 9 guns, the knife and the 4 gadgets ([[Handoff]]). Left: the lag numbers in `Weapons/Shots` on a live server between two homes. | cafinnell → Claude | Sniper-Plan Q6 (`RewindMax`), Q9 (knife rewind) |
| Test every purchase live | No purchase path yet. Needed: two accounts, a restricted account, a re-fired receipt, a buy while data loads. | cafinnell → Claude | ProcessReceipt, the policy module and the products |
| Do a performance pass on phones and low-end PCs | First pass done on PC ([PR 198](https://github.com/Jaketa12/duel-game/pull/198), 2026-12-21): typical frame 5.6 to 4.7 ms, client data 22 to 13 kbps in a 4v4 with bots. Not yet tried on a phone or a live server; the two server costs left for cafinnell are done in [PR 214](https://github.com/Jaketa12/duel-game/pull/214): one bullet's hit check went from about 198 to 105 µs with 18 other bodies, and `MovementGuard` from 37 to 23 µs a frame with 2 players. A shotgun blast costs the same as before. | cafinnell → Claude | touch controls; no frame-rate target in the vault |
| Check the UI art and font weights in Studio | The real UI art and the Sarpanch and Titillium weights were never checked in Studio. | cafinnell → Jake | — |
| Run a luau-lsp strict check over the weapon code | No luau-lsp run is recorded for the weapon PRs (PR 16 onward). | Jake → Claude | **Partly built:** CI runs luau-lsp on every PR ([PR 181](https://github.com/Jaketa12/duel-game/pull/181)); [PR 183](https://github.com/Jaketa12/duel-game/pull/183) (merged, main 27cdde5) cleared 51 of main's 87 warnings with types only. The 36 left are checker false positives, listed in PR 183 |
| Add CI on pull requests | No `.github` and no CI. Jake's luau-lsp run found 313 errors on main. | Claude → Jake | **Built:** [PR 181](https://github.com/Jaketa12/duel-game/pull/181), merged 2026-12-19 (main 1d07ccf): Rojo build and `--!strict` fail the check; new luau-lsp warnings against the PR's base only warn (Picked by Claude (Jaketa12), Jake can veto). Actions were already on. Not required to merge |
| Write one launch test plan and release checklist | Test lists are scattered across PRs, [[Notes-for-Jake]], Tasks and the plans. | Claude → cafinnell | **Written:** [[Launch-Test-Plan]] (2026-12-19): 51 tests, a 10-stage release checklist and 7 open questions. Left: cafinnell: the release process to Randomized Duels (its Part 3) |
| Set up the experience page and Dashboard settings | No real name, logo, icon, thumbnails, description, device list or maturity questionnaire. | Jake → cafinnell | UI-Plan open question "Game name and logo"; Core Q11; art: logo, icon, thumbnails |

## Built
Code Claude built from this roadmap, with no new art or decisions, one PR each. Each was play-tested in Untitled Experience and reviewed. All ten are merged into main: PR 31 went in with PR 34, and PR 32 with PR 35.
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
- **[[Sound-Plan]] → Rules:** "SoundGroups match the sliders" says nothing reads the volume settings. `client/Audio/Audio` applies Master × Effects and Master × Music (PR 72), and weapon sounds play through it too (PR 219). "Where sounds play" says your own sounds use `PlayLocalSound`; they're Sounds in the Effects group.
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
