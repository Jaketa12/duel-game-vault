# UI Import Plan

**Status (2026-12-08, later): redone. Jaketa12 wants their real ScreenGuis used as the UI, not our screens restyled to look like them ([[Decisions]] 2026-12-08 "real ScreenGuis"). PRs 40-46 (the restyle) are closed. The new PRs are built and play-tested, one per area: PRs 47-53, all READY TO MERGE ([[Handoff]]).**

Jaketa12 copied the UI from their old FPS game into sap-test, and it replaces the Figma designs.
- **Backup:** branch `jake/ui-import`, `assets/ui-import/`. One `.rbxm` per ScreenGui, 26 in all, 19,618 instances, exported from sap-test's StarterGui. Nothing was deleted or saved in Studio.
- **Screenshots:** `04-UI/Old-UI/`, 63 in all.
  - `<ScreenGui>.jpg` is each ScreenGui as saved.
  - `MENU__<Window>.jpg` is one MENU window shown alone.
  - `HUD__<part>.jpg` is one HUD part.
  - `__all` means every child element was turned on to show the whole layout.
  - Most frames start hidden because the old game's scripts showed them at runtime. A few screens look empty for that reason: MESSAGEUI, SlideUI, UI, FloatingIndicators.

## Answers (Jaketa12, 2026-12-08)

1. **Art:** the old UI is used as it is, except its images. Old images aren't re-uploaded (Jaketa12 may not be able to get them back). Our own images replace them, so it looks different from the old game. Where one of our Soft Sky Studio images fits, it's swapped in; the rest are stand-ins in [[Image-Swap-List]], for Jaketa12 and cafinnell to make or pick. No AI-made art.
2. **Name and logo: undecided.** The old logo names the old game, so it's dropped. No name is shown until one is picked.
3. **The Codex redesign: ignored.**
4. ~~Change the look a little.~~ **Replaced:** don't change the look. Our code changes only text, visibility and images.

## How it's built

- **The real instances are the UI.**
  - **Templates:** the kept ScreenGuis are `.rbxm` files in `src/shared/Guis`, which Rojo syncs to `ReplicatedStorage.Guis`. MENU is a folder (`init.meta.json` makes it a ScreenGui) with one `.rbxm` per window, so each area's PR owns its own files.
  - **What was trimmed:** every script is stripped, and the windows below that our game doesn't use are removed. That leaves 12 ScreenGuis and 7,174 instances, about 1 MB.
  - **Making them:** `rojo build` turns the backup into XML, a script drops and strips, and `rojo build` writes the `.rbxm` files back. Edit the files, never the synced copies in Studio.
- **`UI/Guis`:** `Guis.get(name)` clones a template into PlayerGui once and hides its top-level elements; the screen that owns one shows it. `Guis.find(root, "a.b.c")` finds an element.
- **Router:** a screen can be an old window. The router shows and hides the window as it is, over MENU's `Window_Shadow`, and keeps the lock: controls off, `MenuOpen`, free mouse, Backspace / gamepad B, controller selection.
- **Each area** finds its old elements and wires our data into them. Our code-built screen for that area is deleted.
  - **Missing features** are built by cloning one of the old UI's own elements and changing its text: HP, score and timer bars, settings rows, kill-feed rows and toasts.
  - **Old features we don't have** are hidden at runtime.
- **Kept working:**
  - saved data: `Coins`, `Level`, `Xp`, `Elo_<mode>`, `OwnedSkins`, `Equipped_<slot>` and `DataRemotes.EquipSkin`;
  - rewards, the roll and the queue;
  - settings and their effects;
  - restricted-item hiding (`Data/Policy`);
  - phones and controllers.
- **One PR per area,** stacked on the base PR `jake/ui-real`:
  - `jake/ui-real-lobby`
  - `jake/ui-real-match`, then `jake/ui-real-end` on top of it
  - `jake/ui-real-shop`
  - `jake/ui-real-loadout`
  - `jake/ui-real-settings`
  - Each is play-tested in sap-test, then marked READY TO MERGE. Once all have merged, a cleanup PR removes the Figma kit (Theme drawing, Components, Preview).
- **Images:** the kept templates use 211 old image ids.
  - **Swapped:** seven fit one of our `Theme.Images` and are swapped in the template files, covering 62 slots: coin, trophy, eye, check, gift, bag and crate.
  - **Set by code:** weapon and skin pictures come from our data at runtime.
  - **The rest:** stand-ins, listed with thumbnails in [[Image-Swap-List]].
  - **The old logo banner:** hidden, because it names the old game.

## Which old element becomes which screen

| Our screen | Old UI |
|---|---|
| Lobby HUD (Practice / Queue / Modes, level, XP, rating, coins) | `1v1Menu` (BottomDisplay, TopRightDisplay.Currency, Window_Play) |
| Play panel | `MENU.Window_Mode` |
| Daily tasks | `MENU.Window_Missions` |
| What's New | `MENU.Window_Changelog` |
| Shop | `MENU.Window_Shop`, `Window_Inspect`, `Window_ItemInspect`, `Window_Prompt`, `Window_NewItem`, `Window_Chance` |
| Loadout | `DontDelete.Window_Loadout_Preview`, `MENU.Window_Loadout` |
| Settings | `MENU.Window_Settings` (rows cloned from its own elements; `Window_Select`, `Window_DropdownGlobal`) |
| Match HUD: hotbar, kill feed, crosshair, damage, scope | `HUD` (main.left key list, main.right Window_Activity, Crosshair, vignettes, ScopeOverlay) |
| HP, score and timer | none saved: cloned from the old UI's own bars and labels |
| Waiting, 3-2-1 | `Intro` |
| Queue banner | `MatchmakingScreen` |
| Elo at stake | `1v1Rating` |
| Intro card | `MENU.Window_MapIntro` |
| Weapon roll | `MENU.Window_Case` |
| Out-of-arena warning | `VFX.zone` |
| Killed-by card | `DeathScreen` (the respawn part is hidden) |
| End screen | `PostmatchEnd`, `1v1End`, `MENU.Window_Completed` |
| Round result banner | `MESSAGEUI.Window_Result` |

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
| `MENU.Window_Mastery`, `Window_Mission`, `Window_CovertMission`, `Widget_FriendsReward`, `Window_Charm` | Weapon mastery, missions, friend invite reward, charms | Drop (`Window_Select` and `Window_DropdownGlobal` are kept for Settings) |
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
| `MobileButtons` | Phone buttons and their layout editor | Not synced yet. Our game has no phone buttons of its own to wire them to; use them when phone controls are built. |
| `MENU.Window_Play` | The old game's deploy menu (SPAWN, map, joined-late notice) | Drop. `1v1Menu` is the lobby. |

## Hand-off

- cafinnell wrote most of the screens phase 3 rebuilds: Shop, Loadout, Settings, LobbyHud, SavedData and RoundHud. Until phase 3's PRs merge, a UI change on main means a merge for both of us. Say in [[Tasks]] before touching those files.
- Phase 3 removes no game logic. Saved data, Policy and SettingsStore stay as they are; only how they're drawn changes.
