# HUD hookup plan: the in-match HUD (PR 8) fed by rounds and the knife

**Status:** **merged: https://github.com/Jaketa12/duel-game/pull/15** into main 2026-12-03 (4c7fdbe). Built on `jake/hud-hookup` (1bdb6c9) and play-tested in sap-test; after PR 8 and PR 13 merged, main is merged in (8477d73) and it's re-tested. What changed from this plan is in "As built" right below; the rest of the plan is as it was written.

### As built (2026-12-03)
- **Answers to section 7 (Jaketa12):** Q1 b, the hit marker also shows on lobby Target Dummy hits. Q2: the HUD hides at MatchEnd. Q3: spectators lose the live HP and timer (accepted). **Q4 changed:** deaths with no killer get a row too, like "Jake fell.", so the kill feed comes from the server (next point), not from the knife's Swing message. Q5: the old score number's drop-out waits. Q6: the end screen and round dots keep the slot colours, and the round banner's score line is in viewer order. Q7: Settings → Kill feed is honoured. Q8: the Countdown sub-line stays.
- **Kill feed from the server:** a new `RoundState.KillFeed` remote, server to the match's two fighters only. When a fight ends with someone down, the server sends one message per fighter who went down: `Kill` with the killer, weapon and headshot (recorded by `RoundService.creditHit`, which now takes the weapon's name and the headshot flag), `LeftArena` (the out-of-arena kill while the fighter is still above the floor), or `Fell` (below the floor, or any other death with no hit, such as the void). `RoundHud` checks the message's shape and pushes the row. A row with no killer reads "<name> fell." or "<name> left the arena.", with no weapon icon and no team bars.
- **So section 2's "No server changes" and 3.3 steps 2 and 5 (the knife's kill feed) don't apply.** `KnifeController` only moved its hit marker to the HUD.
- **The server sends a row for each fighter who is eliminated** (not only `Dead`): the out-of-arena kill ends the fight in the same tick, before `Died` has run.
- **Play-test (sap-test, 2026-12-03), all passed:**
  - Lobby: no in-match HUD; a Target Dummy hit shows the HUD's hit marker with no crosshair; the knife's old hotbar gui is gone.
  - Countdown: names, portraits (the dummy gets the stand-in head), 100 HP, 0–0, ROUND 1, 2:00, FIRST TO 5, the hotbar with the knife; no crosshair, and none of the old top bar, HP or dot.
  - Fight: the crosshair shows, the timer runs, HP drops on both plates and the HP panel.
  - Kill feed rows: "Sapphirez [knife] [headshot] Practice Dummy" (my headshot), "Practice Dummy [knife] Sapphirez", "Sapphirez fell." (a death with no hit, standing in for the void), and a `LeftArena` message after leaving the arena (row text from the same code path as "fell"). One message per round, none doubled.
  - Settings → Kill feed off: the message arrives and no row is drawn.
  - The HUD keeps working across respawns, and hides at MatchEnd behind the end screen.
  - No script errors.
- **Re-test after merging main (8477d73), all passed:** the Rojo sync matches with no duplicates; the F4 preview works (with a "glitchFox fell." row); the countdown HUD with no crosshair, the crosshair in the fight; kill rows for a headshot kill, the dummy's kill and "Sapphirez left the arena." (now seen as a row), one message per fighter who went down; no script errors.
- **Not covered in sap-test:** the out-of-arena kill below the floor (the baseplate under PrototypeMap leaves nowhere to stand below the floor), the round banner's viewer order (I was slot A, so both orders read the same), and phones.
- Jaketa12's original ask: once PR 13 (the knife) merges, hook PR 8's HUD up for real on a new `jake/` branch (real HP, score, timer, opponent name and kill feed from rounds and the knife), remove the knife's own hotbar and hit marker so there's one of each, and remove the old round HUD parts it replaces, then play-test, push and open a PR. Task: [[Tasks]] → "Hook the in-match HUD".

How this was made: four read-only agents mapped the round data, RoundHud, the knife's feedback and the HUD's API. One agent wrote the plan, two critics fact-checked it against the code and looked for gaps (14 points), and a last agent folded those in.

Paths are relative to the game repo. **Line numbers come from a local test merge of PR 13 (`jake/knife` c4c1a6c) and PR 8 (`jake/match-hud` 4750834) onto main 749b21f**, so they will drift once PR 13's play-test changes anything: re-find each anchor by its code before editing. Paths that start with `vault/` are in the vault.

**Before starting:**
1. Run `git pull` inside `vault/`. CLAUDE.md asks for this, and the vault is its own repo.
2. Read `vault/Handoff.md`, `vault/Tasks.md` and `vault/Decisions.md`.
3. Claim the task in `vault/Tasks.md:19-28`.
4. Once both PRs have merged, branch from main with a name like `jake/match-hud-hookup`.

## 1. Summary

