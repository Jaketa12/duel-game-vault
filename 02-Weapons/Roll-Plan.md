# Weapon roll plan

The 15-second loadout roll before each round: the knife always, plus a random gun, with free and paid rerolls. Written 2026-12-06 by cafinnell's Claude, on Jaketa12's list, before building it. Sources: [[Decisions]] "Loadout and rerolls" (rounds 3 to 5) and [[Economy]] "Rerolls and VIP".

**Decided** means a Decided line. **Recommended** means Economy's pick, still waiting for Jaketa12's OK. **Pick** means this plan's own call, made so the build can go ahead. Each one is a config value and easy to change.

## When
- A **Roll** phase of **15 s** (Decided, round 4) runs after Prepare and before the countdown, every round. `Config.Rounds.RollTime` goes from 0 to 15. Fighters stay frozen and shielded in it, as they are now.
- All current matches are 1v1 team-mode matches, so they get the window. The free-for-all minute roll waits for free-for-all.

## What is rolled
- **Knife:** one standard knife for everyone. It is never rolled, and a reroll never touches it (Decided, round 4).
- **Gun slots:** each gun slot with a non-empty pool gets one gun from it, all equally likely (Pick).
  - `Gun1`, the primary, rolls from the primaries. Since [PR 28](https://github.com/Jaketa12/duel-game/pull/28) that's the **Sniper**, **AssaultRifle** or **Shotgun** (the sniper: Decided, Sniper-Plan Q1, never guaranteed, only from the roll).
  - `Gun2`, the secondary, rolls from the secondaries. Since PR 28 that's the **Pistol** only, so a reroll never changes it.
  - The gadget slot joins once gadgets exist.
- **Pools** live in a new config `Weapons/Roll` (`Pools.Gun1 = { "Sniper", "AssaultRifle", "Shotgun" }`, `Pools.Gun2 = { "Pistol" }`). A new gun joins its pool there.
- **Before PR 28, every roll was knife + sniper.** The reroll system was built and tested then with a test-only second gun.
- **Ammo:** the magazine is full after every roll and reroll (Decided, Sniper-Plan Q5).
- **The Studio dummy** keeps the knife only. It can't use a gun.
- **`Loadout.LobbyGuns`** (was `DevGuns`, Studio only) gives every player the sniper and pistol in the lobby. In a match, the roll sets the guns. Until it has, your weapons stay away ([PR 212](https://github.com/Jaketa12/duel-game/pull/212)).

## Rerolls
- **What a reroll does:** it changes every rolled slot (Decided). It never gives a slot back the gun it had while the pool has another (Decided 2026-12-06, Q12).
  - A slot whose pool has one gun keeps it.
  - If no slot can change, there is nothing to reroll. The server refuses, so nothing is spent.
- **Free:** **1 free reroll per match for every player**, casual and ranked alike (Decided 2026-12-23; it was one per round).
  - It is unpaid, so it needs no odds, and restricted players get it too.
  - VIP's extra free reroll waits for VIP.
- **Paid with coins:** **400 coins** (Decided 2026-12-06, Q11). **Unlimited** within the window (Decided, round 4).
  - The server checks the phase, the player, the price and their coins (`PlayerData.spendCoins`).
  - Q1 b's cap of one paid reroll a round is for ranked, so it isn't used yet.
- **Paid with Robux:** tokens bought in the lobby shop (Decided 2026-12-06, Q33; the 15 Robux price is Recommended). They need a developer product, so for now the button only says "coming soon", like the shop's other Robux items.
- **Odds:** the roll panel shows, before you pay, what a paid reroll can give in each slot and how likely each gun is, from your current roll. The chances total 100% per slot, and the gun you have now is left out (Decided 2026-12-06, Q12; the paid random items rule).
- **Restricted players:** `PolicyService` `ArePaidRandomItemsRestricted` is checked once per session on the server, in `server/Data/Policy` ([PR 31](https://github.com/Jaketa12/duel-game/pull/31); before that, in `RollService`). If the check fails, the player counts as restricted.
  - Restricted players never see paid rerolls or their odds, and the server refuses them (Decided, round 4 and C:81).
  - They keep the free reroll.

## Controls and HUD
- **Roll panel:** your knife, and the gun you rolled in each slot. Below them:
  - REROLL (free), or REROLL · 400 coins once the free one is used.
  - The odds line.
  - Robux tokens: coming soon.
  - "Only one gun can be rolled for now" when no slot can change.
- **Using it:** the buttons free the mouse while the panel shows, like the end screen's buttons. **F** (keyboard) and **Y** (controller) reroll too (Pick).
  - R is reload and Q is the knife, so F was free.
  - The coin reroll needs a second press within 3 s to confirm, so 400 coins can't go on one stray press (Pick).
- **Not built now:** the round-end count of rerolls each player used (Recommended, Q15). It's a small follow-up.

## Build
- **`Weapons/Roll` (shared):** the pools, the free count, the coin price, the keys, and the odds function, which the server and client both use.
- **`Rounds/RollService` (server):**
  - Rolls each fighter at the start of the Roll phase.
  - Handles reroll requests on a new `RoundState` remote, `RerollRequest` ("Free" or "Coins").
  - Sets the player attributes `RerollsFree` and `RerollsUsed`. The guns are already on the character's slot attributes.
  - Whether paid rerolls show comes from shared `Data/Policy.hidden()`. It holds the answer the server's `Data/Policy` sends to this player only, on `DataRemotes.PolicyResult` ([PR 34](https://github.com/Jaketa12/duel-game/pull/34)). Until that arrives it counts as hidden. Coin rerolls are refused through `Policy.isRestricted()`. This replaced `PaidRerollsHidden` in [PR 31](https://github.com/Jaketa12/duel-game/pull/31), and then PR 31's `PaidRandomItemsRestricted` attribute in PR 34.
- **`RoundService`:** calls `RollService.roll` when the Roll phase starts and `RollService.close` when it ends. Rerolls are only accepted in between.
- **`RoundHud`:** the roll panel.
- **Tested in Studio:** a match against the dummy with `RollTime` 15, the free reroll, a coin reroll (coins taken, odds shown), the refusals (no coins, outside the window, restricted), and a test-only second gun registered from a temp script to watch slots change.

## Answered (2026-12-06, cafinnell for the team)
1. The free reroll applies to **every match**, not only ranked.
2. **400 coins** and **Robux tokens** are OK. Tokens still need a developer product made on the Roblox site.
3. A reroll **never gives back the same gun**.

PR 25 already does all three. Recorded in [[Decisions]].
