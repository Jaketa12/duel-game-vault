# Economy and progression

**Status:** draft by Claude on 2026-12-02, numbers are starting values to tune. No code. Task: [[Tasks]] → Economy and progression plan (@Jaketa12, Claude). Pattern: [[Knife-Plan]], [[Sniper-Plan]].

**Marks:** **Decided** means it's recorded in [[Decisions]] or [[Core]]. **Recommended** means Claude's pick, pending Jaketa12's OK. Every Recommended pick that changes play or money is also an open question below (**Qn**). **Core Qn** is one of [[Core]]'s. **reading:** means a reading to confirm.

**Sources:** `D:n` is a line in [[Decisions]], `C:n` in [[Core]], `V` is the one line of [[vision|Vision]], `SDG:n` is [[Skin-Design-Guide]], `UI:n` is [[UI-Plan]], and `F a:b` is a node in the Figma file "Duel Game UI" (`LinlKiHhXgxoOu8kkVhTNV`, read only for this plan). Line numbers are from vault commit 5c7daef and will move ([[Decisions]] adds new entries on top). Every Figma number is a placeholder (F 17:416, 16:413, 31:603, 31:632). Roblox rules come from a research pass on 2026-12-02, with URLs under "Roblox rules"; Claude didn't reopen them while writing. Anything from memory is marked "from memory, unchecked".

## The rules this plan keeps
- **Weapons are rolled, never owned or bought** (Decided, D:437, C:32). Each player rolls their own primary, secondary and gadget before every team round, and every minute in casual free-for-all (Decided, C:35-36; ranked free-for-all: reading, Core Q1). So nothing in the shop changes a weapon's stats. The skin guide's rule 8 says skins and wraps change no hitbox, stat or timing (SDG:45-50).
- **One currency, coins,** earned in play and sold for Robux (Decided, D:420, D:307). Coins buy wraps and expensive rerolls (Decided, D:268, C:74).
- **Robux buys** look-changing skins (D:421), crates (D:365), the paid pass track (D:373), rerolls (D:245), coins (D:307) and VIP, a game pass (C:38, C:79). All Decided.
- **The one paid edge is the reroll,** allowed in every mode, ranked included (Decided, D:283, C:40). Weapons in your roll pool and better odds are not decided (D:269). This plan adds no other paid edge (Q1).
- **Every coin item can be earned by a free player** (Recommended). Robux saves time on coin items. Robux skins and Mythics are the only things a free player can't get, and they're looks only.
- **No trading** (Decided, D:434). **Clans** give a tag and a leaderboard, nothing to buy (Decided, D:360).
- **Robux prices here are list prices.** The game shows the price Roblox returns, never a hard-coded number (see "Roblox rules").

## Read first: two conflicts with this request
1. **Rarity names and colours are already Decided** (D:123-128, by Jaketa12). The request asks this plan to propose them. Recommended: keep all five (see "Rarity tiers", Q32).
2. **Pay-to-win.** The request says "not pay-to-win". The round 3 preamble says it "needs to be pay to win in a way all games are like that" (D:287), recorded as "some pay-to-win" (Decided, D:306), with paid rerolls in ranked (Decided, D:283). The vision says the loadout "has to be fair" (V). This plan keeps the paid reroll exactly as decided and adds nothing else. Q1 asks which wording wins.

## Earning coins and XP

### Team modes (1v1 to 4v4, casual and ranked)
Decided: casual pays XP and coins; ranked pays XP, coins and ELO (D:419, C:73). Amounts are Recommended (Q16). Ranked pays the same coins and XP as casual, so neither mode is a farm.

| What | Coins | XP |
|---|---|---|
| Finish the match (still in it at the end) | 20 | 100 |
| Each round your side wins | 5 | 20 |
| Each kill | 3 | 10, +5 for a headshot kill |
| Match win | 80 | 100 |

- Win 80 and 5 a round are the Figma match-end numbers (F 15:416). Finish and kills are new.
- A 5-3 win with 5 kills (3 headshots): 140 coins and 365 XP. A 3-5 loss with 3 kills (1 headshot): 44 coins and 195 XP. **Average: 92 coins and 280 XP a match.**
- **Match length:** a 5-3 1v1 is about 9 minutes: 8 rounds of a 15 s roll (C:35), 3 s countdown, about 45 s of fighting and 4 s round end, plus the 3 s intro and 10 s match end (D:93). The 45 s is Claude's guess. With queueing, about 6 matches an hour: **about 550 coins and 1,700 XP an hour.**
- **Odd endings** (coins and XP; Recommended, Q16):
  - forfeit after round 1 starts (Decided, D:81): the leaver gets nothing, the winner gets the full win
  - cancelled before round 1 (Decided, D:81): nobody gets anything
  - no-winner match at `DrawLimit` 3 (D:93): finish, rounds and kills, no win
  - crashed match (D:91): rounds and kills so far

