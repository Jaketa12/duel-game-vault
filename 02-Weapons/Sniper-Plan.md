# Sniper plan

**Status:** built in https://github.com/Jaketa12/duel-game/pull/16 (`jake/sniper`, 6d0257b, 2026-12-03), play-tested in sap-test (one player, plus a two-player hit test) and ready to merge. What was built and where it differs from this plan: "As built" below. The rest of this note is the plan as written on 2026-12-02 (draft by Claude; Q10 to Q31 decided as recommended, Q1 to Q9 answered by Jaketa12: rolled and never guaranteed, Q1; 50 body damage with 100 HP, Q2).

**Marks:** **Decided** means it's recorded in [[Decisions]] or [[Core]]. **Recommended** means Claude's pick, pending Jaketa12's OK. A Recommended pick tied to Q3 to Q31 is now Decided ([[Decisions]] 2026-12-02 "Sniper plan: questions 1 to 9 answered" and "Sniper plan: questions 10 to 31 decided"). Q1 and Q2 were answered differently: the sniper is rolled and never guaranteed, though still a primary in gun slot 1 (Q1), and body damage is 50 (Q2; confirmed by Jaketa12 on 2026-12-03: two body hits kill, a headshot kills). Every pick that changes how the sniper plays, or touches approved code, is also listed under "Questions 1 to 9" or "Decided questions (10 to 31)"; config starting values are tuned in the play-test instead. **Qn** is question n below; **Core Qn** is one of [[Core]]'s. **reading:** means a reading to confirm. Numbers from other games are from memory, not checked against patch notes. Line numbers and names from other branches are from the heads on 2026-12-02 (`friend/rounds` c78b994, `friend/arms` 3ad9a74, `jake/menus` 289aa36) and will move.

