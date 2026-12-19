# Erasure runbook

How to handle a Roblox "Right to Erasure" request: delete everything the game saves about one player. The script is `src/server/Data/Erasure.luau` ([PR 36](https://github.com/Jaketa12/duel-game/pull/36), branch `friend/erasure`).

## Where requests arrive
- Roblox sends each request as a Roblox message to the experience's owner. For a group-owned experience (Randomized Duels, Soft Sky Studio), only the group owner gets it. Each request names one UserId and the experiences (GameIds, which are universe ids) that player played.
- Roblox's docs say to check the data is gone within 30 days of the message. Treat 30 days as the deadline.
- Someone has to watch those messages. Who is still open ([[Roadmap]] → Live game).
- Automation options (Creator Dashboard, no code in this repo):
  - **RTBF templates** (simplest): the experience → Configurations → Data stores manager → RTBF Deletion tab → Create Template. Add two Standard key templates: data store `PlayerData`, key `Player_{UserId}` (the token is case-sensitive), scope `global`; and the same for `PlayerData_Studio`. Roblox then deletes the matching keys itself on every request. Check the first few with `preview`.
  - **Webhook**: Configurations → Webhooks, trigger Right to Erasure. It needs an always-on HTTPS endpoint that answers within 5 s. It only replaces watching the messages, not the deletion. Only worth it if we build a bot.

## What we store per player
One record: DataStore `PlayerData` (live servers) or `PlayerData_Studio` (Studio play-tests), default scope, key `Player_<UserId>`. Coins, level and XP, Elo, owned and equipped skins, settings and daily tasks are all inside it. Since [PR 103](https://github.com/Jaketa12/duel-game/pull/103) and [PR 171](https://github.com/Jaketa12/duel-game/pull/171) a player is also saved in the ranked boards (OrderedDataStore `Leaderboard_<mode>`, key the user id) and the anti-cheat flags (DataStore `AntiCheatFlags`, key `Player_<UserId>`, and their total in OrderedDataStore `AntiCheatTotals`), each with a `_Studio` twin. `Data/Erasure`'s TARGETS deletes all of them (checked on main 1d07ccf, 2026-12-19); RTBF templates for only `PlayerData` would miss them. Anything new that saves per-player data must be added to Erasure's TARGETS and to this note.

## Run it, once per experience in the request
Our experiences:
- Untitled Experience: test place, universe 10781590445, place 88933574120746.
- Randomized Duels: place 76963691230162; its universe id is on its Creator Dashboard page.
An experience in the request that isn't ours needs nothing.

1. Check your computer's clock is right (compare with your phone). Lock ages are measured by it.
2. Open that experience's own place in Studio. Game Settings → Security → Enable Studio Access to API Services must be on. The place must contain `ServerScriptService.Data.Erasure`, which is there once main with this PR is synced or published to it. If it isn't, use the manual fallback.
3. In the command bar (Edit mode): `require(game.ServerScriptService.Data.Erasure).preview(<UserId>)`. Check that the experience id on the first line matches the request, then read what it found.
4. Delete: `require(game.ServerScriptService.Data.Erasure).erase(<UserId>, { Confirm = <UserId> })`. Expect "Done: removed N record(s)".
5. If it's refused:
   - "locked by server ..., renewed <time> UTC (...)": they're online, or a server is still saving them. A lock counts as held for an hour after it goes stale, in case this computer's clock is off. So a crashed server's lock can also show here for up to about an hour. Wait and run it again, or add `Force = true`. That's safe: deleted data is never saved back. If the other server is still running, it stops saving them and kicks them.
   - "... s ahead of this machine's clock": the computer's clock is behind. Fix it, or use `Force = true`.
   - "couldn't be read": DataStores are failing, or Studio API access is off. Try again later.
6. If it prints "Other DataStores here that this doesn't cover", open each one in the Data stores manager and look for a key with the UserId.
7. A few minutes later, run `preview` again. Both stores should say "nothing saved". If a record is back, the player joined a game after the delete. That record holds only starting values. Run erase again.
- From a live server instead: in the game, F9 → Server → the command line at the bottom, same commands. Only people who can edit the experience get that line (unverified). If the player is in that server, add `Kick = true`. If their data hadn't loaded yet, it waits about 93 s more before deleting, so a load still running can't make the record again.

## Manual fallback, without the script
Creator Dashboard → the experience → Configurations → Data stores manager → `PlayerData` → find key `Player_<UserId>` → Action menu → Mark for Deletion. Do the same in `PlayerData_Studio`. Roblox deletes it after a cooldown; a write during the cooldown brings the key back. Check afterwards with `preview` or by searching the key again.

## Rules
- Keep the Roblox message as the record. Don't copy UserIds or the script's output into the vault, GitHub, Discord or commits.
- There's no backup and no log, on purpose: a log would keep the UserId.
- RemoveAsync leaves a "deleted" marker. Roblox keeps the old value readable through the version APIs until it expires, 30 days after being overwritten. Nothing to do about it.

Sources, checked 2026-12-07 on create.roblox.com: "Data store right to be forgotten (RTBF)", "Webhook notifications", "Data stores manager", "Versioning, listing, and caching".