### Free-for-all
Decided: casual free-for-all pays by placement, from kills and damage (D:253, D:208); when it pays is open (Core Q4). Ranked free-for-all is one 5-minute round (D:201). Amounts are Recommended (Q17).

| What | Coins | XP |
|---|---|---|
| Each kill | 3 | 10, +5 for a headshot kill |
| Each 5 minutes (one ranked match, or one casual window) | 20 | 100 |
| 1st / 2nd / 3rd (by kills, damage breaks ties) | 60 / 40 / 25 | none |

- **Casual windows** (Core Q4 c): a server clock pays every 5 minutes. A window counts if you were in for at least 3 of its minutes and got a kill or dealt 100 damage, so standing still pays nothing. Kills pay at once; leaving loses only the window in progress.
- **Matches played** (Core Q21): each paid window counts as one match for the pass.
- A 12-player ranked match (12: reading, D:205) with 6 kills pays about 48 coins on average, a little under team modes per minute. Tune in play-tests.

### A free player's day
"A day" in this plan is about an hour of matches plus the three daily tasks.

| Source | Coins a day | XP a day |
|---|---|---|
| 6 matches | 550 | 1,700 |
| 3 daily tasks | 470 | 400 |
| Streak (600 a week) | 85 | none |
| Level-ups (about one a day past level 30) | 105 | none |
| Pass free track (2,000 over 56 days) | 35 | none |
| **Total** | **about 1,250** | **about 2,100** |

VIP adds 25% to match coins and XP (Q14). Never: coins wagered on duels (gambling rule) or ads for coins at launch (see "Roblox rules").

## What things cost

### Coins
Decided: coins buy wraps and rerolls (D:268). Recommended: crates too (Q2). Prices are Recommended (Q10, Q11, Q2).

| Item | Coins | Matches* | Days** |
|---|---|---|---|
| Common wrap, one weapon | 250 | 3 | 0.2 |
| Rare wrap, one weapon | 600 | 7 | 0.5 |
| Epic wrap, one weapon | 1,500 | 17 | 1.2 |
| Common universal wrap | 500 | 6 | 0.4 |
| Rare universal wrap | 1,200 | 14 | 1 |
| Epic universal wrap | 3,000 | 33 | 2.4 |
| Crate (Q2) | 1,000 | 11 | 0.8 |
| Reroll | 400 | 5 | 0.3 |

\* Match income only, 92 coins a match. \*\* About 1,250 coins a day.

- **Universal wraps cost twice as much** as one-weapon wraps, since they work on any of the 10-15 weapons (C:31; universal wraps Decided, D:370).
- **Why above Figma:** the daily row sells Common 150, Rare 300 and Epic 600 wraps (F 18:356, 18:371, 18:386, 18:401). At those prices an Epic wrap costs about 6 matches, and coins pile up with only wraps and rerolls to spend on.
- **No skins for coins** (Q5). Skins come from Robux, the season pass or account levels (Decided, C:76). The Figma daily row's coin-priced knife skins need changing (see "Follow-ups").
- **Daily row:** wraps for coins, refreshed at the shared daily reset, 00:00 UTC (Q20).

### Robux
Recommended list prices (Q8). One-time items (skins, bundles, the starter pack) are developer products whose ownership we save, since Roblox keeps no purchase history for them (dev products URL).

| Item | Robux | Notes |
|---|---|---|
| Reroll | 15 | Figma price (F 16:384). Decided: a cheap impulse buy (D:340), a developer product (D:284) |
| 1,000 coins | 99 | Base rate, about 10 coins a Robux (Q9) |
| 2,750 coins | 249 | About 10% more |
| 6,000 coins | 499 | About 20% more |
| 13,000 coins | 999 | About 30% more, the highlighted best-value card ([[MD-Shop-Coin-Packs]]:18) |
| Crate | 99 | Figma shows 750 (F 17:336) |
| Epic skin | 299 knife / 199 other | Q7 |
| Legendary skin | 599 knife / 399 other | Q7 |
| Mythic skin | 999 knife / 699 other | Alone or in a bundle, never random (SDG:160) |
| Themed bundle | about a third under its parts | Example below |
| Starter pack, once per account | 199 | Epic knife skin + Rare universal wrap + 1,000 coins |
| Season pass, paid track | 499 | Figma price (F 26:502) |
| VIP / VIP Lite | 399 / 249 | Game passes. Lite has no rerolls, for restricted players (D:233, D:235) |

