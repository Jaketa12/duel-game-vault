# Economy and progression

**Status:** draft by Claude on 2026-12-02, revised the same day after a fairness and consistency review. Numbers are starting values to tune. No code. Task: [[Tasks]] → Economy and progression plan (@Jaketa12, Claude). Pattern: [[Knife-Plan]], [[Sniper-Plan]].

**Marks:** **Decided** means it's recorded in [[Decisions]] or [[Core]]. **Recommended** means Claude's pick, pending Jaketa12's OK. Every Recommended pick that changes play or money is also an open question below (**Qn**). **Core Qn** is one of [[Core]]'s. **reading:** means a reading to confirm.

**Sources:** `D:n` is a line in [[Decisions]], `C:n` in [[Core]], `V` is the one line of [[vision|Vision]], `SDG:n` is [[Skin-Design-Guide]], `UI:n` is [[UI-Plan]], and `F a:b` is a node in the Figma file "Duel Game UI" (`LinlKiHhXgxoOu8kkVhTNV`, read only for this plan). Line numbers are from vault commit 5c7daef (open it with `git show 5c7daef:Decisions.md`); the live files have moved, because [[Decisions]] adds new entries on top. Every Figma number is a placeholder (F 17:416, 16:413, 31:603, 31:632). Roblox rules come from a research pass on 2026-12-02, with URLs under "Roblox rules"; the monetization and paid random items pages were reopened for the review, and what this note takes from them was read then. Anything from memory is marked "from memory, unchecked".

## The rules this plan keeps
- **Weapons are rolled, and no mode lets players pick a fixed owned weapon** (Decided, D:437, C:124). Buying weapons into your roll pool is not decided (D:269, C:74; see Q1). Each player rolls their own primary, secondary and gadget before every team round, and every minute in casual free-for-all (Decided, C:35-36; ranked free-for-all: reading, Core Q1). This plan sells nothing that changes a weapon's stats. The skin guide's rule 8 says skins and wraps change no hitbox, stat or timing (SDG:45-50).
- **One currency, coins,** earned in play and sold for Robux (Decided, D:420, D:307). Coins buy wraps and expensive rerolls (Decided, D:268, C:74).
- **Robux buys** look-changing skins (D:421), crates (D:365), the paid pass track (D:373), rerolls (D:245), coins (D:307) and VIP, a game pass (C:38, C:79). All Decided.
- **The one paid edge is the reroll,** allowed in every mode, ranked included (Decided, D:283, C:40). Better odds are not decided either (D:269). This plan adds no other paid edge (Q1).
- **Every coin item can be earned by a free player** (Recommended). Robux saves time on coin items. Robux skins, paid-track skins and Mythics are the only things a free player can't get, and they're looks only.
- **No trading** (Decided, D:434). **Clans** give a tag, a social group and a clan leaderboard; no clan matches (Decided, D:360). This plan sells nothing for clans (Recommended).
- **Robux prices here are list prices.** The game shows the price Roblox returns, never a hard-coded number (see "Roblox rules").

## Read first: two conflicts with this request
1. **Rarity names and colours are already Decided** (D:123-128, by Jaketa12). The request asks this plan to propose them. Recommended: keep all five (see "Rarity tiers", Q32).
2. **Pay-to-win.** The request says "not pay-to-win". The round 3 preamble says it "needs to be pay to win in a way all games are like that" (D:287), recorded as "some pay-to-win" (Decided, D:306), with paid rerolls in ranked (Decided, D:283). The vision says the loadout "has to be fair" (V). This plan keeps the paid reroll and adds no other paid edge. Its own numbers show how much the reroll can decide in ranked (see "Is the paid edge fair?"), so Q1 recommends one free reroll for everyone in ranked and a cap of one paid reroll a round there, which narrows the Decided "unlimited" (D:242). Q1 asks which wording wins.

## Earning coins and XP

### Team modes (1v1 to 4v4, casual and ranked)
Decided: casual pays XP and coins; ranked pays XP, coins and ELO (D:419, C:73). Amounts are Recommended (Q16). Ranked pays the same coins and XP as casual, so neither mode is a farm.

| What | Coins | XP |
|---|---|---|
| Finish the match (still in it at the end, with a kill or 100 damage somewhere in the match) | 50 | 13 a round played, up to 100 |
| Each round your side wins | 10 | 20 |
| Each kill | 5 | 10, +5 for a headshot kill |
| Match win | 150 | 100 |

The coin amounts are the 2026-12-23 ones (PR 408). The coins-an-hour sums further down still use the old, lower ones.

- Win 80 and 5 a round are the Figma match-end numbers (F 15:416). Finish and kills are new.
- **No pay for idling:** the finish needs a kill or 100 damage, the free-for-all rule below. Without it, an idle player who loses 0-5 is done in about 3 minutes (5 × (15 s roll + 3 s countdown + about 10 s to be killed + 4 s round end) + 13 s; D:93, C:35), about 16 matches an hour with queueing, for about 320 coins and 1,600 XP, close to the 1,700 XP an hour of real play. Paying the finish XP by round also makes a fast throw pay little: a 0-5 pays 65.
- A 5-3 win (8 rounds, so 100 finish XP) with 5 kills (3 headshots): 275 coins and 365 XP. A 3-5 loss with 3 kills (1 headshot): 95 coins and 195 XP. **Average: 185 coins and 280 XP a match.** Half of that with a bot in the match.
- **Match length:** a 5-3 1v1 is about 9 minutes: 8 rounds of a 15 s roll (C:35), 3 s countdown, about 45 s of fighting and 4 s round end, plus the 3 s intro and 10 s match end (D:93). The 45 s is Claude's guess. With queueing, about 6 matches an hour: **about 550 coins and 1,700 XP an hour.**
- **Odd endings** (coins and XP; Recommended, Q16):
  - forfeit after round 1 starts (Decided, D:81): the leaver gets nothing. The winner gets what the rounds played paid (finish, rounds won, kills) plus the 80 win bonus × rounds won ÷ 5, so no bonus if no round was won. A match that ends before round 2 pays nobody coins or XP. A full win for every forfeit could be farmed: round 1's fight starts about 21 s in (3 s intro, 15 s roll, 3 s countdown; D:82, D:93, C:35), so two friends, or a player and an alt, taking turns to leave at about a minute a cycle would each collect about 2,400 coins an hour from win bonuses alone, against about 550 for real play.
  - cancelled before round 1 (Decided, D:81): nobody gets anything
  - no-winner match at `DrawLimit` 3 (D:93): finish, rounds and kills, no win
  - crashed match (D:91): rounds and kills so far
- **Private servers** (servers a player owns or hosts) pay no coins, XP or ELO. Matchmade matches pay as above.