The sniper is a scoped, bolt-action, hitscan gun. Decided: it's in the roll pool like every other weapon and never guaranteed, so you only have it when the roll gives it to you (Q1). It's a primary, so a rolled sniper sits in gun slot 1 (Decided, Q1; no weapon list exists yet; the only trace is the skin guide's "Meridian Tube" concept, tagged "weapon list pending"). Its job is long sightlines: the zoom makes a small head hittable far away. It isn't the only one-shot weapon, because every weapon kills with one headshot (Decided).

What keeps it fair:
- A body hit never kills, because only headshots kill in one shot (Decided). Body damage: 50 (Decided, Q2).
- Every shot unscopes you, and the bolt takes 1.25 s (Decided, Q3 and Q10).
- The scope glints at everyone past 40 studs while scoped, everyone sees the tracer, and the shot is heard across the map (Recommended, Q24 to Q26).
- Smoke is "an out against a long gun" (Decided, [[Core]]). A counter for every perch (a flank, a broken sightline, cover below) is a suggestion only ([[RV-Dockyard-Rooftop-Sniper-Overlook]]). Anything 9 studs or higher can't be reached (Decided 2026-12-02), so those spots are never perches.
- The server checks every shot (Decided: the server validates every hit).

## As built (PR 16, 2026-12-03)
**Where things are:**
- `src/shared/Weapons/Sniper.luau`: every number, key, sound, clip name and grip offset. `Hitbox.luau`: the head sphere and body (a capsule up to the waist, then a chest box up to the shoulders) both weapons use (moved out of `Knife.luau`). `Loadout.luau`: gun slots 1 and 2 (keys 1/2, D-pad left/right) and `DevGuns`. `SniperModel.model.json`: the rifle.
- `src/server/Weapons/SniperService.luau` checks shots; `HitTest.luau` is the hit maths shared with the knife.
- `src/client/Weapons/SniperController.luau` (scope, prediction, effects, glint) and `HitFeedback.luau` (shared with the knife).
- Hooks in cafinnell's files, for his review in the PR: `CameraController.setZoom` and `kick`, `MovementController.setScoped`, `Viewmodel.setHidden`, `setLeftGrip`, `setHoldOffset` and `stop`, a `CharacterPoser` rifle hold, and five baked clips in `build_arms.py`.

**Differences from the plan** (each also in [[Decisions]] 2026-12-03 "The sniper is built"):
- **Slots:** `Gun1 = "Sniper"` and `Gun1Ammo` are character attributes. Until the roll exists, `Loadout.DevGuns` gives every player character the sniper in slot 1, in Studio only; dummies keep the knife.
- **Reload is asked for by the client** (`"Reload"`), the automatic one too; the server refuses it during the bolt and the equip delay, except in their last 0.3 s (`RewindMax`), because after a stall the server's clock for them runs late. The magazine still fills `ReloadTime` after both end (PR 211). A reload within `Tolerance` of its end counts as done, on a switch too (PR 211).
- **The server unscopes right after spending the bolt and round** (step 4), not at step 6, so a shot dropped for a bad origin still unscopes and the glint stays in step.
- **Dead characters aren't hitboxes:** a corpse doesn't block or take a shot.
- **Scope-on is refused** while Frozen, while dead, and during the equip delay, the bolt and a reload, except in their last 0.3 s (`RewindMax`, PR 211). Scope-off is always accepted. The scope cap counts only Scope-on.
- **Scoped walk speed starts when the scope starts,** not at full scope, so a quickscope doesn't skip the slowdown. The `Scoped` attribute (which hides the dot) turns on at full scope.
- **No scoping in the third-person lobby.** Firing still works there, from the server's eye point.
- **Left hand on the rifle is code IK** (`Viewmodel.setLeftGrip`); the clips only move the right arm. The right arm is lowered while the rifle is out (`Sniper.HoldOffset`, which must match `SNIPER_HOLD` in `build_arms.py`), because the knife guard pose put the stock over the top right of the screen.
- **Rifle tuck:** a wall between your eye and the muzzle tips the rifle down (`TuckProbe`, `TuckAngle`), so it doesn't sink into cover.
- **Sounds:** all weapon sounds, the knife included, go through an `Effects` SoundGroup set from the Master and Effects volumes. At the default Master of 80 the knife is at 0.8 of its old volume. Your own shot is a Sound in that group, not `PlayLocalSound`.
- **Left out:** the 0.05 s overlay fade (separate black frames would show seams), gamepad and touch sensitivity while scoped (only the mouse is scaled), and a dedicated sniper image (the hotbar and kill feed used `WeaponRifle`). → 2026-12-07: `WeaponSniper`, a flat silhouette in the same style, uploaded to the group in PR 28 ([[Guns-Plan]] Q11).
- **Moving targets** (1a39da3, after Jaketa12 found shots missing a walking dummy): dummies are rewound through a Heartbeat trail of their root, and `InterpDelay` is the measured 0.15, not the guessed 0.05. Test in sap-test: scoped head-centre shots at a dummy crossing at sprint speed (26), aimed at the frame on screen, needed 168–178 ms of rewind. The old window covered 0 of 15; the new one covers 15 of 15, and the server landed 44 of 45 head hits over three runs. → 2026-12-21 (PR 187): the rewind is `min(2 × age + delay, RewindMax)`, where the delay is `PlayerInterpDelay` 0.04 for a player shooting a player and `InterpDelay` 0.15 for dummies, bots and anything a bot shoots.
- **Body shots** (412687a, 26aeb1d and a87f9d8, after Jaketa12 found that sniper body shots on the walking dummy did no damage):
  - **Cause:** the plan's body capsule had a rounded top that ended 0.2 below the shoulders, and the head sphere filled the rest. As the dummy walks in, waist-high cover hides everything but the top of its chest. So a body shot missed, or scored a headshot when aimed at the middle. Measured: 20% of the visible torso missed, and the centre band 0.8–1.0 above the root counted as head. The damage path was fine.
  - **The fixed body now:** the `TorsoRadius` capsule up to the waist (flat-topped there), then a box the shape of the blocky torso. UpperTorso measures 2 × 1.6 × 1, so the box is 2 wide and 1 deep (`ChestDepth`), turned to the victim's facing, with a flat top at `ShoulderHeight` 1.0. A player's facing is rewound with the position (PR 177), and so is their slide lean when another player shoots them (PR 199).
  - **While sliding,** the box keeps its height and moves `SlideChestBack` (0.6) back. The pose leans the torso back, but its front top edge stays near 1.0.
  - **Still not body parts** (Q9): it's still a fixed hitbox. It still has no near-miss allowance (Q30), and arms aren't in it.
  - **Offline checks:**
    - Level shots at the whole visible torso are body: 1025 of 1025, against 673 before.
    - Aims rising into the head stay headshots.
    - Head-on hits at a slider's chest are body: 0 wrong headshots, against 137.
    - A steep shot onto cover in front of the chest doesn't count.
    - The trade-off: more slider head shots now score body (200 against 60 head-on).
  - **In play:** body hits did 50 on a standing dummy, on the walking dummy in a round (scoped and unscoped, 3–48 studs) and on a second player, with every second hit killing. Self-checks guard each case.
- **Moving shooters: the origin check can wait** (61a9260, 2026-12-04, after Jaketa12 found that no shots counted while backing away from the dummy; [[Decisions]] 2026-12-04):
  - **Cause:** Roblox shows the server a moving player's character late: 0.155 s walking at 18, about 0.2 s setting off (measured in sap-test). The server's eye trailed the camera by 2.6–3 studs, past step 5's allowance of about 1.7 studs at walk speed, so every shot fired while moving was dropped.
  - **Now** (PR 170, [[Decisions]] 2026-12-19): an origin on the server's observed movement path (`GunShot.movingEye`) is accepted at once up to `OriginMax`. Past `OriginMax` a shot waits, up to `OriginCatchUp` (0.3 s), for the server's eye to come within `OriginMax` (`GunShot.capLead`). If it doesn't, the origin is pulled back to `OriginMax`. A shot also waits when a wall blocks the line from the server's eye to its origin, as just round a tight corner: until `OriginCatchUp` after it arrived, for the eye to see the origin from within the allowance it had on arrival. If it never does, the shot is refused (PR 200). Only step 5 and the end of step 9 yield. The character list is built after `capLead`'s wait, and the shared ray filter is set again after every wait. Since PR 194 an origin past the allowance and off the path is no longer swapped for the server's eye: the shot is traced from it (`Context.Claimed`), still within `OriginMax` and with a clear line, and each hit waits to be backed by the server's eye (steps 8 and 9).
  - **In play (sap-test, Target Dummy):** hits walking backward (resolved 0.18 s after firing), strafing at 18 and 11, sprinting at 26, backing off while jumping (one shot mid-air) and standing. An origin faked 2.5 studs to the side while standing was dropped.
  - **Trade-off:** a moving shooter's hit lands up to 0.3 s late, so others see the tracer and damage late. Not checked on a live server, where ping adds to the delay.
- **The scoped mouse ratio** is tan(24/2)/tan(80/2) × ADS sensitivity, with the Field of view setting (default 80) in place of 80 since [PR 35](https://github.com/Jaketa12/duel-game/pull/35); before that it used `BaseFov` 80. ADS sensitivity now defaults to 1.0.

**Play-test (sap-test, one player):** passed: scope (FOV 80→24 in 0.3 s, then the overlay; sensitivity 0.253 scoped; walk 12, no sprint or slide), bolt and re-scope at 1.25 s, a 300-stud scoped headshot, thin walls blocking, unscoped spread 2.7–3.8° (inside 4°), damage (50 body, headshot kills, body plus knife leaves 15), the magazine and both reloads, a full magazine every round and respawn, every cheat in the PR's list dropped or spread, death while scoped resetting everything, the HUD over the overlay, the kill feed icons, no script errors. **Two players** (Studio Server + 2 clients, 2026-12-03): body hits for 50 and kills on a standing, a strafing and a walking player, and the victim's client got every `Shot` message. **Not covered:** what the other player sees (tracer, positional sound, glint), the victim's red flash, lag (`RewindSlack` and `OriginSlack` still need a live-server check), a sliding victim in play, the client blocking scope in the countdown, a vault or menu unscoping you, the `MaxRange` 200 test, the sounds by ear, and the third-person rifle angle by eye. Task: [[Tasks]] → Up next, "Sniper follow-ups".

**Testing tip for the Studio MCP:** `execute_luau`'s `require` gets its own copy of each module, so it can't drive module state (`CameraController`, `MovementGuard.exempt`). Teleporting a player's character from it gets put back by MovementGuard: walk there with `character_navigation` instead. To aim, bind a RenderStep just after `Enum.RenderPriority.First` that sets `Camera.CFrame`. Test dummies must sit directly in Workspace, since only Models with a Humanoid there count as characters. For hit-rate tests, leave the dummy without the TrainingDummy tag: `canDamage` refuses it, so it never dies, and the Shot message's `Body` still says whether its hitbox stopped the shot. Fire through the `Weapon` remote (`Scope` true, wait 0.4 s, then `Fire` with the origin at the eye and the aim at what the client draws). To measure the draw delay, record the dummy's root on the server (Heartbeat) and the client (RenderStepped) against `GetServerTimeNow`.

## Before any code (after the merges)
1. Run `git pull` in `vault/` and re-read Handoff, Tasks and Decisions. Pull `main` and cut `jake/sniper` from it. Add and claim "Sniper" in Tasks.md → Doing (@Jaketa12, branch `jake/sniper`).
2. Read the merged knife code. Every name here that comes from [[Knife-Plan]] (`Loadout.isOut`, `Loadout.setGun`, `KnifeService`, `LoadoutController`, the `Weapon` remote, the hit test) may have changed.
3. Questions 1 to 31 are answered ([[Decisions]] 2026-12-02).
4. Ask cafinnell for the hooks below: `CameraController.setZoom` and `CameraController.kick`, `MovementController.setScoped`, and `Viewmodel.setHidden` plus the rifle hold and clips. They're his files. If he'd rather add them himself, wait for that.
5. Check whether Roblox's Server Authority mode (an early-access beta in 2025) is out and offers hit rewind. If it does, read it before building "Lag rewind". reading: it may still be in beta; nothing here depends on it.

## What the player gets
All Recommended except where marked Decided.
- **Slot:** only when the roll gives it to you (Decided, Q1); it then sits in gun slot 1, key **1** (slot 1: Decided, Q1; keys 1 and 2 = primary and secondary: Decided 2026-12-01). The knife stays on **Q** / **D-pad up** (Decided).
- **Fire:** left click or R2, the same buttons as the knife swing. One press, one shot.
- **Scope:** hold right click or L2 (Q22). Right click was kept free for guns (Decided 2026-12-01). Release to unscope.
- **Reload:** R, or X on a controller (Q17). It also reloads by itself when the magazine runs out.
- **Damage:** a headshot kills (Decided). A body hit does 50 (Decided, Q2), so two body hits kill. A body hit plus one knife hit (35) leaves 15 HP; a second knife hit kills.
- **Bolt:** 1.25 s between shots (Q10). Each shot unscopes you (Q3). If you still hold scope, it scopes back in when the bolt finishes.
- **Equip:** every switch plays the equip move and sound, then `EquipTime` (Decided 2026-12-01 for every switch). Recommended: 0.75 s for the sniper (Q12).
- **Not in this version:** a second zoom level, bullet drop, wallbangs, damage falloff, leg damage, shell casings, near-miss whizz, kill cam.

## Slots, equipping and how the sniper plugs in
It follows the weapon module contract in [[Knife-Plan]] → "Slots, equipping and how guns plug in".

**Changes to the knife** (all Decided, Q9). The knife plan says a gun plugs in with nothing else changing. These touch approved knife code or its plan:
- **Hitbox config:** `HeadHeight`, `HeadRadius`, `SlideHeadBack`, `TorsoRadius`, `BodyDown` and `EyeHeight` move from `Knife.luau` to a shared `Hitbox.luau`. `BodyRadius` stays in `Knife.luau`.
- **Shared modules:** the hit test moves out of `KnifeService` into `HitTest.luau`, and hit feedback out of `KnifeController` into `HitFeedback.luau` (the knife plan already moves feedback for the first gun).
- **`onAction` stays `onAction(character, action, arg)`:** Fire sends one table as `arg`, so the contract doesn't change.
- **Rate limit:** Equip keeps the knife's `MaxEquipsPerSecond` (10). Scope gets its own cap (`MaxScopesPerSecond` 10, in `Sniper.luau`), because it's the only sniper action that writes a replicated attribute (`Scoped`) with no bolt, ammo or reload check limiting how often. Fire and Reload also write attributes (`Gun1Ammo`, `Scoped`), but the bolt, ammo and reload checks drop extra requests in O(1), like the knife's cooldown.
- **Lag rewind:** the knife doesn't get it now. The trigger in its plan's "Later → Lag rewind" stands: only after a two-device test shows misses. Then it calls the sniper's rewind (`positionAt`) instead of adding `samplesOf`.

**How it plugs in:**
- **Config:** `src/shared/Weapons/Sniper.luau`. Register the sniper in both loadout modules' weapon tables.
- **Filling the slot:** `Loadout.setGun(model, "Gun1", "Sniper")`, added in this PR (the knife plan left it for the first gun).
  - The roll doesn't exist yet (`RollTime = 0`). Until it does, `Loadout.DevGuns = { Gun1 = "Sniper" }` fills slot 1 on every spawn, in Studio only. It's a test aid: in real matches the sniper comes only from the roll (Q1).
  - The lobby target dummy can be shot through `DevGuns`, using `canDamage`'s `TrainingDummy` case.
- **On spawn:** the first filled gun slot comes out, so a rolled sniper comes out, with a full magazine and unscoped (Decided, Q14; the knife plan's server section does this, but its "Later" list leaves the choice open until slots can be filled).
- **Free-for-all minute reroll** (Decided for casual; reading: ranked too): losing the sniper unscopes, cancels a reload and clears its bolt and ammo state. Gaining it gives a full magazine (Decided, Q5). What comes out in its place is the Loadout's call, made when the roll exists.
- **Client:** `SniperController` has `equip()` and `unequip()`, and listens for fire, scope and reload only while the sniper is out. `unequip()` unscopes and cancels a reload.
- **Server:** `SniperService` has `attach(model)` (the world rifle) and `onAction(character, action, arg)`. Loadout only routes actions to the weapon that's out. When the client takes out a gun the server already has out (back from the gadget), Loadout sends that gun `CancelReload`, because the client's reload ended when the gun went away (PR 211).
- **Remote:** the knife's one `Weapon` RemoteEvent. New actions: `("Scope", on)`, `("Fire", { Origin, Aim, Scoped, ShotTime })` and `("Reload")`. Server → client: `{ Type = "Shot", ... }` (step 11 below).
- **Slot ids:** the Hotbar and the knife plan use `Gun1` / `Gun2`; the Loadout screen's `FakeData.SlotId` uses `Primary` / `Secondary`. Recommended (Q15): `Gun1` is the primary and `Gun2` the secondary, and the Loadout screen maps them.
- **Hotbar:** the match HUD calls the existing `Hotbar` component's `setSlot("Gun1", { weapon = "Sniper", image = Theme.Images.WeaponSniper, ammo = n })`.
  - The ammo is a server-set `Gun1Ammo` attribute on the character. The Hotbar shows only the magazine number, which fits an unlimited reserve.
  - `Theme.Images` has no sniper silhouette (only grenade, knife, pistol and rifle), and `Weapon.Kind` has no `Sniper`. Add `WeaponSniper` from a Figma "Weapon/Sniper" frame like the others. Until then the slot shows `WeaponRifle`.
- **Controller buttons for gun slots** were left "picked when guns exist" (knife plan). Recommended (Q16): D-pad left for slot 1 and D-pad right for slot 2, in `Loadout.luau`. A, B and L3 are movement ([[Movement]]); X is this plan's reload pick (Q17), so the two stand or fall together.

## canDamage gates every hit
- Follows [[Rounds]] → For weapons: every hit passes `RoundService.canDamage(attackerCharacter, victimCharacter)` right before `Humanoid:TakeDamage`, with nothing that yields in between. Unlike the knife, which gates candidates first, the sniper hit-tests every other character first so a non-target blocks the shot, then gates the nearest hit (Recommended, Q28). In a match, a fighter's shot leaves out everyone who isn't in it, so a lobby player's body doesn't block it (PR 220).
- **Startup:** `Main.server` calls `SniperService.start(RoundService.canDamage, RoundService.creditHit)` next to `KnifeService.start`. After a hit lands, SniperService calls `creditHit(attackerCharacter, victimCharacter)` so the round recap names who made the kill (added 2026-12-02 by the fix for Jaketa12's Claude's PR #2 code review). Until then the gate denies everything. SniperService never requires RoundService.
- **Nothing new in `canDamage`.** It covers 1v1 fights and the lobby target dummy. Team modes and free-for-all aren't in it yet (see "Known limits").
- **Final check:** after building, `TakeDamage` appears only in `KnifeService` and `SniperService`.

## How the server checks a shot
**What the client sends, and why it's more than a direction.** [[Rounds]] says "the client sends only a look direction". A sniper can't work that way (Decided change, Q7):
- **Origin:** the server's copy of a moving shooter is behind them. A sliding shooter at 50 studs/s with 100 ms of lag is about 2.5 studs back on the server. A ray from there, parallel to the aim, misses a 0.7-radius head at any range. So the client sends its camera position, and the server checks it.
- **Shot time:** the shooter aims at where they saw the victim, which is in the past. So the client sends `workspace:GetServerTimeNow()` at the moment it fired, and the server clamps it.
- **Scoped:** which accuracy the client used. The server only accepts `true` if its own timing agrees.
- Never a victim, a hit point, damage or a headshot flag.

The server runs these steps in order, with no yields except step 5's two waits and the one at the end of step 9:

0. **Attacker:** the sender's `player.Character` (never a model from the client), alive, with a HumanoidRootPart. Otherwise drop.
1. **Sniper out:** `Loadout.isOut(attacker, "Sniper")`: it's the slot that's out and its equip delay has passed. Otherwise drop.
2. **Inputs:** `arg` is a table. `Origin` is a finite Vector3. `Aim` is finite with length 0.9 to 1.1, then normalised (the knife's `readDirection`). `Scoped` is a boolean. `ShotTime` is a finite number. Otherwise drop.
3. **Ammo:** not reloading, and the magazine isn't empty. Otherwise drop.
4. **Bolt, on a schedule** (the knife's rule): drop if `now < nextAt − Tolerance`, otherwise `nextAt = max(now, nextAt) + Cycle`. A miss uses the bolt too. The magazine goes down by one. The table is weak-keyed by model.
5. **Origin and the server's eye:**
   - The server's eye is `root.Position + Vector3.yAxis * EyeHeight`. A world-up offset, never `root.CFrame * offset`, and never the Head part.
   - The origin must be within `OriginSlack + speed × (age + 0.05 s)` of that eye, capped at `OriginMax`: 0.75 studs standing still, 3 at most. `speed` is the length of `MovementGuard.recentVelocity(player)`, the velocity between its last two samples taken after the last grace ended. It's nil during a grace window, because the guard keeps no samples then: 2 s after a spawn, 1 s after a put-back or a `CharacterSpawner.place`. The player can move during that time, so the allowance is `OriginMax` until two real samples exist (Decided, Q7). A launch's flight is the exception: its samples are kept, so the speed is measured, and the allowance is still capped at `OriginMax` (PR 173). `age` is the clamped age from "Lag rewind". A fixed 3 studs would let a player standing behind a corner shoot from 2 studs out (the body is 1.8 wide) or from 3 studs above cover.
   - Line of sight starts at the server's own eye: root → eye and eye → origin must both be clear, so the origin can't sit through a ceiling or a wall. Just round a tight corner the server's eye is still on the near side. So when only eye → origin is blocked, the shot waits, until `OriginCatchUp` after it arrived, for the eye to see the origin from within the allowance it had on arrival. If it never does, the shot is refused (PR 200).
   - An origin past the allowance and off the observed movement path is no longer swapped for the server's eye (PR 194). The shot is traced from it (`Context.Claimed`), still within `OriginMax` and with a clear line.
6. **Accuracy:** scoped only if the client says so and the server agrees: it has the shooter scoped, and `now − ScopedSince ≥ ScopeInTime − Tolerance`. Otherwise the server picks a spread for `aim` ("Spread" below). Then the server unscopes the shooter (every shot unscopes).
7. **World ray:** `workspace:Raycast(origin, direction * MaxRange, params)`.
   - `FilterType = Exclude`, with every character and dummy in the list. Characters are tested as fixed hitboxes in step 8, so hats and held weapons never block or catch shots.
   - `RespectCanCollide = true`, so walls, crates and the arena barrier stop it. Decorations with CanCollide off don't.
   - It gives `worldDistance`, or `MaxRange` (the range limit) when it hits nothing.
8. **Hitboxes, rewound:** the knife's fixed head sphere and body capsule (the approved Knife-Plan's fixed head sphere; Decisions 2026-11-30 allows either that or one head size for everyone), at the rewound positions from "Lag rewind".
   - Every character and dummy other than the attacker is tested, not only the ones `canDamage` allows, so a non-target in the way blocks the shot (Q28). In a match, a fighter's shot passes through anyone who isn't in it (no `RoundMember` attribute), so a lobby player can't block it (PR 220). The shot starts inside the attacker's own head sphere, so testing the attacker would block every shot.
   - The nearest entry along the ray, closer than `worldDistance`, is the hit. Head or body is whichever the ray enters first at the chosen rewind step (the knife's rule; see "Lag rewind").
   - No near-miss allowance (Recommended, Q30): the body capsule is `TorsoRadius` (1.0), not the knife's `BodyRadius`. At range a near-miss allowance acts like aim assist.
9. **Back-check:** a clear ray from the hit point back to the origin. It catches an origin hidden inside a wall, since a ray that starts inside a part doesn't detect it.
   - From a claimed origin (step 5, PR 194), each hit then counts only once the server's eye sees the point that was hit, or comes within `OriginSlack` of the origin, up to `OriginCatchUp` after the shot arrived (`confirm` in `GunShot`).
10. **Gate and damage:** `canDamage(attacker, victim)`, then straight away `TakeDamage(Humanoid.MaxHealth)` for a head or `TakeDamage(BodyDamage)` for a body. Damage only comes from config and is never negative, since a negative TakeDamage heals.
11. **Tell clients:** `{ Type = "Shot", Attacker, From, To = hit point, Spread, Victim?, Head?, Killed? }` on the `Weapon` remote, to every player within `FxRadius`. `From` is where the rays start. `Spread` is true when step 6 turned the aim (PR 211). Every field is set by the server.

**Scope requests:** `("Scope", true)` is accepted only while the sniper is out, the character isn't `Frozen` (`MoveState.FrozenAttribute`), and the equip delay, the bolt and any reload are over or within `RewindMax` (0.3 s) of it (PR 211: after a stall the request can arrive before the server's clock for them ends). It sets `ScopedSince = max(now, readyAt)`, where `readyAt` is the latest of those three ends, and a server `Scoped` attribute on the character, which other clients use for the glint. Counting from `readyAt` means asking early gains nothing and `Tolerance` is only taken once: the earliest scoped follow-up the server allows is 1.45 s, against the honest client's 1.55 s. `("Scope", false)`, a shot, an unequip, a reload starting, `Frozen` and losing the sniper to a reroll all clear both. Death needs nothing, since the state is per character model.

## Spread (noscopes)
Decided (Q4). The server picks the spread, so the client never knows it in advance.
- When a shot isn't fully scoped (step 6), the server turns `aim` to an even random point inside the `UnscopedSpread` cone, using its own `Random`.
- The client plays the muzzle flash, sound and arm clip at once, but draws its own noscope tracer and impact from `Shot.To`, one round trip later. Scoped shots have no spread, so a fully scoped shot's own tracer is drawn at once from your muzzle down the crosshair. Only an unscoped or quickscoped shot's tracer waits for `Shot.To`. If the server spread a shot your client drew as scoped (`Spread` in the reply), a second tracer shows where it really went (PR 211).
- No seed, no shot counter, nothing shared: a cheat can't predict the spread and send its aim turned the other way, and a dropped shot can't put later tracers out of step.
- SniperController's `tryFire` comment explains why unscoped shots aren't predicted.

## Lag rewind
Decided (Q6). Without it, a 100 ms player shooting a target sprinting at 26 studs/s aims about 2.6 studs behind where the server has them (more with Roblox's interpolation), and 4 to 5 studs behind a slider. A 0.7-radius head is unhittable. The knife got away without rewind thanks to short range and a generous hitbox.
- **Positions:** `MovementGuard` already keeps every player's root samples for 3.5 s, but they're private (`Track.Samples`). Add two read-only calls:
  - `MovementGuard.positionAt(player, clockTime): (Vector3?, Vector3?, boolean?)`, the position, the flat facing (PR 177) and whether they were sliding (PR 199), from the two samples around that time. Nil when no two samples bracket the time: no track, a new character, or a time inside a grace window. Then the hit test uses the victim's current root. Dummies (Humanoid models with no Player) are rewound the same way, through a trail of their root that SniperService keeps every Heartbeat (`trailAt`, added 2026-12-03).
    - The guard's Heartbeat clears the samples every frame while any grace lasts, except a launch's flight (exempt with `launch = true`), which keeps its samples, so `positionAt` keeps rewinding a launched player (PR 173). A spawn (2 s), the guard's own put-back (1 s) and `MovementGuard.exempt` (which `CharacterSpawner.place` calls) each start one.
    - While `ENFORCE` is false, as it is now, no sample is added after a grace and every sample is real (PR 214). While it's true, the guard puts the anchor back when a grace ends, as a sample dated to the grace's start (except after a launch). For up to `RewindMax` afterwards, that sample and the first new one bracket the whole grace. So `positionAt` skips the seeded sample and returns nil for any time before the grace ended, instead of drawing a straight line across the grace. This only happens while `ENFORCE` is true. While it's false (as now) nothing is put back, so every sample is real and none is skipped ([PR 214](https://github.com/Jaketa12/duel-game/pull/214)).
  - `MovementGuard.recentVelocity(player): Vector3?`, for the origin check (step 5). Same rule: it skips the seeded sample, and it's nil with fewer than two real samples.
- **Which moment:** `age = workspace:GetServerTimeNow() − ShotTime`, clamped to 0 .. `RewindMax`. The shooter saw the server's state from one download plus Roblox's interpolation before `ShotTime`, and `age` only measures the upload. So `rewind = math.min(2 × age + delay, RewindMax)` (it takes the two legs as equal), where the delay is `PlayerInterpDelay` 0.04 for a player shooting a player and `InterpDelay` 0.15 for dummies, bots and anything a bot shoots (PR 187), and `seenAt = os.clock() − rewind`. The samples use `os.clock()`, so the server converts through the rewind.
- **The test:** each victim's head and body at roots from `seenAt − RewindSlack` to `seenAt + RewindSlack`, in 7 steps, with the older end clamped at `os.clock() − RewindMax` and the newer end at `os.clock()`.
  - Each step applies the knife's enters-first rule on its own. The hit is the hitting step closest to `seenAt`, and it's a headshot only if the head was entered first at that step.
  - Mixing steps would turn neck and shoulder hits into headshots: a sprinter moves 1.3 studs in 0.05 s, more than the 0.7 head radius.
  - A `ponytail:` comment there says it's generous to the shooter by up to `RewindSlack` either side, to narrow if play-tests show hits behind targets.
- **The slide:** when a player shoots a player, the lean (`SlideHeadBack`, `SlideHeadDown` and `SlideChestBack`) follows whether the victim was sliding at that step (PR 199). When a bot shoots, or a bot or dummy is shot, it uses the victim's MoveState now. A step with no two samples around it, for a player or a dummy, is tested where the victim is now.
- **Numbers:** `RewindMax` 0.3 s caps the whole window, so a victim can be hit at most 0.3 s after reaching cover. It covers pings to about 220 ms between players, about 95 ms against bots (0.065 of it is `RewindSlack`; PR 187). → 2026-12-03: `InterpDelay` is measured, no longer a guess. Roblox drew a server-walked dummy 0.14–0.154 s late (median 0.147) at 1 ms ping in sap-test, so it's 0.15 (it was 0.05, which made shots at moving targets miss). `RewindSlack` stays 0.05; re-check it on a live server.
- **Cost:** at most `RewindSteps` (9) steps per character, plain math. A step where no ray passes near the body is skipped before its hitbox is built (PR 214). With 18 other bodies on the server, one bullet takes about 105 µs (about 198 µs before).
- **Never move real character parts back** on the server. Each client owns its character's physics.
- **The knife** gets no rewind for now. If a test shows misses, it uses this rewind (Q9).

## Scope
All Recommended. ADS for guns is still open ([[_Feel]]). The only traces are PR #6's "ADS sensitivity" setting and the AIM touch button on the Figma "P2 Phone — HUD (touch)" frame ([[UI-Plan]]).
- **Zoom:** one level, about 4× (Q21). The vertical FOV goes from 80 (`Camera.BaseFov`) to `ZoomFov` 24, from `fov = 2 × atan(tan(40°) / zoom)`.
  - Why 4×: the head hitbox is 1.4 studs across. At 1080p that's about 9 px at 100 studs without zoom, and 36 px at 4×. Arena1v1, the only arena so far, is 100 × 60, so its longest sightline is about 117 studs. Revisit the zoom for bigger 4v4 and free-for-all maps ([[Core]] suggestion).
  - `ZoomFov` is fixed and ignores PR #6's FOV setting (70 to 100, default 80, interim), so everyone's scoped view is the same (skin guide rule 8 asks the same of skins: same zoom, no wider view). From FOV 90 it's nearer 4.7×.
- **Scope-in time:** 0.3 s (Q11). The FOV eases to 24 over exactly `ScopeInTime` while the rifle rises. When it finishes, the viewmodel hides and the overlay shows (0.05 s fade). The overlay showing is the cue that you're accurate. Competitive shooters sit at roughly 0.2 to 0.4 s.
- **Unscope:** instant. The FOV snaps back to the base FOV in one frame, the overlay hides and the viewmodel shows.
- **What unscopes you:** every shot, a reload, a switch, a vault or mantle, death, `Frozen`, the round ending, losing the sniper to a free-for-all reroll, `MenuOpen` and `MovementInput.blocked()`.
- **Accuracy:** fully scoped, no spread: the shot goes through the reticle's centre. Anything else, a quickscope before 0.3 s included, spreads inside `UnscopedSpread` (4°, the cone's half-angle): within 1.4 studs of the aim point at 20 studs (a 2.8-stud circle). A noscope still lands body hits up close.
- **Sensitivity** (Q23): mouse turning while scoped is scaled by `tan(ZoomFov / 2) / tan(currentFov / 2)`, times PR #6's `AdsSensitivity` setting (the `SettingAdsSensitivity` player attribute, 0.1 to 1.1, default 1.0; `SniperController` reads it).
  - The ratio keeps a mouse sweep moving the view the same share of the screen: 0.25 at FOV 80, about 0.21 at 90 and 0.18 at 100. It's worked out on each scope-in, so a FOV setting change counts.
  - Through `UserInputService.MouseDeltaSensitivity`, restored on every unscope. Check in the play-test that the default camera honours it. The Mouse sensitivity setting uses the same property, and both go through one place: `CameraController.applyMouse` (PR 35), which multiplies them.
  - It doesn't touch gamepad or touch turning. Later, with platforms (Core Q11).
- **The camera owns the FOV.** `CameraController` writes `camera.FieldOfView` from its spring every frame, so a tween would be overwritten. New call (cafinnell's file): `CameraController.setZoom(fov: number?, seconds: number?)`; since PR 35 a third argument is the ADS sensitivity.
  - With a number, the FOV eases to it over `seconds` (the sniper passes `ScopeInTime`) on its own timer, not through the FOV spring. That spring runs at 3 Hz, so it would still be about 1.3° short at 0.3 s and wouldn't follow `ScopeInTime`. The sprint and slide FOV kicks, bob, breathing sway, strafe roll and vault pitch fade to zero.
  - With nil, it calls `fovSpring:Reset` at the base FOV, so the view snaps back instead of taking about 0.25 s through the spring, and the effects come back.
  - The shot follows `getBaseCFrame()`, so any bob left on the scoped camera would put the reticle off the aim.
- **Overlay:** `SniperController` draws its own ScreenGui at DisplayOrder 14, with `IgnoreGuiInset = true` and `ScreenInsets = None` (like `MatchHudCentre`), so it covers the top-bar strip and the hole sits at the true screen centre.
  - 14 is under the match HUD (`MatchHud`, 15), so the HP bar, timer, score and kill feed draw over it. The round screens (20) and the hit marker (`MatchHudCentre`, 21) are above. A shared DisplayOrder with `MatchHud` would draw in no fixed order.
  - Black with a round hole about 90% of the screen height, thin black crosshair lines and a centre dot. No mil-dots, since there's no bullet drop.
  - One uploaded image (a ring with a transparent centre) plus black Frames on the sides for wide screens. It goes in Figma first, like the other UI art.
  - The UI rule "Clear centre: only the dot crosshair and the hit marker go there" (UI-Plan) has a written exception for the scope (Q8, added to UI-Plan on 2026-12-02).
  - While scoped, the client sets a local `Scoped` attribute on the LocalPlayer, and the match HUD hides its dot crosshair. The HP bar, timer, score, kill feed and hit marker stay. → 2026-12-03: put `Scoped` into `RoundHud.refresh`'s crosshair rule, not a separate `setCrosshair` call ([[Decisions]] "The in-match HUD is hooked up").

## Damage and headshots
- **Headshot:** `Humanoid.MaxHealth`, not a setting (Decided: every weapon kills with one headshot).
- **Body:** 50 (Decided, Q2; confirmed by Jaketa12 on 2026-12-03). Max HP is 100 (Decided, Q2). Nothing sets it yet: it's a new Humanoid's default, which `RoundService` copies at spawn, and the two-hit kill needs it to stay exactly 100. So:
  - under 100, so a body hit never kills (the Decided rule "only headshots kill in one shot")
  - two body hits kill (exactly 100)
  - a body hit plus a knife hit (35) doesn't kill (85); a body hit and two knife hits do (120)
  - For comparison: Counter-Strike's scout does about 88, its AWP about 115 (a body kill). Ours is lower than both, so a body hit only sets up a kill.
- **The time-out:** more health wins when time runs out, and there's no regen (Decided). One body hit is a 50-health lead, so a sniper who lands one and hides can still win the time-out. Watch it in play-tests (Q2). → 2026-12-03: answered. Hiding after a hit is a valid strategy and the time-out rule stays ([[Decisions]]); don't flag it.
- **No leg zone, no falloff, no wallbangs** (Decided, Q30). 50 at any range up to `MaxRange`. Every CanCollide part stops a shot; accessories don't.

## Fire rate, bolt and ammo
All Decided (Q10 and Q5).
- **Bolt:** 1.25 s shot to shot (the scout is about 1.25 s, the AWP about 1.46 s).
  - A scoped follow-up takes 1.55 s (1.25 + 0.3) for an honest client, because each shot unscopes you. The server's floor is 1.45 s ("Scope requests").
  - The fastest two-body-hit kill is 1.25 s. The knife's three body hits take 1.0 s.
- **Magazine:** 5 rounds, unlimited reserve. This answers [[Core]] Q12 for the sniper (Q5); other guns are still open. Team-mode rounds are 2 minutes and start with a full magazine; in free-for-all each roll that hands you the sniper refills it. A limited reserve adds HUD and pickups for little gain.
- **Reload:** 2.5 s, refilling the whole magazine at the end. It starts by itself after the bolt when the magazine is empty. A reload press during the bolt or the equip delay isn't lost: the reload starts when they end, unless you switch first (PR 227). A switch cancels it, unless the server has 0.1 s (`Tolerance`) or less of it left: then the magazine fills first (PR 211). An empty click plays dry fire.
- **No quickswap trick:** the bolt keeps counting while the sniper is away. Switching to the knife and back never skips it.
- **The server is the truth** for the magazine, the bolt and the reload. The client predicts them so they feel instant.

## Arms contract (first person)
From PR #3: `Viewmodel.play(name, speed?)`, `Viewmodel.getClipTiming(name)` and `Viewmodel.getGrip()` (the right hand's `RightGripAttachment`; look it up each time, since the arms are rebuilt). New clips are keyframed in `assets/arms/build_arms.py` and regenerated, never edited by hand ([[Arms]]). Ask cafinnell for:
- **Two hands:** a rifle hold with the left hand at the model's `GripL`. Today the arms have one right-hand grip and play one clip at a time, so the hold needs a looping idle clip or a pose layer. If neither can be done, stop and ask before writing code.
- **Clips:** `SniperEquip` (matching `EquipTime`), `SniperFire`, `SniperBolt` (matching `Cycle`), `SniperReload` (matching `ReloadTime`) and `SniperScopeIn` (0.3 s).
- **Hiding:** `Viewmodel.setHidden(on)` only sets a flag, so `update` calls `hide()` but keeps stepping the clip and skips `reset()`. The rifle hides with the arms.
  - Today `update` hides the arms only when the player isn't alive or their body isn't ready yet (no character, or still waiting for the uniform body), and then `reset()` sets `playing = nil`. That's what drops a clip "while the arms are hidden"; `play()` itself doesn't check whether the arms show.
  - With the flag, the rifle hold keeps playing under the scope and nothing needs replaying.
- **The rifle:** a clone of `SniperModel` under the camera, at `grip * GripOffset` every frame right after the arms update (the knife's rule; the arms step is `RenderPriority.Camera + 2`). No welds.
- **Framing:** low and right of centre, the centre clear ([[_Feel]]: "A scoped long gun sits low right and leaves the centre clear").

## Third person
- **World rifle:** `SniperService.attach(model)` puts a `SniperModel` clone on `RightHand.RightGripAttachment`, visible only while `Equipped` is `Sniper`. It re-attaches when CharacterSpawner swaps the body parts (the knife's code path).
- **Hold pose:** a CharacterPoser layer with both arms on the rifle while it's out. The slide, vault and mantle poses leave both arms alone while it plays. If PR #3 brings third-person animations, use those.
- **Glint (Recommended, Q24):** while a character's server `Scoped` attribute is true, other clients draw a small star at the rifle's `ScopeFront` attachment: a 32 px BillboardGui, sized in pixels, with `AlwaysOnTop` off so walls hide it.
  - Only for viewers more than 40 studs away, whichever way the shooter faces (the facing is the shooter's own client's, so it isn't used; PR 176).
  - It comes from the server's scope state, so a cheat can't switch it off without losing scoped accuracy, but it can still hide most of it behind its own body or a wall (see "Known limits").
- **MovementGuard:** add any third-person sniper animation ids to its movement set, so `playingEmote` doesn't switch off the head and limb check (the knife plan's rule). The sniper moves no character, so it needs no `MovementGuard.exempt`. Any later knockback calls it right after the move.

## Movement
- **Aim:** `CameraController.getBaseCFrame()` (no bob, roll or vault pitch, the knife's rule). The origin is that CFrame's position.
- **While scoped (Recommended, Q20):**
  - Scoping stops a sprint, and you can't start one. Scoped walking is `ScopedWalkSpeed` 12 (walk 18, sprint 26).
  - You can't start a slide. The slide start (`speed >= S.MinEntrySpeed`, 21) reads the real speed, which only eases down at 50 studs/s, so a scope out of a sprint, or a slide-jump landing at up to 42, could still start one. `setScoped` blocks it outright. A slide already going keeps its speed (Q19).
  - Jumping is allowed. A vault or mantle unscopes you.
  - In the air (changed 2026-12-03, Jaketa12): scoping keeps the speed you carry, which drags down only as it would unscoped. You can't build speed past 12 in the air, landing eases you down to 12, and a normal jump while scoped carries at most 12 (a slide-jump keeps the slide's speed, Q19).
  - This trades against [[_Feel]] ("must handle well while sliding, sprinting and vaulting") and the knife, which never slows you or ends a sprint or slide.
  - `MovementController` hard-codes its speed targets in three places, so it needs one hook (cafinnell's file): `MovementController.setScoped(on)`, which caps walking, blocks sprint at the sprint decision and adds `and not scoped` to the slide start.
  - Since [PR 124](https://github.com/Jaketa12/duel-game/pull/124) (merged 2026-12-19) the server checks it: a scoped shot from a body moving faster than an honest scoped player can (`Weapons/AimSpeed`) gets the unscoped spread.
- **Scoped accuracy in every state:** walking, sliding, in the air (Q18). Add an air spread only if play-tests show air snipes taking over.
- **Blocking:** no fire or scope while `Frozen`, dead, `MenuOpen` or `MovementInput.blocked()`. The server refuses a scope while `Frozen` too ("Scope requests").
- **Recoil (Recommended, Q13):** a 3° camera kick that recovers in 0.25 s, visual only. New call (cafinnell's file): `CameraController.kick(pitchDeg)`, a new spring folded into the effects offset in `applyEffects`. CameraController takes its effects off before Roblox's camera updates, so the kick never reaches `getBaseCFrame()` or the aim. Recoil is still open in [[_Feel]].

## Feedback
Hit feedback moves into `src/client/Weapons/HitFeedback.luau` now, as the knife plan said it would for the first gun.
- **Muzzle flash:** a burst from the `Muzzle` attachment (`ParticleEmitter:Emit`, about 8 particles) and a PointLight for 2 frames, Shadows off, colour and range from config. The same on every skin (skin guide rule 17, pending).
- **Tracer:** a thin glowing line from the muzzle to the hit point, width 0.1, gone in 0.15 s. Everyone sees it, because showing where a shot came from is part of the counterplay (Q25). A pooled anchored Neon Part (CanCollide, CanQuery and CanTouch off) faded with TweenService, not a Trail (Trails streak on a moving viewmodel, skin guide rule 7). A fully scoped shot's own tracer is drawn at once from your muzzle down the crosshair; only an unscoped or quickscoped shot's own tracer waits for `Shot.To` ("Spread").
- **Impact:** a dust burst on the world, sparks on a player. No bullet holes. → 2026-12-26: every gun leaves marks and drops shells ([PR 452](https://github.com/Jaketa12/duel-game/pull/452)).
- **Hit marker:** the knife's four bars, white on a body hit, red on a kill, bigger on a headshot kill. Only when the server confirms, drawn over the scope overlay.
- **Getting hit:** the knife's red edge flash and hurt sound.
- **On `Shot`:** the attacker gets the hit marker, plus (if not scoped, or if the server spread the shot, PR 211) the tracer from their first-person `Muzzle` to `To` and the impact; the victim gets the flash; anyone else gets the tracer from the shooter's third-person `Muzzle`, the 3D shot sound and the impact; `Killed` plays the bigger burst for everyone, like the knife.
- **Skins:** the sight picture stays the base sniper's: the same overlay, the same zoom, no laser (skin guide rule 8, pending). The skin template needs a `ScopeFront` attachment for the glint. Concept 11, Meridian Tube, already plans a skin for this weapon.

**Sounds** (ids from the Creator Store at build time, in config; Roblox has no built-in gunshots):
- Your own shots play through `SoundService:PlayLocalSound`, full volume and centred.
- Everyone else's are a positional Sound at the muzzle with `RollOffMode = InverseTapered` and `RollOffMaxDistance` 1000, so you can tell where a sniper is (Recommended, Q26).
- The list: fire (first and third person), bolt, reload, dry fire, scope in and out (local only; the glint is the tell, Q27), body hit, headshot, kill, hurt.
- All in a new `Effects` SoundGroup in SoundService. `client/Audio/Audio` creates that group and sets its Volume to Master × Effects (the LocalPlayer's `SettingMasterVolume` and `SettingEffectsVolume` attributes), following changes. `HitFeedback.play` plays weapon sounds through it, and each is removed when it ends (PR 219). A skin keeps the same timing and loudness (skin guide rule 16, pending).

## Sniper model
- `src/shared/Weapons/SniperModel.model.json`: a greybox Model using the skin template's names: `Root` (grip and pivot), `GripR`, `GripL`, `Muzzle` (effects only; the server's ray never starts there), `Bolt`, `Magazine`, `RailBack`, `RailFront`, `Core`, and the new `ScopeFront`.
- Every part has CanCollide, CanQuery and CanTouch off and is Massless.
- A real mesh later replaces it with a `.rbxm` of the same name, with no code change (the knife's rule). Primary triangle cap: 8,000 (skin guide).

## Config
All values are starting values to tune against the dummy. All Recommended except head damage, `BodyDamage` (Decided, Q2) and `Slot` (Decided, Q1).

**`src/shared/Weapons/Sniper.luau`**, read by the client and the server:

| Key | Start | What it does |
|---|---|---|
| Slot | Gun1 | primary (Decided, Q1) |
| FireButtons / FireKeys | MouseButton1 / ButtonR2 | fire |
| ScopeButtons / ScopeKeys | MouseButton2 / ButtonL2 | hold to scope |
| ReloadKeys | R, ButtonX | reload |
| EquipTime | 0.75 s | delay after a switch before you can fire; matches `SniperEquip` |
| ZoomFov | 24 | about 4× from FOV 80; ignores the FOV setting |
| ScopeInTime | 0.3 s | until fully scoped and accurate; also the FOV ease time |
| ScopedWalkSpeed | 12 | walk speed while scoped; no sprint, no slide start |
| UnscopedSpread | 4° | cone half-angle when not fully scoped; picked by the server |
| BodyDamage | 50 | Decided (Q2): two body hits kill, one never does |
| Head damage | MaxHealth | Decided, not a setting |
| MaxRange | 1000 studs | ray length; no falloff |
| Cycle | 1.25 s | bolt, shot to shot |
| Tolerance | 0.1 s | how early a shot may come for the bolt, equip delay, reload and scope-in (jitter); a Reload or Scope request may come up to `RewindMax` (0.3 s) early (PR 211) |
| Magazine | 5 | rounds; reserve unlimited |
| ReloadTime | 2.5 s | full refill |
| OriginSlack / OriginMax | 0.75 / 3 studs | origin allowance: `OriginSlack + speed × (age + 0.05 s)`, capped at `OriginMax` |
| InterpDelay / PlayerInterpDelay / RewindSlack / RewindMax | 0.15 s / 0.04 s / 0.05 s / 0.3 s | lag rewind `min(2 × age + delay, RewindMax)`: the delay is `PlayerInterpDelay` for a player shooting a player, `InterpDelay` for dummies, bots and anything a bot shoots (PR 187); InterpDelay measured 2026-12-03, RewindSlack still to check on a live server |
| MaxScopesPerSecond | 10 | Scope requests per player per second |
| RecoilPitch / RecoilRecover | 3° / 0.25 s | camera kick, visual only |
| Tracer | width 0.1, 0.15 s, colour | |
| Glint | 40 studs, any facing, 32 px | when and how others see it |
| FxRadius | 1000 studs | who gets shot effects |
| GripOffset | tune | first-person rifle in the hand |
| Animations | Equip, Fire, Bolt, Reload, ScopeIn | for the arms hook |
| Sounds | ids | listed under Sounds |

The scoped mouse scale isn't a key: it's worked out from `ZoomFov` and the current FOV ("Scope").

**`src/shared/Weapons/Hitbox.luau`** (new, Q9): `HeadHeight`, `HeadRadius`, `SlideHeadBack`, `TorsoRadius`, `BodyDown` and `EyeHeight` move here from `Knife.luau`, because two weapons now read them. The knife's `BodyRadius` stays in `Knife.luau`.

**`src/shared/Weapons/Loadout.luau`** gains `DevGuns` (Studio only) and the gun-slot controller buttons (DPadLeft, DPadRight). `MaxEquipsPerSecond` (10) stays as the knife plan has it.

## Files
- **New:**
  - `src/shared/Weapons/Sniper.luau` (config)
  - `src/shared/Weapons/Hitbox.luau` (shared hitbox config)
  - `src/shared/Weapons/SniperModel.model.json` (greybox)
  - `src/server/Weapons/SniperService.luau` (checks, spread, damage, scope state, ammo, world rifle)
  - `src/server/Weapons/HitTest.luau` (ray against the head sphere and body capsule, with rewind; moved out of `KnifeService`). It carries one small `assert` self-check: a ray into the head first is a headshot, a ray up through the legs into the head is a body hit, and a ray past both misses.
  - `src/client/Weapons/SniperController.luau` (input, scope, overlay, prediction, effects)
  - `src/client/Weapons/HitFeedback.luau` (moved out of `KnifeController`)
- **Changed:**
  - Loadout, server and client (registration, `setGun`, `DevGuns`, gun-slot buttons)
  - KnifeService and KnifeController (use `HitTest`, `HitFeedback` and `Hitbox`; Q9)
  - CameraController (`setZoom`, `kick`), MovementController (`setScoped`), Viewmodel and `build_arms.py` (`setHidden`, rifle hold, clips): cafinnell's files, ask first
  - MovementGuard (`positionAt`, `recentVelocity`, sniper animation ids)
  - CharacterPoser (rifle hold layer)
  - the match HUD (crosshair hides on `Scoped`; slot 1 ammo from `Gun1Ammo`)
  - Theme (`WeaponSniper`, scope overlay image), `Weapon.Kind` and the Loadout screen's `WEAPON_SIZE`
  - PR #6's SettingsStore (`AdsSensitivity` default 0.8 → 1.0, Q23)
  - Main.server (+1 line)
- Every new Luau file starts with `--!strict`.

## Play-test (sap-test only)
- **Setup:**
  - Only in Jaketa12's test place, sap-test. Never in Randomized Duels or any other open place, subagents included. Ask before running anything in Studio, and tell the user before sending input.
  - `Loadout.DevGuns = { Gun1 = "Sniper" }`. Temporary changes go in `src/` through Rojo and are reverted before committing. Synced scripts are never changed through the MCP.
  - The place needs `Workspace.PrototypeMap.Arena1v1`, plus a straight 300-stud lane with a thin wall and a gap in it (Arena1v1's longest sightline is about 117 studs).
- **Scope:**
  - Hold right click: the FOV goes to 24 in 0.3 s, then the overlay shows and the arms hide. Release: back to 80 in one frame, arms back with the rifle still in hand.
  - At FOV 80, with ADS sensitivity at 1.0 (Q23's recommended default), the same mouse sweep turns about a quarter as far while scoped (about a fifth at today's default of 0.8). Check that the default camera honours `MouseDeltaSensitivity`. Turning is normal again after death, a round end, a menu opening and a switch while scoped.
  - Sprinting into a scope gives no FOV kick, and the reticle doesn't bob. A shot's kick shows but doesn't move the next shot.
  - Sprint stops, walking is 12, a slide can't start (also when landing a slide-jump), a slide already going keeps going, a vault unscopes.
  - The overlay covers the top-bar strip, and the HP bar, timer, score and kill feed draw over it.
- **Accuracy:** scoped shots at 300 studs land on the dot. Unscoped shots at a wall 20 studs away land within 1.4 studs of the aim point (a 2.8-stud circle). A quickscope just before 0.3 s spreads. Your own noscope tracer and impact land where the server's `To` says.
- **Target dummy:** a body hit does 50; two kill; a headshot kills; a body hit plus a knife hit leaves 15 HP and a second knife hit kills; a thin wall blocks; a shot through the gap hits; with `MaxRange` lowered to 200 for the test, a shot at 300 studs misses.
- **Fire, bolt, ammo:** spamming fire gives one shot per 1.25 s, and each shot unscopes. Holding scope re-scopes after the bolt. Five shots, then a 2.5 s reload starts by itself; a switch cancels it; an empty click plays dry fire. Switching to the knife and back doesn't skip the bolt, and the re-scope after it takes the full 0.3 s.
- **Lag** (Studio → Test → 2 players, Incoming Replication Lag 0.1 s, then 0.2 s):
  - Headshots on the head you see land on a player sliding across. Shots clearly behind them miss. A shot through a slider's neck or shoulder is a body hit, not a headshot.
  - With a temporary ±0.3 s window, log how much older than the shot time the matching sample was. Set `InterpDelay` and `RewindSlack` from that.
  - Log the gap between the sent origin and the server's eye standing still, walking and sliding, and any honest shots the origin check drops while peeking corners. Set `OriginSlack` above the largest standing gap.
- **Cheats** (a client script firing the remote): an origin 10 studs off, 2 studs out past a corner while standing still, or inside a wall; bad values (NaN, huge, a string, missing, `arg` not a table); firing faster than the bolt, with an empty magazine or while reloading: all dropped. `Scoped = true` without scoping spreads. `("Scope", true)` during the countdown is refused, so the first shot of the fight isn't scoped. A scoped shot sooner than 1.45 s after the last one spreads. A `ShotTime` far in the past never rewinds more than 0.3 s. Scope spam is capped.
- **Two players:** the other player sees the tracer from the rifle, hears the shot from the right place, and sees the glint whichever way the shooter faces, from beyond 40 studs. The glint goes when the shooter switches to the knife. The victim gets the red flash.
- **Round:** no damage during the countdown, after the round ends, or from a dead shooter. A full magazine every round.
- **Feedback:** the hit marker draws over the overlay. Nothing covers the countdown, the banner or the HP bar.
- **Clean up:** no console errors, no MovementGuard strikes in honest play (set `ENFORCE` in MovementGuard to true for this test: while it's false its checks don't run and Studio prints no strikes, PR 214), `TakeDamage` only in the two weapon services.

## Finish
1. Revert the temporary test changes.
2. Commit on `jake/sniper`, push, and open the PR against `main`. The description ends with the attribution line.
3. In `vault/` (git pull first):
   - **Handoff.md:** what was built, the PR link, what the play-test covered and didn't.
   - **Tasks.md:** the Sniper build task to Done with the PR link.
   - **Rounds.md → For weapons:** "the client sends only a look direction" becomes "the knife sends only a look direction; guns also send a checked origin, scope flag and shot time".
   - **Movement.md:** the controls table gets right click / L2 (scope), R / X (reload) and D-pad left / right (gun slots).
   - **UI-Plan.md:** nothing to do; the scope exception to "clear centre" was added on 2026-12-02 (Q8).
   - **This plan** becomes the sniper's how-it-works note.

   Then commit and push the vault.

## Known limits
- **Aimbots and triggerbots:** the checks stop impossible shots, not perfect ones.
- **Grace windows:** for 2 s after a spawn and 1 s after a put-back or `CharacterSpawner.place`, the origin allowance is the full `OriginMax` (Q7).
- **Origin allowance:** the allowance grows with speed, so a walking cheat can claim a camera up to about 3 studs beside or above itself, over cover, without being flagged. To close together with `ENFORCE` ([[Tasks]], after launch). All guns.
- **Backtracking:** a cheat picks its own shot time, so it can shoot where a target was up to `RewindMax` (0.3 s) ago. An honest victim can be hit up to about 0.3 s after reaching cover.
- **Scoped speed** is checked on the server since [PR 124](https://github.com/Jaketa12/duel-game/pull/124) (`Weapons/AimSpeed`, merged 2026-12-19): a scoped shot from a body faster than an honest scoped player (walking, in the air, landing at 50 studs/s, in a slide) gets the unscoped spread.
- **Not rewound:** victims in a server-move grace (spawn, put-back, `CharacterSpawner.place`), and the slide lean when a bot shoots or a bot or dummy is shot. A player shot by a player has it rewound since PR 199. (Dummies are rewound since 2026-12-03. A player an Impulse launches is rewound since PR 173.)
- **Glass:** every CanCollide part stops shots, so a see-through pane still blocks. Maps avoid glass until a `ShotPassable` tag exists.
- **Modes:** `canDamage` covers 1v1 only, so the sniper can't hurt anyone in team modes or free-for-all until it's extended.
- **From the knife plan:** MovementGuard's short-blink and raised-root holes apply to the origin check too.
- **Glint:** it sits on the third-person rifle, which goes where the shooter's own client's yaw and `LookPitch` put it, so a cheat can keep most of it hidden behind its own back or inside a wall while its eye sees the target (PR 176).

## Later
- A second zoom level, toggle scope.
- Gamepad and touch scoping and aim assist, once platforms are decided (Core Q11).
- A damage-direction indicator, near-miss whizz, shell casings.
- `ShotPassable` for glass.
- A lobby try-out range with the whole pool (Core suggestion), so a rolled sniper is never your first time holding one.
- Loadout pairing rules (for example, a sniper roll with a close-range secondary), once the roll exists.
- Sniper skins (Meridian Tube, skin guide concept 11).

## Questions 1 to 9 (Jaketa12's answers, 2026-12-02)
Jaketa12 answered these on 2026-12-02 ([[Decisions]] "Sniper plan: questions 1 to 9 answered"). Claude's recommendation stays beside each answer for the record, except Q2's, which [[Decisions]] keeps.

1. **Is the sniper in the launch pool, and as a primary?** Core says about 5 primaries but names none. Decided: it's in the pool and rolled like everything else, never guaranteed (Jaketa12: "no sniper is guaranteed you have to roll it like everything else"). It's still a primary, so a rolled sniper sits in gun slot 1 (Jaketa12 confirmed, 2026-12-02); that was Claude's recommendation, because the skin guide already assumes it and long sightlines need a long gun.
2. **Body damage?** The Decided rule ("only headshots kill in one shot") caps it under 100 with 100 HP. Claude's floors were 50 (two body hits kill) and 65 (a body hit plus a knife hit kills). Decided: 50, with 100 HP as the max (Jaketa12, confirmed 2026-12-03). That's the two-body-hit floor: two body hits kill, a headshot still kills, a body hit plus a knife hit (85) doesn't, and a one-hit time-out lead is 50.
3. **Does every shot unscope you?** Decided (as recommended): yes, because it slows a scoped follow-up to 1.55 s and gives the target a moment. Holding scope re-scopes by itself.
4. **Noscopes: spread or not?** Decided (as recommended): a 4° cone when not fully scoped, exact when fully scoped, picked by the server for each shot. No spread would make the scope optional up close, and spread the client can know in advance (its own, or from a shared seed) is easy to cancel out.
5. **Ammo (Core Q12)?** Decided (as recommended): a 5-round magazine, unlimited reserve, a 2.5 s reload that starts by itself when empty and is cancelled by a switch, full at every spawn and every roll, because team-mode rounds are 2 minutes, in free-for-all each roll refills, and a reserve adds HUD and pickups for little gain.
6. **Lag rewind, and how far?** Decided (as recommended): yes, `min(2 × age + 0.05, 0.3)` s, built with this PR rather than left for "Later", because without it a moving head can't be hit at range. The 0.3 s cap covers pings up to about 250 ms and caps how long after cover a victim can be hit. It adds `MovementGuard.positionAt` and `recentSpeed`. → 2026-12-21 (PR 187): `min(2 × age + delay, RewindMax)`, where the delay is 0.04 for a player shooting a player and `InterpDelay` 0.15 for dummies, bots and anything a bot shoots.
7. **Should the client send an origin and a shot time?** That changes the [[Rounds]] line "the client sends only a look direction". Decided (as recommended): yes for guns, both checked as above, because a long-range shot can't be fair without them. The knife kept sending only a direction until PR 22 (2026-12-06). Now it sends its origin too, checked as [[Knife-Plan]] says. During a MovementGuard grace window the server has no recent speed, so the origin may be up to `OriginMax` (3 studs) off for those 1 to 2 s rather than dropping an honest moving shooter's shots. A launch's flight keeps its samples since PR 173, so its speed is measured, still capped at `OriginMax`.
8. **Can the scope overlay break the "clear centre" HUD rule?** Decided (as recommended): yes, a written exception in UI-Plan for the scope only, because a scope that doesn't fill the view isn't a scope. The HP bar, timer, score, kill feed and hit marker stay visible.
9. **What changes in the knife?** The knife plan says guns plug in with nothing else changing. Decided (as recommended): the five changes under "Changes to the knife" (shared hitbox config; shared `HitTest` and `HitFeedback`; Fire's one-table `arg`; a scope-only rate cap; no rewind for the knife yet), because two weapons then read one hitbox and one hit test, while the approved contract and equip cap stay as they are. The knife still gets rewind only after a two-device test shows misses, but through the sniper's rewind (`positionAt`) instead of the knife plan's `samplesOf` window.

## Decided questions (10 to 31)
Decided on 2026-12-02 as recommended, by Claude on Jaketa12's instruction ([[Decisions]]). They keep their numbers, so the Qn marks above still point here.

### Timing
10. **Bolt?** Decided: 1.25 s shot to shot, still counting while the sniper is away, because it's a scout pace that keeps a two-body-hit kill (1.25 s) close to the knife's three hits (1.0 s), and a switch can't skip it.
11. **Scope-in time?** Decided: 0.3 s, because it sits in the 0.2 to 0.4 s range of competitive shooters, makes a quickscope a skill, and with the bolt gives the target a 1.55 s window.
12. **Equip time?** Decided: 0.75 s (the knife's is 0.4 s), because a long gun should come out slower than the knife, so pulling it for a close-range shot costs a moment.
13. **Recoil?** Decided: a 3° camera kick that recovers in 0.25 s, visual only (the aim stays on `getBaseCFrame()`), because it sells the shot without moving the next one, and the bolt already sets the pace. [[_Feel]] still has recoil open.

### Slots and buttons
14. **Which slot is out on spawn?** The knife plan left this for when slots can be filled. Decided: the first filled gun slot, so the sniper when it's rolled, because the roll is what the spawn should show, and [[_Feel]] says "a weapon swap has to read instantly".
15. **Slot ids?** Decided: `Gun1` is the primary and `Gun2` the secondary, and the Loadout screen maps its `Primary` / `Secondary`, because the knife plan's names come first and only one screen needs the map.
16. **Controller buttons for gun slots?** Decided: D-pad left for slot 1 and D-pad right for slot 2, because the knife is on D-pad up and D-pad down stays free for the gadget slot. A, B and L3 are movement ([[Movement]]); X is this plan's reload pick (Q17), so the two stand or fall together.
17. **Reload key?** Decided: R on a keyboard and X on a controller, because both are the usual defaults and neither is taken: movement has A, B and L3, and Y queues in the lobby (Decisions 2026-12-02).

### Movement while scoped
18. **Does moving or jumping make scoped shots less accurate?** Decided: no, because guns "must handle well while sliding, sprinting and vaulting" ([[_Feel]]). Add an air spread only if play-tests show air snipes taking over.
19. **Can you scope during a slide?** Decided: yes, a slide already going keeps its speed, because slide-scoping is the flashy, techie play the vision asks for.
20. **Does scoping stop sprint, cap walking at 12 and block a slide start, and does a vault unscope?** This works against [[_Feel]]'s "must handle well while sliding, sprinting and vaulting", and the knife never slows you. Decided: yes to all four, because a scoped one-shot head at full speed would out-peek every other weapon. The sniper pays with movement only while scoped, and is free the moment you unscope.

### Scope
21. **How many zoom levels?** Decided: one, about 4× (FOV 24), because Arena1v1, the only arena so far, is about 117 studs at most, and one level is less to learn and tune. Revisit the zoom for bigger 4v4 and free-for-all maps.
22. **Hold or toggle scope?** Decided: hold by default, a toggle in Settings later, because hold is the common default and needs no extra state.
23. **Scoped sensitivity?** Decided: the zoom ratio `tan(ZoomFov / 2) / tan(FOV / 2)` (0.25 at FOV 80, about 0.21 at PR #6's default 90) times PR #6's `AdsSensitivity`, and change that setting's default from 0.8 to 1.0, because the ratio matches the view at any FOV setting, and at 0.8 the default scoped turn would feel slower than the unscoped one.

### Counterplay
24. **Glint?** Decided: yes, past 40 studs, from the server's scope state, because it warns the target and a cheat can't switch it off without losing accuracy. → 2026-12-19: at any facing; it was within 20° of the shooter's flat facing ([[Decisions]] 2026-12-19, PR 176).
25. **Should everyone see the tracer?** Decided: yes, for 0.15 s, because it shows where the shot came from, which is the counter to a hidden sniper.
26. **Is the shot heard across the map?** Decided: yes, a positional sound out to 1000 studs, because hearing where a sniper is lets the target take cover or flank, which a one-shot-head weapon needs.
27. **Can the opponent hear you scope in?** Decided: no, because the glint is already the warning.
28. **Does a character `canDamage` refuses still block the shot?** Decided: yes, every other character's hitbox stops the shot like a wall, because a sniper shouldn't shoot through a body. In 1v1 it rarely matters (bystanders are sent to the lobby); in the lobby another player in front of the target dummy blocks it. Teammates are decided when `canDamage` covers team modes. → 2026-12-21 (PR 220): in a match, a fighter's shot passes through anyone who isn't in it, so a cheat can't leave the lobby to soak up shots. Everyone in the match, teammates included, still blocks. Nothing changes in the lobby.

### Hit model
29. **Hitscan or a travelling bullet?** Decided: hitscan, because Arena1v1, the only arena so far, is about 117 studs, there's no bullet drop to learn, and a travelling bullet would need its own lag handling. Revisit with bigger 4v4 and free-for-all maps.
30. **A leg zone with less damage, damage falloff, wallbangs, or the knife's near-miss allowance?** Decided: none of them.
    - No leg zone: the body is one capsule from `root − BodyDown` to the neck, a leg zone adds a third damage number per weapon, and leg damage under 50 would push the kill past two body hits.
    - No falloff: the sniper exists for long sightlines, and falloff would make a long body hit too weak to set up a kill.
    - No wallbangs: every CanCollide part stops a shot, so cover means cover and there's no material table to tune.
    - No near-miss allowance (the tight `TorsoRadius` 1.0, not `BodyRadius` 1.5): at range it acts like aim assist.

### Who builds what
31. **Who makes the camera, movement and arms hooks?** They're cafinnell's files (`setZoom`, `kick`, `setScoped`, `setHidden`, the rifle hold and five clips in `build_arms.py`). Decided: ask him to add them before the sniper PR starts, because they touch code he owns and reviews.