- **Knife skins cost one step more** (Q7). The knife is out every round (D:422), while a primary skin shows only when that primary is rolled, about 1 round in 5 with about 5 primaries (C:31).
- **Market check:** about 249 Robux per case is the one steady RIVALS figure (secondary: https://bloxodes.com/wiki/rivals/loot-boxes). RIVALS cases hold skins; ours hold wraps only, so ours costs less.
- **Bundle example:** a Mythic knife skin (999), two Legendary gun skins (399 + 399) and an Epic gadget skin (199) are 1,996 alone; the bundle is 1,299, 35% less. This follows Murder Duels' 3-item bundles at about 33% off ([[MD-Shop-Featured-Bundle-Card]]:9) and the Figma bundle's -33% (F 17:280). Every part is also sold alone at that price while the bundle runs, and the card lists each part's alone price (UI:196). Themed sets across the knife and several guns show more often (C:92).
- **Discount tags only on offers that really end.** The starter pack is permanent, so it lists its parts (about 518 Robux of value) with no struck price or "% off": "A discount is not genuine if an item is always "on sale" for the same amount of Robux" (monetization URL).
- **Wraps in Robux bundles and packs** are valued at their coin price ÷ 10 (Q6). The timed offer's wrap shows "ALONE 250" in Robux (F 29:865); it should show its coin price.
- **No crates in bundles or packs.** A bundle with a random item inside is a paid random item itself (Community Standards URL). The Figma timed offer already says "No random items" (F 29:918, 31:630).
- **Timed offers:** at most one pop-up a session, never on the way into a match (F 31:632, [[MD-Timed-Offer-Popup]]:25), with a real timer.

## Crates
Decided: bought with Robux (D:365), they contain wraps (D:366) and never skins (D:367, C:125). They're paid random items: every outcome's odds show before purchase and sum to 100% (D:376, C:81), and restricted players don't see crates (D:313, C:81).

Recommended (Q2, Q3, Q4):
- **Price:** 99 Robux or 1,000 coins.
- **Contents:** Common, Rare and Epic wraps only (SDG:163, pending the guide's Q3). Figma shows five odds (F 17:330), which would mean Legendary and Mythic wraps the ladder doesn't have.
- **Odds:** Common 60%, Rare 30%, Epic 10%, equal within a tier, one line per tier ("each Common wrap: 10%"), which the rule allows. Example: 6 Common, 4 Rare and 2 Epic wraps give each Common 10%, each Rare 7.5% and each Epic 5%.
- **Odds screen:** behind a labelled "All odds" button; a bare "(i)" icon isn't enough (paid random items URL). Figma already has ALL ODDS (F 17:335).
- **Duplicates** (Core Q18) turn into coins: Common 100, Rare 250, Epic 600, about 40% of the coin price. The rule shows next to the odds. If you own every wrap in a crate, the buy button warns that every result becomes coins.
- **Season crates:** each season's crate has its own wraps (the ladder's "rarest wraps", SDG:158). After the season they join the daily coin row, so restricted players, who never see crates, get them too.
- **Value:** 0.6 × 250 + 0.3 × 600 + 0.1 × 1,500 = 480 coins of wraps for 1,000 coins. The draw is the exclusive designs, not savings. A free player opens one every 11 matches.
- **No pity counter** at launch: it counts as a probability modifier with its own disclosure (paid random items URL).

## Rerolls and VIP
Decided:
- A reroll changes every rolled slot, never the knife (C:39, D:240).
- Robux or coins; coin rerolls are expensive (D:245). Unlimited within the 15 s team-mode window (D:242, C:35). Every mode, ranked included (D:283).
- Odds before purchase; hidden for restricted players, Robux, coin and VIP rerolls alike (D:246, D:313, C:81).
- VIP gives more XP, coins and rerolls. Restricted VIP players get no rerolls, so their VIP is cheaper (D:232-233).

Recommended:
- **Price** (Q11, Core Q10): 15 Robux or 400 coins (F 16:384, 16:393). At the base rate 400 coins is about 40 Robux, so the coin reroll costs about 2.7 times as much.
- **Always a change** (Q12): a reroll never gives a slot back the weapon it had. reading: "changes every rolled slot" (C:39) may already mean this.
- **Odds:** each slot's pool with its odds, behind "See reroll odds" (F 16:404).
- **Free-for-all** (Q13, Core Q2 b): a paid reroll only in the 10 s after each minute roll.
- **VIP** (Q14, Core Q9 a, Core Q10): +25% match coins and XP, one free reroll per team round and one after each free-for-all minute roll. VIP Lite: +25%, no rerolls. VIP grants rerolls, so it can't be a promoted pass; VIP Lite can (passes URL).
- **Visible** (Q15): the round-end screen shows how many paid rerolls each player used (UI:208 asks this).

Why this keeps the decided paid edge fair enough: a reroll draws from the same pool everyone has, the 15 s window and Roblox's purchase prompt allow only a few per round, and a free player can buy the same reroll with coins.

## Season pass
Decided: a free track and a paid Robux track (D:373), advanced by XP and matches played (D:311). Both tracks have skins; the free track has one per season, for a weapon we pick (D:271, D:310).

Recommended (Q18):
- **Size:** 50 tiers of 1,500 XP (the Figma tier 12 value, F 26:388), 75,000 XP a season. Seasons last 8 weeks.
- **One XP:** the pass uses the same XP as account levels. "Matches played" counts through the 100 XP every finished match or free-for-all window pays.
- **Time:** with the daily tasks, about 35 minutes of matches a day finishes it in 8 weeks. At an hour a day it's done in about 36 days.
- **Free track:** 2,000 coins, the season's Epic skin at tier 30 (about 22 days at an hour a day), Common and Rare wraps, a title and a banner.
- **Paid track:** 3,000 coins, two Epic skins, a Legendary skin as the tier 50 reward, Rare and Epic wraps, titles and banners. No Mythic: the ladder keeps Mythic for direct sales (SDG:160). No kill effects until Core Q15 decides them; the Figma pass has two (F 26:399, 26:501).
- **Price:** 499 Robux. Buying it unlocks every paid reward you've already passed (F 26:498).
- **How it's sold:** a new game pass each season, taken off sale when the season ends, since a pass is a one-time, permanent privilege (passes URL). The end date shows on the buy screen, because removing paid functionality without notice is forbidden (Community Standards URL).
- **No tier skips** for Robux, and no random bags on either track. Roblox advises against paying to bring progress forward (monetization URL), and random bags on a Robux track count as paid random items ([[RV-Season-Pass-Track]]:22).

## Levels and XP
Decided: XP raises an account level (D:371). Levels give skins, wraps, and titles or banners (D:270).

XP comes from matches (tables above), daily tasks (400 a day) and VIP's +25%. A pass tooltip says exactly what the next level needs (C:90).

**Curve** (Q19): level L to L+1 needs 500 + 50 × (L − 1) XP, up to 2,000 at level 31 and flat after. Knife Tools shows 550 XP for level 2 ([[KT-Lobby-Ranked-Runway-Quests]]:8). No level cap; rewards are listed to 100, then 100 coins a level.

| Reach level | Total XP | Matches only (280 XP) | Days (2,100 XP) |
|---|---|---|---|
| 10 | 6,300 | 23 (about 3.7 h) | 3 |
| 30 | 34,800 | 125 | 17 |
| 50 | 74,750 | 267 | 36 |
| 100 | 174,750 | 625 | 84 |

**Rewards** (Q19):
- Every level: 100 coins. Knife Tools shows 150 at a level-up ([[KT-Lobby-Ranked-Runway-Quests]]:8).
- 3: Common universal wrap
- 5: banner
- 10: Epic knife skin (the first skin is the knife's, since it always shows, D:422), and ranked unlocks (Q31)
- 15: Rare universal wrap
- 20: title
- 25: Epic wrap for one weapon
- 30: Epic gun skin
- 40: banner and a Rare universal wrap
- 50: Legendary knife skin
- 60: Epic universal wrap
- 75: Epic gadget skin and a title
- 100: Legendary gun skin, a title and a banner

Level skins could be colourways of one model to save modelling work (C:92); whether a colourway is a skin is Core Q16. No weapon levels (Q23).

## Daily tasks and the streak
Nothing is decided. The suggestions are coin tasks by difficulty, a jump-to-queue button and a 7-step streak (C:85, C:88).

Recommended (Q20, Q21):
- **Three a day:** easy, medium and hard, paying 100 / 150 / 220 coins and 100 / 125 / 175 XP. That's 470 coins, the Figma lobby's total (F 55:2059), and 400 XP, the Figma pass's "up to +400" (F 26:520). Harder pays more, as in RIVALS ([[RV-Daily-Tasks-Streak-Event]]:11).
- **One reset** for tasks, the daily shop row and the streak: 00:00 UTC. Figma's two timers already match (F 17:347, 55:2061).
- **Any mode counts:** casual or ranked, team or free-for-all. Tasks never name one weapon, because the roll decides weapons (C:89's rule for long goals). Slots and types are fine, and the knife is in every round.
- **Example pool:**
  - easy: play 3 matches; win 5 rounds; deal 1,000 damage; use your gadget in 5 rounds
  - medium: get 10 kills; get 5 headshot kills; get 3 knife kills; get 3 kills with your secondary
  - hard: win 2 matches (a top-3 free-for-all window counts as a win); get 25 kills; win a round without taking damage
- **One free swap a day.** No paid swap and no Robux skip (monetization URL).
- **Paid when done,** in the lobby, not on the match-end screen. Figma's "Daily task 15" line (F 15:416) goes.
- **A "To queue" button** on the task list ([[RV-Daily-Tasks-Streak-Event]]:16). No tasks on the fight HUD (C:65).
- **Streak:** a 7-step track. A day counts when you finish at least one task. Missing a day pauses it, never resets it. Steps 1 to 6 pay 50 coins and step 7 pays 300, then it starts over: 600 coins a week. Fixed rewards, no prize wheel (Q22).

## Ranked
Decided:
- One ELO/MMR per mode (D:358), gained on a win and lost on a loss (D:418, D:356); set thresholds give set ranks (D:418).
- Seven tiers: Bronze, Silver, Gold, Platinum, Diamond, Master, Apex (D:226).
- Apex is the top 100 per mode, later the top 1,000 (D:227); when it switches is Core Q8.
- Ranked in every mode (D:411), parties included (D:295).
- Ranked free-for-all ELO comes from kills; how is open (D:203, Core Q6).

**Thresholds** (Q24). Three divisions (III, II, I) of 100 ELO in each tier below Master. This fits Figma's "GOLD II, 1,420 · 80 to Gold I" (F 29:834, 15:425).

| Tier | III | II | I |
|---|---|---|---|
| Bronze | under 800 | 800 | 900 |
| Silver | 1,000 | 1,100 | 1,200 |
| Gold | 1,300 | 1,400 | 1,500 |
| Platinum | 1,600 | 1,700 | 1,800 |
| Diamond | 1,900 | 2,000 | 2,100 |
| Master | 2,200 and up, shows the number | | |
| Apex | top 100 in the mode, at Master or above (Q27) | | |

Everyone starts at 1,000 (Silver III). No promotion matches and no demotion shields, because thresholds give ranks (Decided).

**Gains and losses** (Q25): Elo. Expected score `E = 1 / (1 + 10^((opponent − you) / 400))`; the change is `K × (result − E)`, with result 1 for a win, 0.5 for a draw and 0 for a loss. K is 32.
- An even match is ±16. Beating someone 200 higher gives +24; losing to them, −8. Figma's +18 (F 15:422) is a win over someone about 45 higher.
- Team modes use team average against team average. Every teammate gets the same change.
- Placements: the first 5 ranked matches in each mode use K = 64, and the rank shows after the fifth.

**Odd endings** (Q30), from the round rules (D:81-93):
- forfeit: a loss for the leaver and a win for the other side (Decided, D:81)
- cancelled before round 1: no change (Decided, D:81)
- both fighters leave: nobody wins (Decided, D:83); both take a loss (Recommended)
- `DrawLimit` no-winner match: a draw, 0.5 each (Recommended)
- crashed match: no change (Recommended)
- team modes: a teammate who leaves takes a loss; teammates who stay lose half if their team loses (Recommended)

**Ranked free-for-all** (Q26, Core Q6 a): place everyone by kills, damage breaks ties, then score every pair of players as a 1v1 result, with K = 32 split over the other players. In an even 12-player lobby: 1st +16, 6th +1, 12th −16.

**Decay** (Q28): Master and above only. After 14 days with no ranked match in a mode, lose 25 a day in it, never below 2,200. Apex needs a ranked match in the mode within the last 7 days.

**Seasons** (Q29): ranked seasons match pass seasons (8 weeks). At each start a rating moves halfway to 1,000 (2,300 becomes 1,650; 800 becomes 900), then 3 placement matches at K = 64. Rewards by highest rank reached: that tier's banner and title, plus an Epic universal wrap for Master and Apex. Looks only.

**Unlock** (Q31, Core Q22): level 10, about 3.7 hours of matches.

## Rarity tiers
**Decided (2026-12-01, D:123-128):** Common grey `#9AA5B4`, Rare blue `#3D8BFF`, Epic purple `#B45CFF`, Legendary gold `#FFC23D`, Mythic red `#F0283C`. The same set is in UI:80, SDG:150-160, the Figma colour board (F 4:230, swatches 4:233-4:257) and the code theme (`src/client/UI/Theme.luau:76-88` on `main`).

**Recommended: keep all five names and colours** (Q32):
- They're decided and already in Figma, [[UI-Plan]] and code, so a change costs three edits and gains nothing.
- They follow the ladder players know from other games: blue rare, purple epic, gold legendary, red or a special name at the top ([[Skins-Breakdown]]:92).
- The names don't clash with the rank names (SDG:152).
- Known clashes: Rare is team blue (UI:76), Legendary is the warn colour (UI:77) and close to coin `#FFC83D` (UI:79), and Mythic is close to team red `#FF3D57` (UI:76). UI-Plan already keeps rarity on cards and labels and off the fight HUD (UI:80), and coin amounts always carry the coin icon (UI:193). Nearby replacements hit other reserved colours (signal orange `#FF6A1F` for Legendary, danger `#FF3D57` for Mythic, UI:74, UI:77).

**What each tier holds** (Recommended, the guide's ladder, pending its Q3 at SDG:852): wraps are Common, Rare and Epic; skins are Epic, Legendary and Mythic (SDG:154-160). The UI always names the type, "Epic Wrap" or "Epic Skin" (SDG:152).

| Tier | Holds | Free path | Robux |
|---|---|---|---|
| Common | wraps | 250 coins (3 matches); level 3 | through coins |
| Rare | wraps | 600 coins (7 matches); levels 15 and 40 | through coins |
| Epic | wraps and skins | wraps: 1,500 coins (17 matches), crates, levels 25 and 60; skins: levels 10, 30 and 75, and the free track's skin | skins 199 / 299 |
| Legendary | skins | levels 50 (about 36 days) and 100 | 399 / 599; paid track tier 50 |
| Mythic | skins | none | 699 / 999, alone or in a bundle, never random |

## Roblox rules
From the 2026-12-02 research pass.
- **Paid random items:** anything random bought with Robux, directly, indirectly or with coins sold for Robux. Every outcome's odds show before purchase and total exactly 100%. A long list sits behind a labelled "Info" or "Details" button, and a bare "(i)" isn't enough. If an outcome can only be won once, the remaining odds must update. Random rewards earned without paying need no odds. https://create.roblox.com/docs/production/monetization/paid-random-items
- **Every outcome must give some benefit**, and a bundle holding a random item is a paid random item too. https://about.roblox.com/community-standards
- **PolicyService on day one:** in the UK, a game that declares paid random items but doesn't use the PolicyService API "automatically becomes unavailable to UK users under the age of 18" (https://devforum.roblox.com/t/update-on-paid-random-items-restriction-for-uk-users-under-18/3072183). Brazil does the same from March 2026 (https://en.help.roblox.com/hc/cs/articles/48706630819476-Brazil-Digital-ECA-Updates, not opened (403), wording from a search summary; secondary: https://iapp.org/news/a/brazil-s-digital-eca-rethinking-monetization-and-design-in-games). Paid random items are declared in the Creator Dashboard questionnaire (https://create.roblox.com/docs/production/promotion/content-maturity).
- **Developer products** are for repeat purchases, are granted only in `ProcessReceipt`, and Roblox keeps no purchase history for them. https://create.roblox.com/docs/production/monetization/developer-products
- **Passes** are permanent. A promoted pass on sale is priced above 49 and below 801 Robux and can't grant paid random items. https://create.roblox.com/docs/production/monetization/passes
- **Read prices from Roblox:** regional pricing can lower a pass to 30% of its default price by region (https://devforum.roblox.com/t/introducing-regional-pricing-for-passes/3621382), and price optimisation works only on prices read through MarketplaceService (https://create.roblox.com/docs/production/monetization/price-optimization).
- **Honest offers:** no permanent "sale", no false scarcity, no countdown that restarts for the same item, plain wording ("View Item", not "GET IT NOW"), and Roblox advises against pay-to-skip timers. https://create.roblox.com/docs/production/monetization
- **No gambling:** nothing of value may be exchanged in connection with games of chance (Community Standards above; content maturity URL above). So no coin wagers on duels.
- **Rewarded ads:** none at launch. Publishers need about 2,000 unique visitors a month and an approved questionnaire, the reward can't be random or Robux, and under-13s can't see them (https://create.roblox.com/docs/production/promotion/rewarded-video-ads ; https://devforum.roblox.com/t/new-advertising-policies-standards/4527365). Any future ad reward needs a non-ad way to get the same thing.
- **Revenue:** creators generally earn 70% of Robux sales. https://create.roblox.com/docs/production/earn-on-roblox

## Follow-ups (not done here; this task could only write this note)
**Figma:**
- 08 Shop daily row: two knife skins are priced in coins (F 18:326 Mythic 2,400, F 18:341 Legendary 1,600). Skins aren't coin items (Decided, C:76). Swap them for wraps, or move skins to a Robux row.
- 08 Shop notes say "single wraps and skins cost coins" (F 17:413). It should read "single wraps cost coins; skins cost Robux".
- 08 Shop bundle line counts the knife skin in coins: "2,400 + 600 + 1,000 coins" (F 17:309).
- Crate: five odds (F 17:330) become three (Q3); 750 (F 17:336) becomes 99 Robux, plus 1,000 coins if Q2 is yes.
- Daily row wrap prices (F 18:356-18:401) become 250 / 600 / 1,500.
- 06 Match End coins (F 15:416) become "Played 20 · Rounds 5 × 5 · Kills 5 × 3 · Win 80" = 140, and XP 365.
- 11 Season Pass: drop the two kill effects (F 26:399 tiers 9 and 16, F 26:501) until Core Q15; 50 tiers.
- 14 Timed Offer: the wrap's "ALONE 250" Robux (F 29:865) becomes its coin price.
- Tier labels still say pending: frame "TIERS · PENDING THE DESIGNER" (F 4:230) and the ItemCard description (F 7:183).
- The Lobby HUD coin pill shows 12,450 (F 55:1976); every other screen shows 2,450.

**Vault:** [[MD-Shop-Daily-Rarity-Cards]]:18 and :23 still call the tiers pending. [[UI-Plan]] → "Prices are placeholders" (UI:200-205) and [[Core]] Q2, Q4, Q6, Q9, Q10, Q18, Q20-Q22, Q24 and Q25 can link here.

**Code:** PR 6 (`jake/menus`) `src/client/UI/Screens/FakeData.luau` copies the Figma shop, task and profile numbers (lines 43-50, 77-84, 154-184 at 289aa36). Update it when Figma changes.

## Decisions (made by Claude while writing, 2026-12-02)
1. **Structure:** the [[Sniper-Plan]] shape: rules first, then each system, then follow-ups and open questions. Every Recommended pick that touches play or money is a numbered question.
2. **What each tier holds:** the [[Skin-Design-Guide]]'s ladder (pending its Q3), not a new one.
3. **Yardsticks:** a 1v1 match is about 9 minutes and about 6 an hour; a match pays 92 coins and 280 XP on average; "a day" is about an hour of matches plus the three daily tasks, about 1,250 coins and 2,100 XP.
4. **Base rate:** about 10 coins a Robux (the 99-Robux pack), used to compare coin and Robux prices.
5. **Figma numbers kept where they fit:** win 80, 5 a round, 470 task coins, 400 task XP, 1,500 XP a tier, the 15-Robux and 400-coin rerolls, the 499-Robux pass. Changed: wrap prices, the crate's price and odds, coin-priced skins, the match-end breakdown.
6. **Price endings:** Robux prices end in 9 (99, 249, 499, 999), as the games in the research do. That habit as a general pricing rule is from memory, unchecked.
7. **Robux numbers are list prices;** the game shows what Roblox returns.
8. **Every Decided rule kept as written,** including the paid reroll in ranked and the decided tier names and colours. The two conflicts with the request are Q1 and Q32.
9. **Rolls:** weapons are rolled per round in team modes and every minute in free-for-all (C:35-36), not per match.
10. **Nothing else edited:** Figma, code and other vault notes are untouched; what they need is under "Follow-ups".

## Open questions

### Money and fairness
1. **"Not pay-to-win" (this request) or "some pay-to-win" (round 3, D:306)?** a) Keep the decided paid reroll (Robux, coins, VIP; ranked included) as the only paid edge and decide "no" on roll-pool weapons and better odds (D:269). b) Also cap paid rerolls in ranked, say 2 a round (this changes the Decided "unlimited", D:242). c) Leave more paid edges open. Recommended: a), because a reroll draws from the same pool everyone has and free players can buy it with coins, while roll-pool weapons would let money choose weapons in ranked, and better odds would need their effect shown in numbers (D:376).
2. **Crates for coins too?** D:365 says crates are bought with Robux. Recommended: yes, 1,000 coins, because the vision says players "can get skin crates" (V) and every coin item stays earnable. Coins are sold for Robux, so the odds and restricted-player rules already apply (D:314).
3. **Crate contents and odds?** Recommended: Common, Rare and Epic wraps at 60 / 30 / 10%, equal within a tier, with season-exclusive wraps that join the coin row afterwards, because Legendary and Mythic are skins in the ladder, three lines are the simplest odds to show, and restricted players still get the wraps later.
4. **Duplicates (Core Q18)?** Recommended: b) coins at about 40% (100 / 250 / 600), because every outcome must give a benefit, option a) assumes weapons added after launch (not decided, [[RV-Backpack-Duplicate-Cosmetics]]:21), and option c) needs odds that update for each player.
5. **Skins for coins?** Figma sells two. Recommended: no, because skins come from Robux, the pass and levels (Decided, C:76), free players already get skins from levels and the free track, and coins keep a clear job: wraps and rerolls.
6. **Wraps in Robux bundles and packs?** D:369 lists wraps' sources as coins, crates and levels. Recommended: yes, valued at the coin price ÷ 10, because wraps can already be bought with Robux through coins (D:307), so it adds no edge, and the Figma bundle and offer already include one (F 17:294, 29:853).
7. **Knife skins one step dearer than gun and gadget skins?** Recommended: yes (299 / 599 / 999 against 199 / 399 / 699), because the knife shows every round and a gun skin about 1 round in 5.
8. **Robux list prices** (table under "Robux")? Recommended: as listed, because the crate holds wraps only and so sits under the 249-Robux market case, Murder Duels' bundle knife skins sell at 399 to 449 alone ([[MD-Shop-Featured-Bundle-Card]]:9) while our Mythic is a whole new model with effects, and the 499 pass matches Figma.
9. **Coin packs?** Recommended: 99 / 249 / 499 / 999 Robux for 1,000 / 2,750 / 6,000 / 13,000 coins, because bigger packs paying more is the common pattern ([[MD-Shop-Coin-Packs]]:14), and a size bonus isn't a "sale", so it doesn't trip the fake-discount rule.
10. **Wrap coin prices?** Recommended: 250 / 600 / 1,500 for one weapon, double for universal, because Figma's 150 / 300 / 600 makes an Epic wrap 6 matches and leaves coins with too little to buy.
11. **Reroll prices (Core Q10)?** Recommended: 15 Robux and 400 coins (Figma's placeholders), because 15 is an impulse price (D:340) and 400 coins is about 2.7 times the Robux price at the base rate, which is "expensive" (D:245).
12. **Can a reroll give a slot back the same weapon?** Recommended: no, because every paid outcome must give a benefit, and a reroll that changes nothing gives none.
13. **Paid rerolls in free-for-all (Core Q2)?** Recommended: b) within 10 s after each minute roll, because a reroll mid-fight would let a player buy their way out of a losing duel.
14. **VIP (Core Q9, Q10)?** Recommended: +25% match coins and XP; one free reroll per team round and one after each free-for-all minute roll (Core Q9 a); VIP 399 and VIP Lite 249 Robux, because "more" stays modest, so VIP doesn't double anyone's progress, and Lite is cheaper as decided (D:233).
15. **Show each player's paid reroll count at round end?** Recommended: yes, because it makes the decided paid edge visible instead of hidden. It answers UI:208.

