# UI Import Plan

**Status (2026-12-08): waiting for Jaketa12's approval. Nothing is built yet.** Phase 3 (rebuilding our screens) starts only after a yes, and only after the three questions below are answered.

Jaketa12 copied the UI from their old FPS game into sap-test and wants it to replace the Figma designs ([[Decisions]] 2026-12-08).
- **Backup:** branch `jake/ui-import`, `assets/ui-import/`. One `.rbxm` per ScreenGui, 26 in all, 19,618 instances, exported from sap-test's StarterGui. Nothing was deleted or saved in Studio.
- **Screenshots:** `04-UI/Old-UI/`, 63 in all.
  - `<ScreenGui>.jpg` is each ScreenGui as saved.
  - `MENU__<Window>.jpg` is one MENU window shown alone.
  - `HUD__<part>.jpg` is one HUD part.
  - `__all` means every child element was turned on to show the whole layout.
  - Most frames start hidden because the old game's scripts showed them at runtime. A few screens look empty for that reason: MESSAGEUI, SlideUI, UI, FloatingIndicators.

## Questions before phase 3

1. **Do you have the rights to this UI's art?**
   - Of its 258 images, 193 belong to the **Legionary Studio** group. The rest belong to kenami (29), kokoacatt (12), Hexadecagons (8), twqox (3), Latte Softworks (2), Builderloid (4), four others and 3 that couldn't be looked up. None belong to Soft Sky Studio.
   - Text also uses a custom font, `rbxassetid://12187376174`.
   - Phase 3 re-uploads the images to Soft Sky Studio and copies the look. That's only OK if you made it or the owners agreed. If not, we keep the layouts and redraw the art.
2. **What replaces the old branding?**
   - The UI says **KILLSTREAK** (the logo, the Community window, the tutorial) and **WAR CORP** (the tutorial screens, the Investor Report).
   - All of that goes. Phase 3 needs our game's name and a logo to put in its place.
3. **Is the Codex redesign replaced by this?** There is a separate redesign from 2026-12-07 outside the repo:
   - `C:\Users\keife\.codex\visualizations\2026\12\08\01a25360-…\studio-ui\`
   - It contains `Randomized-Duels-UI-Redesign.rbxl` and screenshots of the combat HUD, the shop and the lobby.
   - That's also where `sap-test-UI-backup.rbxl` came from.

## How phase 3 is built

- **Rebuilt in code** in `src/client/UI`, like today: `--!strict` and synced by Rojo. The old instances are a reference only, and none of the old game's LocalScripts are reused.
- **Theme gets the old look** in place of the Figma tokens:
  - **Fonts:** Oswald (titles and buttons), Titillium Web (labels), Source Sans Pro (body).
  - **Panels:** dark navy, `#101119` and `#12141E`, with a 1-2 px stroke (`#181C26` or black). Accents are blue `#4D99DC`, green `#66B877` and gold, plus the old UI's hazard stripes and scanline overlay.
  - **Text** is white on dark.
  - **Kept as today:** the components (Button, Panel, Header, ItemCard, Hotbar…) keep their APIs, so the screens change look without changing logic.
- **Kept working:**
  - real saved data: `Coins`, `Level`, `Xp`, `Elo_<mode>`, `OwnedSkins`, `Equipped_<slot>`, and `DataRemotes.EquipSkin`;
  - rewards and the weapon roll;
  - settings and their effects (PR 35), and reduced motion (PR 32);
  - restricted-item hiding (`Data/Policy.hidden()` / `onChanged()`);
  - the Router's overlay lock;
  - phone layouts and controller selection.
- **Phones:** the old UI is desktop-first. It has 136 `UIAspectRatioConstraint`s and 1,424 of its 1,793 texts are `TextScaled`. Every screen gets a phone check, like the Figma P-frames had.
- **Images:**
  - Only the images the kept screens use are re-uploaded, to Soft Sky Studio (878818473).
  - Jaketa12 does this in Studio's Importer with Creator = Soft Sky Studio. The MCP can't upload to the group ([[Decisions]] 2026-12-07).
