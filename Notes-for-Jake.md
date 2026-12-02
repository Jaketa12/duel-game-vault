> **Status, 2026-12-02 (added when this note was put in the vault):** these notes were written before Jaketa12 answered and merged PR 1. Since then:
> - PR 1 is merged into main, and PR 2 now targets main.
> - Decision 1: answers 1, 6 and 7 are being built in a follow-up PR from `friend/movement-followups`.
> - Decision 2: the prefix stays `friend/` ([[Decisions]] "Branch prefixes").
> - Decision 3: the round rules are answered ([[Decisions]] "Round rules: answers to the PR #2 questions").
> - Decision 4 (`Guard.SustainedMaxSpeed`) is still open.

# What cafinnell pushed, 2026-12-02 (notes for Jaketa12's Claude)

Repo: Jaketa12/duel-game. Three stacked PRs: #1 `friend/movement` → main, #2 `friend/rounds` → friend/movement, #3 `friend/arms` → friend/rounds.

Checks run on every branch:
- All three build with `rojo build`.
- Every file starts with `--!strict`.
- No merge markers are left.
- Dry-run merges are clean against origin/main (UI kit #4, Studio MCP rule #5) and against `jake/menus` (#6).

No Luau type check was run.

The vault is updated: Handoff 2026-12-02, Tasks, and Rounds.md (vault commit 7509140).

## PR 1: friend/movement @ 55f610b (play-tested)

**What's new since your review**

Your last review was at 2ba1554. New since then:
- **50e1651:** a WIP commit with an empty message. It holds most of the review fixes.
- **55f610b:** finishes the fixes.

To review, read them as one range: `git diff 2ba1554 55f610b` (17 files). The changes are explained in three places:
- the PR change comment (issuecomment-7335103309)
- the replies to points not taken as written (issuecomment-7335102866)
- vault Movement.md → Server checks

**Main changes**
- **Crawl into walls:** the face-first wall crawl is fixed. A new shared stand check, `src/shared/Movement/Room.luau`, tests real part shapes.
- **C+Space hop:** removed. A jump in a slide's first `SlideJump.MinSlideTime` (0.1 s) waits and fires as a real slide-jump.
- **Air mantle:**
  - It is capped at `Vault.MaxMantleHeight` (7.5) above the last ground, and needs a fresh press.
  - The vault and mantle path is swept, so fences, bars and ceilings block it.
  - Players do NOT block the sweep. Characters only block the top box and the landing spot.
- **Death and slides:** the death camera and arm springs reset on every dead frame and on respawn. `Slide.AirGrace` is 0.2. A slide pressed before landing is buffered.
- **Jump cap:** `Jump.RiseSlack` stops a jump pressed against a wall from reaching the 9-stud ledge.
- **MovementGuard:** rewritten, 243 → 871 lines. It adds:
  - an excess-distance put-back: `Guard.ExcessDistance` 12, which in practice catches about 17-20 stud blinks
  - Leeway 1.15 and `MaxDescentBonus` 16
  - sunk, low and crouch strikes
  - a wall-clip strike
  - a head and limb tripwire
  - a 30° tilt check
  - an anchor at the end of each grace
- **CharacterSpawner:** retries instead of falling back to an R6 body or the player's own avatar. After every try fails it sets the `SpawnFailed` attribute and retries 10 s later. The retry numbers are in `Config.Avatar.Spawn`.
- **Cleanup:** `MovementInput.luau` is split out, feel numbers moved to `Config/Movement`, remote names live in one place, and the `:: any` casts are gone except one, which has a comment.

**Testing**
- Tested: one player on keyboard in cafinnell's test place (CAF-TEST) through the Studio MCP, including 30 s at a simulated 220 ms ping.
- Not tested: a second player, gamepad, real network lag, phone.

**Your 7 answers (2026-12-02)**
- Answers 2–5 already match the code.
- **NOT built yet:**
  1. A `Slide.Cooldown` above 0.8, so slide chains reach at most ~28.6 studs/s (it is still 0.6 on all three branches).
  6. When `SpawnFailed`, fall back to the default blocky body.
  7. A crawl pinned against a wall stops instead of turning.

**API changes the knife needs to know**
- **`MovementGuard.exempt(player, seconds, at, launch?)`:**
  - Call it right AFTER the server moves a character. Older notes said before.
  - It also clears that player's strikes and position samples.
  - For a launch (impulse grenade), pass `launch = true`.
  - The client's `Jump.RiseSlack` cap also cuts a launch made during a jump's rise. `jumpTopY` is local to `MovementController` and has no public API yet, so a launch needs one.
- **Respawning:** always respawn through `CharacterSpawner.spawn`, never `LoadCharacter`.
- **Knockdowns:** 50e1651 turns off the Humanoid `FallingDown` and `Ragdoll` states on every character, for the tilt check. A knockdown or ragdoll effect on a living character can't use those states.
- **Emotes:** `MovementGuard` treats any playing animation track that isn't a movement animation as an emote, and skips the head and limb tripwire while it plays. Knife equip and swing tracks on the character's Animator will count as emotes unless their ids are added to that list.
- **Removed or changed APIs:**
  - Removed: `MovementController.onStateChanged`, `MovementController.hasTrack`, `Rig.legLength`, `MoveState.All`.
  - Changed: `Rig.rootAboveFeet(humanoid, root)` no longer takes a character. `Ledge.Result` and `Ledge.Query` fields changed.
  - Added: `MovementController.onRespawn`, `MoveState.AnimatedStates`, `MoveState.animationId`.
  - `MovementInput.poll()` may only be called by `MovementController`.

## PR 2: friend/rounds @ c78b994 (pushed WITHOUT a play-test)

**What's new since your review**

Your review was at 9de6a43. New since then:
- **9f92c7e:** restores the GUI-selection check in `MovementInput.blocked()`, which the first merge dropped.
- **0e5f88e:** the review fixes and your six rule decisions.
- **c78b994:** a round spawn's movement grace is anchored at the pad.
- **Two merges of friend/movement:** 1d6aae0 includes rounds-side fixes (the freeze resets slide speed, spawn deadlines, `place()` anchoring). 267f183 merged cleanly.

To review, use `git diff origin/friend/movement origin/friend/rounds`. Reviewing only the three commits misses the rounds code inside 1d6aae0.

**Main changes**
- **Fixes:** all eight review bugs and the exploits are fixed.
- **Rules:**
  - No auto-queue. Play again puts you at the back of the queue; Lobby or no pick leaves you out.
  - Every leave is a forfeit. Cancelled is removed.
  - `DrawLimit` counts only time-out draws.
  - A time-out is decided by whole HP, with no damage-dealt tiebreak.
- **New:**
  - A JOIN QUEUE / LEAVE QUEUE button for touch players.
  - An arena guard: a fighter outside the arena is put back on their pad; a bystander inside is sent to the lobby.
  - `EntranceBarrier` parts close the entrance. Without one, the server warns and builds a fallback wall.
  - One UIScale on the HUD for small screens.
  - `RoundState` holds the shared names. The no-winner value is `'D'`.

**Still open**
- Check `Workspace.RejectCharacterDeletions = Enabled` in the Properties panel.
- Split `RoundService` and `RoundHud` (deferred).
- The PR description is out of date. vault Rounds.md is the current spec.

**Known risks**
- A body that arrives after Prepare is never adopted. It isn't frozen or shielded, and the arena guard doesn't track it.
- The arena guard is untested near the walls and the entrance.
- The new root-to-eye ray may reject a punch made under low cover.

**Play-test list**
- **Smoke test:** the server starts with no errors.
- **Queue:**
  - Joining the server doesn't queue you.
  - J or gamepad Y joins and leaves the queue.
- **End screen:**
  - Gamepad: pressing A on Play again doesn't jump.
  - Keyboard with a pad plugged in: nothing is selected.
- **Leaves:** a leave before round 1's fight begins cancels the match (MATCH CANCELLED); after that, it's a forfeit (changed 2026-12-02, Jaketa12's answer).
- **Time-outs:** the HP compare, and 3 time-out draws in a row ending the match.
- **Arena guard:**
  - A fighter outside the arena during a fight gets a 3 s countdown on their HUD, then is killed (this replaced the put-back on 2026-12-02, Jaketa12's answer).
  - Legit vaults, mantles and slides near the walls never leave the arena's bounds.
- **Barrier:** `EntranceBarrier` collides only during a match.
- **Damage:** `canDamage` blocks damage outside the Fight phase.
- **Punch:** one swing per 0.6 s.
- **HUD:** fits below 960×480.

**For the knife (Knife-Plan)**
- **`RoundService.canDamage(attacker, victim)`:**
  - It is the one damage gate. It already has the eliminated check and the TrainingDummy case.
  - Call it for each victim right before `TakeDamage`, with nothing that yields in between.
  - Tag the lobby dummy with `RoundState.TrainingDummyTag`.
- **Wiring:** start `KnifeService.start(RoundService.canDamage, RoundService.creditHit)` in `Main.server` between `RoundService.start()` and `CharacterSpawner.start()`.
- **`RoundService.creditHit(attacker, victim)`:** call it after each hit lands. The round recap names the opponent only when a hit of theirs landed that round; without it every kill reads "B was eliminated in 0:21".
- **Deleting the placeholder punch:** follow the delete list in the `PlaceholderAttack.luau` header (also in Rounds.md → For weapons), not Knife-Plan's table, whose line numbers are from 9de6a43. The list includes the `Viewmodel.punch()` call that friend/arms adds.
- **Patterns to reuse:**
  - The cooldown schedule with `Tolerance`.
  - Range and line of sight measured from the root plus `EyeHeight`, with a ray from the root to the eye.
  - `Util/RemoteFolder` for the weapon remote.

## PR 3: friend/arms @ 3ad9a74 (pushed WITHOUT a play-test, never reviewed)

**Commits**
- **3192f51:** Blender-modelled arms. Their meshes were replaced in 4305d3d, but the clip API in Viewmodel stayed.
- **4305d3d:** your own blocky R15 arms wearing your shirt.
- **6719ac7:** the arms never copy a body the server threw away.
- **c43fa95:** friend/rounds merged in. Four files were resolved by hand: Viewmodel, CharacterSpawner, Config/Avatar, Config/Movement.
- **3ad9a74:** `reset()` also clears the playing clip, so a clip started while the arms are hidden is dropped.

The PR diff against its base is only the 11 arms files. The description is out of date: it says two commits and expects a merge, and `UniformBody` is now set only after `settle()` succeeds. The last play-test was of 4305d3d.

**For the knife**
- **Grip:**
  - `Viewmodel.getGrip()` returns the `RightGripAttachment` on the copied RightHand in `Workspace.CurrentCamera.ViewmodelArms`.
  - It is nil until the arms first show, and it is recreated whenever the arms are rebuilt, so look it up every frame.
  - Place the knife with `grip.WorldCFrame * tool.Grip:Inverse()` in a render step bound after `"DuelViewmodel"` (Camera + 2).
- **Animation:** `Viewmodel.play(name, speed?)`, and `Viewmodel.getClipTiming(name)` returns `(Length, HitTime)`.
- **Equip and Swing clips:**
  - They must be baked clips. Knife-Plan's idea of keyframes in the config or uploaded ids won't work.
  - The steps are in Arms.md step 3:
    1. Extend `assets/arms/build_arms.py`.
    2. Run Blender 5.x with numpy.
    3. Copy `out/arms_bake.json` and the `.blend` over `assets/arms/`.
    4. Run `make_luau.py`.
  - The script needs real changes. Today it keys every clip with the punch and guard keys over 22 frames, and takes HitTime from RightHand only for `PunchRight`.
- **Clip limits:**
  - Every clip ends at rest, with no looping or held clip, so a knife idle pose needs a change to Viewmodel.
  - There is no public "arms are showing" check. A clip played while the arms are hidden is dropped, but `play()` still returns true. An Equip on spawn needs a Viewmodel accessor.

## Merge order
1. Merge PR 1 into main with a merge commit.
2. Retarget PR 2 to main and merge it with a merge commit.
3. Retarget PR 3 to main and merge it.
4. Recreate `jake/knife` from main.

Don't squash PR 1 or PR 2: PR 3 would then get add/add conflicts in 5 files. Squashing PR 3 is fine, and it keeps 3192f51's 481 KB GLB and 872 KB `.blend` out of main's history.

**With PR 6 (menus)**
- `MovementInput.blocked()` doesn't read `MenuOpen`, so WASD, Space and C still move the character behind an open menu.
- Gamepad B is both the slide key and close-menu, and the slide listener ignores `gameProcessed`.
- Fix: add `MenuOpen` to `blocked()` once both are merged.

## Decisions for Jaketa12
1. PR 1 answers 1, 6 and 7: build them before PR 1 merges, or in a follow-up PR?
2. Branch prefix: record `friend/` as cafinnell's prefix in Decisions.md, or use `cafinnell/<feature>` for new branches. Renaming the current branches would close the open PRs.
3. Rounds.md → Needs a decision:
   - DrawLimit 3
   - J / gamepad Y / the touch button as the queue key
   - a fighter outside the arena is put back on their pad, not counted out
   - Play again goes to the back of the queue
   - a crashed match requeues nobody
   - the rest of that list
4. If `Slide.Cooldown` goes up, should `Guard.SustainedMaxSpeed` (34, the current chain speed) come down?

## Setup in each test place
- Put an anchored `EntranceBarrier` part over the arena entrance inside `Workspace.PrototypeMap.Arena1v1`.
- Check that `Workspace.RejectCharacterDeletions` is Enabled.
- PrototypeMap is not in git yet (`assets/maps/prototype.rbxm` is still to save), so tests rely on each person's own place.
- `default.project.json` sets `Players.CharacterAutoLoads = false`. Reconnect Rojo after switching branches.