### Earning
16. **Team-mode coins and XP, and odd endings?** Recommended: the table under "Team modes", because a win pays about 3 times a loss, so winning matters and a losing player still earns, and casual and ranked pay the same, so neither is a farm.
17. **Free-for-all payouts (Core Q4, Q21)?** Recommended: kills pay at once, and every 5-minute window pays 20 coins, 100 XP and top-3 bonuses and counts as a match played, because 5 minutes matches ranked free-for-all and leaving never loses more than one window.

### Progression
18. **Season pass shape?** Recommended: 50 tiers of 1,500 XP, 8 weeks, the contents under "Season pass", 499 Robux, a new game pass each season, no tier skips and no random bags, because about 35 minutes a day plus tasks finishes it, a permanent pass needs a new one per season, and Roblox advises against paying to skip progress.
19. **Level curve and rewards?** Recommended: +50 XP a level up to 2,000 at level 31, 100 coins a level and the milestone list, because the first skin lands in about 3 days and the first Legendary in about 5 weeks at an hour a day.
20. **Daily tasks?** Recommended: three (easy, medium, hard) for 470 coins and 400 XP, one 00:00 UTC reset, any mode counts, no named weapons, one free swap and no paid skip, because the roll decides weapons and both Figma totals already match.
21. **Streak?** Recommended: 7 steps, one task finished counts a day, missing a day pauses it, 600 coins a week, because a streak that resets punishes a missed day and pressure tactics are what Roblox's guidance warns against.
22. **Free random rewards (Core Q24)?** Recommended: no at launch, because crates and rerolls stay the only random things, so one odds screen covers them, and a free wheel next to paid crates blurs which is which.
23. **Long goals and weapon levels (Core Q20, Q25)?** Recommended: long goals after launch, worded by type, slot or map (Q20 a), and no weapon levels, because per-weapon progress would depend on roll luck.