- **One PR per area,** all stacked on the Theme PR. Each is play-tested in sap-test, then marked READY TO MERGE:
  1. `jake/ui-theme`: Theme and the shared components
  2. `jake/ui-lobby`: lobby HUD, Play panel, daily tasks, What's New, queue banner
  3. `jake/ui-match`: match HUD, hotbar, kill feed, intro and countdown, roll panel, out-of-arena warning
  4. `jake/ui-end`: round banner and end screen
  5. `jake/ui-shop`: Shop
  6. `jake/ui-loadout`: Loadout
  7. `jake/ui-settings`: Settings

## Our screens and where their look comes from

**Use** = take the old layout and look as they are, with our data. **Adapt** = take the look and change the layout or content to fit our game. **Drop** = not used.

| Our screen (today's code) | Old UI source (screenshot) | Verdict | Notes |
|---|---|---|---|
| **Lobby HUD** (`Screens/LobbyHud`, `PlayPanel`) | `MENU.Window_Play` (MENU.jpg), `1v1Menu` (1v1Menu.jpg), `MENU.Window_Mode` | Adapt | Top bar: level, XP bar and rating, as Window_Play has it. Currency pills top right. 1v1Menu's bottom bar (PRACTICE / QUEUE / MODES) replaces the PLAY chip. Window_Mode's big mode cards become the Play panel. The right-hand promo cards become What's New. |
| **Match HUD** (`Screens/MatchHud`, `Rounds/RoundHud`) | `HUD` (HUD.jpg, HUD__main__all.jpg), `1v1Rating`, `Intro` | Adapt | The old HUD has no HP or score bar template; the old game built those at runtime. Restyle our score bar, HP and timer in the old look. 1v1Rating's LOSE −RP / +RP WIN bar shows the Elo at stake in Ranked. Intro's "WAITING FOR OPPONENT…" plus timer is our lobby banner and pre-round wait. |
| **Kill feed** (in `MatchHud`) | `HUD.main.right.Window_Activity` (empty template), `DeathScreen` killer card | Adapt | Rows in the old style, in today's place. DeathScreen's "Killed by" card goes on our ROUND LOST banner. |
| **Roll panel** (in `RoundHud`, `Weapons/Roll`) | `MENU.Window_Case` (MENU__Window_Case__all.jpg), `1v1LoadoutSwap`, Intro's "CHANGE WEAPONS [T]" | Adapt | The case reel ("OPENING CASE…", a centre marker, SKIP) shows the random weapon roll. LoadoutSwap and the T prompt aren't needed: rolls aren't picked. |
| **Shop** (`Screens/Shop`) | `MENU.Window_Shop`, `Window_Inspect`, `Window_ItemInspect`, `Window_NewItem`, `Window_Chance`, `Window_Prompt` | Adapt | Featured item on top, card grid below. Inspect has the buy button with price. NewItem is the "you got" card. Chance is the odds list, needed for paid random items. Prompt is the purchase confirm. All of them keep restricted-item hiding. |
| **Loadout** (`Screens/Loadout`) | `DontDelete.Window_Loadout_Preview` (DontDelete.jpg), `MENU.Window_Loadout` | Adapt | A weapon grid by category over a slot bar. Our slots replace theirs: two guns and the knife. KILLSTREAK and GLOVE go. Window_Loadout's big weapon name and stats panel shows the equipped skin. Mastery is dropped. |
| **Settings** (`Screens/Settings`) | `MENU.Window_Settings` (MENU__Window_Settings__all.jpg) | Adapt | The old game built its rows at runtime. Take the tab rail, header image and Reset button; keep our rows and SettingsStore. |
| **End screen** (in `RoundHud`) | `PostmatchEnd` (PostmatchEnd.jpg), `1v1End`, `MENU.Window_Completed` | Use | PostmatchEnd's score table, reward tiles (XP, coins…), eliminations and weapon XP rows hold our final score, rounds and rewards. 1v1End's QUEUE NEXT / RETURN TO LOBBY are Play again / Lobby. Completed's result reels show each round. |
| **Hotbar** (`Components/Hotbar`) | `HUD.main.left` key list (HUD__main__all.jpg) | Adapt | The old UI shows a key list (1 PRIMARY, 2 SECONDARY, 3 KNIFE…), not slots. Keep our three slots and controller glyphs, restyled with the key caps and labels. |
| Intro card, 3-2-1, FIGHT (in `RoundHud`) | `MENU.Window_MapIntro`, `Intro.ANIMATEDCOUNTDOWN` | Use | MapIntro: mode name, the one-line win rule and the map name with credits, which is our intro card. ANIMATEDCOUNTDOWN is the 3-2-1. |
| Queue banner (in `RoundHud`) | `MatchmakingScreen` (MatchmakingScreen.jpg) | Adapt | "24 QUEUEING", CANCEL QUEUE and the player card. CROSSPLAY goes. |
| Out-of-arena warning (in `RoundHud`) | `VFX.zone` | Adapt | The zone edge effect behind our countdown. |
| Toasts (`Router`) | `MESSAGEUI.Window_Result` | Adapt | Built at runtime in the old game; only the frame exists. |
| Sniper scope (`Weapons/SniperController`) | `HUD.ScopeOverlay` (HUD__ScopeOverlay.jpg) | Adapt | Only if it beats today's scope. |
| Daily tasks (in `LobbyHud`) | `MENU.Window_Missions` | Adapt | The list, the progress bar and "Refresh Missions (1/5)" fit our tasks and the 15-Robux / 400-coin reroll. |
| What's New (in `LobbyHud`) | `MENU.Window_Changelog` | Adapt | Update title, date, image and VIEW. |
| Overlay scrim (`Router`) | `MENU.Window_Shadow`, `MENU.black` | Use | The dim backdrop behind menus. |
| Phone buttons (today's touch controls) | `MobileButtons` (MobileButtons.jpg) | Adapt | The round Menu button and the button style for our touch buttons. The button layout editor (Exit / Save / Reset / Import / Export / Opacity) is dropped. |

## Everything else in the old UI

| Old UI | What it is | Verdict |
|---|---|---|
| `MENU.Window_Battlepass`, `Window_BattlepassPromotion` | Season pass track and its promo | Drop for now. Revisit when our pass (499 Robux, 1,500 XP a tier) gets a screen. |
| `MENU.Window_Leaderboard` | Daily leaderboard with filters | Drop for now. No leaderboard is planned yet. |
| `MENU.Window_Inventory`, `Window_ItemGrid` | Inventory with filters, attachments grid | Drop. Owned skins live in Loadout. |
| `MENU.Window_Editor` | Tag, colour, spray and celebration editor | Drop |
| `MENU.Window_Community` | Group rewards and codes | Drop |
| `MENU.Window_Feedback` | Survey | Drop |
| `MENU.Window_InvestorReport`, `ANIMATEDLOGO`, `Tutorial_Intro`, `Tutorial_Alt`, `Tutorial_Outro` | KILLSTREAK and WAR CORP branding and lore | Drop |
| `MENU.Window_Mastery`, `Window_Mission`, `Window_CovertMission`, `Widget_FriendsReward`, `Window_Charm`, `Window_Select`, `Window_DropdownGlobal` | Weapon mastery, missions, friend invite reward, charms, helpers | Drop |
| `TitleScreen`, `Koko UI` | Server browser (two copies) | Drop |
| `MapVoting` | Map vote with timer | Drop for now. Use it if a map vote gets built (see the KT map vote references). |
| `DeathScreen` | Killed-by card and respawn prompt | Drop the respawn part. The card goes on the round banner (above). |
| `COOPResults`, `HUD.COOP`, `HUD.Terminal`, `HUD.Overlays` (Energy, Heal), `HUD.DownedOverlay`, `HUD.PromptRevive` | Co-op mode: objectives, exfil, revive | Drop |
| `HUD.Window_Vote`, `HUD.Window_Report` | Kick vote and report | Drop |
| `HUD.SprayWheel`, `HUD.main.Window_Mission`, `HUD.main.left.currency` | Spray wheel, missions, currency in match | Drop |
| `BanScreen` | Ban notice | Drop |
| `Console` | Dev console | Drop |
| `UI.Window_Performance` | FPS and ping readout | Drop |
| `SlideUI` | Screen transition (built at runtime) | Drop. Router already fades. |
| `FloatingIndicators` | Empty; filled at runtime | Drop |
| `1v1LoadoutSwap` | Mid-duel weapon swap | Drop (rolls aren't picked) |

## Hand-off

- cafinnell wrote most of the screens phase 3 rebuilds: Shop, Loadout, Settings, LobbyHud, SavedData and RoundHud. Until phase 3's PRs merge, a UI change on main means a merge for both of us. Say in [[Tasks]] before touching those files.
- Phase 3 removes no game logic. Saved data, Policy and SettingsStore stay as they are; only how they're drawn changes.