### Free-for-all
Decided: casual free-for-all pays by placement, from kills and damage (D:253, D:208); when it pays is open (Core Q4). Ranked free-for-all is one 5-minute round (D:201). Amounts are Recommended (Q17).

| What | Coins | XP |
|---|---|---|
| Each kill | 3 | 10, +5 for a headshot kill |
| Each 5 minutes (one ranked match, or one casual window) | 20 | 100 |
| 1st / 2nd / 3rd (by kills, damage breaks ties) | 60 / 40 / 25 | none |

- **Casual windows** (Core Q4 c): a server clock pays every 5 minutes. A window counts if you were in for at least 3 of its minutes and got a kill or dealt 100 damage, so standing still pays nothing. Kills pay at once; leaving loses only the window in progress.
- **Matches played** (Core Q21): each paid window counts as one match played, through its 100 finish XP (reading of D:311; see "Season pass", Q18).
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
Decided: coins buy wraps and rerolls (D:268). Recommended: crates (Q2), and titles and banners (Q39). Prices are Recommended (Q10, Q11, Q2, Q3, Q35, Q39).

| Item | Coins | Matches* | Days** |
|---|---|---|---|
| Common wrap, one weapon | 250 | 3 | 0.2 |
| Rare wrap, one weapon | 600 | 7 | 0.5 |
| Epic wrap, one weapon | 1,500 | 17 | 1.2 |
| Common universal wrap (Q35) | 1,250 | 14 | 1 |
| Rare universal wrap (Q35) | 3,000 | 33 | 2.4 |
| Epic universal wrap (Q35) | 7,500 | 82 | 6 |
| Season wrap in its season, Common / Rare / Epic (Q3) | 400 / 1,000 / 2,500 | 5 / 11 / 28 | 0.3 / 0.8 / 2 |
| Crate (Q2) | 1,000 | 11 | 0.8 |
| Reroll | 400 | 5 | 0.3 |
| Title (Q39) | 300 | 4 | 0.2 |
| Banner (Q39) | 500 | 6 | 0.4 |

\* Match income only, 92 coins a match. \*\* About 1,250 coins a day.

- **Universal wraps** work on any weapon (Decided, D:370); whether that includes the four gadgets is Core Q17 (C:161). Recommended reading (Q35): one universal wrap dresses every weapon you roll at once, with an "Equip to all" button, the model [[Skin-Refs-Rainbow-Six-Siege]]:50 suggests. It then shows every round in all three rolled slots, while a one-weapon primary wrap shows about 1 round in 5 (C:31), so it costs about 5 times a one-weapon wrap. At 2 times nobody would buy one-weapon wraps. If Q35 goes the other way (one weapon of your choice), keep 2 times (500 / 1,200 / 3,000) and call it an "any-weapon wrap" in the UI.
- **Why above Figma:** the daily row sells Common 150, Rare 300 and Epic 600 wraps (F 18:356, 18:371, 18:386, 18:401). At those prices an Epic wrap costs about 7 matches, and coins pile up with only wraps and rerolls to spend on.
- **No skins for coins** (Q5). Skins come from Robux, the season pass or account levels (Decided, C:76). The Figma daily row's coin-priced knife skins need changing (see "Follow-ups").
- **Daily row:** a highlight of wraps for coins, refreshed at the shared daily reset, 00:00 UTC (Q20). Every non-season wrap can always be bought in the Wraps tab (F 17:240) at the same price, and the row has no daily discount, so its timer never decides whether, or at what price, a wrap can be had (Q10). Roblox's own example of a misleading timer is a daily deal that claims to last only 24 hours (monetization URL).
- **Non-random sinks** (Q39): titles and banners, and colourway unlocks once Core Q16 settles what a colourway is. Universal wraps and in-season wraps (Q3, Q35) are the big ones. Crates and rerolls stay a choice, never the only thing left to buy.