### Ranked
24. **Divisions and thresholds?** Recommended: III / II / I of 100 ELO below Master, starting at 1,000, because it matches the Figma "Gold II, 80 to Gold I" and gives a visible step every few wins. Divisions aren't decided.
25. **Elo maths and placements?** Recommended: K = 32, team average for team modes, 5 placements at K = 64, because Elo pays more for beating stronger players and placements sort new players fast.
26. **Ranked free-for-all from kills (Core Q6)?** Recommended: a) place by kills (damage breaks ties), then pairwise Elo, because b) ELO per kill would pay as much for kills on weak players as on strong ones, and deaths partly come from the minute roll.
27. **Can Apex include players below Master?** D:227 says the top 100 per mode. Recommended: Apex must also be Master or above, because with few ranked players early on the top 100 could hold Silvers.
28. **Decay?** Recommended: Master and above only, 25 a day after 14 idle days, never below 2,200, and Apex needs a match in the last 7 days, because it keeps the leaderboard live without punishing casual players.
29. **Season reset and rewards?** Recommended: halfway to 1,000, 3 placements, rank banners and titles, and an Epic universal wrap for Master and Apex, because a soft reset keeps the climb fresh without wiping it, and the rewards are looks only.
30. **Odd endings?** Recommended: both leavers take a loss, a no-winner match is a draw, a crash changes nothing, and in team modes stayers lose half when a teammate leaves, because a leaver shouldn't escape a loss and a crash isn't anyone's fault.
31. **Does ranked unlock at a level (Core Q22)?** Recommended: level 10, about 3.7 hours of matches, because players learn the roll and the knife first and a throwaway account costs a few hours. Knife Tools appears to use level 30 ([[KT-Lobby-Ranked-Runway-Quests]]:8, "looks like"), about 17 days at an hour a day, too slow for a new game.

### Rarity
32. **Keep the decided tier names and colours?** The request asked for a proposal. Recommended: keep all five, because they're decided, built into Figma, UI-Plan and code, match what players expect from other games, and every colour clash is already handled by keeping rarity on cards only.
