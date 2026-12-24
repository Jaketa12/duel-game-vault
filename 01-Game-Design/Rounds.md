# Rounds

The 1v1 round system, built on branch `friend/rounds` (PR https://github.com/Jaketa12/duel-game/pull/2, now targeting main since PR 1 is merged). The rules come from [[Core]] → Round and match flow. Every value lives in `src/shared/Config/Rounds.luau` (in game: `ReplicatedStorage.Config.Rounds`). Rules decided on 2026-12-01 are in [[Decisions]] ("Queueing and 1v1 round rules"). Jaketa12's 2026-12-02 answers are under "Decided and open" below, with the readings still open.

## How a match goes
1. **Queue:** nobody is queued automatically (Decided 2026-12-01).
   - In the lobby, **J** (gamepad **Y**) joins or leaves the queue.
   - Touch players get a JOIN QUEUE / LEAVE QUEUE button to the right of the lobby banner.
   - J, Y and the touch button are Decided (2026-12-02). PLAY joins too ([PR 29](https://github.com/Jaketa12/duel-game/pull/29)).
   - The banner shows your place.
2. **Intro (3 s):** the first two in the queue become fighter A (red pad) and B (blue pad). The arena's `EntranceBarrier` part(s) close the entrance. Without one, the server warns and builds fallback walls from config. Anyone else inside is sent to the lobby.
3. **Each round:**
   1. *Prepare:* both fighters respawn fresh on their pads, frozen and shielded, facing the floor's centre.
      - The view turns that way too, level, once per placement. The server puts the direction on the character as the `RoundFacing` attribute right after it places the body, and the client's `Rounds/RoundFacing` hands it to `CameraController.faceAlong`. Lobby spawns have none and keep Roblox's default.
      - A fighter the server hasn't respawned on their pad within 10 s (`PrepareTimeout`) loses the round (Decided 2026-12-01).
      - If neither is in time, the round is a draw that scores nobody (Decided 2026-12-02).
      - A fighter who is already out (died on the pad) loses the round once the other body is on its pad. Prepare waits for both bodies, so if the other one still isn't there after 10 s, both count as out and the round is a draw that doesn't add to the draw streak.
   2. *Roll:* the loadout window, 15 s (Decided). Your weapons stay away until the roll has set them, so the rolled gun comes out first, not the lobby's sniper ([PR 212](https://github.com/Jaketa12/duel-game/pull/212)).
   3. *Countdown:* 3-2-1. Dying before the fight (Prepare, Roll or Countdown) loses the round (Decided 2026-12-01). Both out is a draw that scores nobody.
   4. *Fight:* up to 2 minutes. On a time-out, more health wins, and equal health is a draw that scores nobody. Hiding after a hit to win the time-out is a valid strategy (Decided 2026-12-03, [[Decisions]]): don't flag it.
      - Health is compared in whole HP rounded up, as the HUD shows it (Decided 2026-12-02).
      - There is no damage-dealt tiebreak in 1v1 (Decided 2026-12-01). Team modes keep theirs.
   5. *Round end:* a banner (4 s) shows the result and a one-line recap. The next round respawns both fighters, which is the round reset.
      - A fight's recap names the winner ("A eliminated B · 0:21") only if a hit of theirs landed on the loser that round. A death with no hit from the opponent reads "B was eliminated · 0:21", and an outside-arena kill reads "B stayed outside the arena · 0:21". A time-out reads "Time-out · A 100 HP, B 40 HP". (Short pieces since PR 53: the result screen shows the score on its own line.)

   While a match runs, the server checks the arena every 0.05 s:
   - **A fighter outside it during a fight** (past the Floor plus `BoundsMargin`, above `BoundsHeight`, or fallen below the floor) gets `Arena.OutsideTime` (3 s) to come back (Decided 2026-12-02).
     - Their HUD counts it down ("Eliminated in 3"). Coming back in cancels it. The server logs one line per stint outside.
     - If time runs out, they're killed. That's an ordinary death: the other fighter wins the round, and both going down at once is a draw.
     - No countdown runs before or after the fight.
   - Anyone else inside is sent to the lobby. Until they're gone, a fighter's shots ([PR 220](https://github.com/Jaketa12/duel-game/pull/220)) and stabs ([PR 210](https://github.com/Jaketa12/duel-game/pull/210)) pass through them.
4. **Match end:**
   - **First to 5** round wins.
   - **A fighter leaves before round 1's fight begins** (the Intro, Prepare or Countdown): the match is cancelled, with no winner and no loser, and the end screen says MATCH CANCELLED (Decided 2026-12-02).
   - **A fighter leaves after that**, or after any round has been scored: a forfeit win for the player who stays. If both leave, there is no winner.
   - **3 time-out draws in a row** end the match with no winner.
     - Only time-out draws count (Decided 2026-12-01), and a round win starts the count again.
     - Some draws score nobody but leave the count as it is (Decided 2026-12-02): a double knockout, both fighters out before the fight, or neither spawning.
     - The value 3 is Decided (2026-12-02).

   **End screen (up to 10 s):** it offers Queue next or Return to lobby, then everyone goes back to the lobby. It closes sooner, but never before 4 s, once every human has picked.
   - Play again puts you at the back of the queue.
   - Lobby, or no choice, leaves you unqueued (Decided 2026-12-01: nobody is requeued without choosing).
   - Picks count only while the end screen is up (the server's MatchEnd phase), and the last one counts. A pick that reaches the server after the fighters were let go (a click in the last moment) joins or leaves the queue directly, as the end screen promised. The server waits 1 s (`PICK_GRACE` in RoundService) before the next match takes anyone from the queue, so such a pick lands first.
   - A crashed match sends both fighters to the lobby, unqueued, even after a pick (Decided 2026-12-02). Its end screen closes at once, and picks still on their way are dropped for 3 s (`CRASH_PICK_IGNORE`).
   - A gamepad player's end screen starts on Play again, and movement pauses while a button is selected. Keyboard and touch players get no selection.

Health regen is off for fighters (Decided 2026-12-02). The Reset button is hidden while you fight. The HUD scales down on screens smaller than 960 × 480, using one UIScale on a full-screen root frame.

## Values (`Config/Rounds.luau`)
| Value | Default | What it does |
|---|---|---|
| RoundsToWin | 5 | round wins to take the match (Decided) |
| RoundTime | 120 | a round's hard limit in seconds (Decided) |
| RollTime | 15 | loadout window (Decided: 15) |
| IntroTime / CountdownTime / RoundEndTime / MatchEndTime | 3 / 3 / 4 / 10 | phase lengths (Decided 2026-12-02) |
| PrepareTimeout | 10 | a fighter not respawned on their pad within this loses the round (Decided 2026-12-01) |
| DrawLimit | 3 | time-out draws in a row that end the match. Only time-out draws count (Decided); 0 turns it off. The value is Decided (2026-12-02) |
| HealthRegen | false | Roblox's 1%-a-second heal for fighters (Decided 2026-12-02) |
| Arena.* | Arena1v1 | see the notes after this table |
| StudioDummy.* | joins after 5 s, walks at 14, swings every 1 s at most | the Studio-only practice opponent. It swings the real knife, so its reach and damage are the knife's ([[Knife-Plan]]) |
| QueueKeys | J, ButtonY | the queue keys (Decided 2026-12-02); PLAY joins too (PR 29) |
| MaxRequestsPerSecond | 20 | round requests (queue, end screen) a player may send per second |

The `Arena.*` values:
- **Arena paths:** `Path`, `SpawnA` / `SpawnB` (`SpawnRed` / `SpawnBlue`), and `Floor`.
- **`Barrier = "EntranceBarrier"`:** parts in the arena folder that collide and block line of sight only during a match.
- **`SpawnHeight`** 3.2.
- **`BoundsMargin`** 2 and **`BoundsHeight`** 40 on the big maps (their pull requests 421 to 424 raise it) and 24 on small ones (`SmallBoundsHeight`), checked on every tick of a match.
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
- The server validates every hit. The knife sends its look direction and a checked origin; guns also send a scope flag and a shot time ([[Sniper-Plan]] Q7, Jaketa12; built for the sniper in PR 16).
- Range and line of sight start at the server's own eye, the root plus an eye height (world up, never the Head part), or at the sent origin once it's checked against that eye. A stab that hits only from a spot the server hasn't seen the attacker reach (right after a turn, or round a tight corner) counts once that eye gets there and sees it (PR 196, PR 210).
- The cooldown is a schedule. Reject a swing if `now < nextAt − Tolerance`; otherwise set `nextAt = max(now, nextAt) + Cooldown`. The client waits exactly `Cooldown`. A stab that landed after a wait keeps the next one at least 0.2 s away (PR 210).

**The knife is wired in** (PR 13, https://github.com/Jaketa12/duel-game/pull/13, draft). `Main.server` calls `KnifeService.start(RoundService.canDamage, RoundService.creditHit)`, and the practice dummy swings through `KnifeService.swing(model, direction)`. The placeholder punch is gone: `PlaceholderAttack`, `PlaceholderInput`, `Requests.Attack`, `RoundEvent` and `HitEvent`, the `Placeholder` config and the dummy's punch values. A gun plugs in the same way: register it with `Weapons/Loadout` and pass it the same two functions. How the knife works: [[Knife-Plan]].

## Testing alone
In Studio, press **J** first, since nobody is queued automatically. After 10 s in a casual queue, bots fill the empty places, the same as in live servers. `ServerStorage` attributes `TestMap` (a map's name) and `TestBot` (Easy, Normal or Hard) pick the map and the bots.

The older **Practice Dummy** (`StudioDummy`), which these lines describe:
- It has the players' body scales (Config.Avatar).
- It pathfinds to you and swings the knife at most once a second when you're within the knife's range of its eye: 35 a body hit.
- Set `StudioDummy.Aggressive = false` to make it stand still.
- It never runs in live servers.
- To test quickly, lower `RoundTime` for a session and put it back before committing.

## Arena setup
The maps are files, `assets/maps/pool/<Name>.rbxm`: Rojo syncs them to `ServerStorage.Maps`, and `src/server/Rounds/Arena.luau` puts them in Workspace when the server starts. What a map needs, and the five Workspace settings a place needs once, are in `assets/maps/pool/README.md`. A 1v1 gets a random map, a team match votes between three, and neither gets the last one again. Fighters spawn 3.2 studs above a pad's top, facing the floor's centre. With no map at all, rounds turn off and the lobby banner says why.

**Entrance barriers:**
- Put an `EntranceBarrier` part over each entrance, inside the arena folder.
- Make it Anchored and full wall height, so it can't be vaulted or mantled. Set Transparency 1 to hide it.
- The server turns its CanCollide and CanQuery on only during a match.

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
| `src/client/Rounds/RoundHud.luau` | top bar, countdown, outside-arena warning, banner, end screen, lobby banner. → On `jake/hud-hookup` (2026-12-03): the top bar, your HP and the centre dot are gone; it feeds the in-match HUD (`UI/Screens/MatchHud`) names, HP, score, round, timer, crosshair and the server's kill feed rows |
| `src/client/Rounds/RoundFacing.luau` | turns your view to the floor's centre when a round places you on your pad (through `CameraController.faceAlong`) |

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
