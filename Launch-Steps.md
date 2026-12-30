# Launch steps

How to get the current main into the real game (Randomized Duels), test it live and open it. Written 2026-12-26 by Jaketa12's Claude after reading the code on main at 91ca7290. Claude may not run anything in Randomized Duels, except when Jaketa12 says so for that time (they did on Dec 28).

**Where it stands (2026-12-28, ~1:15 AM): steps 1 to 13, 15 and 16 are done by Jaketa12's Claude, with Jaketa12's OK. Published as version 39, still PRIVATE (only the group's editors can join). The published version before it is 33 (Dec 19): that's the one to restore if everything breaks, and a copy of the place from before is `D:/duel-backups/Randomized-Duels-before-launch.rbxl` on Jaketa12's PC.** **Dec 30: published again from main f6cdd0ea as version 40 (the four big maps), still private. The version to go back to is now 39.** What's left:

1. **The website part is done except the thumbnails** (2026-12-28, in Jaketa12's own browser with their OK): all 61 products are Unlisted, the maturity questionnaire is sent, the icon is up. New thumbnails (five and a spare) and four icons to choose from are made and sent to Jaketa12 (Dec 28, 8:45 PM; `D:/claude-tmp-main/thumbs/final` on their PC); the upload box on Roblox's Thumbnails page didn't react to Claude's upload. Add them under Places, Randomized Duels, Thumbnails, on both tabs (Home Page and Experience Detail Page).
   - **VIP and VIP Upgrade can't be Unlisted: Roblox always lists passes.** Both include random rerolls, so once the game is public they could be bought on the website without the chances shown. **Decide before Public:** sell them as Unlisted products inside the game (Claude's pick, needs code), or take the random rerolls out of them. VIP Lite is fine.
2. The live test with two people (section 2).
3. Then Public (step 18). **It opens for players 16 and up only.** For players under 16 Roblox wants two more things (Manage audience page): 100 "highly engaged players", and a refundable fee of 1,000 Robux.

Two things done differently: Enable Studio Access to API Services stays **off** (only the commands for erasing a player and reading cheat reports need it, turn it on for those), and in Workspace `PrototypeMap`, two loose `sniper` and two loose `knife` models stay, because nobody listed them here. They're far from the lobby and every map.

**Published from main 440e6e0d (2026-12-28):** Free for All, parties, ranked seasons, the new shop, seven maps, 20 joke weapons, clans switched off.

**Who:** a person with edit rights on the Soft Sky Studio group, plus a second account or a friend for the live test. About an hour.

## The questionnaire answers (sent 2026-12-28)

Roblox rating: **Moderate**. Listed on the page: Blood (Light/Unrealistic), Crude Humor (Mild), Paid Random Items (Policy API Followed), Violence (Repeated/Moderate). The IARC ratings are pending. The answers can be edited and sent again (Content rating, Edit).

- **Violence, yes.** Against people-like characters: real kinds of places, animated style, bodies react realistically (they go limp), close up and far away, loud explosions, not a real war, nobody defenceless (the Target Dummies counted as practice targets). Against others (toy goose, straw man): rare, unrealistic, no blood, no real animals.
- **Blood, "a little, unrealistic".** A headshot throws red glowing sparks (`HitFeedback.luau`), and Roblox's guide counts those.
- **Crude humor, yes** (Whoopee Cushion). Fear, swearing: no.
- **Buying with Robux, yes. Paid random items, yes.** Trading paid items: no.
- Social hangout, players making content, sensitive issues, AI chat, sharing media or video: no.
- **Send it again when** clans or private servers are switched on, or something on this list changes. Nobody has listened to the lobby music for words.
- The genre had to be set first: Shooter, Deathmatch Shooter. Roblox locks it until Jan 27, 2027.

## 1. Publish steps

1. Finish the code first: merge what should be in, set the season start and the What's New date, paste any new product ids. Check that main has a green tick on GitHub and write down its commit.
2. On create.roblox.com, open Randomized Duels (group Soft Sky Studio). Set Token1, Token5 and CrateSkins to Unlisted and press Save each time. New products from section 3: make them here, then give the ids to Claude so they're in main before you go on.
3. Still there: in the game's Configs make a key `MatchServers`, type boolean, value true, and publish the config. Set Max Players to 30.
4. Ask your teammate to close Randomized Duels in Studio. Then open it yourself.
5. Make a backup: File, Download a Copy (or Save to File As). Name it `Randomized-Duels-before-launch.rbxl` and keep it on D:, outside the git folder. Also open the place's Version History and write down the number and time of the newest published version.
6. Tidy up in Studio. In Workspace delete the old `Skydeck`, the old `Relay`, any map put in by hand (Depot, Harbor, Quarry) and import leftovers (`pack_...`, `showcase_pack`, `wrap_textures`). In ServerStorage delete `Skydeck_old` and `Relay_old`, but keep `RBX_ASSISTANT_ANIMGEN`. Click ServerStorage: under Attributes nothing may start with `Test` or be called `GuardMode`.
7. On the PC: stop the Rojo that's running. In a terminal go to your own clone of duel-game (on Jaketa12's PC that's the `test-main` worktree), run `git fetch origin`, `git checkout --detach origin/main`, then `git status` (it must say clean). Then run `rojo serve`. Don't change any files until step 13.
8. In Studio: Plugins, Rojo, address `localhost`, port `34872`, Connect. Accept the changes and wait until it's done. Scripts that aren't in git are deleted from ReplicatedStorage, ServerScriptService and StarterPlayerScripts. That's meant to happen, and step 5 has a copy.
9. Check it. Workspace has one `Skydeck`, with `SpawnPlaza` at 18.5, 120.05, -869. ServerStorage, Maps has Depot, Harbor, Quarry and Relay. ServerScriptService has no folder or script twice. If something is there twice: Disconnect, delete the extra one, Connect again. **Then look in Output for `Failed to upload TexturePack ... 429`.** Studio uploads one texture pack for every wrap, skin and model, and Roblox refuses some when there are many at once. Those then have no pack, and may look plain in the published game (on Dec 28 it was 20 wraps and all 20 weapon skins, already so before this sync). To retry: per SurfaceAppearance, blank one map and set the same id again, about one a second. Which ones are missing: File, Download a Copy, and look for an empty TexturePackContent.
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
21. Shop: buy one Token1 (3 Robux). It arrives once, and is still there after rejoining. A new product made in section 3 shows Roblox's price.
22. What's New shows the publish day. The season pass shows the new end date.
23. Listen: shots, reloads, hits, the last 10 seconds, the out-of-bounds warning, the lobby music for a few minutes.
24. Afterwards look at the Error Report and, a day later, at Analytics on create.roblox.com.

## 3. Robux items to make (optional, the game works without them)

Prices are the ones of [PR 455](https://github.com/Jaketa12/duel-game/pull/455) (2026-12-27, about a fifth lower). **All made on 2026-12-28 with Jaketa12's OK: 54 products and 3 passes, and the 7 older ones have the new prices.** Every id, name and price was read back from Roblox and matches; the ids are in `Products.Ids` ([PR 459](https://github.com/Jaketa12/duel-game/pull/459)). Products can't be deleted, only taken off sale.

**Already made, need a new price** (Creator Dashboard, Monetization, Developer products):
| Key | New price |
|---|---|
| Coins1000 | 79 |
| Coins2750 | 199 |
| Coins6000 | 399 |
| Coins13000 | 799 |
| Token1 | 3 |
| Token5 | 10 |
| CrateSkins | 149 |

Leave Token1 and Lucky1 out of Managed Pricing, so 3 stays 3 and 10 stays 10. Keep every product Unlisted (done 2026-12-28, all 61): anything random may only be bought where its chances can be seen, and that is inside the game. The maturity questionnaire has to say yes to paid random items.

### Rerolls, starter pack and sets (new developer products)
| Key | Robux | Name | Description |
|---|---|---|---|
| Token25 | 39 | 25 reroll tokens | A token swaps all three weapons of your roll for random ones. See the chances under Details in the game. |
| Lucky1 | 10 | Lucky reroll | Swaps all three weapons for random ones, and brings the weapon you starred 75% of the time. Not in ranked. See the chances under Details in the game. |
| Lucky5 | 39 | 5 lucky rerolls | The same, five times. Not in ranked. |
| StarterPack | 75 | Starter pack | Once per player: the knife skin Pomade Flick, the winner animation Over Easy and 6,000 coins. Nothing random. |
| Set_GroceryRun | 649 | Grocery Run set | Fresh Catch (knife), Price Check (machine pistol), Pip Pin (frag) and the winner animation Keep the Change. Looks only. |
| Set_JukeboxNight | 999 | Jukebox Night set | Needle Drop (LMG), Collect Call (revolver), Pop Kicker (impulse), Soft Peaks (SMG) and the winner animation From the Top. Looks only. |
| Set_FieldTrip | 299 | Field Trip set | Hive Hush (smoke), Bayou Jaw (sawed-off), Presta Pump (shotgun) and the winner animation Full Lean. Looks only. |
| Set_Lighthouse | 799 | Lighthouse set | Shore Thing (smoke), Lantern Room (flashbang), Meridian Tube (sniper) and the winner animation Lights Out. Looks only. |
| Set_FlightLine | 699 | Flight Line set | Hot Section (knife), Quadfold (assault rifle) and the winner animation Drop Zone. Looks only. |

**Exotics.** The screen that shows every chance in words exists and players can reach it: Lobby, Shop, "Exotics" (`exoticSection()` in `src/client/UI/Screens/Shop.luau`). With [PR 453](https://github.com/Jaketa12/duel-game/pull/453) every word is readable on a small phone (seen on a simulated Samsung A16). Only Jaketa12's OK on the prices is still open.

### Passes and season pass
| Key | Kind | Robux | Name | Description | Ready |
|---|---|---|---|---|---|
| SeasonPass1 | product | 399 | Season 1 Pass | Opens the pass row of Season 1: 2,700 coins, three winner animations, Rare and Epic wraps, and the skins Soft Peaks, Presta Pump and Left Click. You also get the pass rewards you already reached. | yes |
| Vip | pass | 299 | VIP | +25% coins and XP from every match, one more free random reroll in every match (in ranked it uses the extra slot) and a free lucky reroll with each daily reward. Includes random rerolls: see the chances in the Shop. Yours for good. | made, but passes can't be Unlisted: decide before Public (see the top) |
| VipLite | pass | 199 | VIP Lite | +25% coins and XP from every match. No extra rerolls. Yours for good. | yes |
| VipUpgrade | pass | 99 | VIP Upgrade (needs VIP Lite) | Only for owners of VIP Lite: turns it into full VIP, with one more free random reroll in every match and a free lucky reroll with each daily reward. Includes random rerolls. Without VIP Lite it gives nothing. | made, but passes can't be Unlisted: decide before Public (see the top) |

### Winner animations (developer products)
Every description ends with: "A winner animation: it plays when you win as your team's best player."

| Key | Robux | Name | Starts with |
|---|---|---|---|
| Winner_NoLook | 29 | No Look | You know where it is. |
| Winner_KeepTheChange | 29 | Keep the Change | Three shots. One's yours. |
| Winner_HardLanding | 29 | Hard Landing | You came down for this. |
| Winner_WhatGoesUp | 59 | What Goes Up | Wait for it. |
| Winner_HardStop | 59 | Hard Stop | You were a dot a second ago. |
| Winner_UpAndUnder | 59 | Up and Under | You go under. It goes over. |
| Winner_BlindSide | 59 | Blind Side | They fall when you say so. |
| Winner_HouseCall | 59 | House Call | You did knock. |
| Winner_FullLean | 59 | Full Lean | Comfortable the whole way down. |
| Winner_OverEasy | 119 | Over Easy | Up the wall. Over. Done. |
| Winner_MissedMe | 119 | Missed Me | Four tries. Then yours. |
| Winner_Echo | 119 | Echo | Too fast for yourself. |
| Winner_DropZone | 119 | Drop Zone | Delivered. Four times. |
| Winner_DontWaitUp | 119 | Don't Wait Up | One shot. Keep walking. |
| Winner_StaircaseWit | 119 | Staircase Wit | The stairs weren't there. |
| Winner_FromTheTop | 229 | From the Top | Take two. |
| Winner_PointTaken | 229 | Point Taken | You threw it up small. |
| Winner_LastCarriage | 229 | Last Carriage | This is your stop. |
| Winner_LightsOut | 229 | Lights Out | You shot the sun. |
| Winner_OvernightSuccess | 229 | Overnight Success | They built it while you stood there. |
| Winner_OneTake | 399 | One Take | No cuts. No second try. |
| Winner_LastWord | 399 | Last Word | The show ends when you say so. |
| Winner_HoldStill | 399 | Hold Still | The film stops. You don't. |

All 23 are ready.

### Skins (developer products)
| Key | Robux | Name | Description |
|---|---|---|---|
| Skin_Knife_PomadeFlick | 249 | Pomade Flick (Knife) | Epic knife skin: a greaser's flick comb, locked open. Looks only. |
| Skin_Smoke_HiveHush | 149 | Hive Hush (Smoke) | Epic smoke skin: a beekeeper's smoker with leather bellows. Looks only. |
| Skin_SMG_SoftPeaks | 149 | Soft Peaks (SMG) | Epic SMG skin: a retro hand mixer in mint enamel. Looks only. |
| Skin_Shotgun_PrestaPump | 149 | Presta Pump (Shotgun) | Epic shotgun skin: a workshop bike pump with a yellow gauge. Looks only. |
| Skin_Pistol_BadHairDay | 149 | Bad Hair Day (Pistol) | Epic pistol skin: a glossy pink salon hair dryer. Looks only. |
| Skin_SawedOff_BayouJaw | 149 | Bayou Jaw (Sawed-Off) | Epic sawed-off skin: an alligator snout with teeth down the sides. Looks only. |
| Skin_Knife_LeftClick | 449 | Left Click (Knife) | Legendary knife skin: a 3D mouse pointer with a blue slash trail. Looks only. |
| Skin_Frag_PipPin | 299 | Pip Pin (Frag) | Legendary frag skin: a cracked pomegranate tied with yellow twine. Looks only. |
| Skin_Flashbang_LanternRoom | 299 | Lantern Room (Flashbang) | Legendary flashbang skin: a lighthouse lantern with a glowing amber lens. Looks only. |
| Skin_Impulse_PopKicker | 299 | Pop Kicker (Impulse) | Legendary impulse skin: a pinball bumper with a cyan dome. Looks only. |
| Skin_AssaultRifle_Quadfold | 299 | Quadfold (Assault Rifle) | Legendary assault rifle skin: a folded racing drone with its battery as the magazine. Looks only. |
| Skin_Sniper_MeridianTube | 299 | Meridian Tube (Sniper) | Legendary sniper skin: a brass telescope in midnight enamel. Looks only. |
| Skin_MachinePistol_PriceCheck | 299 | Price Check (Machine Pistol) | Legendary machine pistol skin: a yellow checkout scanner. Looks only. |
| Skin_Knife_FreshCatch | 449 | Fresh Catch (Knife) | Legendary knife skin: a fish frozen stiff, held by the tail. Looks only. |
| Skin_Knife_HotSection | 799 | Hot Section (Knife) | Mythic knife skin: a snapped-off jet turbine blade with glowing holes. Looks only. |
| Skin_LMG_NeedleDrop | 549 | Needle Drop (LMG) | Mythic LMG skin: a chrome and walnut jukebox with records as the belt. Looks only. |
| Skin_Revolver_CollectCall | 549 | Collect Call (Revolver) | Mythic revolver skin: a rotary telephone with the dial as the cylinder. Looks only. |
| Skin_Smoke_ShoreThing | 549 | Shore Thing (Smoke) | Mythic smoke skin: a beach ball that pops into sand and sea foam. Looks only. |

All 18 are ready.

### Exotics (developer products, waiting for the OK on the prices)
| Key | Robux | Name | Description |
|---|---|---|---|
| Exotic_TimeMachine | 1,499 | Time Machine | Exotic gun, yours for good. Green puts who you hit back 3 seconds, violet fires your shot twice. It can come up in your casual rolls; the Shop shows the chance. Never in ranked. |
| Exotic_LastTrain | 599 | Last Train | Exotic gadget, yours for good. Whistle for a toy train, then jump on its roof. It can come up in your casual rolls; the Shop shows the chance. Never in ranked. |
| Exotic_PocketMoon | 399 | Pocket Moon | Exotic gadget, yours for good. Low gravity for everyone: leap over walls and shoot to fly. It can come up in your casual rolls; the Shop shows the chance. Never in ranked. |
