# Rounds

The 1v1 round system, built on branch `friend/rounds` (PR https://github.com/Jaketa12/duel-game/pull/2, stacked on the movement PR). The rules come from [[Core]] → Round and match flow. Every value lives in `src/shared/Config/Rounds.luau` (in game: `ReplicatedStorage.Config.Rounds`).

## How a match goes
1. **Queue:** everyone is queued when they join. In the lobby, **J** (gamepad **Y**) leaves or rejoins the queue. The banner at the top shows your place.
2. **Intro (3 s):** the first two in the queue become fighter A (red pad) and B (blue pad). Invisible walls close the arena entrance, and anyone else inside is sent to the lobby.
3. **Each round:**
   1. *Prepare:* both fighters respawn fresh on their pads, frozen and shielded. A fighter not on their pad within 10 s loses the round.
   2. *Roll:* the loadout window. It is 0 s until loadouts exist; Decided is 15 s.
   3. *Countdown:* 3-2-1. Dying before the fight loses the round.
   4. *Fight:* up to 2 minutes. On a time-out, more health wins, then more damage dealt. Equal on both is a draw that scores nobody.
   5. *Round end:* a banner (4 s) shows the result and a one-line recap. The next round respawns both fighters, which is the round reset.
4. **Match end:**
   - **First to 5** round wins.
   - Someone leaves. Before anything is scored, the match is cancelled and the other player goes back to the front of the queue. After that, it's a forfeit win.
   - **3 drawn rounds in a row** end the match with no winner (not Decided, see below).

   The end screen (10 s) offers Play again or Lobby, then everyone goes back to the lobby. Players are requeued unless they chose Lobby.

Health regen is off for fighters, since the time-out compares health. The Reset button is hidden while you fight.

## Values (`Config/Rounds.luau`)
| Value | Default | What it does |
|---|---|---|
| RoundsToWin | 5 | round wins to take the match (Decided) |
| RoundTime | 120 | a round's hard limit in seconds (Decided) |
| RollTime | 0 | loadout window; set to 15 once loadouts exist (Decided: 15) |
| IntroTime / CountdownTime / RoundEndTime / MatchEndTime | 3 / 3 / 4 / 10 | phase lengths |
| PrepareTimeout | 10 | most time to spawn both fighters |
| DrawLimit | 3 | drawn rounds in a row that end the match; 0 turns it off. **Needs the designer's OK** |
| HealthRegen | false | Roblox's 1%-a-second heal for fighters |
| Arena.* | Arena1v1 | where the arena, its pads and floor are, and the barrier over the entrance |
| Placeholder.* | 34 dmg, 8 studs, 40°, 0.6 s | the temporary punch |
| StudioDummy.* | joins after 5 s | the Studio-only practice opponent |
| QueueKeys | J, ButtonY | the queue key |

## For weapons (the knife)
- Just call `Humanoid:TakeDamage`. Outside the Fight phase, fighters carry an invisible ForceField named `RoundShield`, so damage does nothing. Damage dealt for the time-out is counted from health lost, so weapons don't report it.
- For hit feedback, `RoundService.canDamage(attackerCharacter, victimCharacter)` says whether a hit would count right now.
- **The placeholder punch is temporary.** Left click or R2 swings it; the server checks range, aim cone, line of sight and cooldown. When the knife deals damage, delete:
  - `src/server/Rounds/PlaceholderAttack.luau`
  - `src/client/Rounds/PlaceholderInput.luau`
  - `Config.Rounds.Placeholder`
  - the `Attack` branch in `RoundService`'s request handler
  - the `require` in `Main.client.luau`

  The practice dummy punches through PlaceholderAttack too, so give it the knife or keep a small punch for it.

## Testing alone
In Studio, if you're alone in the queue for 5 s, a grey **Practice Dummy** joins as your opponent. It pathfinds to you and punches (20 damage a second). Set `StudioDummy.Aggressive = false` to make it stand still. It never runs in live servers. To test quickly, lower `RoundTime` for a session and put it back before committing.

## Arena setup
The arena lives in the place, not in git: `Workspace.PrototypeMap.Arena1v1` with the parts `SpawnRed`, `SpawnBlue` and `Floor`. Fighters spawn 3.2 studs above a pad's top, facing the floor's centre. The floor's extents, plus a margin, count as "inside" when the arena is cleared. If the arena is missing, rounds turn off and the lobby banner says why.

When this is merged into the shared place, set every SpawnLocation's Duration to 0, or the round system removes the spawn ForceField anyway.

## Code
| File | What it does |
|---|---|
| `src/shared/Config/Rounds.luau` | every tunable value |
| `src/shared/Rounds/RoundState.luau` | the replicated state (attributes on `ReplicatedStorage.RoundState`) and the remotes |
| `src/server/Rounds/RoundService.luau` | the match loop: phases, scoring, leaves, requests |
| `src/server/Rounds/Arena.luau` | pads, bounds, barriers |
| `src/server/Rounds/Queue.luau` | the queue |
| `src/server/Rounds/StudioDummy.luau` | the Studio practice dummy |
| `src/server/Rounds/PlaceholderAttack.luau` | TEMPORARY punch, server side |
| `src/client/Rounds/RoundHud.luau` | top bar, countdown, banner, end screen, lobby banner |
| `src/client/Rounds/PlaceholderInput.luau` | TEMPORARY punch, client side |