### Robux
**Replaced on 2026-12-27 ([PR 455](https://github.com/Jaketa12/duel-game/pull/455), [[Decisions]]).** The prices in force are `src/shared/Shop/Products.luau`, `Shop/Skins.luau` and `Shop/Winners.luau`, checked by `assets/check_shop.py`:

| Item | Robux |
|---|---|
| Reroll token, 1 / 5 / 25 | 3 / 10 / 39 |
| Lucky reroll, 1 / 5 | 10 / 39 |
| 1,000 / 2,750 / 6,000 / 13,000 coins | 79 / 199 / 399 / 799 (12.7 to 16.3 coins a Robux) |
| Starter pack, once per player | 75 (its parts cost 767 one by one) |
| Set of the week | 299 to 999, at 55 to 65% of its parts |
| Skin crate | 149, the price of an Epic skin |
| Skin, Epic / Legendary / Mythic | 149 / 299 / 549, a knife 249 / 449 / 799 |
| Winner animation, Common to Mythic | 29 / 59 / 119 / 229 / 399 |
| Season pass | 399 |
| VIP / VIP Lite / upgrade | 299 / 199 / 99 |
| Exotics | Time Machine 1,499, Last Train 599, Pocket Moon 399 |

Coin prices, coin pay and what a duplicate gives in coins didn't change: the coin packs came down as much as everything else. Something bought twice gives 16 coins for each Robux of its price.

**Also replaced below:** no purchase in the roll window (Q33: one press there buys one reroll now), the starter pack without a total value, and no offer that opens by itself (the starter pack does, once, after the first finished match). **Still in force:** no fake timers or discounts, nothing random in a bundle, every chance in reach before paying.

The older plan, for its reasons. Recommended list prices (Q8). One-time items (skins, bundles, the starter pack) are developer products whose ownership we save, since Roblox keeps no purchase history for them (dev products URL).

| Item | Robux | Notes |
|---|---|---|
| Reroll token | 15, or 5 for 69 | Lobby shop only (Q33). In a match, REROLL spends a token in one tap; no Roblox prompt opens in the roll window. 15 is the Figma price (F 16:384). Decided: a cheap impulse buy (D:340; Q33 narrows this), a developer product (D:284) |
| 1,000 coins | 99 | Base rate, about 10 coins a Robux (Q9) |
| 2,750 coins | 249 | About 10% more |
| 6,000 coins | 499 | About 20% more |
| 13,000 coins | 999 | About 30% more, the highlighted best-value card ([[MD-Shop-Coin-Packs]]:18) |
| Crate | 79 | About its average value at the base rate (Q3). Figma shows 750 (F 17:336) |
| Epic skin | 299 knife / 199 other | Q7 |
| Legendary skin | 599 knife / 399 other | Q7 |
| Mythic skin | 999 knife / 699 other | Alone or in a bundle, never random (SDG:160) |
| Themed bundle | about a third under its parts | Example below |
| Starter pack, once per account | 199 | Epic knife skin + Common universal wrap + 1,000 coins |
| Season pass, paid track | 499 | Figma price (F 26:502) |
| VIP / VIP Lite | 399 / 249 | Game passes. Lite has no rerolls. The shop shows Lite only to restricted players and VIP to everyone else (D:233, D:235) |
| VIP upgrade | 149 | Only for Lite owners who are no longer restricted; the difference (Q14) |

- **Knife skins cost one step more** (Q7). The knife is out every round (D:422), while a primary skin shows only when that primary is rolled, about 1 round in 5 with about 5 primaries (C:31).
- **Market check:** about 249 Robux per case is the one steady RIVALS figure (secondary: https://bloxodes.com/wiki/rivals/loot-boxes). RIVALS cases hold skins; ours hold wraps only, so ours costs less.
- **Bundle example:** a Mythic knife skin (999), two Legendary gun skins (399 + 399) and an Epic gadget skin (199) are 1,996 alone; the bundle is 1,299, 35% less. This follows Murder Duels' 3-item bundles at about 33% off ([[MD-Shop-Featured-Bundle-Card]]:9) and the Figma bundle's -33% (F 17:280). Every part is also sold alone at that price while the bundle runs, and the card lists each part's alone price (UI:196). Themed sets across the knife and several guns show more often (C:92).
- **Discount tags only on offers that really end.** The starter pack is permanent, so it lists its contents only: no total value, no "alone" prices, no struck price and no "% off". "A discount is not genuine if an item is always "on sale" for the same amount of Robux" (monetization URL).
- **Coin items in Robux bundles and packs** show their coin price, never a Robux "alone" price, and any "% off" counts only the parts that have a Robux price (Q6). Valuing a wrap at its coin price ÷ 10, the worst pack rate, would show a 3,000-coin Rare universal wrap as 300 Robux when the 999 pack buys it for about 231, and inflate the discount. The timed offer's wrap shows "ALONE 250" in Robux (F 29:865); it should show its coin price.
- **No crates in bundles or packs.** A bundle with a random item inside is a paid random item itself (Community Standards URL). The Figma timed offer already says "No random items" (F 29:918, 31:630).
- **Timed offers** (Q38): no pop-up that opens on its own; a new offer lights the shop's unseen-items dot (F 55:2094). Offers run at least 7 days. Every item in a pack is also sold alone, or the card says when it returns, so no "ONLY IN THIS PACK" (F 29:869). The same pack never reruns at the same price with a "SAVE" tag, and buttons say "View Item". Figma's offer opens once a session (F 31:632) with a 23-hour timer (F 29:845-846). Roblox calls a discount offered for only a very short time unfair and asks creators to avoid pushy or urgent messages with minors (monetization URL).

## Crates
Decided: bought with Robux (D:365), they contain wraps (D:366) and never skins (D:367, C:125). They're paid random items: every outcome's odds show before purchase and sum to 100% (D:376, C:81), and restricted players don't see crates (D:313, C:81).

Recommended (Q2, Q3, Q4):
- **Price:** 79 Robux or 1,000 coins. 79 Robux is about the crate's average value at the base rate (790 coins, below), and 1,000 coins is about what 79 Robux buys at the 999 pack's rate (about 1,030), so neither button is always the dearer one.
- **Contents:** Common, Rare and Epic wraps only (SDG:163, pending the guide's Q3). Figma shows five odds (F 17:330), which would mean Legendary and Mythic wraps the ladder doesn't have.
- **Odds:** Common 60%, Rare 30%, Epic 10%, equal within a tier, one line per tier ("each Common wrap: 10%"), which the rule allows. Example: 6 Common, 4 Rare and 2 Epic wraps give each Common 10%, each Rare 7.5% and each Epic 5%.
- **Odds screen:** behind a labelled "All odds" button; a bare "(i)" icon isn't enough (paid random items URL). Figma already has ALL ODDS (F 17:335). The average value shows next to the odds: "on average about 790 coins of wraps at shop prices".
- **Duplicates** (Core Q18) turn into coins: Common 100, Rare 250, Epic 600, about 40% of a regular one-weapon wrap's coin price. The rule shows next to the odds. If you own every wrap in a crate, the buy button warns that every result becomes coins.
- **Season crates:** each season's crate has its own wraps (the ladder's "rarest wraps", SDG:158). During the season every one of them is also sold directly for coins: Common 400, Rare 1,000, Epic 2,500. After the season they join the Wraps tab at regular prices (250 / 600 / 1,500). So the crate is a surprise shortcut, not the only way in, and restricted players, who never see crates (D:313), can buy the wraps in season too. Without direct sales, one named Epic wrap at 5% would take 20 crates on average (1,580 Robux at 79 each), and both Epics about 30.
- **Value:** 0.6 × 400 + 0.3 × 1,000 + 0.1 × 2,500 = 790 coins of wraps at in-season prices, for 1,000 coins or 79 Robux. A free player opens one every 11 matches.
- **No pity counter** at launch: it counts as a probability modifier with its own disclosure (paid random items URL).

## Rerolls and VIP
Decided:
- A reroll changes every rolled slot, never the knife (C:39, D:240).
- Robux or coins; coin rerolls are expensive (D:245). Unlimited within the 15 s team-mode window (D:242, C:35). Every mode, ranked included (D:283).
- Odds before purchase; hidden for restricted players, Robux, coin and VIP rerolls alike (D:246, D:313, C:81).
- VIP gives more XP, coins and rerolls. Restricted VIP players get no rerolls, so their VIP is cheaper (D:232-233).

Recommended:
- (Prices and "tokens, not prompts" replaced 2026-12-27, see "Robux" above.) **Price** (Q11, Core Q10): 15 Robux a token or 400 coins (F 16:384, 16:393). At the base rate 400 coins is about 40 Robux, so the coin reroll costs about 2.7 times as much.
- **Tokens, not prompts** (Q33): Robux rerolls are sold as tokens in the lobby shop, 1 for 15 or 5 for 69. In a match, REROLL spends a token, or 400 coins, in one tap; no Roblox purchase prompt opens during the 15 s window. The odds are one tap away by the button before a token or coins are spent, as the paid random items rule asks for tokens bought with Robux (paid random items URL). Restricted players don't see tokens (C:81).
- **Always a change** (Q12): a reroll never gives a slot back the weapon it had. reading: "changes every rolled slot" (C:39) may already mean this.
- **Odds:** behind "See reroll odds" (F 16:404), worked out for each slot from your current roll when you open it, totalling 100%. A reroll never returns a slot's weapon, so with 5 primaries the other 4 are 25% each, not 20%; with 4 secondaries or gadgets the other 3 show 33.333% each, with Roblox's rounding line. The rule asks for odds updated to each player's remaining outcomes when one can't repeat (paid random items URL).
- **Free-for-all** (Q13, Core Q2 b): a paid reroll only in the 10 s after each minute roll.
- **Changed 2026-12-23 ([[Decisions]]):** the free reroll and VIP's extra one are now one per match, not per round, and match pay, daily pay and the Wrap Crate price changed. The lines below are the older plan.
- **Ranked** (Q1 b): every player gets 1 free reroll per round (per minute roll in ranked free-for-all), plus at most 1 more from VIP's free reroll or a paid one. Casual keeps unlimited paid rerolls (D:242). The free reroll is unpaid, so it needs no odds, and restricted players get it as the free, earnable path the rule allows (paid random items URL). This narrows D:242 ("unlimited") and C:81 (every reroll hidden for restricted players), so it waits for Jaketa12.
- **VIP** (Q14, Core Q9 a, Core Q10): +25% match coins and XP, one free reroll per team round and one after each free-for-all minute roll (in ranked it uses the one paid slot, Q1). VIP Lite: +25%, no rerolls. Which pass a player sees follows their PolicyService result, checked on the server once per session (D:235, C:83). A Lite owner who stops being restricted (for example a UK player turning 18; Roblox lists no countries, C:81) gets a 149-Robux VIP upgrade pass, the difference, instead of paying 399 again. VIP and the upgrade grant rerolls, so they can't be promoted passes; VIP Lite can (passes URL).
- **Visible** (Q15): the round-end screen shows how many rerolls each player used, free, VIP and paid together, with no source, so nobody in the lobby learns who spent Robux. It answers UI:208.

**Is the paid edge fair?** With the plan's own numbers (Q1): a coin reroll is 400 coins and a match pays 92, so match income buys one every 4.3 matches, about 35 rounds at 8 rounds a match. A whole free day (1,250 coins) buys about 3 across about 48 rounds. A payer can reroll as often as the 15 s window allows at 15 Robux each (D:242, C:35); 3 a round is about 24 a match, 360 Robux. Coins bought with Robux put a coin reroll at 31 to 40 Robux (400 coins at 13 down to 10 coins a Robux), so payers never take the coin route, and it isn't the same reroll in practice. Restricted players, likely including under-18s in the UK and Brazil (see "Roblox rules"), get no rerolls at all, VIP ones included (D:233, D:246, D:313). This is where the decided "some pay-to-win" (D:306) and the vision's "has to be fair" (V) clash hardest. A reroll does draw from the same pool everyone has, so it buys another chance, not a better weapon. The ranked rule above (Q1 b) keeps a paid edge, as D:306 asks, but limits it to one extra roll a round.

## Season pass
Decided: a free track and a paid Robux track (D:373), advanced by XP and matches played (D:311). Both tracks have skins; the free track has one per season, for a weapon we pick (D:271, D:310).

Recommended (Q18, Q34):
- **Size:** 50 tiers of 1,500 XP (the Figma tier 12 value, F 26:388), 75,000 XP a season. Seasons last 8 weeks.
- **One XP:** the pass uses the same XP as account levels, counted before any VIP bonus (Q34). reading: D:311's "matches played" is met by the finish XP every match or free-for-all window pays, so the pass keeps no separate match count; Q18 asks Jaketa12 to confirm. A pass tooltip says exactly what the next tier needs (C:90).
- **Time:** all 50 tiers in 8 weeks take 1,339 XP a day: about 40 minutes of matches every day, since a session that short often misses the hard task's 175 XP. At an hour a day it's done in about 36 days. The skins come earlier (below).
- **Free track:** 2,000 coins, the season's Epic skin at tier 20 (30,000 XP, about 15 days at an hour a day), Common and Rare wraps, a title and a banner.
- **Paid track:** 3,000 coins, two Epic skins, a Legendary skin at tier 40 (60,000 XP: about 1,070 XP, or about 30 minutes of matches, a day), Rare and Epic wraps, titles and banners. Tiers 41 to 50 on both tracks give only coins, banners and titles. No Mythic on the pass (Recommended): the skin guide keeps Mythic to Robux and lists the paid track's last reward as a possibility (SDG:160); this plan saves Mythic for direct sales. No kill effects until Core Q15 decides them; the Figma pass has two (F 26:399, 26:501).
- **Who gets what:** three one-hour days a week reach about tier 33 (50,400 XP): the free skin, but not the tier 40 Legendary. Weekends only reach about tier 22 (33,600 XP): still the free skin.
- **The buy screen** shows "at your pace you'll reach tier N", from your XP over the last 7 days, and says the pass's skins are offered again in a later season, so missing a tier is never permanent (Q18).
- **Price:** 499 Robux. Buying it unlocks every paid reward you've already passed (F 26:498).
- **How it's sold:** a new game pass each season, taken off sale when the season ends, since a pass is a one-time, permanent privilege (passes URL). The end date shows on the buy screen, because removing paid functionality without notice is forbidden (Community Standards URL).
- **No tier skips** for Robux, and no random bags on either track. Roblox advises against paying to bring progress forward (monetization URL), and random bags on a Robux track count as paid random items ([[RV-Season-Pass-Track]]:22).

## Levels and XP
Decided: XP raises an account level (D:371). Levels give skins, wraps, and titles or banners (D:270).

XP comes from matches (tables above), daily tasks (400 a day) and VIP's +25%. The lobby shows an XP bar with the next reward (Suggestion, C:85).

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
- **Any mode counts:** casual or ranked, team or free-for-all, so every task uses a unit that every mode pays at about the same rate a minute: minutes played, match XP (before any VIP bonus), gadget uses and wins. Match XP comes in at about 30 a minute in team matches (280 in about 9 minutes) and about 34 in free-for-all (100 a window plus about 6 kills in 5 minutes). Kill and damage counts are left out: free-for-all gives about 1.2 kills a minute and a 1v1 about 0.44 (4 in 9 minutes), so "get 25 kills" would take about 21 minutes in one and 57 in the other. Round counts are left out too, since free-for-all has no rounds (D:201, D:253). A free-for-all window where you finish in the top half (6th of 12 or better) counts as a win, about the 50% of a duel. Tasks never name one weapon, because the roll decides weapons (C:89's suggestion for long goals, open: Core Q20). Slots and types are fine, and the knife is in every round.
- **Example pool:**
  - easy: play 20 minutes; earn 400 match XP; use your gadget 5 times
  - medium: earn 800 match XP; use your gadget 15 times; win 1 match
  - hard: win 2 matches; earn 1,500 match XP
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

**Thresholds** (Q24). Three divisions (III, II, I) of 100 ELO each in every tier below Master, except Bronze III, which is everything under 800. This fits Figma's "GOLD II, 1,420 · 80 to Gold I" (F 29:831, 29:834) and "1,438 · 62 to Gold I" (F 15:425): both put Gold I at 1,500.

| Tier | III | II | I |
|---|---|---|---|
| Bronze | under 800 | 800 | 900 |
| Silver | 1,000 | 1,100 | 1,200 |
| Gold | 1,300 | 1,400 | 1,500 |
| Platinum | 1,600 | 1,700 | 1,800 |
| Diamond | 1,900 | 2,000 | 2,100 |
| Master | 2,200 and up, shows the number | | |
| Apex | top 100 in the mode, at Master or above (Q27) | | |

Your first ranked mode starts at 1,000 (Silver III); later modes start from your best one (Q25). Set thresholds give set ranks (Decided, D:418), so there are no promotion matches or demotion shields (Recommended), and your rank shows from your first ranked match.

**Gains and losses** (Q25): Elo. Expected score `E = 1 / (1 + 10^((opponent − you) / 400))`; the change is `K × (result − E)`, with result 1 for a win, 0.5 for a draw and 0 for a loss. K is 32.
- An even match is ±16. Beating someone 200 higher gives +24; losing to them, −8. Figma's +18 (F 15:422) is a win over someone about 44 higher.
- Team modes use team average against team average. Every teammate gets the same change, and party limits stop carrying (Q36).
- **New players:** K is 64 for a player's first 20 ranked matches in a mode, and again while they win more than 70% of their last 20 there; then 32. A new mode's rating starts halfway between your best other mode and 1,000 (a 2,000 1v1 player starts 2v2 at 1,500); each mode still keeps its own rating (D:358). Accounts in their first 10 ranked matches are matched with each other first when the queue allows. Otherwise a smurf with 2,000-level skill that won 5 placements at K = 64 would land at about 1,160, gain about 16 a win, and beat about 50 Silver and Gold players before reaching its level, then start every other mode at Silver III.

**Odd endings** (Q30), from the round rules (D:81-93):
- forfeit: a loss for the leaver and a win for the other side (Decided, D:81). The winner's ELO gain is scaled by rounds won ÷ 5, so 0 if no round was won, and a third forfeit win against the same opponent within 24 hours pays no ELO (Recommended). Otherwise an alt that always leaves would pump its main by about +16 a match.
- cancelled before round 1: no change (Decided, D:81)
- both fighters leave: nobody wins (Decided, D:83); both take a loss (Recommended)
- `DrawLimit` no-winner match: a draw, 0.5 each (Recommended)
- crashed match: no change (Recommended)
- team modes: a teammate who leaves takes a loss, and members of their party who stay share it. Teammates outside the leaver's party lose nothing (Recommended). Losing half would let a losing 2-stack quit one member to take 1.5 losses instead of 2.
- **Leavers** wait to queue ranked again: 5 minutes after a first leave in 24 hours, 15 after a second, 60 after each one after that (Recommended). In 1v1 a leave costs exactly a normal loss, so without this, rage-quitting a losing match is free and faster than playing it out. One disconnect costs only 5 minutes and no extra ELO.

**Ranked free-for-all** (Q26, Core Q6 a): place everyone by kills, damage breaks ties, then score every pair of players as a 1v1 result, with K = 32 split over the other players. In an even 12-player lobby: 1st +16, 6th +1, 12th −16. Party members are never scored against each other (Q37).

**Parties** (Q36, Q37): a ranked team-mode party must be within 300 ELO in that mode. A ranked free-for-all party is at most 2, and a lobby holds at most one party. Both narrow the Decided "parties can play every ranked mode" (D:295, C:26), so they wait for Jaketa12.

**Decay** (Q28): Master and above only. After 14 days with no ranked match in a mode, lose 25 a day in it, never below 2,200. Apex needs a ranked match in the mode within the last 7 days.

**Seasons** (Q29): ranked seasons match pass seasons (8 weeks). At each start a rating moves halfway to 1,000 (2,300 becomes 1,650; 800 becomes 900), then the next 3 matches use K = 64, with the rank shown throughout. Rewards by highest rank reached: that tier's banner and title, plus an Epic universal wrap for Master and Apex. Looks only.

**Unlock** (Q31, Core Q22): level 10, about 3.7 hours of matches (about 3 with VIP's +25%).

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
| Legendary | skins | levels 50 (about 36 days) and 100 | 399 / 599; paid track tier 40 |
| Mythic | skins | none | 699 / 999, alone or in a bundle, never random |

## Roblox rules
From the 2026-12-02 research pass; the monetization and paid random items pages were reopened for the review.
- **Paid random items:** anything random bought with Robux, directly, indirectly or with coins sold for Robux. Every outcome's odds show before purchase and total exactly 100%; rounded odds carry Roblox's rounding disclaimer. A long list sits behind a labelled "Info" or "Details" button, and a bare "(i)" isn't enough. If an outcome can only be won once, the remaining odds must update for that player. When a token or currency bought with Robux is spent on a random outcome, the odds show before it is spent. Restricted players can be offered a free, earnable path instead. Random rewards earned without paying need no odds. https://create.roblox.com/docs/production/monetization/paid-random-items
- **Every outcome must give some benefit**, and a bundle holding a random item is a paid random item too. https://about.roblox.com/community-standards
- **PolicyService on day one:** in the UK, a game that declares paid random items but doesn't use the PolicyService API "automatically becomes unavailable to UK users under the age of 18" (https://devforum.roblox.com/t/update-on-paid-random-items-restriction-for-uk-users-under-18/3072183). Brazil does the same from March 2026 (https://en.help.roblox.com/hc/cs/articles/48706630819476-Brazil-Digital-ECA-Updates, not opened (403), wording from a search summary; secondary: https://iapp.org/news/a/brazil-s-digital-eca-rethinking-monetization-and-design-in-games). Paid random items are declared in the Creator Dashboard questionnaire (https://create.roblox.com/docs/production/promotion/content-maturity).
- **Developer products** are for repeat purchases, are granted only in `ProcessReceipt`, and Roblox keeps no purchase history for them. https://create.roblox.com/docs/production/monetization/developer-products
- **Passes** are permanent. A promoted pass on sale is priced above 49 and below 801 Robux and can't grant paid random items. https://create.roblox.com/docs/production/monetization/passes
- **Read prices from Roblox:** regional pricing can lower a pass to 30% of its default price by region (https://devforum.roblox.com/t/introducing-regional-pricing-for-passes/3621382), and price optimisation works only on prices read through MarketplaceService (https://create.roblox.com/docs/production/monetization/price-optimization).
- **Honest offers:** no permanent "sale", no discount offered for only a very short time, no false scarcity, no countdown that is inaccurate or restarts for the same item (Roblox's example is a daily deal that claims to last only 24 hours), no pushy or urgent messages with minors, plain wording ("View Item", not "GET IT NOW"), and Roblox advises against timers that can be removed or brought forward. https://create.roblox.com/docs/production/monetization
- **No gambling:** nothing of value may be exchanged in connection with games of chance (Community Standards above; content maturity URL above). So no coin wagers on duels.
- **Rewarded ads:** none at launch. Publishers need about 2,000 unique visitors a month and an approved questionnaire, the reward can't be random or Robux, and under-13s can't see them (https://create.roblox.com/docs/production/promotion/rewarded-video-ads ; https://devforum.roblox.com/t/new-advertising-policies-standards/4527365). Any future ad reward needs a non-ad way to get the same thing.
- **Revenue:** creators generally earn 70% of Robux sales. https://create.roblox.com/docs/production/earn-on-roblox

## Follow-ups (not done here; this task could only write this note)
**Figma:**
- 08 Shop daily row: two knife skins are priced in coins (F 18:326 Mythic 2,400, F 18:341 Legendary 1,600). Skins aren't coin items (Decided, C:76). Swap them for wraps, or move skins to a Robux row.
- 08 Shop notes say "single wraps and skins cost coins" (F 17:413). It should read "single wraps cost coins; skins cost Robux".
- 08 Shop bundle line counts the knife skin in coins: "2,400 + 600 + 1,000 coins" (F 17:309).
- Crate: five odds (F 17:330) become three (Q3); 750 (F 17:336) becomes 79 Robux, plus 1,000 coins if Q2 is yes; the average value goes next to the odds.
- Daily row wrap prices (F 18:356-18:401) become 250 / 600 / 1,500. The Wraps tab (F 17:240) isn't drawn yet; it holds every non-season wrap.
- 06 Match End coins (F 15:416) become "Played 20 · Rounds 5 × 5 · Kills 5 × 3 · Win 80" = 140, and XP 365.
- 07 Loadout: the 15-Robux REROLL (F 16:384) becomes a token count, with a pointer to the shop when you have none; no purchase prompt in the roll window (Q33). "See reroll odds" (F 16:404) shows odds from the current roll (Q12).
- 11 Season Pass: drop the two kill effects (F 26:399 tiers 9 and 16, F 26:501) until Core Q15; 50 tiers, the free skin at tier 20, the paid Legendary at tier 40, and an "at your pace" line in the buy box (F 26:488).
- 14 Timed Offer: the wrap's "ALONE 250" Robux (F 29:865) becomes its coin price; drop "ONLY IN THIS PACK" (F 29:869); the 23-hour timer (F 29:845-846) becomes 7 days or more; the notes' once-a-session auto-open (F 31:632) becomes the shop dot (Q38).
- Daily tasks (F 55:2059, 29:804): "Get 10 headshots" becomes a mode-neutral task (Q20).
- Tier labels still say pending: frame "TIERS · PENDING THE DESIGNER" (F 4:230) and the ItemCard description (F 7:183).
- The Lobby HUD coin pill shows 12,450 (F 55:1976); every other screen shows 2,450.

**Vault:** [[MD-Shop-Daily-Rarity-Cards]]:18 and :23 still call the tiers pending. [[UI-Plan]] → "Prices are placeholders" (UI:200-205) and [[Core]] Q2, Q4, Q6, Q9, Q10, Q17, Q18, Q20-Q22, Q24 and Q25 can link here.

**Code:** PR 6 (`jake/menus`) `src/client/UI/Screens/FakeData.luau` copies the Figma shop, task and profile numbers (lines 43-50, 77-84, 154-184 at 289aa36). Update it when Figma changes.

## Decisions (made by Claude while writing, 2026-12-02)
1. **Structure:** the [[Sniper-Plan]] shape: rules first, then each system, then follow-ups and open questions. Every Recommended pick that touches play or money is a numbered question.
2. **What each tier holds:** the [[Skin-Design-Guide]]'s ladder (pending its Q3), not a new one.
3. **Yardsticks:** a 1v1 match is about 9 minutes and about 6 an hour; a match pays 92 coins and 280 XP on average; "a day" is about an hour of matches plus the three daily tasks, about 1,250 coins and 2,100 XP.
4. **Base rate:** about 10 coins a Robux (the 99-Robux pack), used to compare coin and Robux prices.
5. **Figma numbers kept where they fit:** win 80, 5 a round, 470 task coins, 400 task XP, 1,500 XP a tier, the 15-Robux reroll (now a token) and the 400-coin reroll, the 499-Robux pass. Changed: wrap prices, the crate's price and odds, coin-priced skins, the match-end breakdown, the offer's pop-up and timer.
6. **Price endings:** Robux prices end in 9 (69, 79, 99, 149, 249, 499, 999), as the games in the research do. That habit as a general pricing rule is from memory, unchecked.
7. **Robux numbers are list prices;** the game shows what Roblox returns.
8. **Decided rules stay as written in the Decided lines,** including the paid reroll in ranked and the decided tier names and colours. Where a recommendation would narrow one (Q1 b, Q33, Q36, Q37, and the forfeit ELO in Q30), it says so and waits for Jaketa12. The two conflicts with the request are Q1 and Q32.
9. **Rolls:** weapons are rolled per round in team modes and every minute in free-for-all (C:35-36), not per match.
10. **Nothing else edited:** Figma, code and other vault notes are untouched; what they need is under "Follow-ups".
11. **Review pass (same day):** a fairness and consistency review was checked against the sources and applied where it held: the reroll sums and a ranked cap (Q1), tokens instead of in-match prompts (Q33), forfeit and idle pay (Q16, Q30), mode-neutral tasks (Q20), pass tiers 20 and 40 (Q18, Q34), in-season direct wrap sales and a 79-Robux crate (Q3), party limits (Q36, Q37), new-player Elo (Q25), honest offers (Q38), coin items shown in coins (Q6), universal wraps at about 5 times (Q35), total reroll counts (Q15), always-available wraps (Q10), non-random sinks (Q39), per-roll odds (Q12), the VIP upgrade (Q14), and the source and sum fixes. Not taken: a per-player Elo change in team modes (it gives a carried low-rated player more, not less), "XP from kills" as a mode-neutral unit (every kill pays the same XP in every mode), "reserved servers pay nothing" (matchmaking often runs on reserved servers, from memory, unchecked; private servers only), and a Robux price for single season wraps (wraps stay coin items, D:268, C:75).

## Open questions

### Money and fairness
1. **"Not pay-to-win" (this request) or "some pay-to-win" (round 3, D:306)?** Two parts. Roll-pool weapons and better odds (D:269): Recommended no, because roll-pool weapons would let money choose weapons in ranked, and better odds would need their effect shown in numbers (D:376). Rerolls in ranked: a) unlimited paid rerolls, as decided (D:242) b) every player gets 1 free reroll per round (per minute roll in ranked free-for-all), and paid rerolls, VIP's free one included, are capped at 1 per round; casual stays unlimited c) a cap of 2 paid rerolls a round, no free one. Recommended: b), because match income buys a coin reroll only about every 35 rounds while a payer can buy about 3 a round, and restricted players get none (see "Is the paid edge fair?"). b) keeps a paid edge, as D:306 asks, limits it to one extra roll, and gives restricted players the free one as an unpaid path. It narrows D:242 and C:81, so it's pending.
2. **Crates for coins too?** D:365 says crates are bought with Robux. Recommended: yes, 1,000 coins (about what 79 Robux buys at the best pack rate), because the vision says players "can get skin crates" (V) and every coin item stays earnable. Every crate wrap is also sold directly in its season (Q3), so a crate is a choice, never the only way to a wrap. Coins are sold for Robux, so the odds and restricted-player rules already apply (D:314).
3. **Crate contents, odds and price?** Recommended: Common, Rare and Epic wraps at 60 / 30 / 10%, equal within a tier; each season's wraps also sold directly for coins in their season (400 / 1,000 / 2,500) and in the Wraps tab at regular prices after it; 79 Robux, with the average value (about 790 coins) shown by the odds. Because Legendary and Mythic are skins in the ladder, three lines are the simplest odds to show, direct sales mean nobody needs 20 crates for one Epic wrap, restricted players get the wraps in season, and 79 Robux is about the crate's average value at the base rate.
4. **Duplicates (Core Q18)?** Recommended: b) coins at about 40% (100 / 250 / 600), because every outcome must give a benefit, option a) assumes weapons added after launch (not decided, [[RV-Backpack-Duplicate-Cosmetics]]:21), and option c) needs odds that update for each player.
5. **Skins for coins?** Figma sells two. Recommended: no, because skins come from Robux, the pass and levels (Decided, C:76), free players already get skins from levels and the free track, and coins keep a clear job: wraps and rerolls.
6. **Wraps in Robux bundles and packs?** D:369 lists wraps' sources as coins, crates and levels. Recommended: yes, shown with their coin price, any "% off" worked out over the Robux-priced parts only, and the permanent starter pack listing its contents with no value or discount framing. Because wraps can already be bought with Robux through coins (D:307), so it adds no edge; a coin price ÷ 10 (the worst pack rate) would inflate the discount; and a standing "value" on an item that never changes price is close to the always-on-sale case.
7. **Knife skins one step dearer than gun and gadget skins?** Recommended: yes (299 / 599 / 999 against 199 / 399 / 699), because the knife shows every round and a gun skin about 1 round in 5.
8. **Robux list prices** (table under "Robux")? Recommended: as listed, because the crate holds wraps only and so sits under the 249-Robux market case, Murder Duels' bundle knife skins sell at 449 ([[MD-Shop-Featured-Bundle-Card]]:9) and 399 ([[MD-Shop-Bundle-Starter-Pack]]:9) alone while our Mythic is a whole new model with effects, and the 499 pass matches Figma.
9. **Coin packs?** Recommended: 99 / 249 / 499 / 999 Robux for 1,000 / 2,750 / 6,000 / 13,000 coins, because bigger packs paying more is the common pattern ([[MD-Shop-Coin-Packs]]:14), and a size bonus isn't a "sale", so it doesn't trip the fake-discount rule.
10. **Wrap coin prices, and where they're sold?** Recommended: 250 / 600 / 1,500 for one weapon (universal: Q35), with every non-season wrap always in the Wraps tab at that price and the daily row a highlight with no discount. Because Figma's 150 / 300 / 600 makes an Epic wrap about 7 matches and leaves coins with too little to buy, and a wrap sold only in a rotating row would let a countdown decide whether a player can have it.
11. **Reroll prices (Core Q10)?** Recommended: 15 Robux a token (5 for 69) and 400 coins (Figma's placeholders), because 15 is an impulse price (D:340) and 400 coins is about 2.7 times the Robux price at the base rate, which is "expensive" (D:245).
12. **Can a reroll give a slot back the same weapon?** Recommended: no, with "See reroll odds" worked out from the player's current roll each time it opens, because every paid outcome must give a benefit, a reroll that changes nothing gives none, and the rule asks for odds updated to each player's remaining outcomes.
13. **Paid rerolls in free-for-all (Core Q2)?** Recommended: b) within 10 s after each minute roll, because a reroll mid-fight would let a player buy their way out of a losing duel.
14. **VIP (Core Q9, Q10)?** Recommended: +25% match coins and XP; one free reroll per team round and one after each free-for-all minute roll (Core Q9 a); VIP 399, VIP Lite 249, and a 149 VIP upgrade for Lite owners who stop being restricted. Because "more" stays modest, so VIP doesn't double anyone's progress, Lite is cheaper as decided (D:233), and nobody pays twice for VIP.
15. **Show reroll counts at round end?** Recommended: yes, each player's total rerolls (free, VIP and paid together) with no source, because it shows how much rerolling shaped a round without telling the lobby who spent Robux, which among kids invites taunts and pressure to spend. It answers UI:208.

### Earning
16. **Team-mode coins and XP, and odd endings?** Recommended: the table under "Team modes", with the finish needing a kill or 100 damage and its XP paid by round (13 a round, up to 100); forfeit wins paying the rounds played plus the win bonus × rounds won ÷ 5, and nothing before round 2; and no coins, XP or ELO in private servers. Because a win pays about 3 times a loss, casual and ranked pay the same so neither is a farm, an idle player earns nothing, and trading forfeits pays nothing.
17. **Free-for-all payouts (Core Q4, Q21)?** Recommended: kills pay at once, and every 5-minute window pays 20 coins, 100 XP and top-3 bonuses and counts as a match played, because 5 minutes matches ranked free-for-all and leaving never loses more than one window.

### Progression
18. **Season pass shape?** Recommended: 50 tiers of 1,500 XP, 8 weeks; the free skin at tier 20 and the paid Legendary at tier 40, with only coins, banners and titles after it; an "at your pace" line and a promise that pass skins come back in a later season; 499 Robux, a new game pass each season, no tier skips and no random bags; and the reading that the finish XP every match or window pays meets D:311's "matches played" (otherwise each tier also needs a matches-played count). Because about 30 minutes of matches a day reaches the paid Legendary and a weekend player still gets the free skin, missing out is never permanent, a permanent pass needs a new one per season, and Roblox advises against paying to skip progress.
19. **Level curve and rewards?** Recommended: +50 XP a level up to 2,000 at level 31, 100 coins a level and the milestone list, because the first skin lands in about 3 days and the first Legendary in about 5 weeks at an hour a day.
20. **Daily tasks?** Recommended: three (easy, medium, hard) for 470 coins and 400 XP, one 00:00 UTC reset, any mode counts with tasks in minutes played, match XP, gadget uses and wins (a top-half free-for-all window counts), no named weapons, one free swap and no paid skip. Because the roll decides weapons, kill counts run about 2.7 times faster in free-for-all than in a 1v1, free-for-all has no rounds, and both Figma totals already match.
21. **Streak?** Recommended: 7 steps, one task finished counts a day, missing a day pauses it, 600 coins a week, because a streak that resets punishes a missed day and pressure tactics are what Roblox's guidance warns against.
22. **Free random rewards (Core Q24)?** Recommended: no at launch, because crates and rerolls stay the only random things, so one odds screen covers them, and a free wheel next to paid crates blurs which is which. (Q1 b's free ranked reroll is a reroll, not a reward.)
23. **Long goals and weapon levels (Core Q20, Q25)?** Recommended: long goals after launch, worded by type, slot or map (Q20 a), and no weapon levels, because per-weapon progress would depend on roll luck.

### Ranked
24. **Divisions and thresholds?** Recommended: III / II / I of 100 ELO below Master (Bronze III is everything under 800), starting at 1,000, because it matches the Figma "Gold II, 80 to Gold I" and gives a visible step every few wins. Divisions aren't decided. → 2026-12-03: Jaketa12: "probably 3", and every division gets its own badge image ([[Decisions]]), so this table means 17 badges ([[Icon-Art-Brief]] → Rank badges). → Decided later on 2026-12-03 by Jaketa12: three divisions (III, II, I) in Bronze to Diamond, and none in Master or Apex, which get one badge each: 17 badges. The 100-ELO thresholds are still Recommended.
25. **Elo maths and new players?** Recommended: K = 32; team average against team average with one shared change; K = 64 for a player's first 20 ranked matches in a mode and while they win over 70% of their last 20 there; a new mode starting halfway between your best other mode and 1,000; new accounts matched together first; the rank shown from the first match. Because Elo pays more for beating stronger players, a smurf otherwise beats about 50 Silver and Gold players before reaching its level, and a rank hidden during placements would depart from "set thresholds give set ranks" (D:418).
26. **Ranked free-for-all from kills (Core Q6)?** Recommended: a) place by kills (damage breaks ties), then pairwise Elo, never between party members, because b) ELO per kill would pay as much for kills on weak players as on strong ones, and deaths partly come from the minute roll.
27. **Can Apex include players below Master?** D:227 says the top 100 per mode. Recommended: Apex must also be Master or above, because with few ranked players early on the top 100 could hold Silvers.
28. **Decay?** Recommended: Master and above only, 25 a day after 14 idle days, never below 2,200, and Apex needs a match in the last 7 days, because it keeps the leaderboard live without punishing casual players.
29. **Season reset and rewards?** Recommended: halfway to 1,000, the next 3 matches at K = 64 with the rank shown, rank banners and titles, and an Epic universal wrap for Master and Apex, because a soft reset keeps the climb fresh without wiping it, and the rewards are looks only.
30. **Odd endings?** Recommended: forfeit wins pay ELO scaled by rounds won ÷ 5, and none for a third forfeit win against the same opponent in 24 hours; both leavers take a loss; a no-winner match is a draw; a crash changes nothing; in team modes a leaver's party shares the loss and other stayers lose nothing; ranked leavers wait 5, 15, then 60 minutes to queue within 24 hours. Because a leaver shouldn't escape a loss, trading forfeits shouldn't pay, a crash isn't anyone's fault, and a cooldown makes rage-quitting cost something without extra ELO for one disconnect.
31. **Does ranked unlock at a level (Core Q22)?** Recommended: level 10, about 3.7 hours of matches (about 3 with VIP), because players learn the roll and the knife first and a throwaway account costs a few hours; the new-player rules in Q25 handle smurfs that pay that. Knife Tools appears to use level 30 ([[KT-Lobby-Ranked-Runway-Quests]]:8, "looks like"), about 17 days at an hour a day, too slow for a new game.

### Rarity
32. **Keep the decided tier names and colours?** The request asked for a proposal. Recommended: keep all five, because they're decided, built into Figma, UI-Plan and code, match what players expect from other games, and every colour clash is already handled by keeping rarity on cards only.

### Added in the review pass
33. **Sell Robux rerolls as tokens in the lobby shop?** Recommended: yes, 1 for 15 or 5 for 69 Robux; in a match REROLL spends a token (or 400 coins) in one tap, with the odds one tap away first, and no Roblox prompt opens in the 15 s window. Because a purchase prompt under a countdown is a pay-and-pull-again loop for a young audience, Roblox calls very short pressure windows unfair and asks for no urgent messages to minors (monetization URL; those lines are about discounts and wording, so this follows their spirit), and the paid random items rule asks for odds before a token is spent. It narrows the decided "impulse buy" (D:340), so it's pending.
34. **Does VIP's +25% XP count toward the pass?** a) yes b) no, the pass counts XP before any VIP bonus. Recommended: b), because VIP would otherwise be a paid way to rescue a 499-Robux pass, and daily-task XP counts the same way (Q20).
35. **What does "universal" mean (D:370; Core Q17 asks about gadgets)?** a) one universal wrap dresses every weapon at once ("Equip to all"), priced about 5 times a one-weapon wrap (1,250 / 3,000 / 7,500) b) it goes on one weapon of your choice, priced 2 times (500 / 1,200 / 3,000) and called an "any-weapon wrap". Recommended: a), because the Siege reference works that way ([[Skin-Refs-Rainbow-Six-Siege]]:50), it gives free players a big non-random goal, and under a) at 2 times nobody would buy one-weapon wraps.
36. **Limit ranked team parties to a rating spread?** Recommended: within 300 ELO in that mode, because with one shared change a high-rated player could otherwise carry a low-rated friend up the ladder. It narrows the decided "parties can play every ranked mode" (D:295, C:26).
37. **Ranked free-for-all parties?** Recommended: party members are never scored against each other, parties are at most 2, and a lobby holds at most one party, because friends who avoid each other and gang up on solo players would take ELO from them. Parties in ranked free-for-all are Decided (D:295); this narrows it.
38. **Timed offers?** Recommended: no pop-up that opens itself (the shop dot instead, F 55:2094), at least 7 days, every pack item also sold alone or marked as returning, no "ONLY IN THIS PACK", no rerun at the same price with a "SAVE" tag, and "View Item" wording. Because an exclusive item behind a 23-hour clock, pushed every session, is the pressure Roblox's guidance warns about (monetization URL).
39. **Titles and banners for coins?** Recommended: yes, titles 300 and banners 500 coins, plus colourway unlocks once Core Q16 is settled, because once a free player owns the wraps they want, coins otherwise flow only into rerolls and crates, the random part of the economy.
