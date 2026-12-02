# Rounds

The 1v1 round system, built on branch `friend/rounds` (PR https://github.com/Jaketa12/duel-game/pull/2, now targeting main since PR 1 is merged). The rules come from [[Core]] → Round and match flow. Every value lives in `src/shared/Config/Rounds.luau` (in game: `ReplicatedStorage.Config.Rounds`). Rules decided on 2026-12-01 are in [[Decisions]] ("Queueing and 1v1 round rules"). Jaketa12's 2026-12-02 answers are under "Decided and open" below, with the readings still open.

## How a match goes
1. **Queue:** nobody is queued automatically (Decided 2026-12-01).
   - In the lobby, **J** (gamepad **Y**) joins or leaves the queue.
   - Touch players get a JOIN QUEUE / LEAVE QUEUE button to the right of the lobby banner.
   - All three are a stand-in (not Decided) until lobby mode pads and party matchmaking exist.
   - The banner shows your place.
2. **Intro (3 s):** the first two in the queue become fighter A (red pad) and B (blue pad). The arena's `EntranceBarrier` part(s) close the entrance. Without one, the server warns and builds fallback walls from config. Anyone else inside is sent to the lobby.
3. **Each round:**
   1. *Prepare:* both fighters respawn fresh on their pads, frozen and shielded, facing the floor's centre.
      - The view turns that way too, level, once per placement. The server puts the direction on the character as the `RoundFacing` attribute right after it places the body, and the client's `Rounds/RoundFacing` hands it to `CameraController.faceAlong`. Lobby spawns have none and keep Roblox's default.
      - A fighter the server hasn't respawned on their pad within 10 s (`PrepareTimeout`) loses the round (Decided 2026-12-01).
      - If neither is in time, the round is a draw that scores nobody (not Decided).
      - A fighter who is already out (died on the pad) loses the round once the other body is on its pad. Prepare waits for both bodies, so if the other one still isn't there after 10 s, both count as out and the round is a draw that doesn't add to the draw streak.
   2. *Roll:* the loadout window. It is 0 s until loadouts exist; Decided is 15 s.
   3. *Countdown:* 3-2-1. Dying before the fight (Prepare, Roll or Countdown) loses the round (Decided 2026-12-01). Both out is a draw that scores nobody.
   4. *Fight:* up to 2 minutes. On a time-out, more health wins, and equal health is a draw that scores nobody.
      - Health is compared in whole HP rounded up, as the HUD shows it (not Decided).
      - There is no damage-dealt tiebreak in 1v1 (Decided 2026-12-01). Team modes keep theirs.
   5. *Round end:* a banner (4 s) shows the result and a one-line recap. The next round respawns both fighters, which is the round reset.
      - A fight's recap names the winner ("A eliminated B in 0:21") only if a hit of theirs landed on the loser that round. A death with no hit from the opponent reads "B was eliminated in 0:21", and an outside-arena kill reads "B stayed outside the arena too long (0:21)".

   While a match runs, the server checks the arena every 0.05 s:
   - **A fighter outside it during a fight** (past the Floor plus `BoundsMargin`, above `BoundsHeight`, or fallen below the floor) gets `Arena.OutsideTime` (3 s) to come back (Decided 2026-12-02).
     - Their HUD counts it down ("Eliminated in 3"). Coming back in cancels it. The server logs one line per stint outside.
     - If time runs out, they're killed. That's an ordinary death: the other fighter wins the round, and both going down at once is a draw.
     - No countdown runs before or after the fight.
   - Anyone else inside is sent to the lobby.
4. **Match end:**
   - **First to 5** round wins.
   - **A fighter leaves before round 1's fight begins** (the Intro, Prepare or Countdown): the match is cancelled, with no winner and no loser, and the end screen says MATCH CANCELLED (Decided 2026-12-02).
   - **A fighter leaves after that**, or after any round has been scored: a forfeit win for the player who stays. If both leave, there is no winner.
   - **3 time-out draws in a row** end the match with no winner.
     - Only time-out draws count (Decided 2026-12-01), and a round win starts the count again.
     - Some draws score nobody but leave the count as it is (a reading): a double knockout, both fighters out before the fight, or neither spawning.
     - The value 3 is not Decided.

   **End screen (10 s):** it offers Play again or Lobby, then everyone goes back to the lobby.
   - Play again puts you at the back of the queue.
   - Lobby, or no choice, leaves you unqueued (Decided 2026-12-01: nobody is requeued without choosing).
   - Picks count only while the end screen is up (the server's MatchEnd phase), and the last one counts. A pick that reaches the server after the fighters were let go (a click in the last moment) joins or leaves the queue directly, as the end screen promised. The server waits 1 s (`PICK_GRACE` in RoundService) before the next match takes anyone from the queue, so such a pick lands first.
   - A crashed match sends both fighters to the lobby, unqueued, even after a pick (Decided 2026-12-02). Its end screen closes at once, and picks still on their way are dropped for 3 s (`CRASH_PICK_IGNORE`).
   - A gamepad player's end screen starts on Play again, and movement pauses while a button is selected. Keyboard and touch players get no selection.

Health regen is off for fighters (not Decided). The Reset button is hidden while you fight. The HUD scales down on screens smaller than 960 × 480, using one UIScale on a full-screen root frame.

## Values (`Config/Rounds.luau`)
| Value | Default | What it does |
|---|---|---|
| RoundsToWin | 5 | round wins to take the match (Decided) |
| RoundTime | 120 | a round's hard limit in seconds (Decided) |
| RollTime | 0 | loadout window; set to 15 once loadouts exist (Decided: 15) |
| IntroTime / CountdownTime / RoundEndTime / MatchEndTime | 3 / 3 / 4 / 10 | phase lengths (not Decided) |
| PrepareTimeout | 10 | a fighter not respawned on their pad within this loses the round (Decided 2026-12-01) |
| DrawLimit | 3 | time-out draws in a row that end the match. Only time-out draws count (Decided); 0 turns it off. **The value needs the designer's OK** |
| HealthRegen | false | Roblox's 1%-a-second heal for fighters (not Decided) |
| Arena.* | Arena1v1 | see the notes after this table |
| Placeholder.* | 34 dmg, 8 studs from the eye, 40°, 0.6 s | the temporary punch. 0.1 s Tolerance; the eye is 1.5 above the root (world up) |
| StudioDummy.* | joins after 5 s, walks at 14 | the Studio-only practice opponent. Its own punch: 20 dmg, 6 studs, 40°, 1 s, eye 1.5. `Cooldown` stays for the knife |
| QueueKeys | J, ButtonY | the queue key; a stand-in until lobby mode pads and party matchmaking (not Decided) |
| MaxRequestsPerSecond | 20 | round requests (queue, end screen, punch) a player may send per second |

The `Arena.*` values:
- **Arena paths:** `Path`, `SpawnA` / `SpawnB` (`SpawnRed` / `SpawnBlue`), and `Floor`.
- **`Barrier = "EntranceBarrier"`:** parts in the arena folder that collide and block line of sight only during a match.
- **`FallbackBarriers`:** walls from config at fixed world positions. They're used, with a warning, when the arena has no Barrier part.
- **`SpawnHeight`** 3.2.
- **`BoundsMargin`** 2 and **`BoundsHeight`** 24, checked on every tick of a match.
- **`OutsideTime`** 3: how long a fighter may be outside during a fight before they're killed (Decided 2026-12-02).

## For weapons (the knife)
**Before dealing damage:**
- Every weapon must call `RoundService.canDamage(attackerCharacter, victimCharacter)` for each possible victim before `Humanoid:TakeDamage`, with nothing that yields in between. When it's false, deal no damage.
- It's true only in two cases:
  - A fight is live between this match's two fighters, and neither is eliminated.
  - The victim is a model tagged `TrainingDummy`, the attacker is the character of a player who isn't fighting, and both are alive.
- Everything else is false: lobby players, a fighter and a non-fighter, a dead attacker or victim, Prepare, Roll, Countdown and RoundEnd, and after the round is decided.
- After a hit lands, call `RoundService.creditHit(attackerCharacter, victimCharacter)`. The round recap names the opponent only when a hit of theirs landed that round. It never yields and ignores anything that isn't this match's two fighters in a live fight.
- The invisible `RoundShield` ForceField outside the Fight phase is only a backstop. Weapons must not rely on it.

**How hits are checked:**
- 1v1 doesn't track damage dealt. Team modes will count it from hits that pass `canDamage`, not from health lost.
- The server validates every hit; the client sends only a look direction. → 2026-12-02: guns will also send a camera origin and shot time, which the server checks ([[Sniper-Plan]] Q7, Jaketa12); the knife keeps sending only a direction.
- Range and line of sight start at the root plus an eye height (world up), never the Head part.
- The cooldown is a schedule. Reject a swing if `now < nextAt − Tolerance`; otherwise set `nextAt = max(now, nextAt) + Cooldown`. The client waits exactly `Cooldown`.

**The placeholder punch is temporary.** Left click or R2 swings it. Every code spot is marked `Placeholder punch`. The practice dummy's punch goes through the same gate and becomes `KnifeService.swing(model, direction)`.

When the knife deals damage, delete these. The list is also in the `PlaceholderAttack.luau` header.
- `src/server/Rounds/PlaceholderAttack.luau`: the whole file. `readDirection`, the schedule cooldown and the eye and line-of-sight checks move to KnifeService.
- `src/client/Rounds/PlaceholderInput.luau`: the whole file. The input and the hit marker move to the knife's client.
- `src/client/Main.client.luau`: the `PlaceholderInput` require and `task.spawn(PlaceholderInput.start)`.
- `src/server/Rounds/RoundService.luau`:
  - the `PlaceholderAttack` require
  - `onAttack`, and the `Requests.Attack` branch in `onRequest`
  - the dummy's punch: the third function passed to `StudioDummy.run` in `spawnFighter`. It becomes `KnifeService.swing(model, direction)`.
  - the empty `RoundEvent.OnServerEvent` listener in `start`
  - the header's "Placeholder punch" paragraph
- `src/server/Rounds/StudioDummy.luau`: the `punch` callback of `run` and its reach check (root + `EyeHeight`, `Range`), and the header's punch lines.
- `src/shared/Config/Rounds.luau`:
  - `Placeholder` (the whole table)
  - `StudioDummy.Damage`, `Range`, `MaxAngle` and `EyeHeight`. Keep `Cooldown` as the dummy's swing pace.
  - the punch wording in the header and the `MaxRequestsPerSecond` comment
- `src/shared/Rounds/RoundState.luau`: `Requests.Attack`, `Events`, `HitEvent`, and the `RoundEvent` remote (the `Handles` field, its line in `get`, the doc lines).
- `src/server/Main.server.luau`: nothing. It requires only RoundService. The server only fails to start if RoundService still requires a deleted PlaceholderAttack.
- After friend/arms is merged: its `Viewmodel.punch()` call in PlaceholderInput, and any punch clip it no longer needs.
- Docs: this page (the `Placeholder.*` and `StudioDummy.*` rows and this section) and [[Tasks]] "When the knife deals damage".
- Check afterwards: `grep -rniE 'Placeholder|punch|RoundEvent|Requests\.Attack|EyeHeight|MaxAngle|TakeDamage' src` should find only the knife's code.

## Testing alone
In Studio, press **J** first, since nobody is queued automatically. After 5 s alone in the queue, a grey **Practice Dummy** joins as your opponent.
- It has the players' body scales (Config.Avatar).
- It pathfinds to you and punches: 20 damage a second, reaching 6 studs from its eye (root + 1.5).
- Set `StudioDummy.Aggressive = false` to make it stand still.
- It never runs in live servers.
- To test quickly, lower `RoundTime` for a session and put it back before committing.

## Arena setup
The arena lives in the place, not in git: `Workspace.PrototypeMap.Arena1v1` with the parts `SpawnRed`, `SpawnBlue` and `Floor`. Fighters spawn 3.2 studs above a pad's top, facing the floor's centre. If the arena is missing, rounds turn off and the lobby banner says why.

**Entrance barriers:**
- Put an `EntranceBarrier` part over each entrance, inside the arena folder.
- Make it Anchored and full wall height, so it can't be vaulted or mantled. Set Transparency 1 to hide it.
- The server turns its CanCollide and CanQuery on only during a match.
- Without one, the server warns and uses Config `FallbackBarriers`.

**Bounds:**
- The floor's extents plus `BoundsMargin` count as "inside" on every tick of a match.
- Both spawn pads must be inside the Floor's bounds plus `BoundsMargin`, or the out-of-arena check is off (with a warning).
- Keep any lobby walkway, roof or doorway out of the Floor + 2 studs and 24 studs up, or passers-by get sent to the lobby.

**Spawns:**
- No enabled SpawnLocation may sit inside the arena (the server warns).
- When this is merged into the shared place, set every SpawnLocation's Duration to 0, or the round system removes the spawn ForceField anyway.

## Code
| File | What it does |
|---|---|
| `src/shared/Config/Rounds.luau` | every tunable value |
| `src/shared/Rounds/RoundState.luau` | the replicated state (attributes on `ReplicatedStorage.RoundState`): every attribute name (`Attr`, `FighterAttr`), `MatchReasons`, `NoWinner`, `TrainingDummyTag` and the remotes |
| `src/shared/Util/RemoteFolder.luau` | finds or creates a folder of RemoteEvents. RoundState and Movement/Remotes use it |
| `src/server/Rounds/RoundService.luau` | the match loop: phases, scoring, leaves, requests, the arena guard, and `canDamage` (the damage gate) |
| `src/server/Rounds/Arena.luau` | pads, bounds, EntranceBarrier parts (fallback walls) |
| `src/server/Rounds/Queue.luau` | the queue |
| `src/server/Rounds/StudioDummy.luau` | the Studio practice dummy |
| `src/server/Rounds/PlaceholderAttack.luau` | TEMPORARY punch, server side |
| `src/client/Rounds/RoundHud.luau` | top bar, countdown, outside-arena warning, banner, end screen, lobby banner |
| `src/client/Rounds/RoundFacing.luau` | turns your view to the floor's centre when a round places you on your pad (through `CameraController.faceAlong`) |
| `src/client/Rounds/PlaceholderInput.luau` | TEMPORARY punch, client side |

Splitting RoundService (~1100 lines) and RoundHud (~1000 lines) into smaller files is a later cleanup.

## Decided and open
**Answered by Jaketa12 on 2026-12-02** ([[Decisions]] "Round rules: answers to the PR #2 questions"). Every question was a yes, with two changes, both now built on `friend/rounds`:
- A leave before round 1's fight begins (the Intro, Prepare or Countdown) cancels the match. After that, a leave is a forfeit.
- A fighter outside the arena gets a 3 s warning countdown, then is killed, instead of being put back on their pad.

Confirmed as built:
- both leaving gives no winner
- a draw that isn't a time-out leaves `DrawStreak` unchanged
- neither fighter spawning is a drawn round
- Play again puts you at the back of the queue (A, then B)
- bystanders are sent to the lobby on every tick
- time-outs compare whole HP rounded up, so 0.4 vs 0.9 is a draw
- health regen is off
- a crashed match requeues nobody
- a gamepad player can't walk while Play again is selected
- the values: `DrawLimit` 3; J, gamepad Y and the touch button to queue; `IntroTime` 3, `CountdownTime` 3, `RoundEndTime` 4, `MatchEndTime` 10

The branch prefix is settled: `friend/` is cafinnell's and `jake/` is Jaketa12's.

**Readings made while building the answers (need Jaketa12's OK):**
- A cancelled match still shows the end screen (MATCH CANCELLED, no win or loss) with Play again / Lobby. The player who stays isn't put back at the front of the queue; Play again puts them at the back like anyone.
- The outside-arena kill is an ordinary elimination: the other fighter wins the round.
- The outside countdown runs only during the Fight.
- A round scored without a fight (a missed spawn, a death on the pad) also counts as the match having started, so a later leave is a forfeit, not a cancel that erases a counted round.
- The round-start view is level, not Roblox's default 15° tilt down.
- The recap names the opponent only when a hit of theirs landed that round.