1. **No server changes.** Every value the HUD needs is already on `ReplicatedStorage.RoundState` (`src/shared/Rounds/RoundState.luau:86-105`). The kill feed uses the Swing message the server already sends. That message carries a `Killed` flag that the server decides (`src/server/Weapons/KnifeService.luau:246-254`).
2. **One shared HUD.** A new `MatchHud.get()` returns it. `RoundHud` feeds it names, UserIds, HP, score, round, rounds to win, timer, visibility and crosshair. It reads them in its existing `refresh` and `onRender`, where it used to feed the old top bar.
3. **Weapon controllers.** `KnifeController` calls `hud.hitMarker` and `hud.pushKill`. `LoadoutController` uses `hud.hotbar`. Both drop their own pieces.
4. **RoundHud removals.** `RoundHud` loses its top bar, `MyHealth` and centre dot. These stay:
   - the centre text and round banner (the banner's score line now lists you first, like the HUD)
   - the end screen and lobby banner
   - the out-of-arena warning
   - the reset-button hiding
5. **F4 preview.** It keeps a private instance from `MatchHud.new()`, built in Studio only. Its fake data can't leak into a real match, and the real HUD can't hide it.

## 2. Server changes

**None.**

- **HP:** `FighterAttr.Health` and `FighterAttr.MaxHealth`. Health is written each tick when it changes (`src/server/Rounds/RoundService.luau:601-613`). Max is set at `:150` and `:372`.
- **Names and UserIds:** written at `:147-148`, with values from `:180-181`.
- **Score:** `:154-159`.
- **Round:** `:155`.
- **Rounds to win:** set once in `RoundService.start`, before any match can start (`:1036`).
- **Timer:** `PhaseEndsAt` (`:142`). It is the fight's deadline only while Phase is "Fight" (`:787`).
- **Phase:** written last (`src/shared/Rounds/RoundState.luau:5`, `RoundService.luau:143`).
- **Kill feed:**
  - After every accepted swing the server sends `{ Type="Swing", Attacker, Victim?, Head?, Killed? }` (`KnifeService.luau:41-47`).
  - `Killed` is worked out on the server after `TakeDamage` (`:248`, `:252`).
  - The message goes to every player within `FxRadius` 150 (`:199-208`, `src/shared/Weapons/Knife.luau:49`). The knife's `Range` is 7, so both fighters always get it.
- **Trust:** nothing new goes from client to server, so there is nothing new to validate.
- **Later:** add `Weapon: string` to `SwingMessage` when guns arrive. Don't do it now.

## 3. Client changes

### 3.1 `src/client/UI/Screens/MatchHud.luau`

1. **Add `Players`** at `:9`, before `UserInputService`: `local Players = game:GetService("Players")`. Both `get()` and the `pushKill` guard use it.

2. **Add `MatchHud.get()`** after `MatchHud.new`, before `return MatchHud` (`:775`):
   ```lua
   local built: Hud? = nil
   -- The one real HUD: Rounds/RoundHud and the weapon controllers call this. The Studio F4 preview
   -- builds its own with new(), so its fake data never reaches a real match.
   function MatchHud.get(): Hud
   	local playerGui = Players.LocalPlayer:WaitForChild("PlayerGui") -- wait first: new() never yields, so only one is built
   	if not built then
   		built = MatchHud.new(playerGui)
   	end
   	return built :: Hud
   end
   ```
   - Don't name the local `shared`, because Luau has a global with that name.
   - `new()` never yields. The only wait in the file is inside `pushKill`'s delay (`:748`), and neither `Util.screen` nor `Hotbar.new` yields. So the two threads that `Main.client.luau:25-26` spawns can't build two HUDs.

3. **Guard `setPlayer`** (`:651-670`). It rebuilds the portrait on every call (`:654-669`), and `RoundHud.refresh` runs on every attribute change, HP included.
   - Next to `:631-633`, add `local lastPlayer: { [Side]: string } = {}`.
   - At the top of `setPlayer`:
     ```lua
     local key = `{name}|{userId or 0}`
     if lastPlayer[side] == key then return end
     lastPlayer[side] = key
     ```

4. **Guard `pushKill`** (`:732`). Make these the first lines:
   ```lua
   -- Hidden HUD (e.g. a lobby dummy kill), or Settings → Kill feed off (SettingsStore saves it on the player).
   if not gui.Enabled or Players.LocalPlayer:GetAttribute("SettingKillFeed") == false then
   	return
   end
   ```
   - **Hidden check:** without it, a kill while the HUD is hidden queues a 5 s row that can appear at the next match start. A kill on the lobby Target Dummy is one example.
   - **Kill feed setting (Q7, default yes):**
     - PR 6's Settings screen has a "Kill feed" toggle (`src/client/UI/Screens/Settings.luau:506`).
     - It is saved as the `SettingKillFeed` player attribute, default true (`src/client/UI/Screens/SettingsStore.luau:2-3`, `:27`, `:52`).
     - The attribute is nil until the player saves, so test for `== false`.
     - Update `SettingsStore.luau:3` ("Nothing uses them yet") to say that MatchHud's kill feed reads `KillFeed` and the others aren't used yet.
   - **F4 demo:** it pushes only after `setVisible(true)`, because its events run after a `task.wait` (`MatchHud.client.luau:117-134`).

5. **Lobby hit marker (open question Q1, default b).** Keep the centre gui always on, so the HUD's marker also marks lobby dummy hits. The knife's marker does this today: `KnifeController.luau:183-188` never disables its gui.
   - Delete `Enabled = false,` at `:196`, and update the comment at `:191-192`.
   - Add `Visible = false,` to the crosshair props (`:591-596`), so the dot stays hidden until rounds turn it on.
   - Change `setVisible` (`:638-645`):
     ```lua
     setVisible = function(visible: boolean)
     	if gui.Enabled == visible then
     		return -- rounds call this on every change; only a real change clears anything
     	end
     	gui.Enabled = visible
     	if not visible then
     		crosshair.Visible = false
     		clearFeed()
     		fadeTo(markerParts, 1)
     	end
     end,
     ```
   - Option (b) needs the guard. Without it, `RoundHud.refresh` runs on every Health tick of someone else's match, calls `setVisible(false)` and cuts a lobby marker short.
   - Under (b), `MatchHudCentre` stays enabled in both instances. It is empty whenever the HUD is hidden: the crosshair is hidden and the marker faded.
   - **If the designer picks (a):** skip this step and keep `centreGui.Enabled = visible`.

6. **Comments.**
   - **Header `:7`** ("It only draws. Whoever owns the data calls the setters; MatchHud.client.luau decides when it shows."). New text:
     - RoundHud shows the HUD and feeds the round data.
     - The weapon controllers feed the hotbar, hit marker and kill feed through `get()`.
     - The F4 preview uses `new()`.
   - **Optional:** delete `:186-188`. They set `ScreenInsets`, which PR 6's `Util.screen` already does (`src/client/UI/Util.luau:357`), and the comment "until then it's set here" is now false. If you delete them, also add a note to `vault/Decisions.md:149` (see 3.8).

### 3.2 `src/client/Rounds/RoundHud.luau`

1. **Require the HUD.** After `:33`: `local MatchHud = require(script.Parent.Parent.UI.Screens.MatchHud)`.

2. **Module local.** After `:70`: `local hud: MatchHud.Hud`, the same pattern as `:69-70`.

3. **In `start()`.** After `:963`: `hud = MatchHud.get()`. It must come before the signal hookups (`:979-984`) and the first `refresh()` (`:995`).

4. **Feed it in `refresh()`.** Replace `:666-695` (the top bar and "Your health" blocks) with:
   ```lua
   -- The in-match HUD (UI/Screens/MatchHud): fighters only, hidden behind the end screen.
   hud.setVisible(fighting and phase ~= "MatchEnd")
   hud.setCrosshair(fighting and phase == "Fight")
   if me then
   	local enemy = RoundState.other(me)
   	for side, slot in { You = me, Enemy = enemy } :: { [MatchHud.Side]: Slot } do
   		hud.setPlayer(side, nameOf(slot), number(FighterAttr.UserId[slot]))
   		hud.setHealth(side, number(FighterAttr.Health[slot]), math.max(number(FighterAttr.MaxHealth[slot]), 1))
   	end
   	hud.setScore(scoreOf(me), scoreOf(enemy))
   	hud.setRound(math.max(number(Attr.Round), 1))
   	hud.setRoundsToWin(number(Attr.RoundsToWin))
   end
   ```
   - It reuses `fighting` (`:664`, the existing rule) and `nameOf`, `scoreOf` and `number` (`:546-566`).
   - The crosshair rule is the old dot's rule (`:688`), and `vault/Tasks.md:24` asks for it.
   - `max(Round, 1)` matches `:684`, and `max(MaxHealth, 1)` matches `:679`.
   - `setHealth`, `setScore`, `setRound` and `setRoundsToWin` are safe to call on every refresh (`MatchHud.luau:688-689`, `:702`).
   - The cast copies the pattern at `MatchHud.luau:699`.
   - RoundHud owns the crosshair rule. Anything else that hides the crosshair goes into this expression; see the 3.8 Decisions entry.

5. **Timer in `onRender()`.** Replace `:912-924` with:
   ```lua
   local left = remaining()
   if phase == "Fight" then
   	hud.setTimer(left)
   	if os.clock() - fightShownAt >= 0.9 and ui.Centre.Visible then
   		refresh() -- hides "FIGHT!"
   	end
   elseif RoundState.MatchPhases[phase] and phase ~= "RoundEnd" and phase ~= "MatchEnd" then
   	hud.setTimer(Config.RoundTime) -- full time before the fight; RoundEnd and MatchEnd keep the time the round ended at
   end
   ```
   - `PhaseEndsAt` belongs to the current phase. Feeding it during Countdown would make the timer pulse and turn red on 3-2-1 (`MatchHud.luau:724-728`).
   - Keep `local left`, because Countdown (`:926`) and EndTimer (`:933`) use it.

6. **Lobby banner position.** Delete `:834-835`. With the top bar gone, the banner stays where `build` puts it, at y 44 (`:445`).

7. **Round banner score, viewer order.**
   - The HUD always draws you on the left in blue (`MatchHud.luau:123`, `:316-317`; `vault/Decisions.md:157`).
   - The banner's score line is in slot order (`:734`), and the HUD stays visible during RoundEnd. Fighter B would see "You 1 | 0 Enemy" in the score bar and "A 0 – 1 B" in the banner at the same moment.
   - Replace `:734` with:
     ```lua
     local enemy = RoundState.other(me)
     ui.BannerScore.Text = string.format("%s %d – %d %s", nameOf(me), scoreOf(me), scoreOf(enemy), nameOf(enemy))
     ```
     `me` is already narrowed by `if ui.Banner.Visible and me then` at `:720`.
   - The end screen (`:751-759`) and round dots (`:655`) keep slot colours (A red, B blue, matching the pads) unless Q6 says otherwise.

8. **Stale comments:**
   - header `:6-7` and `:14`: replace with one bullet saying fighters get the in-match HUD, fed from here
   - `:59`: "clear of your HP" becomes "clear of the in-match HUD's HP panel"
   - `:61-62`: drop "the spectators' lobby banner sits under the top bar"; say it stays below the in-match HUD's score bar
   - `:718`: "everyone else sees the score in the top bar" becomes "in the lobby banner"
   - `:490`: "centre dot" becomes "crosshair"
   - `:872-873`: "Per frame: timer" becomes "the in-match HUD's timer"
   - `:895`: "overlaps your HP" becomes "overlaps the in-match HUD"

### 3.3 `src/client/Weapons/KnifeController.luau`

1. **Require the HUD.** After `:33`: `local MatchHud = require(script.Parent.Parent.UI.Screens.MatchHud)`.

2. **Name helper.** After `rootOf` (`:61-64`):
   ```lua
   -- The name the round shows for a body: a player's display name, else the model's ("Practice Dummy").
   local function nameOf(model: Model): string
   	local owner = Players:GetPlayerFromCharacter(model)
   	return if owner then owner.DisplayName else model.Name
   end
   ```
   These names match the round's fighter names (`RoundService.luau:180`, `src/server/Rounds/StudioDummy.luau:34`, `:60`).

3. **In `start()`.**
   - Replace the comment at `:181-182` with: "the hit marker and kill feed are the in-match HUD's; the flash, sparks and sounds stay here".
   - Add `local hud = MatchHud.get()`.
   - Keep the `KnifeFeedback` ScreenGui (`:183-188`) for the HurtFlash.

4. **Hit marker.** At `:232`, type the kind as `MatchHud.HitKind`. Change `:233` to `hud.hitMarker(kind)`. Keep the sound at `:234`.

5. **Kill feed.** After the `if mine … else … end` block (`:230-239`), add:
   ```lua
   -- A kill you're in goes in the kill feed (the HUD ignores it while hidden, e.g. the lobby dummy).
   if killed and victimModel and (mine or victimModel == player.Character) then
   	hud.pushKill({ killer = nameOf(attackerModel), victim = nameOf(victimModel), weapon = "Knife",
   		killerMine = mine, head = head, highlight = true })
   end
   ```
   - The "involves you" filter is needed: a fighter also receives a lobby player's Target Dummy kill when it happens within 150 studs.
   - `highlight` is always true, because in a 1v1 every kill that passes this filter involves you.

6. **Header.** Update `:10-11`: the hit marker and kill feed now go to the in-match HUD.

### 3.4 `src/client/Weapons/LoadoutController.luau`

- **Requires:** delete `RoundState` (`:22`), `Hotbar` (`:25`) and `Util` (`:26`). After the other requires, add `local MatchHud = require(script.Parent.Parent.UI.Screens.MatchHud)`.
- **Hotbar:** replace `:48-63` with:
  ```lua
  local hotbar = MatchHud.get().hotbar -- the in-match HUD's; it shows with the HUD
  hotbar.setKey(Shared.KnifeSlot, Knife.EquipKey, Knife.EquipButton)
  for _, slot in Shared.GunSlots do
  	hotbar.setKey(slot.Id, slot.Key, slot.Button)
  end
  ```
  `:79` (`hotbar.select(weaponId)`) stays as it is. The hotbar swaps to the gamepad glyph by itself (`src/client/UI/Components/Hotbar.luau:121`, `:267`).
- **Header:** update `:10-12`.

### 3.5 `src/client/UI/MatchHud.client.luau`

This file becomes the Studio-only preview, with its own instance.

- After `:20`, add `if not RunService:IsStudio() then return end`, so live servers never build a preview instance. Then unwrap the now-redundant `if RunService:IsStudio() then … end` at `:165-189`.
- `:22` stays `MatchHud.new(...)` on purpose, so the preview keeps a private instance.
- Leave `:149` (`slot == PREVIEW_SLOT`) as it is. Replace the `ponytail:` comment at `:147-148` with: real matches are shown and fed by `Rounds/RoundHud` through `MatchHud.get()`, and this instance shows only for the preview.
- At `:16`, use `RoundState.SlotAttribute`. Add the `ReplicatedStorage` service and `require(ReplicatedStorage.Rounds.RoundState)`. RoundState's rule is never to use the bare strings (`src/shared/Rounds/RoundState.luau:7-8`).
- Fix the stale comments at `:2-3`, `:31` and `:34`. Leave the demo numbers alone.

### 3.6 `src/shared/Weapons/Knife.luau`

- Delete `MarkerTime` (`:79`). Nothing reads it any more; the HUD uses its own 0.35 s (`MatchHud.luau:115-116`).
- `KillColor` (`:85`) stays, because the sparks use it (`KnifeController.luau:250`).

### 3.7 `src/client/Main.client.luau`

No change. RoundHud and LoadoutController already start in their own threads (`:25-26`).

### 3.8 Vault updates (end of session)

- **`vault/Tasks.md`:**
  - `:19-28`: claim the task, then mark it in review with the PR link.
  - `:32`: add "crosshair colour → MatchHud crosshair". Settings has a crosshair colour picker, `SettingCrosshairColor`, default "Cyan" (`Settings.luau:507`, `SettingsStore.luau:29`), but the HUD's crosshair is white (`MatchHud.luau:596`).
- **`vault/02-Weapons/Knife-Plan.md:10` and `:192-195`:** the knife's own pieces are gone.
- **`vault/02-Weapons/Sniper-Plan.md:146`:** add a "→" pointer to the crosshair-rule note below.
- **`vault/Decisions.md`:** add a dated entry under "In-match HUD" (`:137-164`) recording:
  - It is fed from RoundHud.
  - It shows while you're fighting and hides at MatchEnd.
  - The crosshair shows during the fight only.
  - The kill feed comes from the Swing message and honours Settings → Kill feed.
  - The round banner's score line is in viewer order.
  - The answers to Q1-Q8.
  - RoundHud owns the crosshair rule (fighting and Fight). Anything else that hides the crosshair, such as the sniper's `Scoped` (`Sniper-Plan.md:146`), goes into that same expression in `RoundHud.refresh`, and re-runs refresh when its attribute changes. It must not make a separate `setCrosshair` call, because refresh overwrites it on every Health tick.
- **"→" notes on the old `vault/Decisions.md` bullets:**
  - `:139`: the new show rule (fighting, hidden at MatchEnd)
  - `:160`: the stand-in portrait now shows only for UserIds ≤ 0: the Studio Practice Dummy, and Studio Test players
  - `:161`: the knife's kill event is the server's Swing message with `Killed`
  - `:163`: the results of checklist step 13
  - `:149`: only if `MatchHud.luau:186-188` is deleted; `Util.screen` now sets the insets
- **`vault/01-Game-Design/Rounds.md:127`:** becomes "centre text, countdown, outside-arena warning, banner, end screen, lobby banner; feeds the in-match HUD (UI/Screens/MatchHud) its names, HP, score, round, timer and crosshair".
- **`vault/Handoff.md`.**
- **Commit and push the vault repo separately:** Tasks, Handoff, Decisions, Knife-Plan, Sniper-Plan and Rounds.

## 4. Removals

### Knife (PR 13)

`src/client/Weapons/KnifeController.luau`:
- **Remove:**
  - `:36` `type MarkerKind`, replaced by `MatchHud.HitKind`
  - `:84-101` `buildMarker`
  - `:189` `local bars = buildMarker(gui)`
  - `:204-214` `marker()`
- **Keep:**
  - the HurtFlash frame and stroke (`:190-202`, `:242-245`)
  - the `KnifeFeedback` gui itself (`:183-188`)
  - sparks (`:66-82`, `:247-250`) and sounds (`:49-59`)
  - `TweenService` (used by the flash) and `F`

`src/client/Weapons/LoadoutController.luau`:
- **Remove:**
  - `:48-63`: the `WeaponHotbar` gui, the hotbar build and position, the show/hide on `RoundSlot`, and the parenting
  - the requires at `:22`, `:25` and `:26`
- **Keep:**
  - the `setKey` calls (`:54-57`), now on `hud.hotbar`
  - `setCurrent` and `select` (`:66-80`)
  - the Equipped follow (`:83-99`) and the key input (`:102-124`)

`src/shared/Weapons/Knife.luau:79`: remove `MarkerTime`.

### Old round HUD parts (`src/client/Rounds/RoundHud.luau`)

**Top bar:**
- `:54` `SLOTS` (only used at `:668`)
- `:139-142` `formatTime` (only used at `:914`, `:922`)
- `:158-189`, the Portraits section: `thumbnails` and `setPortrait`, the only `GetUserThumbnailAsync` use
- `:193-202` `type Side`
- `:208-211`, the Ui fields `TopBar`, `Sides`, `Timer`, `SubLine`
- `:242-308` `buildSide`
- `:328-344`, the build block
- `:509-512`, the return fields
- `:666-684` in refresh
- the timer lines in `:913-924` (replaced as in 3.2 step 5)
- `:834-835`, the banner offset

**MyHealth:**
- `:234-236`, the Ui fields
- `:466-480`, the build block (the comment at `:466` covers both MyHealth and the dot)
- `:535-537`, the return fields
- `:686-687` and `:689-695` in refresh

**Dot:**
- `:237`, the Ui field
- `:482-488`, the build block
- `:538`, the return field
- `:688` in refresh

**Keep, because the kept screens use them:**
- `COLOR.A` and `COLOR.B` (renderDots `:655`, end score `:753-756`)
- `outline` (warning, `:497`), `fit`, `round`, `newLabel`, `newFrame`
- `Players` (`:68`)
- `Config` (QueueKeys, DrawLimit, and `RoundTime` in the new timer code)
- `FighterAttr`, `remaining()`, `inMatch`, `me`, `fighting`
- `CENTRE_MIN_Y = 290` and `REFERENCE_HEIGHT = 480`, with their current values
- The end screen's `EndTimer` (built at `:435` as an instance named "Timer") is a different field. Don't delete it.

**Stays untouched:**
- root and HudScale (`:322-326`, `:895-910`)
- centre text (`:346-360`, `:697-716`)
- round banner (`:362-380`, `:718-735`), apart from the `:734` score line (3.2 step 7)
- end screen (`:382-439`, `:737-785`, `:845-854`, `:939-943`)
- lobby banner and queue button (`:441-464`, `:787-833`, `:946-977`)
- out-of-arena warning (`:490-503`, `:856-870`)
- reset button (`:610-626`, `:838-839`)

## 5. Edge cases

- **Studio dummy opponent:**
  - Its name is "Practice Dummy" (`RoundService.luau:180`) and its UserId is 0, which draws the stand-in portrait (`MatchHud.luau:659`, `userId > 0`).
  - HP comes from attributes, so it doesn't matter that the dummy is destroyed and rebuilt every round (`RoundService.luau:437-438`).
  - Its swings run through `KnifeService.swing` (`RoundService.luau:461`), so its kill on you arrives as a Swing with `Attacker` set to the dummy model. `nameOf` falls back to `model.Name`. You get a feed row "Practice Dummy → you" with `killerMine` false, and no hit marker on your screen.

- **Respawn between rounds:**
  - `RoundSlot` stays set until `releaseFighters` (`RoundService.luau:836`).
  - Both HUD guis have `ResetOnSpawn = false` (`Util.luau:356`, `MatchHud.luau:198`).
  - Health reads 100 before the new body is on its pad (`RoundService.luau:605-607`). The jump from 0 back to 100 snaps the ghost bar (`MatchHud.luau:692-693`).
  - Each `CharacterAdded` deselects the hotbar, then the knife is selected again (`LoadoutController.luau:84-98`).
  - The last kill's row lasts 5 s and RoundEnd lasts 4 s (`Config/Rounds.luau:23`), so the row is still visible about 1 s into Prepare. That's fine.

- **A fighter leaves:**
  - A forfeit or cancel goes straight to MatchEnd (`RoundService.luau:683-685`, `:861-864`), so the HUD hides.
  - Mid-round, the leaver's Health becomes 0 on the next tick (`:225`, `:238-244`). The exception is a leave during Intro or Prepare before their body is on the pad: then it shows 100 (`:605-607`).
  - Either way, the leave decides the match in the same tick (checkGone, `:486-501`, called at `:624`), and MatchEnd hides the HUD.
  - Nothing looks up the leaver's Player object, so nothing breaks.

- **Match crash:** the slot is cleared before Phase becomes Waiting (`RoundService.luau:952-964`), so `fighting` is false and the HUD hides.

- **Spectators and non-fighters:**
  - They have no slot, so `fighting` is false and MatchHud stays hidden.
  - They lose the top bar's live HP and timer. They keep the lobby banner's "Duel in progress: A x – y B" (`RoundHud.luau:817-819`), now at y 44, and the centre text. See Q3.

- **Viewer order:**
  - The HUD and the round banner's score line put you first.
  - The end screen's score (`RoundHud.luau:751-759`) and round dots (`:655`) stay in slot order and slot colours (A red, B blue). Fighter A is blue on the HUD all match, then red on the end screen. See Q6.

- **Match end:**
  - Hiding the HUD clears the feed, hides the crosshair and fades the marker (`MatchHud.luau:641-644`, and the new `setVisible`).
  - The hotbar hides with the HUD. Before, it showed through MatchEnd (`LoadoutController.luau:58-62`).
  - The RoundHud end screen works as before.
  - Hiding matches the old top bar (`RoundHud.luau:667`). See Q2.
  - Under Q1 (b), `MatchHudCentre` (DisplayOrder 21) stays enabled but is empty, so nothing draws over the end screen (20). Under (a) it is disabled.

- **Time-out wins:**
  - The timer runs to 0:00 (clamped, `MatchHud.luau:722`). It turns Warn at 10 and Danger at 5, and pulses from 10 to 1.
  - It freezes during RoundEnd.
  - There is no feed row. The banner recap shows "Time-out: …" (`RoundService.luau:670-675`).

- **Death with no killer** (the outside-arena kill at `RoundService.luau:575-578`, or a fall):
  - There is no Swing message, so there is no row. `KillEntry` needs a killer (`MatchHud.luau:24`).
  - The banner recap covers it (`RoundService.luau:808`). Reset is hidden during matches (`RoundHud.luau:838-839`).

- **Double knockout:** only a knife kill, if there was one, makes a row. The banner says draw (`RoundService.luau:801`).

- **Kill feed turned off in Settings:** `pushKill` returns at once, and the hit marker, sounds and banner are unchanged.

- **Lobby Target Dummy:**
  - Only non-fighters can hit it (`RoundService.luau:273-281`).
  - The new `pushKill` guard drops kill rows, because the HUD is hidden.
  - A hit marker shows only under Q1 option (b).
  - Kills on it that reach a fighter within 150 studs are dropped by the "involves you" filter.

- **Phone layout:**
  - The layout is picked once, when `get()` builds the HUD (`MatchHud.luau:181`), and the canvas design height is picked once in `Util.screen` (`Util.luau:368`). The hotbar sits bottom centre and the feed has 3 rows.
  - Tapping a hotbar slot does nothing. There is no `onSlotActivated` (`MatchHud.luau:429`), the same as the knife's hotbar today (`LoadoutController.luau:49`). Mobile controls are `vault/Tasks.md:39`.
  - Mapper estimate, not checked: during RoundEnd the round banner may cover feed rows on 4:3, 5:4 and narrow 16:9 phones (the banner draws on top). Check this in the play-test.

- **F4 preview:**
  - It has a private `new()` instance, built only in Studio and shown only for slot "Preview".
  - RoundHud keeps the real HUD hidden, because `toSlot("Preview")` is nil (`RoundState.luau:146-153`).
  - The demo's leftovers (fake guns, "k1tsune", the crosshair) stay inside the preview instance.
  - In Studio, PlayerGui holds two `MatchHud` and two `MatchHudCentre` guis. Outside F4, the preview's `MatchHud` gui is disabled. Its `MatchHudCentre` is enabled but empty under (b), and disabled under (a).
  - Already true in PR 8 and not fixed here: RoundHud's lobby banner draws over the preview's score bar.

## 6. Play-test checklist (sap-test only)

0. **Before starting:**
   - Ask Jaketa12 before running anything. Use only `sap-test.rbxl`, never "Randomized Duels".
   - In the Rojo plugin, Disconnect and Connect to clear the duplicate `Weapons` folders (`vault/Tasks.md:10`).
   - `rojo build default.project.json -o <scratchpad>\hookup.rbxlx` must pass.
   - Start Play solo. Output shows `[MatchHud] ready` and no errors.
1. **Lobby:**
   - No in-match HUD, crosshair or hotbar. The lobby HUD shows, with the lobby banner at top centre (y 44).
   - PlayerGui has no `WeaponHotbar`, and `KnifeFeedback` holds only `HurtFlash`.
2. **Target Dummy** (at (0, 3, -20)):
   - A hit shows a white HUD marker at the screen centre (Q1 option b).
   - The third body hit, or a headshot, kills it. The marker turns red, and is bigger for a headshot.
   - Sparks and sounds work as before.
   - Then queue (step 4): no feed row appears at match start.
3. **F4:**
   - The demo plays: hits, feed, timer colours, and 1/2/Q selecting slots.
   - F4 again hides it and leaves no crosshair behind. The real HUD never appears.
4. **Press J to queue; after 5 s the Practice Dummy joins.** At Intro:
   - Left: your name and headshot. Right: "Practice Dummy" with the stand-in portrait.
   - 100 / 100, 0–0, ROUND 1, FIRST TO 5, 2:00, no crosshair.
   - Exactly one hotbar, with the knife highlighted and labelled Q.
   - Press a gamepad button (or use Studio's controller emulator): the knife slot shows the D-pad-up glyph (`Knife.luau:15`, `vault/02-Weapons/Knife-Plan.md:289`). Keyboard input switches it back to Q.
   - The "1V1" centre card shows. There is no old top bar, bottom HP bar or white dot.
5. **Prepare and Countdown:** the timer holds 2:00 with no pulse on 3-2-1, and the crosshair stays off.
6. **Fight:**
   - The crosshair appears and the timer counts down.
   - Your hits show the HUD marker, and the enemy's HP goes 65, then 30.
   - Dummy hits drop your HP with the ghost trail and turn it red at 30. The red edge flash and hurt sound play.
7. **Kill the dummy:**
   - Red marker, bigger for a headshot.
   - A highlighted feed row "you [knife] Practice Dummy", with the headshot icon if it was one.
   - ROUND WON banner, with its score line "you 1 – 0 Practice Dummy".
   - The timer is frozen, the crosshair is off, and the score 1–0 drops in.
8. **Next round:** HP is back to 100 at once, ROUND 2, 2:00, the knife is highlighted again, and the old row fades.
9. **Let the dummy kill you:** row "Practice Dummy [knife] you", ROUND LOST, 1–1.
10. **Kill feed setting:** turn Settings → Kill feed off and Save, then win a round. No feed row appears; the marker and banner still do. Turn it back on.
11. **Walk out of the arena during the fight:**
    - The warning sits under the crosshair.
    - After 3 s you are eliminated with no feed row, and the recap says you stayed outside.
12. **Time-out:**
    - Temporarily (do not commit) set `RoundTime = 15` (`src/shared/Config/Rounds.luau:16`) and `StudioDummy.Aggressive = false` (`:71`).
    - Expected: yellow at 0:10, red at 0:05, a pulse every second, 0:00 held through RoundEnd, and a "Time-out…" recap.
    - Revert the config.
13. **Match end** (win 5 rounds):
    - The HUD, hotbar and crosshair hide. The VICTORY end screen buttons work.
    - Lobby takes you back to the lobby HUD, with no in-match HUD.
14. **Device emulator:**
    - Choose the emulator device before pressing Play, and stop and restart Play for each device. The layout (`MatchHud.luau:181`) and canvas height (`Util.luau:368`) are picked once, at build time.
    - Devices: a 16:9 phone (667×375), 19.5:9 (844×390) and 4:3.
    - First confirm the phone layout is active (hotbar bottom centre, HP top left).
    - If it isn't, the emulator doesn't trigger phone mode. Check the layout the way `vault/Decisions.md:163` did: through Rojo, not the MCP, temporarily force `phone = true` at `MatchHud.luau:181` **and** make `Util.touch()` return true (`Util.luau:339`, which `Util.screen` uses). Revert both before committing.
    - Check that the round banner doesn't cover the feed.
    - Turn on Reduced Motion in the Roblox settings: no pops or slides (`vault/Tasks.md:27`).
15. **Optional, manual** (Jaketa12: Test → 2 players):
    - A spectator sees only the lobby banner's score.
    - A real leave mid-match gives a forfeit win, and the HUD hides.
    - Both portraits show the stand-in. That's expected: Studio test players' UserIds aren't positive (`MatchHud.luau:659`). Check the real headshot in solo Play (step 4), where your UserId is positive.
16. **Output:** no errors from MatchHud, RoundHud, KnifeController or LoadoutController the whole time.

**Then commit, push and open the PR:**
- Stage only the changed `src/` files by name, never `git add -A`, so the untracked `src/client/UI/Screens/.rojo-keep` stays out (`vault/Handoff.md:20`).
- End each commit message with the Co-Authored-By attribution line.
- Push the branch and open the PR, ending the body with the attribution line.
- Commit and push the vault repo's edits (3.8) separately.

## 7. Open questions for Jaketa12

1. **Hit marker on the lobby Target Dummy.**
   - (a) No marker in the lobby; sparks and sounds stay. This costs 0 lines.
   - (b) The HUD's marker in the lobby too, about 5 lines (3.1 step 5).
   - **Default: (b).** It keeps today's behaviour with a single marker implementation.
2. **The HUD during MatchEnd.** `vault/Decisions.md:139` says the slot lasts "Intro through MatchEnd", but the end screen covers the screen at 0.35 transparency (`RoundHud.luau:383`).
   - **Default: hide it at MatchEnd**, as the old top bar did.
3. **Spectators lose the live HP and timer.** `vault/Tasks.md:23` removes the top bar, but the top bar also showed to non-fighters (`RoundHud.luau:667`).
   - **Default: accept it.** Spectators keep the lobby banner's score.
4. **"Add a kill event"** (`vault/Tasks.md:25`).
   - **Default: no new remote.** The server's Swing message with `Killed` is the knife's kill event. Deaths with no killer get no row.
   - Add a dedicated event when guns or a spectator feed need one.
5. **The old score number dropping out** (`vault/Tasks.md:28`). It isn't in your request.
   - **Default: leave it for a follow-up.**
6. **End screen and round dot colours.** The HUD follows the viewer (you blue, on the left). The end screen and round dots follow the slot (A red and first, `RoundHud.luau:751-759`, `:655`).
   - **Default: keep the slot colours** (they match the pads). The round banner's score line moves to viewer order either way (3.2 step 7).
7. **Settings → Kill feed.** The toggle exists (`Settings.luau:506`), but nothing reads it.
   - **Default: yes, honour it now.** It's one condition in `pushKill` (3.1 step 4).
   - Crosshair colour (`Settings.luau:507`, default "Cyan", while the crosshair is white) is left for a follow-up under `vault/Tasks.md:32`.
8. **The Countdown sub-line repeats the HUD's rule pill.** `winRuleText()` ("Eliminate your opponent · most health wins at time-out", `RoundHud.luau:638-640`, `:710`) now shows under the pill's "FIRST TO 5 | More health wins at 0:00" (`MatchHud.luau:355-357`).
   - Option: drop it (`sub = ""` at `:710`, and delete `winRuleText`).
   - **Default: keep it.** You asked to remove only the parts the HUD replaces. Record this in the Decisions entry so the play-tester doesn't report it as a bug.

## Rejected critic points

- **Issue 9, in part.** The critic says the Intro sub-line duplicate is new. It isn't: the old top bar was visible during Intro (`RoundHud.luau:667`) and already showed both names (`:671`) and "FIRST TO n" (`:684`). Only the Countdown's time-out rule duplicate is new, and Q8 covers just that.
- **Issue 10, refined rather than rejected.** The critic's fallback forces `phone = true` only. That wouldn't change the canvas design height, which `Util.screen` picks from `Util.touch()` (`Util.luau:368`, `:339`). Step 14 forces both.