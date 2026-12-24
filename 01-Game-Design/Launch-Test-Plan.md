# Launch test plan and release checklist
#launch

Answers [[Roadmap]] → Launch checks, "Write one launch test plan and release checklist". Written 2026-12-19 by Claude (Jaketa12) against main 1d07ccf ([PR 181](https://github.com/Jaketa12/duel-game/pull/181)). Every switch and setting in Part 2 was read from the code on main. Where the vault says something else, the code wins and the line says so.

- **Part 1** lists what still has to be tested before launch, from [[Handoff]], [[Tasks]], [[Roadmap]], [[Fix-PRs-2026-12-16]], [[Erasure-Runbook]] and the PR bodies.
- **Part 2** is the release checklist, from main to a published Randomized Duels.
- **Part 3** is the open questions that block the release.

## Part 1: Test plan

### How to read it
- **Where:**
  - *Studio solo* and *Studio 2P* (Test → 2 Players, with the network simulator where it says lag) run in your own test place, sap-test or CAF-TEST. Never in Randomized Duels (CLAUDE.md).
  - *Published* means any published place: Untitled Experience (cafinnell's, universe 10781590445) or Jaketa12's published test copy (place 96150330123006). **Randomized Duels** means only that one will do.
  - **Published only** marks a test Studio can't stand in for: teleports, real purchases, live DataStores, real accounts, real devices.
- **Who:** cafinnell runs the live and two-person tests; Jaketa12 makes the look and feel calls ([[Roadmap]] → Who does what). "Both" means two real people or accounts.
- Claude can't use a real phone, a real controller (the Studio MCP's gamepad keys arrive as keyboard, [PR 85](https://github.com/Jaketa12/duel-game/pull/85)) or two real accounts. Those need a person.
- Before a Studio 2P test, unplug any gamepad: a held stick or trigger drives every test client (Handoff 2026-12-15/16).
- Keep Studio's window in front for anything about feel or timing. In the background it drops to 15 fps (Handoff 2026-12-09).
- A fail gets a small PR from main, as usual.

### Matches and rounds
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| M1 | Play main as merged. Nobody has played it since the 13 PRs and PR 180 (fcc16a8); 1d07ccf only adds CI. Above all: sprint and slide shots and throws (170, 179), aimed and scoped shots (124), shots at a launched player (173), a gadget hold while scoped (175), a token reroll (164), the one-handed pistols (163), the booth guns (180) | Each does what its PR's test list says. No new Output errors | Studio 2P, with lag | cafinnell | 2 clients | [[Tasks]] → Up next 1 |
| M2 | Rounds with two players: Play again from both sides, the bystander sweep at match start, late bodies, forfeit pay | Both requeue in the same mode; a lobby player in the arena is sent out; pay follows [[Rounds]] | Studio 2P | cafinnell | 2 clients | **Passed 2026-12-21** (three clients in CAF-TEST, every open PR merged): bystander out in 0.26 s, both requeued in 5.7 s, no late bodies, win 116 coins, forfeit win after 1 round 44, 0 errors. Not two real people |
| M3 | 3v3 and 4v4 with players and bots, casual and ranked | Teams fill; bots only in casual; both teams on the end screen | Studio, 3+ clients | cafinnell | 3+ clients | Handoff 2026-12-15 "Not tested"; [PR 137](https://github.com/Jaketa12/duel-game/pull/137) |
| M4 | An update's shutdown during a match | Both are paid like a crash (rounds and kills so far), no Elo change | **Published only** | both | 2 accounts, a publish mid-match | [PR 123](https://github.com/Jaketa12/duel-game/pull/123) |

### Weapons and netcode
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| W1 | How far behind the server a client draws another player: measured in Studio and fixed, players have their own delay (`PlayerInterpDelay` 0.04 s). Left: check `PlayerInterpDelay` on a live server between two homes | It holds there, and RewindSlack is checked again | **Published only** | cafinnell | 2 accounts | [[Tasks]] → Up next "Lag rewind goes back too far"; [PR 187](https://github.com/Jaketa12/duel-game/pull/187) |
| W2 | `Weapons/Shots` at real ping: RewindSlack 0.065, OriginSlack 0.75, OriginCatchUp 0.3, RewindMax 0.3 (covers about 220 ms between players, about 95 ms against bots) | Honest hits land on moving players; no honest shot is refused | **Published only** | both | 2 accounts, ideally far apart | [[Roadmap]] → Launch checks; [[Sniper-Plan]] Q6 |
| W3 | Shoot a player in the middle of an Impulse launch | Hits count; the launched player is rewound | Studio 2P | cafinnell | 2 clients | **Passed 2026-12-21** (CAF-TEST, 6 ms): 42 of 42 aimed shots hit a player launched 12 studs up |
| W4 | PR 124's countdown scope and cheat variants | As its PR lists | Studio solo | cafinnell | — | **Passed 2026-12-21** (CAF-TEST): nothing works while frozen; scoping without waiting, or firing 0.05 s after, is never spread-free; sprinting scoped for 1 s isn't either. Left: a teleport as it scopes still gets through (needs `ENFORCE`) |
| W5 | What the other player sees of a sniper: the tracer from the rifle, the shot sound, the glint at any facing past 40 studs; a hit on a sliding victim's chest box; scoping mid-air | As [[Sniper-Plan]] → As built | Studio 2P | either | 2 clients | [[Tasks]] → Up next, Sniper follow-ups; [PR 176](https://github.com/Jaketa12/duel-game/pull/176) |
| W6 | Drafts 167 (watch a no-scope tracer) and 168 (listen to a bot sliding close by) | Marked ready or closed | Studio solo | cafinnell | — | [[Tasks]] → Up next 4 |
| W7 | Skins in a match: the look, first person, bursts, gadgets, Loadout cards, two players | A skin shows only while held; a burst keeps the base size | Studio 2P | Jaketa12 | 2 clients | [[Tasks]] (PR 126 line) |
| W8 | Listen to every sound: the gun stand-ins, being hurt (`ouch.ogg`), movement, round cues | Sound-Plan Q1-Q8 answered; wrong picks swapped | Studio solo | Jaketa12 | — | [[Roadmap]] → Biggest blockers 5; [[Sound-Plan]] |
| W9 | Wraps in the live game | No wrap shows as a flat colour (Studio logged TexturePack upload 429s) | **Randomized Duels** | either | — | [[Tasks]] (PR 125 line); [[Launch-List]] (about 700 bakes) |

### Movement and anti-cheat
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| A1 | Only if `ENFORCE` goes on: honest play at real ping, then a teleport. Set it to true in the test build first: while it's false the checks don't run and Studio prints no strikes ([PR 214](https://github.com/Jaketa12/duel-game/pull/214)) | Honest play is never put back (Jaketa12: "I keep teleporting back"); a teleport is put back; 10 put-backs in 60 s kick | Studio 2P with lag; the kick is **Published only** (`KickInStudio = false`) | cafinnell | 2 accounts | [PR 133](https://github.com/Jaketa12/duel-game/pull/133), [PR 81](https://github.com/Jaketa12/duel-game/pull/81), [PR 122](https://github.com/Jaketa12/duel-game/pull/122) |
| A2 | PR 171's live parts: the `AntiCheat` custom event, the `AntiCheatFlags` record and the `AntiCheatTotals` total | After a check trips, its count shows on the dashboard (read Sum, not Count), and the record can be looked up and erased | **Published only** | cafinnell | — | [PR 171](https://github.com/Jaketa12/duel-game/pull/171); [[Tasks]] Done |
| A3 | Movement at 60 fps: the Test Track's 12 gap, and Relay's late plinth-edge jump and straight-on mantle | Both behave as at design | Studio solo | cafinnell | — | [[Tasks]] → Up next; [[Relay]] |
| A4 | The R15 slide, vault and mantle poses from a second player | They look right, and the head stays upright over the root | Studio 2P | cafinnell | 2 clients | [[Tasks]] → Up next; [PR 169](https://github.com/Jaketa12/duel-game/pull/169) |

### Purchases and receipts
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| P1 | Buy each of the 7 products once: 4 coin packs, Token1, Token5, CrateSkins | Roblox's price shows; each grants once; coins, tokens or a skin arrive | **Published only** (Randomized Duels: the test place has no ids) | cafinnell | 2,179 Robux at list price | [[Roadmap]] → Launch checks; [PR 129](https://github.com/Jaketa12/duel-game/pull/129) |
| P2 | A re-fired receipt, and a buy while data loads | The re-fired receipt grants nothing more; the early buy is granted once, after data loads | **Published only** | cafinnell | Robux | [[Roadmap]] → Launch checks; [PR 75](https://github.com/Jaketa12/duel-game/pull/75) |
| P3 | A second account, and a restricted one | A buy lands on its own account only. The restricted account sees no tokens or crates and is offered VIP Lite; win drops still come | **Published only** | both | a 2nd account; a restricted account | [[Roadmap]] → Launch checks; [PR 31](https://github.com/Jaketa12/duel-game/pull/31); [[Launch-List]] → Win drops |
| P4 | Once their ids exist: SeasonPass1 (499), Vip (399), VipLite (249), VipUpgrade (149) | The paid track unlocks once; VIP pays +25% coins and XP and one more free reroll a match; Lite has no reroll | **Published only** | cafinnell | Robux | [PR 148](https://github.com/Jaketa12/duel-game/pull/148), [PR 152](https://github.com/Jaketa12/duel-game/pull/152) |
| P5 | A token reroll with VIP, and on a gamepad | In ranked, VIP's reroll and tokens share the 1 paid reroll a round | Studio solo (`TestVip` = Vip) | cafinnell | a controller | [PR 164](https://github.com/Jaketa12/duel-game/pull/164) |

### Saving and data
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| D1 | Many players in a server when it shuts down; retry loops | Every player's data saves | **Published only** | both | several accounts | [[Roadmap]] → Live game "Test data saving under live conditions" |
| D2 | The session lock between servers: rejoin into another server, and quickly into the same one | Data loads after the old server lets go; nothing rolls back | **Published only** | cafinnell | 1 account | Handoff 2026-12-05 (PR 19 "Not tested") |
| D3 | The leave save: PR 171 counts a lost reply as saved | Nothing lost or doubled | **Published only** | cafinnell | — | [PR 171](https://github.com/Jaketa12/duel-game/pull/171) |
| D4 | The ranked boards with real saved rankings | RANKING and the Skydeck wall show players after their ranked matches | **Published only** | both | 2 accounts | [PR 103](https://github.com/Jaketa12/duel-game/pull/103), [PR 149](https://github.com/Jaketa12/duel-game/pull/149) |
| D5 | The erasure runbook on a test account, from a live server with `Kick = true` | `preview` afterwards finds nothing in any store it lists | **Published only** | cafinnell | a test account | [PR 36](https://github.com/Jaketa12/duel-game/pull/36); [[Erasure-Runbook]] |

### Match servers and teleports
All of these need `MatchServers.Enabled = true` in a test build. Teleports don't run in Studio ([PR 102](https://github.com/Jaketa12/duel-game/pull/102)).

| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| S1 | Two players queue 1v1 in two different lobby servers | Both reach one match server, play, and go back to a lobby | **Published only** | both | 2 accounts | [PR 102](https://github.com/Jaketa12/duel-game/pull/102) |
| S2 | Two in one lobby; and one who never arrives | The pair goes to a match server; a no-show's opponent goes back after 60 s (`JoinTime`) | **Published only** | both | 2 accounts | `Rounds/MatchServers` |
| S3 | Play again across servers, and coins, XP and Elo after the trip back | Requeued on arrival; the match's pay is there | **Published only** | both | 2 accounts | [[Roadmap]] → Modes and matchmaking; D2 |
| S4 | Team modes and private servers with it on | Teams pair only within one lobby (known); a private server runs its own matches and refuses ranked | **Published only** | both | 2+ accounts | [[Roadmap]]; `MatchServers.Role` |
| S5 | Known gaps to accept or fix: the rank-up window doesn't show after a match server ([PR 153](https://github.com/Jaketa12/duel-game/pull/153)); a console player with cross-play off can't meet one with it on | Jaketa12 accepts or asks for a fix | — | Jaketa12 | — | Handoff 2026-12-14; `MatchServers` header |

### Friends, INVITE and JOIN
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| F1 | INVITE from the FRIENDS panel | Roblox's invite opens and the friend lands in your server | **Published only** (Studio says "Try invites in the published game") | both | 2 accounts that are Roblox friends | [PR 144](https://github.com/Jaketa12/duel-game/pull/144) |
| F2 | JOIN a friend's server | You land in their server. JOIN waits 6 s before it can be pressed again. From a match or the queue, it's refused | **Published only** | both | same | [PR 144](https://github.com/Jaketa12/duel-game/pull/144), [PR 151](https://github.com/Jaketa12/duel-game/pull/151) |
| F3 | Friends on the same mode pad | They land on one team | **Published only** (test accounts aren't friends) | both | same | [PR 137](https://github.com/Jaketa12/duel-game/pull/137) |
| F4 | Chat tags between two real accounts | [Lv N], the rank and [VIP] show before names | **Published only** (Roblox blocks chat between test accounts) | both | 2 real accounts | [PR 150](https://github.com/Jaketa12/duel-game/pull/150) |

### Phones
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| PH1 | Every screen on a real phone: lobby, menus, roll, match HUD, end screen | Readable and tappable. Known: `RoundHud` scales to 0.5, so its 48 px buttons are under the 80 px rule; sliders use desktop sizes | Published | cafinnell | a phone | [[Roadmap]] → Phone and controller; [[Tasks]] → Up next (HUD on a real phone) |
| PH2 | Touch controls: two thumbs at once, the stick feel (`STICK_RADIUS`), Jump and Slide at the right edge | Moving, looking and shooting together work | Published | cafinnell | a phone | [PR 57](https://github.com/Jaketa12/duel-game/pull/57), [PR 159](https://github.com/Jaketa12/duel-game/pull/159) |
| PH3 | CANCEL QUEUE by tap with a weapon out on a mat (fails on main) | Draft PR 166 fixes it; then ready or closed | Published, PR 166's build | cafinnell | a phone | [PR 166](https://github.com/Jaketa12/duel-game/pull/166) |
| PH4 | Aim assist and auto-shoot by touch: dragging away from the pull, auto-shoot near other lobby players, the touch look speed | The pull lets go when dragged; no shots at lobby players | Published | cafinnell | a phone | [PR 62](https://github.com/Jaketa12/duel-game/pull/62), [PR 64](https://github.com/Jaketa12/duel-game/pull/64), [PR 145](https://github.com/Jaketa12/duel-game/pull/145) |
| PH5 | Small screens: match history text (about 7 px at 667x375), the rank chip with "PLATINUM III" | Jaketa12 accepts them or asks for a fix | Published | Jaketa12 | a small phone | [PR 154](https://github.com/Jaketa12/duel-game/pull/154); [[Tasks]] → Up next |

### Controllers
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| C1 | The whole game on a real controller: lobby, menus, roll, match, end screen | Everything is reachable. Known: no Select or Start binding reaches the lobby HUD | Studio solo | cafinnell | a controller | [[Roadmap]] → Phone and controller |
| C2 | Aim assist (PR 85's M1) and the controller look speed | The pull starts when `PreferredInput` is Gamepad; the slider changes stick speed | Studio solo | cafinnell | a controller | [PR 85](https://github.com/Jaketa12/duel-game/pull/85), [PR 145](https://github.com/Jaketa12/duel-game/pull/145) |
| C3 | The streak pop-up, and the D-pad during a Settings tab fade | CLAIM is selected on the first press; the fade doesn't lose the selection | Studio solo | cafinnell | a controller | [PR 151](https://github.com/Jaketa12/duel-game/pull/151); Handoff 2026-12-07 (PR 32) |
| C4 | A console. Consoles are a launch platform ([[Decisions]] 2026-12-08, answer 3); no console test is in the vault | It joins, plays and buys | **Published only** | either | a console | — |

### Performance
No frame-rate target is in the vault.

| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| PF1 | A full lobby (about 30) and a Relay match on a weak phone and a low-end PC | Playable; note the frame rate | Published | cafinnell | a weak phone, a low-end PC, many accounts | [[Roadmap]] → Launch checks |
| PF2 | Many wrapped and skinned weapons in one view; the tint's two extra layers on skins | No hitch on a weak phone | Published | cafinnell | a weak phone | [PR 160](https://github.com/Jaketa12/duel-game/pull/160); [PR 155](https://github.com/Jaketa12/duel-game/pull/155) (never preload the about 2,800 wrap pictures) |
| PF3 | Shadows and network load in a full 4v4 | Playable with shadows on, and better with them off in Settings → Video | Published | cafinnell | 8 players or bots | [[Roadmap]] → Launch checks |

### Menus
| # | Test | Pass when | Where | Who | Needs | From |
|---|---|---|---|---|---|---|
| U1 | Click through every screen on main: lobby HUD, Play panel, Shop tabs, Loadout, Drops, Settings (with CODES), Profile, What's New, Friends, the roll window, the end screen and its RETURN TO LOBBY | Each opens and closes with no Output errors | Studio solo | Jaketa12 | — | [[Tasks]] (PR 132 line); Handoff 2026-12-11 (PR 112) |
| U2 | The real UI art and the Sarpanch and Titillium Web weights | Sizes, tints and weights match Figma | Studio solo | Jaketa12 | — | [[Roadmap]] → Launch checks; [[UI-Plan]] |
| U3 | Pictures from the Legionary Studio group: the scope overlay, countdown sprites and most menu art | They load (in sap-test they fail "not authorized") | **Randomized Duels** | either | — | Handoff 2026-12-14 night |

## Part 2: Release checklist
In order. Values checked on main 1d07ccf on 2026-12-19.

### 1. Pick the build
- [ ] The release is main at the time. Today that's 1d07ccf (PR 181): fcc16a8's game code plus the CI workflow.
- [ ] CI is green on it: the Rojo build and `--!strict` (`.github/workflows/check.yml`).
- [ ] M1 passed on it.
- [ ] Drafts decided, merged or left out: 166 (PH3), 167 and 168 (W6), 177 (W1), 178 (two maps, not in the rotation).
- [ ] Every Part 1 test that isn't **Published only** has passed, or its fail is accepted.

### 2. Release-day code changes (one PR from main, merged before the sync)
- [ ] `src/shared/Shop/SeasonPass.luau`: `Start` is 2026-12-15 UTC and `End` 56 days later (2027-02-09 00:00 UTC). Move `Start` to the publish day (Handoff 2026-12-15).
- [ ] `src/shared/Config/PatchNotes.luau`: set the publish day on the newest entry (version 4, "BIG MAPS", on 2026-12-24; the list shows the newest first), and decide whether the older ones stay for launch ([PR 157](https://github.com/Jaketa12/duel-game/pull/157)).
- [ ] `src/shared/Shop/Products.luau`, Randomized Duels (GameId 10779920183): 7 ids are set, `CrateSkins` included (3745068126). `SeasonPass1`, `Vip`, `VipLite` and `VipUpgrade` are 0, so they say NOT ON SALE. Paste their ids once they're made (step 4), or launch without them. Set VipUpgrade and Vip to Unlisted when you make them. Since [PR 185](https://github.com/Jaketa12/duel-game/pull/185) the 18 skin products (`Skin_<Weapon>_<Name>`) are 0 too, so the Shop's SKINS row shows 18 NOT ON SALE cards until cafinnell makes them. The [[Tasks]] line on PR 76 still says `CrateSkins` is 0; PR 129 filled it.
- [ ] `src/shared/Config/Rounds.luau`: `MatchServers.Enabled = false`, so each server runs one match. Turn it on only after S1-S4 pass.
- [ ] `src/server/Movement/MovementGuard.luau`: `ENFORCE = false`, "off until the game is done" ([PR 133](https://github.com/Jaketa12/duel-game/pull/133)). Jaketa12 decides (Part 3). If it goes on, run A1 first. While it's off, its checks don't run ([PR 214](https://github.com/Jaketa12/duel-game/pull/214)): nobody is put back or kicked, whatever `Config/Movement` → `Kick = true` says, and no strikes are printed.
- [ ] Left as they are unless someone asks: both crates `OnSale = true` (`Shop/Crates`); promo code `LAUNCH` = 500 coins, no expiry (`server/Data/Codes`, Claude's pick); phone and controller aim assist on (Jaketa12, PR 138).
- [ ] Merge it. That commit is the release; write it in [[Handoff]].

### 3. Studio-only switches (nothing to change)
Each is read only when `RunService:IsStudio()`, so live servers ignore it. Of `ServerStorage` only `Maps` is synced, so an attribute is only there if someone set it by hand. Check none is set in Randomized Duels, so a Studio session there acts like live:
- [ ] `ServerStorage` attributes `TestBot` (`Rounds/Bot`), `TestMap` (`Rounds/Arena`: always this map) and `TestVip` (`Data/Vip`).
- [ ] Module attributes `TestFailChecks` (`Data/Policy`), `TestFailLoads` and `TestFailSwaps` (`Characters/CharacterSpawner`), and `TestId_<Key>` (`Shop/Products`).
- [ ] Data: live servers use DataStore `PlayerData`, and Studio uses `PlayerData_Studio` (`Config/Data`), so Studio tests never touch live players.

### 4. Products and group uploads (cafinnell)
- [ ] Every asset goes to Soft Sky Studio (group 878818473), through Studio's Importer with Creator = Soft Sky Studio ([[Decisions]] 2026-12-07).
- [ ] If they sell at launch: the season pass product (499) and the three passes, VIP 399, VIP Lite 249 and the upgrade 149 (list prices in `Shop/Products`). Ids go in at step 2.
- [ ] Optional: the R15 slide, vault and mantle clips in `ServerStorage.RBX_ASSISTANT_ANIMGEN`. Trim them, publish them to the group (a member with animation permission), and put the ids in `Config/Movement` → `Animations`. All three are "" today, so others see the code poses.
- [ ] The gadget models' SurfaceAppearance maps logged "forbidden access" in CAF-TEST, an asset permission (Handoff 2026-12-12). Check they load in Randomized Duels. Same for U3, right after the sync in step 5: press Play there and Output must say `[Preload] ScopeOverlay.IsLoaded true` with no "not authorized". If it fails, a scoped sniper has no aim point: someone with rights to those pictures in Legionary Studio gives Randomized Duels permission (Creator Dashboard → Configurations → Permissions; it can't be undone), or we upload our own scope picture to Soft Sky Studio. The scope blocks launch, menu art doesn't. Look at the phone's seven button pictures too: a failed one is an invisible button.

### 5. Sync main into Team Create with Rojo
Randomized Duels' scripts are older than main, and they only change through this sync. The care points, from [[Handoff]]:
- [ ] One person syncs, from a clean checkout of the release commit. Update main before switching (`git fetch origin main:main`), or stop `rojo serve` while switching. Rojo 7.7.1 crashed when files changed or a synced folder was deleted under it (2026-12-03, 2026-12-08).
- [ ] Rojo makes `ReplicatedStorage`, `ServerScriptService` and `StarterPlayer.StarterPlayerScripts` match `src/`, and deletes what isn't in `src/` there (2026-12-01, 2026-12-02). On 2026-12-11 all 98 scripts in Randomized Duels were older copies from git, so nothing would be lost then. Check again for anything made there by hand since.
- [ ] After Connect, look for duplicate scripts or folders (seen in sap-test after branch switches, 2026-12-02 and 2026-12-03). If there are any, Disconnect and Connect again.
- [ ] Project-file properties apply only on a (re)connect (2026-11-30): `Players.CharacterAutoLoads` false. A sync can't set `Workspace.RejectCharacterDeletions` or the lighting technology (step 6). The project also has `Workspace.Baseplate` (512 x 20 x 512, top at y 0); the maps are placed clear of it.
- [ ] Never edit synced scripts in Studio: Rojo overwrites them.
- [ ] Skydeck goes in by hand, always, even if it looks right: delete `Workspace.Skydeck`, then Insert from File `assets/maps/Skydeck.rbxm` from the release commit. Insert from File moves it, so check its spot after: `Skydeck.SpawnPlaza` at 18.5, 120.05, -869. Relay: with [422](https://github.com/Jaketa12/duel-game/pull/422) in the release it syncs like the other maps and the server drops the small one, so deleting `Workspace.Relay` only tidies up. Without 422, replace it by hand too (`Relay.SpawnRed` at 0, 1.5, -448; the parts' names are the same in the old and new small Relay, so names don't prove the swap).
- [ ] Every other map syncs by itself to `ServerStorage.Maps` (`assets/maps/pool`). Never insert one by hand: the server warns and removes the copy at each start.

### 6. By hand in Randomized Duels (cafinnell)
- [ ] `Workspace.PlayerCharacterDestroyBehavior` = Enabled ([PR 82](https://github.com/Jaketa12/duel-game/pull/82)). `default.project.json` lists it, but the vault says Rojo can't set it: check it in Properties.
- [ ] `Workspace` streaming, all five by hand, because Rojo's live sync skips most of them without a warning: `StreamingEnabled` on, `StreamingMinRadius` 256, `StreamingTargetRadius` 900, `StreamOutBehavior` Opportunistic, `StreamingIntegrityMode` PauseOutsideLoadedArea (`assets/maps/pool/README.md`).
- [ ] `Workspace.RejectCharacterDeletions` = Enabled ([[Notes-for-Jake]] → Setup).
- [ ] No enabled SpawnLocation outside `Workspace.Skydeck`. The server turns strays off at start, but warns "disable them in the place too" (`CharacterSpawner`).
- [ ] `TextChatService.PlatformIntegratedChat` off, or the chat tags never show ([PR 150](https://github.com/Jaketa12/duel-game/pull/150)). Roblox requires it from May 2027.
- [ ] Game Settings → Security → Enable Studio Access to API Services, for running the erasure script from Studio ([[Erasure-Runbook]] step 2).
- [ ] [[Roadmap]] → Live game still lists Relay Open 2 as left (Relay's spot, and a lobby walkway ending at |z| ≥ 58).
- [ ] Save, so Team Create keeps it.

### 7. Creator Dashboard (cafinnell, with Jaketa12's text and art)
- [ ] **Who can play.** A new game opens only to age-checked players 16 and over (and Trusted Friends). For that the group owner must be age-checked. For under-16s the owner also needs government ID (a face check if under 18), 2-step verification, and either 2 months of Roblox Plus or Premium or a refundable 1,000 Robux; the game needs the whole questionnaire filled in with a rating of Moderate or lower, then 100 plays by highly engaged 16+ players within 60 days. A refundable 50,000 Robux review skips those plays. From Roblox's docs, 2026-12-22 ("Publish games and places", "Roblox Kids and Select"); Publish settings → Manage Audience shows what is met.
- [ ] Max Players: a lobby server holds about 30 ([[Decisions]] 2026-12-08, answer 1). That was decided with match servers; while they're off, one server runs one match at a time (question 9 in [[Handoff]]). The vault doesn't record it as set. Match servers are reserved servers of the same place.
- [ ] The maturity questionnaire declares paid random items: `Token1`, `Token5` and `CrateSkins` are `Random` in `Shop/Products`. The vault doesn't say it's done. Fill in the whole questionnaire: the one question asked at publish doesn't cover it.
- [ ] The experience page: name, logo, icon, thumbnails, description, and devices PC, phones and consoles ([[Decisions]] 2026-12-08, answer 3). None of it exists yet ([[Roadmap]] → Launch checks).
- [ ] "Protect your revenue" says "does not allow trading or gifting" (Handoff 2026-12-13). Still true.
- [ ] Right to erasure: someone reads the group owner's Roblox messages (Part 3). If the RTBF templates are set up, the runbook's two (`PlayerData`, `PlayerData_Studio`) miss the `Leaderboard_<mode>` boards, `AntiCheatFlags` and `AntiCheatTotals`. `Data/Erasure` deletes all of them, so the script is the full answer. The runbook's "Nothing else is saved per player" is out of date.

### 8. Publish
- [ ] Publish Randomized Duels from Studio (File → Publish to Roblox). If it asks who can play, choose **Playtest**, not Public, and check Publish settings → Manage Audience afterwards: the smoke test comes first. Who publishes, a staging place and version numbers aren't in the vault (Part 3).

### 9. Smoke test, right after publishing
In the published Randomized Duels, two accounts, F9 open on server and client:
- [ ] Join: no new script errors. Known from Studio: every Play logs `rbxassetid://203785492` "Asset type does not match" (source unknown, [[Roadmap]] → Built).
- [ ] The HUD shows your coins and level, not dashes. Leave and rejoin: they're kept.
- [ ] You spawn on Skydeck, never at the origin. No "Turned off N SpawnLocation(s)" warning.
- [ ] The scope overlay, countdown sprites, menu art and gadget models load (U3). No wrap is a flat colour (W9).
- [ ] Casual 1v1 alone: a bot joins after 10 s (`BotFillAfter`), and the match ends and pays.
- [ ] Both accounts: a casual 1v1 together, then Play again from both sides. Then INVITE and JOIN (F1, F2).
- [ ] Shop: the 7 products show Roblox's price; the season pass and VIP say NOT ON SALE unless made. Buy one Token1 (15 Robux): granted once.
- [ ] What's New shows the publish day; the season pass shows Season 1 with the new dates.
- [ ] Nobody is put back while `ENFORCE` is off.
- [ ] Creator Dashboard: nothing new in the Error Report from these servers.
- [ ] Then the rest of the **Published only** tests: M4, W1, W2, W9, A2, P1-P4, D1-D5, F1-F4, C4.

### 9b. Open it to players
- [ ] Smoke test and first purchases passed. `CrateSkins`, `Token1` and `Token5` are set to Unlisted.
- [ ] Publish settings → Manage Audience: Public, with Friends off (on lets only friends in).
- [ ] Private servers: on or off (Part 3); Roblox allows them only once the game is public. The code refuses ranked there and runs their matches locally.

### 10. After launch
- [ ] Turn match servers on in a new release once S1-S4 pass.
- [ ] Watch the Error Report and the `AntiCheat` event. Erasure requests have a 30-day deadline ([[Erasure-Runbook]]).
- [ ] Publish Season 2 on its start day. Once that version is live, Season 1's unclaimed rewards can't be claimed ([PR 152](https://github.com/Jaketa12/duel-game/pull/152)).

## Part 3: Open questions that block the release
1. **Who publishes, and how?** One publisher or both, a staging place, version numbers. Not in the vault. cafinnell decides ([[Roadmap]] → Launch checks gives cafinnell the release process).
2. **What goes out first?** Relay as the only arena, or the about 10 maps decided for launch ([[Decisions]] 2026-12-08, answer 2); and launch with match servers off if S1-S4 fail, or wait. Not in the vault. Jaketa12, with cafinnell for maps.
3. **`ENFORCE` at launch?** It's off "until the game is done" ([PR 133](https://github.com/Jaketa12/duel-game/pull/133)). Jaketa12.
4. **VIP and the season pass at launch, or NOT ON SALE?** The prices are set; the products and passes aren't made. Jaketa12 decides, cafinnell makes them.
5. **The game's name and logo.** "DUEL//GAME" is a working title ([[UI-Plan]]); the place is Randomized Duels. Blocks the experience page. Jaketa12.
6. **Who reads the Soft Sky Studio owner's Roblox messages** for erasure requests, and whether to set up RTBF templates too ([[Decisions]] 2026-12-07: not decided). Jaketa12 and cafinnell.
7. **Private servers at launch, and their price** (Economy Q16). Jaketa12.
8. **Launch to 16 and over first, or pay for the fast review** (50,000 Robux, refundable) so under-16s can play from day one? See step 7. Jaketa12 and cafinnell.

Tags: #launch #testing #release
Related: [[Roadmap]], [[Tasks]], [[Handoff]], [[Decisions]], [[Erasure-Runbook]], [[Fix-PRs-2026-12-16]], [[Launch-List]]
