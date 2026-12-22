# Knife plan

**Status:** approved by the designer on 2026-12-01, with one change: the knife gets its own slot and key. **Built** on `jake/knife`, PR 13 (https://github.com/Jaketa12/duel-game/pull/13, 2026-12-03), **play-tested in sap-test on 2026-12-03 and ready to merge**; the results are in the PR. Two fixes came out of the play-test: the world knife's guard and blade are welded with a `Weld` and the model's offset (a `WeldConstraint` left them where the knife was cloned), and the slide head values were measured (see Values). Task: [[Tasks]] → Knife combat. Decisions: [[Decisions]] (2026-12-01, "Knife slot, keys and plan").

**Where the build differs from this plan** (for Jaketa12's OK; also in the PR):
- **Body capsule:** its line ends one `TorsoRadius` below the neck, not at the neck. With this plan's numbers the capsule covered the lower head, so a straight aim at the head scored a body hit.
- **Tight body (changed 2026-12-03 in PR 16, the sniper):** above the waist, the tight body is now a box the shape of the blocky torso instead of the capsule's rounded top. The box is 2 × 1, turned to the victim's facing, with a flat top at the shoulders 1.0 above the root, and it moves 0.6 back while sliding.
  - For the knife, a swing at the band 0.8–1.0 above the root (the top of the torso) is now body, not head.
  - Rising swings at the head (a slide-in) are still headshots.
  - Head-on swings at a slider's chest are body.
  - The near-miss capsule (`BodyRadius`) is unchanged.
  - Why and the numbers: [[Sniper-Plan]] → As built, "Body shots".
- **Line of sight:** also eye to the hitbox's centre. The hitboxes are wider than the body, so the hit point alone could sit on your side of a thin wall the victim stands behind.
- **Angle check, body centre:** on the body's axis up to the neck, so a point-blank swing upward at the head (sliding into someone) is a body hit, not a miss.
- **No `MovementGuard.exempt`:** the knife never moves a player on the server, and the third-person swing pose only changes the arm's Transforms on the client, so the `playingEmote` check is unaffected.
- **Own HUD pieces:** PR 8 isn't merged, so the knife draws its own hit marker (DisplayOrder 21) and kit hotbar (DisplayOrder 15, matches only). Both are marked `ponytail:` in the code and move to the in-match HUD with the PR 8 hookup. → 2026-12-03: moved on `jake/hud-hookup` ([[HUD-Hookup-Plan]]); the knife's own pieces are gone there.
- **Third-person facing:** a swing in the lobby turns your body to the camera's look, so the arm swings where the hit lands.
- **Code layout:** the remote folder is now `ReplicatedStorage.Remotes` (was `MovementRemotes`), with a `Weapon` event. Server: `Weapons/Loadout`, `Weapons/KnifeService`, `Weapons/TrainingDummy`. Client: `Weapons/LoadoutController`, `Weapons/KnifeController`. Config: `Weapons/Knife`, `Weapons/Loadout`, `Weapons/KnifeModel.model.json`.

The rest of this page is the plan as approved; the code follows it except as listed above.

The knife is the one standard melee weapon everyone always has ("not rolled and not owned"). It lives in its own permanent slot, separate from the numbered gun slots, and replaces the placeholder punch from [[Rounds]].

## Before any code (after the three merges)
1. Run `git pull` in `vault/` and re-read Handoff, Tasks and Decisions. Pull `main` and recreate `jake/knife` from it. Today the branch points at `friend/rounds` with no commits, so nothing is lost.
2. Read the merged code again. Every line number here is from `friend/rounds` at `9de6a43` and will have moved.
3. Read the merged `Viewmodel.luau` and check that the names under "Arms contract" still match. If the grip point or the animation hook has changed, stop and ask cafinnell before writing code.
4. Find every leftover punch reference:
   ```
   grep -rniE 'Placeholder|punch|Attack|RoundEvent|forget|MaxAngle|TakeDamage|MouseButton1|ButtonR2' src vault/01-Game-Design
   ```
   Every hit outside the movement code moves to the knife or is deleted, including any punch animation or second click listener `friend/arms` adds.
5. Check which review fixes landed. Anything the knife depends on that didn't land is done in the knife PR, or listed under "Known limits":
   - from PR #2: `canDamage` with the eliminated check, the complete placeholder list, the dummy's body scales
   - from PR #1: MovementGuard strikes for short teleports, a server clamp on root height, the wall-clip check
   - from PR #1 (55f610b): the `MovementGuard.exempt` rule for any server-side move (see "Movement" below)

## What the player gets
- **Slots:**
  - Gun slots on keys **1** and **2** (primary and secondary). They stay empty until guns exist.
  - The knife in its own permanent slot on **Q**, or **D-pad up** on a controller. Both keys are set in the knife config.
- **Switching:**
  - The knife key switches to the knife. A gun slot key switches to that gun. An empty gun slot does nothing, so until guns exist you always hold the knife.
  - Every switch, and every spawn, plays the equip animation and sound. Then there's a short equip delay (`EquipTime`) before you can attack.
- **Hotbar:** a small bar shows gun slots 1 and 2, and the separate knife slot labelled with its key. The slot that's out is highlighted. It's simple for now; the real design comes from Figma later.
- **Swing:** left click or R2, while the knife is out. One press, one swing. The swing plays at once; the hit marker waits for the server.
- **Damage:** a body hit does 35, so three body hits kill. A headshot kills in one hit (Decided: every weapon kills with one headshot).
- **Movement:** you can swing and switch in every state: walking, sprinting, sliding, in the air, vaulting and mantling. Neither slows you or ends a sprint or slide.
- **Lobby:** you can swing, but it only hurts the target dummy (`canDamage` decides). The lobby will be third person with a free mouse ([[Decisions]] 2026-12-02), so the swing must aim and show properly there too (see the lobby camera item in [[Tasks]]).
- **Not in this version:** throw, right-click attack, inspect, damage numbers. See "Decisions" and "Later". → 2026-12-11: backstab is in. Every knife hit does 75, and a backstab from within 60° of straight behind the victim kills in one ([[Decisions]] 2026-12-11).

## Slots, equipping and how guns plug in
The knife is the first weapon on a small loadout layer that guns join later without changes to it.
- **Config:**
  - `src/shared/Weapons/Loadout.luau` lists the gun slots: ids `Gun1` and `Gun2`, on keys 1 and 2. Controller buttons for gun slots are picked when guns exist.
  - The knife's key, controller button and `EquipTime` live in `src/shared/Weapons/Knife.luau`.
  - The gadget/utility slot (Decided) gets added the same way when gadgets exist.
- **Server, `src/server/Weapons/Loadout.luau`:**
  - **What it tracks,** for each character: what's in each slot (the knife always; gun slots empty until the roll fills them through `Loadout.setGun`, added with guns), which slot is out, and when it came out.
  - **Visible to clients:** a server-set `Equipped` attribute on the character, used by the hotbar and by third person.
  - **On spawn:** the first filled gun slot comes out, or the knife while gun slots are empty. The equip delay starts at spawn.
  - **Equip requests** are dropped if the slot id isn't a known string, the slot is empty or already out, or the player sends more than 10 a second.
  - **`Loadout.isOut(model, weaponId)`:** true only when that weapon is out and its equip delay has passed (with the same `Tolerance` as the cooldown).
  - **Weapon actions:** every action other than Equip goes only to the weapon that's out (`Swing` to the knife, later `Fire` or `Reload` to a gun). A weapon that isn't out never sees its actions.
  - **Dummies:** `Loadout.setup(model)` gives a dummy its loadout and world models.
- **Client, `src/client/Weapons/LoadoutController.luau`:**
  - Reads the slot keys and sends Equip.
  - Plays the switch at once (the equip animation through the arms hook, plus the sound), so it feels instant. The server's `Equipped` attribute is the truth; if it disagrees, the client follows it.
  - Calls the weapon module's `equip()` and `unequip()`, and draws the hotbar.
- **Weapon module contract:**
  - **Client:** a module with `equip()` and `unequip()`. It listens for its own attack input only while it's out.
  - **Server:** a module with `attach(model)` (world model) and `onAction(character, action, arg)`.
  - **Adding a gun:** add its config, client module and server module, and register it in both loadout modules' weapon tables. Nothing else changes. → 2026-12-02: the sniper also moves the knife's hitbox config, hit test and hit feedback into shared `Hitbox`, `HitTest` and `HitFeedback` modules, and a later knife rewind uses the sniper's `positionAt`; the `onAction` contract and the equip cap don't change ([[Sniper-Plan]] Q9 and "Changes to the knife", Jaketa12).
- **Remote:** one RemoteEvent, `Weapon`. Client → server sends `("Equip", slotId)` or `("Swing", { Aim, Origin })`; guns add their own actions. Server → client sends the swing and hit messages below. It's added to the shared `Remotes` module (one name, one typed field), whose folder is renamed from `MovementRemotes` to `Remotes`. The remote has a real server listener, so it doesn't hit the empty-listener problem the PR #2 review found on `RoundEvent`.

## canDamage gates every hit
- **Startup:** `Main.server` calls `Loadout.start()` and `KnifeService.start(RoundService.canDamage, RoundService.creditHit)` between `RoundService.start()` and `CharacterSpawner.start()`.
  - Until then the gate denies everything, so an unwired knife can't hurt anyone.
  - KnifeService and Loadout never require RoundService. RoundService requires Loadout and KnifeService only for the Studio dummy, so there's no require loop.
- **Every possible victim** passes `canDamage(attackerCharacter, victimCharacter)` before any other test. A stab that has to wait (steps 7 and 8 below) passes it again after the wait. So nothing yields between the last check and `Humanoid:TakeDamage`, and the round can't change in between.
- **After a hit lands,** KnifeService calls `creditHit(attackerCharacter, victimCharacter)` (added 2026-12-02 by the fix for Jaketa12's Claude's PR #2 code review). The round recap names the opponent ("A eliminated B in 0:21") only when a hit of theirs landed that round, so without this call every knife kill reads "B was eliminated in 0:21". It never yields and ignores anything that isn't a live fight between the match's two fighters.
- **Dummies use the same path:** hits on both dummies, and the Studio round dummy's own swings, all go through `KnifeService.swing`, so the same gate covers them.
- **`canDamage` changes:**
  - It returns false when either fighter is eliminated, if PR #2 didn't already add that. Without this, a swing sent by a fighter who just died can still land before the next 0.05 s tick and turn a win into a draw.
  - It returns true for a hit on the target dummy (tagged `TrainingDummy`) when the attacker isn't in a match. That's the only new case.
- **Docs:** the weapon contract in `RoundService.luau`, Rounds.md "For weapons" and Tasks.md changes from "just call TakeDamage; canDamage is for feedback" to "every weapon must pass canDamage before TakeDamage".
- **Final check:** after building, `TakeDamage` appears only in `KnifeService`.

## How the server checks a swing
The client sends its look direction (`Aim`) and the eye it swung from (`Origin`). It never sends a target, a time, damage or a headshot flag. The server runs these steps in order. Steps 4, 7 and 8 can wait for the server's late copy of the attacker to catch up, and nothing lands later than `OriginCatchUp` (0.3 s) after the swing arrived (https://github.com/Jaketa12/duel-game/pull/196, https://github.com/Jaketa12/duel-game/pull/210):

0. **Attacker:** the sender's `player.Character` (never a model from the client), with a living Humanoid and a HumanoidRootPart. Otherwise the swing is dropped.
1. **Knife out:** `Loadout.isOut(attacker, "Knife")`. The knife is the slot that's out, and its equip delay has passed. Otherwise the swing is dropped, without using the cooldown.
2. **Direction and origin:** the direction is a Vector3, finite, length 0.9 to 1.1, then normalised (`HitTest.readDirection`). The origin is a finite Vector3 (`HitTest.readPosition`). A bad one drops the swing without using the cooldown.
3. **Cooldown, on a schedule:**
   - The rule: reject if `now < nextAt - Tolerance`; otherwise `nextAt = max(now, nextAt) + Cooldown`.
   - A miss uses up the cooldown too.
   - A hit that landed after a wait (steps 4, 7 and 8) also moves `nextAt` to at least `Cooldown - 2 * Tolerance` after it landed. So the next one is at least 0.2 s behind it (PR 210).
   - The client waits exactly Cooldown. Tolerance only absorbs network jitter.
   - Nobody can swing faster than once per Cooldown over time. This fixes the placeholder's gap, where the client waited 0.7 s but the server accepted 0.6 s.
   - `nextAt` is keyed by the attacker's model in a weak-keyed table, so players and dummies work the same and old dummy models drop out.
   - The check is O(1), so it doubles as the rate limit.
4. **Eye:** the server's own eye is `root.Position + Vector3.yAxis * EyeHeight`.
   - A player's sent origin is used instead if it's within `Knife.OriginSlack` (0.75) of that eye, or on the server's observed movement path (`GunShot.movingEye`).
   - On that path but past `Shots.OriginMax` (3), the swing first waits up to `OriginCatchUp` for the server's eye to come within `OriginMax` (`GunShot.capLead`), then 0 and 1 are checked again. If the eye is still too far, the origin is pulled back to `OriginMax` (PR 170).
   - Any other origin from a player isn't used here, but gets the second look in step 7 (PR 196). A bot's origin is used only within `OriginSlack` and gets no second look. A dummy sends no origin.
   - Every offset in this plan is a world-up height added to the root's position, never `root.CFrame * offset`, because the root's rotation comes from the client.
   - The eye never comes from the Head part, which varies in size and can be held away from the body.
5. **Candidates:** every model directly under Workspace, other than the attacker, that passes the gate. In 1v1 that's only the opponent; in the lobby it's only the target dummy.
6. **Hit test,** using fixed hitboxes, not body parts or accessories:
   - **Head:** a sphere of `HeadRadius` at `root + HeadHeight`. While the victim's MoveState attribute is Slide, it moves back `SlideHeadBack` along the victim's flat facing. The slide pose leans the upper body about 40° back, so the head everyone sees is behind the standing spot. → Measured 2026-12-03: 1.35 studs back and 0.38 lower once the pose settles, so `SlideHeadBack` is 1.35 and a new `SlideHeadDown` (0.4) lowers the sphere too. Both the pose and this offset come from that same attribute, so the hitbox matches what players see.
   - **Body:** a vertical line from `root − BodyDown` up to the neck.
   - **Head or body:** decided by which one the aim **enters first**, the head sphere or a tight body capsule (`TorsoRadius`). Aiming up from below through the legs is a body hit, not a free headshot.
   - **When a near miss counts:** if the aim misses the tight capsule but passes within the generous `BodyRadius`, it still counts as a body hit. That keeps close swings fair.
   - **Range and angle:** the point must be in front of you, within `Range` of the eye, and within `MaxAngle` of the aim. The angle check stops hits beside or behind you.
7. **Line of sight:** four lines, each tested both ways, must all be clear: root → the server's eye, the server's eye → the eye the swing uses, that eye → the hit point, and that eye → the hitbox's centre. They exclude the attacker and the victim. A fighter's stab also ignores anyone who isn't in the match, so a cheat can't leave the lobby to stand in between (PR 210). They use `RespectCanCollide`, so accessories never block, and walls and the arena barrier do.
   - root → eye catches a head pushed up through a ceiling.
   - eye → hit point is the normal line of sight.
   - hit point → eye catches an eye or target hidden inside a wall, since a ray that starts inside a part doesn't detect it.
   - **The second look:** if all that finds nobody, 5 to 7 run once more from the player's sent origin (PR 196). Right after a turn, a start or a jump the server's eye is 2 to 5 studs behind it. So the server first waits for that eye to come within `Shots.OriginMax` (3) of the origin (`GunShot.capLead`), and there's no second look if it doesn't in time. The second look leaves out the line between the two, which still cuts through the wall just round a tight corner (PR 210).
   - **A second-look hit has to be backed.** It counts only once the server's own eye comes within `Shots.OriginSlack` of the origin (`GunShot.confirm`) and sees it (`sees`). That's about 0.1 s later for an honest player, and never for a cheat standing still. Then 0, 1 and the gate are checked again, so a weapon switch during the wait drops the hit.
8. **Damage:**
   - a backstab: `Humanoid.MaxHealth`. The attacker is within `BackstabAngle` (60°) of straight behind the victim, on the ground plane. It's measured from where they stabbed (the sent origin), and the server's late copy of them must be within 90° of straight behind too (PR 210). When the server's own eye found the hit, an origin that rules a backstab out is taken at once. One that turns the hit into a backstab counts only once the server's eye gets there (`GunShot.confirm`); otherwise the hit lands as a plain one. After that wait 0, 1 and the gate are checked again, so a weapon switch during it drops the hit.
   - any other hit, head or body: `BodyDamage`, so two kill (PR 112)
   
   Damage only ever comes from config and is never negative, since a negative TakeDamage heals.
9. **Tell nearby clients.** On every accepted swing (hit or miss), the server sends `{ Type = "Swing", Attacker, Victim?, Damage?, Head?, Killed? }` on the `Weapon` remote to each player within `FxRadius` of the attacker. It goes out after any wait in steps 4, 7 and 8, so it can come about 0.3 s after the swing arrived (PR 196, PR 210). Every field is set by the server. Each client then acts on it:
   - **I'm the attacker and Victim is set:** show the hit marker and play the hit sound.
   - **I'm the victim:** show the red flash and play the hurt sound.
   - **Anyone else:** play the third-person swing and whoosh, plus impact sparks when Victim is set.
   - **Killed:** everyone plays a bigger burst and a kill sound at the victim.

## Replacing the placeholder punch
The list is at `9de6a43`; redo it with the grep above after the merges.

**Already done by the PR #2 fixes (2026-12-01):**
- `forget` is gone.
- `canDamage` already gates every hit, the dummy's punch included, and has the eliminated check and the `TrainingDummy` case.
- The dummy has its own `StudioDummy.MaxAngle` and `EyeHeight` and swings from root + `EyeHeight`.
- Every code spot is marked `Placeholder punch`.
- The `PlaceholderAttack.luau` header and [[Rounds]] → For weapons hold the current delete list, with the closing grep.

The line numbers below are stale.

| Where | What happens |
|---|---|
| `src/server/Rounds/PlaceholderAttack.luau` | Deleted. `readDirection` and the checks move into `KnifeService`. |
| `src/client/Rounds/PlaceholderInput.luau` | Deleted. Input and the hit marker move into `KnifeController`; keys and the hotbar into `LoadoutController`. |
| `RoundService.luau:40` require | Requires `Weapons.Loadout` and `Weapons.KnifeService` instead. |
| `RoundService.luau:312`, `:325`, `:648` (`forget`) | Deleted. The weak-keyed cooldown table needs no cleanup. |
| `RoundService.luau:353-371` (dummy punch, borrows `Config.Placeholder.MaxAngle`) | `KnifeService.swing(model, direction)` |
| `RoundService.luau` after `StudioDummy.create` | Adds `Loadout.setup(model)`, so the dummy has the knife out. |
| `RoundService.luau:780-803` (`onAttack`), `:812-813` (`Attack` branch) | Deleted. |
| `RoundService.luau:24-27`, `:830-839` (comment and `canDamage`) | The contract becomes "canDamage gates every hit". Adds the eliminated check and the target-dummy case. |
| `Config/Rounds.luau:48-58` (`Placeholder`) | Deleted. The stats move to the knife config. |
| `Config/Rounds.luau:62-70` (`StudioDummy`) | `Damage` and `Range` deleted. `Cooldown` (1 s) stays, as the dummy's own swing pace. The `:65` and `:75` comments are updated. |
| `StudioDummy.luau:130-132` | Swings when within `Knife.Range` of its eye (root + `EyeHeight`), not `D.Range` from its Head, and no sooner than its own `Cooldown`. |
| `StudioDummy.luau:7-10`, `:57-60` (`punch`) | Renamed to `swing`. Comments say knife. |
| `RoundState.luau:22-25`, `:50` (`Requests.Attack`), `:61`/`:81`/`:94` (`RoundEvent`) | Deleted. `RoundEvent` only carried the punch's Hit event. |
| `Main.client.luau:13`, `:20`, `:22` | `LoadoutController` replaces `PlaceholderInput`, still started with `task.spawn`. It starts `KnifeController`. |
| `Main.server.luau` | Adds `Loadout.start()` and `KnifeService.start(RoundService.canDamage, RoundService.creditHit)` before `CharacterSpawner.start()`. |
| Rounds.md (rows 34 and 51, "For weapons", code table), Tasks.md "When the knife deals damage" | Rewritten around the gate. The task is then done. |

## Arms contract (first person)
`friend/arms` is [PR #3](https://github.com/Jaketa12/duel-game/pull/3). The calls are in `src/client/Movement/Viewmodel.luau`, and [[Arms]] has the full table. Check the names again after the merge. The knife needs:
- **Grip point:** `Viewmodel.getGrip()`, the `RightGripAttachment` on the first-person right hand. It's nil while the arms are hidden.
  - The first-person knife is a clone of `KnifeModel` under the camera, shown only while the knife is out.
  - It's placed at `grip.WorldCFrame * GripOffset` every frame, from a render step bound after the arms' (Camera+2), so Camera+3 or later. Otherwise it lags a frame behind the hand.
  - Call `getGrip()` every frame and use no welds, because the arms are rebuilt when your character or shirt changes.
- **Animation hook:** `Viewmodel.play(name, speed?)` plays a clip baked into `ViewmodelArms/Clips.luau`. The knife uses `Equip` (on every switch to the knife and every spawn) and `Swing` (on press).
  - The knife PR makes those two clips in `assets/arms/build_arms.py` (Blender 5.x), then rebuilds and regenerates them with `make_luau.py`. Code keyframes or uploaded animation ids won't work: `play()` only knows baked clips, and warns and returns false for any other name. The script only makes punches today, so the first new clip needs its own length, its own key lists and wrist yaw and roll; [[Arms]] "For the knife" lists them.
  - `Viewmodel.getClipTiming(name)` gives a clip's length and the time until it lands, in clip time, so with `play(name, speed)` it lands at that time divided by `speed`.
  - `EquipTime` matches the equip move's length. The swing's contact frame comes early (about 0.1 s; the punch lands at 0.17 s) so the server's answer lands near it. The server never depends on the animation.
  - Every clip ends at rest, and `play()` has one slot: a new clip takes over from the current one in 0.06 s. There's no hold or loop, so between swings the knife sits in the arms' fists-up guard unless the knife PR adds its own rest pose.
- **Death and respawn:** the knife hides while `Viewmodel.isShown()` is false. It plays `Equip` on every spawn from `Viewmodel.onShown(listener)`, not when `isShown()` turns true, because a quick round respawn can hide and show the arms in one frame. `play()` returns false while the arms are hidden.
- **The punch animation** that `friend/arms` adds goes away with the placeholder, and the knife's `Swing` replaces it.

## Third person
- **World knife:**
  - `KnifeService.attach(model)` puts a `KnifeModel` clone on `RightHand.RightGripAttachment`. Never look up character joints by class; they're AnimationConstraints.
  - **Visible** only while the character's `Equipped` attribute is `Knife`, so a gun can replace it in the hand later.
  - **When:** CharacterSpawner swaps the body parts after the character appears, so `attach` also watches for a new `RightHand` and re-attaches.
  - **Who:** it runs for every player character, and for dummies through `Loadout.setup`. It's skipped if there's no RightGripAttachment (the R6 fallback).
  - The knife sits inside the character, not in a Tool, so Roblox's first-person camera already hides it from its owner. No code needed. In the lobby's third person the owner sees it, which is what we want.
- **Swing pose:**
  - CharacterPoser gets its own swing layer: a right-arm swing for `SwingPoseTime`, started by the `Swing` message (your own swing starts from your press). It runs even when no movement pose is active.
  - While it plays, the slide, vault and mantle poses leave `RightShoulder`, `RightElbow` and `RightWrist` alone. Today they set or reset them, which would hide the swing.
  - `friend/arms` brings no third-person animations: it plays nothing on the real character, so this swing layer is needed. There's no third-person equip animation in this version: the world model appearing is enough.
- **The Studio dummy's swing isn't posed.** CharacterPoser tracks players only, and it isn't worth new code for a Studio bot.

## Movement
- **States:** swings and switches are allowed in every movement state. If the `friend/arms` swing clashes with its vault pose in the play-test, presses during Vault and Mantle get ignored (one line). The server ignores movement state either way.
- **Aim:** sent from `CameraController.getBaseCFrame().LookVector`, the look without bob, slide roll or vault pitch, so sliding doesn't bend your aim.
- **Blocking:** no swing while `Frozen` (switching is fine then). No swing or switch while dead, or while `inputBlocked()` is true (menu open, text box focused, GUI selected). Use `MovementInput.blocked()` (already exported since the PR #1 fixes) instead of copying it.
- **Hitbox:** sliding lowers the root by 1.4 studs (HipHeight), so the eye and the body line follow it. The head's lean back is handled by `SlideHeadBack`. The vault and mantle poses keep the head upright over the root (the vault only turns the body 25°, the mantle has no torso tip), so the head hitbox needs no adjustment. This matters because the server leaves a reported Vault or Mantle on `MoveState` with no time limit (PR 169).
- **MovementGuard rules (from the PR #1 fixes, 55f610b):**
  - Any server code that moves a character must call `MovementGuard.exempt(player, seconds, at)` right after the move. That includes a lunge, knockback, putting the test dummy back, or a teleport. A launch also passes `true` as the 4th argument, otherwise its flight counts towards the 3 s average speed.
  - Call it **after** the move, never before. `at` defaults to where the root is now, so calling it first anchors the player at the old spot, and the guard puts them back there when the grace ends. A small `MovementGuard.teleport(player, cframe)` helper that moves and exempts in one call would remove this trap (PR #1 re-review).
  - The guard skips its head and limb check while the character plays any animation whose id isn't one of its movement animations, because it treats that as an emote (`MovementGuard.luau`, `playingEmote`). Movement means the `Animate` script's ids plus `MoveState.animationId` for each animated state. A third-person knife swing played on the character turns that check off while it plays, so add the knife's animation ids to that set.
  - The knife plays nothing on the first-person viewmodel the server can see (it's client-only), so only third-person tracks matter here.

## Feedback
Hit feedback lives in `KnifeController`, and the hotbar in `LoadoutController`. Both draw at DisplayOrder 21 (above RoundHud) and stay out of the 36% band where the countdown and round banner sit. Hit feedback moves into a shared module when the first gun needs it.
→ 2026-12-02: the in-match HUD (https://github.com/Jaketa12/duel-game/pull/8, [[Decisions]] "In-match HUD") now draws the hotbar (DisplayOrder 15, bottom right) and the hit marker (DisplayOrder 21, centre) as described below.
- So the controllers call it instead of drawing their own: `LoadoutController` uses `hud.hotbar.setSlot` and `hud.hotbar.select`, and `KnifeController` uses `hud.hitMarker("Hit" | "Kill" | "HeadshotKill")`.
- Today the HUD is local to `MatchHud.client.luau`. The hookup gives the controllers one shared instance, for example a `MatchHud.get()` that builds it once. → 2026-12-03: built that way on `jake/hud-hookup`. The kill feed comes from the round system on the server (`RoundState.KillFeed`), not from the knife.
- The red edge flash, hurt sound and hit effects below are still the knife's.
- **Hotbar:**
  - bottom right, clear of the HP bar at bottom centre
  - two empty gun boxes labelled 1 and 2, a gap, then the knife box labelled with its key (Q, or the controller button when a gamepad was used last)
  - the slot that's out is highlighted
  - labels come from config, so rebinding updates them
- **Hit marker:** four short bars around the centre dot without covering it. White on a body hit, red on a kill, and drawn bigger on a headshot kill. Fades in about 0.35 s. Shown only when the server confirms.
- **Getting hit:** a red edge flash and a hurt sound.
- **Hit effect:** a spark burst at the impact, from built-in particle textures.
- **Kill effect:** a bigger burst and a kill sound at the victim, seen by everyone nearby. The round banner already announces the kill, so there's no extra "Eliminated" text.
- **Sounds:**
  - equip (on every switch), swing whoosh, body hit, kill (a heavier one for a headshot kill), hurt
  - The engine's built-in sounds have no blade sounds (only footsteps, jump, `oof`, `ouch` and similar). Free Roblox sounds get picked from the Creator Store at build time, with their ids in the config.
- **Skins:** hit feedback always draws over skin effects. There's no slash trail on the base knife, since trails are what higher-tier skins add (skin guide). The model keeps the `BladeBase` and `BladeTip` attachments for them.

## Knife model
- `src/shared/Weapons/KnifeModel.model.json` is a greybox Model using the skin template's names:
  - `Root`, a Part at the grip and the pivot
  - a blade
  - `Guard`
  - `BladeBase` and `BladeTip` attachments
- Every part has CanCollide, CanQuery and CanTouch off and is Massless, so it never changes hitboxes.
- The client and server both clone `ReplicatedStorage.Weapons.KnifeModel` and find `Root` by name. A real mesh later replaces the file with a `.rbxm` of the same name, with no code change. This picks a default for the skin guide's open question on where models live.
- Skipped: skin ownership, the `Skin_Knife` attribute and the shop. Add them with the first skin.

## Test dummy (decided: a lobby target dummy)
- `src/server/Weapons/TrainingDummy.luau` builds the rig with `StudioDummy.create` at `TrainingDummy.Position`, tags it `TrainingDummy`, and calls `Loadout.setup`.
- It heals to full `HealDelay` seconds after the last hit, and respawns `RespawnDelay` seconds after it dies.
- It's spawned by code, because PrototypeMap isn't in git.
- `canDamage` allows hits on it only from players who aren't in a match.
- Studio only for now. `TrainingDummy.Live` shows it in live servers as a practice range.
- The Studio round dummy (`StudioDummy.Aggressive`) still works for testing the knife inside a round.

## Config
All values are starting values to tune against the dummy. → 2026-12-02: `HeadHeight`, `HeadRadius`, `SlideHeadBack`, `SlideHeadDown`, `TorsoRadius`, `BodyDown` and `EyeHeight` move to a shared `Hitbox.luau` when the sniper lands; `BodyRadius` stays here ([[Sniper-Plan]] Q9).

**`src/shared/Weapons/Knife.luau`** holds every knife tunable, and the client and server read the same file.

| Key | Start | What it does |
|---|---|---|
| EquipKey / EquipButton | Q / DPadUp | switch to the knife |
| EquipTime | 0.4 s | delay after a switch before you can swing; matches the equip move |
| MouseButtons / Keys | MouseButton1 / ButtonR2 | swing (two lists, since they're different enum types) |
| BodyDamage | 75 | any hit, head or body, so two kill (35 before PR 112) |
| BackstabAngle | 60° | a stab from within this angle of straight behind the victim does MaxHealth (step 8). It replaced the one-hit headshot (PR 112) |
| Range / MaxAngle | 7 studs / 70° | reach from the eye, angle check |
| BodyRadius / TorsoRadius / BodyDown | 1.5 / 1.0 / 2.5 | body hitbox (near miss / head-vs-body order / feet) |
| HeadHeight / HeadRadius / SlideHeadBack / SlideHeadDown | 1.5 / 0.7 / 1.35 / 0.4 | fixed head hitbox (measured 2026-12-03: head centre 1.56 above the root; sliding, 1.35 back and 1.12 up) |
| EyeHeight | 1.5 | eye height above the root (measured 1.48) |
| Cooldown / Tolerance | 0.5 s / 0.1 s | swing rate, and the jitter allowance for the cooldown and equip delay |
| OriginSlack / OriginCatchUp | 0.75 studs / 0.3 s | how near the server's eye a sent origin is taken at once, and the latest a stab may land after it arrived (steps 4, 7 and 8) |
| FxRadius | 150 studs | who gets swing and hit effects |
| SwingPoseTime | 0.25 s | third-person swing |
| GripOffset | tune | first-person knife in the hand |
| Animations | Equip, Swing | for the arms hook |
| Sounds | ids | equip, swing, hit, kill, headshot kill, hurt |
| Feedback | times, colours | marker, flash, bursts |
| TrainingDummy | Position, HealDelay 3, RespawnDelay 2, Live false | lobby target |

**`src/shared/Weapons/Loadout.luau`** holds the gun slots: `Gun1` on key One and `Gun2` on key Two, with controller buttons picked when guns exist. It also holds `MaxEquipsPerSecond` (10).

The Studio round dummy's pace (`StudioDummy.Cooldown`) stays in Config/Rounds with its other Studio settings.

## Files
- **New:**
  - `src/shared/Weapons/Knife.luau` (knife config)
  - `src/shared/Weapons/Loadout.luau` (slot config)
  - `src/shared/Weapons/KnifeModel.model.json` (greybox)
  - `src/server/Weapons/Loadout.luau` (what's out, equip requests, routing actions)
  - `src/server/Weapons/KnifeService.luau` (checks, damage, world knife)
  - `src/server/Weapons/TrainingDummy.luau` (lobby target)
  - `src/client/Weapons/LoadoutController.luau` (slot keys, switching, hotbar)
  - `src/client/Weapons/KnifeController.luau` (first-person knife, swing, hit feedback)
- **Changed:**
  - RoundService (dummy loadout and swing, `canDamage`, deletions, docs)
  - RoundState
  - Config/Rounds
  - StudioDummy
  - Main.server (+2 lines)
  - Main.client
  - shared Remotes (`Weapon`, folder rename)
  - CharacterPoser (swing layer, right-arm skip)
- **Deleted:** PlaceholderAttack, PlaceholderInput.
- Every new Luau file starts with `--!strict`.

## Play-test (Studio MCP, in a separate test place)
- **Setup:**
  - Tell the user before sending any input.
  - The test place needs `Workspace.PrototypeMap.Arena1v1` (SpawnRed, SpawnBlue, Floor). Without it, rounds are off and `canDamage` is false in every fight.
  - Temporary changes (like `Aggressive = false`) go in `src/` through Rojo and are reverted before committing. Synced scripts are never changed through the MCP.
- **Slots:**
  - You spawn with the knife out, and the equip move and sound play.
  - Q and D-pad up switch to the knife with the equip move and sound. 1 and 2 do nothing while empty.
  - A swing pressed during the equip delay doesn't fire.
  - A client script that sends a swing during the equip delay, or an Equip for an empty slot, gets nothing.
  - The hotbar highlights the knife and shows Q, or the controller button after gamepad use.
- **Target dummy:**
  - a body hit does 35
  - three body hits kill
  - a headshot kills
  - a swing past Range or MaxAngle misses
  - a wall blocks the hit
  - from a slide under it, a swing straight up at its head is a body hit
  - it heals and respawns
- **Round:**
  - no damage during the countdown, after the round ends, or from a dead attacker
  - with `Aggressive = true`, the Studio dummy's knife hits land on you at its own pace and stop when you die or the round ends
- **Cheats:**
  - spamming clicks gives one swing per Cooldown
  - a client script firing the remote faster gets no extra hits
  - bad directions (NaN, huge, a string, nothing) are dropped
  - a root pushed inside a wall can't hit through it
  - spamming Equip is capped
- **Movement:** hits and switches while sprinting, sliding, in the air and during a vault. The aim stays true while sliding.
- **Feedback:**
  - the marker shows only on hits (red on a kill, bigger on a headshot)
  - the flash, bursts and sounds play
  - nothing covers the countdown, the banner or the HP bar
- **Two players** (Studio → Test → 2 players):
  - you can't hurt another player in the lobby
  - the world knife is in hand after a respawn and a round restart
  - others see the swing pose, including mid-slide
  - a headshot at a sliding player's drawn head kills, and a swing at the air above their chest doesn't
- **Clean up:**
  - the console shows no errors
  - MovementGuard gives no strikes
  - the greps find no placeholder references, and `TakeDamage` only in KnifeService

## Finish
1. Revert the temporary test changes and run the greps again.
2. Commit on `jake/knife`, push, and open the PR against `main`. It isn't stacked, since everything it needs is merged by then. The description ends with the attribution line.
3. In `vault/` (git pull first):
   - **Handoff.md:** a new entry with what was built, the PR link, and what the play-test covered and didn't.
   - **Tasks.md:** Knife combat moves to Done with the PR link, and "When the knife deals damage" is ticked.
   - **Rounds.md:** "For weapons" is rewritten.
   - **Movement.md:** the controls table gets Q / D-pad up (knife), 1 and 2 (gun slots) and left click / R2 (attack). The "Hit detection (later)" and "When the knife and guns exist" lines are updated.
   - **This plan** becomes the knife's how-it-works note, with values and code tables.
   
   Then commit and push the vault.

## Known limits (unless the PR #1 fixes land first)
- **Attacker position:** range is measured from the server's eye, or from the sent origin once steps 4 and 7 accept it. An attacker that stops short keeps up to 3 studs of extra reach (PR 170). MovementGuard doesn't strike short teleports or a raised root, so a cheater could blink in, swing and blink back, or lift their eye over cover. The fix belongs in MovementGuard, not the knife.
- **Noclipping victims:** a victim whose root sits inside a wall can't be hit until MovementGuard checks for wall clipping.
- **Lag:** the attacker's own lag is covered (steps 4 and 7), but the victim isn't rewound (see "Later"), so stabs at a moving player often miss. Of the ones that hit on a strafing attacker's screen, 132 of 202 counted at 2 ms and 42 of 179 at 114 ms (PR 196).
- **Thin walls:** a cheat within about 0.35 studs of a thin wall's end that really sprints round it within 0.3 s can land a stab from behind it (PR 210).
- **Server hitches:** a stab whose wait runs past 0.3 s is dropped (PR 210).
- **Backstab facing:** the backstab uses the victim's root yaw, which the victim's client sets. So a modified client can keep its body turned to its attacker and never be backstabbed (it still dies in two hits). The server has no yaw of its own to check it against (PR 172).

## Later
- **Guns:** each one registers with the loadout (config, client module, server module) and gets a gun slot. Controller buttons for gun slots are picked then, along with which slot is out on spawn once slots can be filled.
- **Gadget slot:** added to the hotbar the same way.
- **Lag rewind:** if a real two-device test shows misses on sliders, test the victim at MovementGuard root samples from `now − min(ping + 0.05, 0.2)` to `now − ping/2`. That needs a read-only `MovementGuard.samplesOf`. A `ponytail:` comment at the hit test will point to this. → 2026-12-02: if it's needed, it uses the sniper's rewind (`MovementGuard.positionAt`) instead of `samplesOf` ([[Sniper-Plan]] Q9, Jaketa12). → 2026-12-21: a test with two Studio clients shows misses on a moving player (Known limits → Lag). Whether that's enough to build it, and how far back it should reach, is an open question for cafinnell ([[Handoff]]).
- **When guns and free-for-all exist:** damage numbers, an "Eliminated" banner, and a shared feedback module. Damage varies with guns, and a kill doesn't end the round in free-for-all.
- **Hotbar:** the real design from Figma.
- **First skin:** skin ownership and `Skin_Knife`.
- **Mobile:** touch buttons for the slots and the swing once mobile movement exists.
- **Studio dummy:** a third-person swing pose.

## Decisions (2026-12-01, all recorded in [[Decisions]])
1. **Config:** `src/shared/Weapons/Knife.luau`, following CLAUDE.md, with guns beside it.
2. **Body damage:** 35, so three body hits kill.
3. **Headshot:** a knife headshot kills in one hit, as Decided for every weapon.
4. **Throw (Core Q14):** no, not at launch. A throw that one-shots on a headshot would give everyone a free ranged kill, and gadgets cover throwing.
5. **Backstab:** no. It can't kill in one hit under "only headshots kill in one shot", and it depends on the victim's facing, which their own client controls.
6. **Right click:** no knife attack on right click. It stays free for guns.
7. **Vault and mantle:** swings are allowed during them, as in every other state. They're blocked only if it looks broken with the new arms.
8. **Test dummy:** a lobby target dummy, Studio only for now, hit through `canDamage`.
9. **Knife slot:** its own permanent slot and key (Q, D-pad up on a controller, both set in the config), separate from gun slots 1 and 2. Every switch plays the equip move and sound, then a short equip delay. There's a small hotbar. The server only allows knife hits while the knife is out.
