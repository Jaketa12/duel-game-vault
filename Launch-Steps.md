# Launch steps

How to get the current main into the real game (Randomized Duels), test it live and open it. Written 2026-12-26 by Jaketa12's Claude after reading the code on main at 91ca7290. Nothing here has been done yet, and no Claude may run anything in Randomized Duels.

**Wait before publishing:** Free for All, parties, ranked seasons and the launch fixes are in [PR 453](https://github.com/Jaketa12/duel-game/pull/453), tested in sap-test on 2026-12-26 and waiting for Jaketa12's yes. Merge it first: publishing without it works too, but then a second publish is needed. The steps below are for the version with it.

**Who:** a person with edit rights on the Soft Sky Studio group, plus a second account or a friend for the live test. About an hour.

## 1. Publish steps

1. Finish the code first: merge what should be in, set the season start and the What's New date, paste any new product ids. Check that main has a green tick on GitHub and write down its commit.
2. On create.roblox.com, open Randomized Duels (group Soft Sky Studio). Set Token1, Token5 and CrateSkins to Unlisted and press Save each time. New products from section 3: make them here, then give the ids to Claude so they're in main before you go on.
3. Still there: in the game's Configs make a key `MatchServers`, type boolean, value true, and publish the config. Set Max Players to 30.
4. Ask your teammate to close Randomized Duels in Studio. Then open it yourself.
5. Make a backup: File, Download a Copy (or Save to File As). Name it `Randomized-Duels-before-launch.rbxl` and keep it on D:, outside the git folder. Also open the place's Version History and write down the number and time of the newest published version.
6. Tidy up in Studio. In Workspace delete the old `Skydeck`, the old `Relay`, any map put in by hand (Depot, Harbor, Quarry) and import leftovers (`pack_...`, `showcase_pack`, `wrap_textures`). In ServerStorage delete `Skydeck_old` and `Relay_old`, but keep `RBX_ASSISTANT_ANIMGEN`. Click ServerStorage: under Attributes nothing may start with `Test` or be called `GuardMode`.
7. On the PC: stop the Rojo that's running. In a terminal go to your own clone of duel-game (on Jaketa12's PC that's the `test-main` worktree), run `git fetch origin`, `git checkout --detach origin/main`, then `git status` (it must say clean). Then run `rojo serve`. Don't change any files until step 13.
8. In Studio: Plugins, Rojo, address `localhost`, port `34872`, Connect. Accept the changes and wait until it's done. Scripts that aren't in git are deleted from ReplicatedStorage, ServerScriptService and StarterPlayerScripts. That's meant to happen, and step 5 has a copy.
9. Check it. Workspace has one `Skydeck`, with `SpawnPlaza` at 18.5, 120.05, -869. ServerStorage, Maps has Depot, Harbor, Quarry and Relay. ServerScriptService has no folder or script twice. If something is there twice: Disconnect, delete the extra one, Connect again.
10. Click Workspace and set these by hand in Properties: StreamingEnabled on, StreamingMinRadius 256, StreamingTargetRadius 900, StreamOutBehavior Opportunistic, StreamingIntegrityMode PauseOutsideLoadedArea, PlayerCharacterDestroyBehavior Enabled, RejectCharacterDeletions Enabled. Then click StarterGui: ScreenOrientation must be LandscapeSensor (a fresh Rojo connection sets it; if not, set it by hand).
11. Also by hand: Players, CharacterAutoLoads off. TextChatService, PlatformIntegratedChat off. No enabled SpawnLocation outside Skydeck. Game Settings, Security, Enable Studio Access to API Services on.
12. Press Play once, yourself (Claude may not run anything in this place). Output must show no red line from our scripts and no "not authorized". Aim with a sniper at the lobby booths: a round view with thin lines, dark all around it (the game draws the scope itself now, so there is no picture to load). Try a phone in the device emulator and look at every button. The known error about 203785492 is harmless. Press Stop.
13. In the Rojo plugin press Disconnect. Save the place to Roblox.
14. On create.roblox.com: fill in the whole maturity questionnaire (yes, there are paid random items), and the page: name, icon, thumbnails, description, and the devices PC, phone and console.
15. In Studio: File, Publish to Roblox. If it asks who can play, choose Playtest, not Public. Check it under Manage Audience on the website.
16. On create.roblox.com, restart the game's servers. This version changes how data is saved, so no old server may keep running.
17. Do the live test in section 2 with two people.
18. All good: Manage Audience, Public, and leave Friends off (on lets only friends in).
19. If only the teleports go wrong: set the `MatchServers` key to false and publish the config. Within about a minute new matches are played in the lobby again. No publish needed.
20. If the anti-cheat pulls honest players back: `Guard.Mode = "Watch"` in `src/shared/Config/Movement.luau`, then steps 7 to 9, 13, 15 and 16 again.
21. If everything is broken: set the audience back to Playtest and fix it. Last resort is Version History: restore the version from step 5, publish, restart the servers. Everyone who played the new version is then kept out until the new one is back. Their saves are safe.

## 2. Live test, two people, in this order

1. One person joins and presses F9: no new red errors. You spawn on Skydeck. The coins and level show numbers.
2. Leave and join again: coins, level and settings are still there.
3. Look at the scope, the 3-2-1 countdown, the menu pictures, grenades and wraps. Nothing is missing or a flat colour.
4. A brand new account plays the tutorial: no teleport, and 300 coins at the end.
5. Alone, casual 1v1: a bot comes after about 10 seconds. Play normally with sliding, vaulting, Impulse and Whoopee Cushion. You are never pulled back.
6. Both in one lobby, both queue casual 1v1. The number after `2 to match server` in the lobby's log is the same as after `match server` on the new server.
7. Watch the trip on a PC and a phone: MATCH FOUND stays on screen until the map shows. No flash of the lobby.
8. Finish the match and go back: coins, XP and match history are right at once.
9. Play again pressed by both. Then by only one. Then one presses Return to lobby.
10. Join two different lobbies and queue 1v1: you find each other.
11. Close the game right after MATCH FOUND, once in casual and once in ranked. The other one gets a bot (casual, about 25 s) or goes back to the lobby (ranked, about 45 s).
12. Ranked 1v1 to the end, then one where somebody leaves: the rating changes both times. Ranked opens at level 10.
13. Set the `MatchServers` key to false, wait a minute: a match is played in the lobby. Set it back to true: a match gets its own server again.
14. INVITE and JOIN from the friends list. A private server too: no teleport and no ranked.
15. Make a party (Friends, INVITE, the other one presses Join). The leader queues casual 2v2: you land on one match server, on the same side. Both press Return to lobby: you come back to the same lobby and are still a party.
16. The party queues Free for All: you land in the same fight, as enemies. Leaving it there ends the party, that's known. From two different lobbies you land in the same Free for All too.
17. Leave a ranked match on purpose and join again: ranked says it opens again in 5 minutes.
18. One of you plays on bad internet (phone on mobile data): still not pulled back or kicked.
19. A real phone: every button, the scope, the Shop cards. Read the chance text on the three exotic cards.
20. A controller: menus, aiming, buzzing, the scoreboard on LB.
21. Shop: buy one Token1 (15 Robux). It arrives once, and is still there after rejoining. A new product made in section 3 shows Roblox's price.
22. What's New shows the publish day. The season pass shows the new end date.
23. Listen: shots, reloads, hits, the last 10 seconds, the out-of-bounds warning, the lobby music for a few minutes.
24. Afterwards look at the Error Report and, a day later, at Analytics on create.roblox.com.

## 3. Robux items to make (optional, the game works without them)

Already made: Coins1000, Coins2750, Coins6000, Coins13000, Token1, Token5, CrateSkins.

**Exotics.** The screen that shows every chance in words exists and players can reach it: Lobby, Shop, "Exotics" (`exoticSection()` in `src/client/UI/Screens/Shop.luau`). With [PR 453](https://github.com/Jaketa12/duel-game/pull/453) every word is readable on a small phone (seen on a simulated Samsung A16). Only Jaketa12's OK on the prices is still open.

### Passes and season pass
| Key | Kind | Robux | Name | Description | Ready |
|---|---|---|---|---|---|
| SeasonPass1 | product | 499 | Season 1 Pass | Opens the pass row of Season 1: about 3,000 coins, Rare and Epic wraps, and the skins Soft Peaks, Presta Pump and Left Click. You also get the pass rewards you already reached. | yes |
| Vip | pass | 399 | VIP | +25% coins and XP from every match, and one more free reroll in every match. In ranked it uses the extra slot. Yours for good. | yes, Unlisted |
| VipLite | pass | 249 | VIP Lite | +25% coins and XP from every match. No extra rerolls. Yours for good. | yes |
| VipUpgrade | pass | 149 | VIP Upgrade (needs VIP Lite) | Only for owners of VIP Lite: turns it into full VIP, with one more free reroll in every match. Without VIP Lite it gives nothing. | yes, Unlisted |

### Winner animations (developer products)
Every description ends with: "A winner animation: it plays when you win as your team's best player."

| Key | Robux | Name | Starts with |
|---|---|---|---|
| Winner_NoLook | 49 | No Look | You know where it is. |
| Winner_KeepTheChange | 49 | Keep the Change | Three shots. One's yours. |
| Winner_HardLanding | 49 | Hard Landing | You came down for this. |
| Winner_WhatGoesUp | 79 | What Goes Up | Wait for it. |
| Winner_HardStop | 79 | Hard Stop | You were a dot a second ago. |
| Winner_UpAndUnder | 79 | Up and Under | You go under. It goes over. |
| Winner_BlindSide | 79 | Blind Side | They fall when you say so. |
| Winner_HouseCall | 79 | House Call | You did knock. |
| Winner_FullLean | 79 | Full Lean | Comfortable the whole way down. |
| Winner_OverEasy | 149 | Over Easy | Up the wall. Over. Done. |
| Winner_MissedMe | 149 | Missed Me | Four tries. Then yours. |
| Winner_Echo | 149 | Echo | Too fast for yourself. |
| Winner_DropZone | 149 | Drop Zone | Delivered. Four times. |
| Winner_DontWaitUp | 149 | Don't Wait Up | One shot. Keep walking. |
| Winner_StaircaseWit | 149 | Staircase Wit | The stairs weren't there. |
| Winner_FromTheTop | 299 | From the Top | Take two. |
| Winner_PointTaken | 299 | Point Taken | You threw it up small. |
| Winner_LastCarriage | 299 | Last Carriage | This is your stop. |
| Winner_LightsOut | 299 | Lights Out | You shot the sun. |
| Winner_OvernightSuccess | 299 | Overnight Success | They built it while you stood there. |
| Winner_OneTake | 499 | One Take | No cuts. No second try. |
| Winner_LastWord | 499 | Last Word | The show ends when you say so. |
| Winner_HoldStill | 499 | Hold Still | The film stops. You don't. |

All 23 are ready.

### Skins (developer products)
| Key | Robux | Name | Description |
|---|---|---|---|
| Skin_Knife_PomadeFlick | 299 | Pomade Flick (Knife) | Epic knife skin: a greaser's flick comb, locked open. Looks only. |
| Skin_Smoke_HiveHush | 199 | Hive Hush (Smoke) | Epic smoke skin: a beekeeper's smoker with leather bellows. Looks only. |
| Skin_SMG_SoftPeaks | 199 | Soft Peaks (SMG) | Epic SMG skin: a retro hand mixer in mint enamel. Looks only. |
| Skin_Shotgun_PrestaPump | 199 | Presta Pump (Shotgun) | Epic shotgun skin: a workshop bike pump with a yellow gauge. Looks only. |
| Skin_Pistol_BadHairDay | 199 | Bad Hair Day (Pistol) | Epic pistol skin: a glossy pink salon hair dryer. Looks only. |
| Skin_SawedOff_BayouJaw | 199 | Bayou Jaw (Sawed-Off) | Epic sawed-off skin: an alligator snout with teeth down the sides. Looks only. |
| Skin_Knife_LeftClick | 599 | Left Click (Knife) | Legendary knife skin: a 3D mouse pointer with a blue slash trail. Looks only. |
| Skin_Frag_PipPin | 399 | Pip Pin (Frag) | Legendary frag skin: a cracked pomegranate tied with yellow twine. Looks only. |
| Skin_Flashbang_LanternRoom | 399 | Lantern Room (Flashbang) | Legendary flashbang skin: a lighthouse lantern with a glowing amber lens. Looks only. |
| Skin_Impulse_PopKicker | 399 | Pop Kicker (Impulse) | Legendary impulse skin: a pinball bumper with a cyan dome. Looks only. |
| Skin_AssaultRifle_Quadfold | 399 | Quadfold (Assault Rifle) | Legendary assault rifle skin: a folded racing drone with its battery as the magazine. Looks only. |
| Skin_Sniper_MeridianTube | 399 | Meridian Tube (Sniper) | Legendary sniper skin: a brass telescope in midnight enamel. Looks only. |
| Skin_MachinePistol_PriceCheck | 399 | Price Check (Machine Pistol) | Legendary machine pistol skin: a yellow checkout scanner. Looks only. |
| Skin_Knife_FreshCatch | 599 | Fresh Catch (Knife) | Legendary knife skin: a fish frozen stiff, held by the tail. Looks only. |
| Skin_Knife_HotSection | 999 | Hot Section (Knife) | Mythic knife skin: a snapped-off jet turbine blade with glowing holes. Looks only. |
| Skin_LMG_NeedleDrop | 699 | Needle Drop (LMG) | Mythic LMG skin: a chrome and walnut jukebox with records as the belt. Looks only. |
| Skin_Revolver_CollectCall | 699 | Collect Call (Revolver) | Mythic revolver skin: a rotary telephone with the dial as the cylinder. Looks only. |
| Skin_Smoke_ShoreThing | 699 | Shore Thing (Smoke) | Mythic smoke skin: a beach ball that pops into sand and sea foam. Looks only. |

All 18 are ready.

### Exotics (developer products, waiting for the OK on the prices)
| Key | Robux | Name | Description |
|---|---|---|---|
| Exotic_TimeMachine | 4,999 | Time Machine | Exotic gun, yours for good. Green puts who you hit back 3 seconds, violet fires your shot twice. It can come up in your casual rolls; the Shop shows the chance. Never in ranked. |
| Exotic_LastTrain | 1,499 | Last Train | Exotic gadget, yours for good. Whistle for a toy train, then jump on its roof. It can come up in your casual rolls; the Shop shows the chance. Never in ranked. |
| Exotic_PocketMoon | 999 | Pocket Moon | Exotic gadget, yours for good. Low gravity for everyone: leap over walls and shoot to fly. It can come up in your casual rolls; the Shop shows the chance. Never in ranked. |
