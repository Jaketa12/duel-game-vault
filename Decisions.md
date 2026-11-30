# Decisions

Log decisions that would be costly to reverse. Newest on top.
Format: `## YYYY-MM-DD — Decision` then why, and who decided.
"(answer n)" = round 1 (Core.md at commit dd298b8); "(round 2, answer n)" = round 2 (Core.md at commit c6dda2e); "(round 3, answer n)" = round 3 (Core.md at commit bac469e), and "(round 3, preamble)" is the statement the designer wrote before those answers; "(round 4, answer n)" = round 4 (Core.md at commit 9807762). Open questions live in [[Core]] and aren't numbered here. "→ decided 2026-11-30" on a 2026-11-29 item means a round 2 answer settled it; "→ decided 2026-11-30 (round 3)" or "→ replaced 2026-11-30 (round 3): <new rule>" on an earlier item means a round 3 answer settled or replaced it, and the same markers with "(round 4)" mean a round 4 answer did. "→ recommended 2026-11-30 (round 4)" points to a Claude recommendation that is still pending the designer's OK. A bare "→ 2026-11-30 (round 4):" notes what a round 4 answer means for an item without settling or replacing it. "reading:" marks a reading of an answer that still needs the designer's confirmation.

## 2026-11-30 — Loadout and rerolls (round 4)
- The knife slot holds one standard knife, the same for everyone. It is not rolled and not owned, and a reroll doesn't change it. Knife skins show on it, since each skin belongs to one weapon. (round 4, answer 1)
- The roll window before each round is 15 seconds. (round 4, answer 3)
- Paid rerolls are unlimited within the roll window. (round 4, answer 4)
- VIP gives one free reroll per round. (round 4, answer 5)
- Restricted VIP players (who can't see rerolls) get something else instead of the free reroll. What they get is not decided. (round 4, answer 6)
- Rerolls can be bought with Robux and with coins. Coin rerolls are expensive. Prices are not decided. (round 4, answer 7)
- Platform rule (Roblox): coin rerolls count as paid random items, because coins are sold for Robux. So restricted players get them hidden too, like the Robux reroll and the crates (round 3, answer 8), and their odds are shown before purchase. This coverage is Roblox policy, not a design choice. (round 4, answer 7)
- Recommended, not decided (Claude's pick, pending the designer's OK; the designer said "you tell me"): 4 launch gadgets for the gadget/utility slot. Frag grenade: area damage that chips team total health, which the time-out rule uses. Smoke grenade: blocks sightlines, a way out of a bad roll against a long gun. Flashbang: a short blind, flashy. Impulse grenade: a blast that launches you, which fits the slide, sprint and vault movement. A 5th to test later: Med-stim, a small heal over time. It swings the most-total-health time-out, so playtest it before launch. With 10-15 weapons in total, that could be about 5 primaries, 4 secondaries and 4 gadgets. (round 4, answer 2)
- Recommended, not decided (Claude's pick, pending the designer's OK): instead of the free reroll, restricted VIP players get a fixed, non-random perk, such as bonus XP per match. It keeps VIP worth buying without a paid random item. (round 4, answer 6)
- Why: designer's answers to the Core.md open questions (round 4).
- Decided by: Jaketa12 (designer), except the platform rule (Roblox policy) and Claude's recommendations (pending).

## 2026-11-30 — Free-for-all (round 4)
- Casual free-for-all is an always-running, drop-in free-for-all in each lobby. Anyone can join, and players are rewarded per placement. (round 4, answer 8)
- Ranked free-for-all is 5 rounds. reading: exactly 5 rounds, not first to 5 round wins, with players placed by round wins, then damage dealt (the round 3 placement rule). Needs confirming. (round 4, answer 8)
- Open (in [[Core]]): casual free-for-all has no rounds or match end, so how placement is measured, when players roll and reroll, how many players a lobby holds and how its map is chosen are open. (round 4, answer 8)
- The free-for-all round rules decided earlier (the last player standing wins, the most damage dealt wins at time-out, a drawn round scores nobody) now apply to ranked free-for-all only. (round 4, answer 8)
- Team modes are unchanged: still first to 5 round wins. (round 4, answer 8)
- Why: designer's answers to the Core.md open questions (round 4).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Ranks (round 4)
- The top tier is the top 1,000 players (the designer's words: "like the top 1k players"). reading: per mode, since each mode has its own ELO/MMR. Needs confirming. (round 4, answer 9)
- Recommended, not decided (Claude's pick, pending the designer's OK; the designer said "you tell me"): the 7 tiers, lowest to highest, are Bronze, Silver, Gold, Platinum, Diamond, Master, and Apex for the top 1,000. Classic metal names read instantly for new players, and Apex is a leaderboard spot, not an ELO/MMR threshold. (round 4, answer 9)
- Why: designer's answers to the Core.md open questions (round 4).
- Decided by: Jaketa12 (designer), except the tier names (Claude's recommendation, pending).

## 2026-11-30 — Coins, levels and the pass (round 4)
- Coins buy rerolls as well as wraps. Coin rerolls are expensive (see Loadout and rerolls (round 4)). This replaces Claude's pending coin recommendation. (round 4, answer 10)
- No other paid edge is decided: buying weapons into your roll pool or better odds, for coins or Robux, has not been decided. (round 4, answer 10)
- Account levels give all three kinds of cosmetic looks: skins, wraps, and titles or banners. (round 4, answer 11)
- The pass's free track gives one skin per season, for whichever weapon we pick that season. (round 4, answer 12)
- Why: designer's answers to the Core.md open questions (round 4).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Loadout and rerolls (round 3)
- Each player rolls their own slots. (round 3, answer 1)
- There is a separate knife slot, so every player is guaranteed a knife every round. Loadout slots are now knife, primary, secondary and gadget/utility. (round 3, answer 2)
- Open: whether the knife is rolled from a pool of knives or is one standard knife. No mode lets players pick a fixed owned weapon (2026-11-29 Scope entry). (round 3, answer 2) → decided 2026-11-30 (round 4): one standard knife for everyone, not rolled and not owned
- Open: which gadgets/utility items are at launch. The designer doesn't know yet. (round 3, answer 3) → recommended 2026-11-30 (round 4): frag, smoke, flashbang and impulse grenades, with a med-stim to test; still pending the designer's OK
- Every weapon kills with one headshot. The answer was "yes prob all"; treated as decided. (round 3, answer 4)
- Before each round there is a roll time window, and players can reroll during it, in standard (casual) and ranked. (round 3, preamble) → 2026-11-30 (round 4): casual free-for-all has no rounds, so when its players roll and reroll is open (open in [[Core]])
- Open: how long the roll window is. (round 3, preamble) → decided 2026-11-30 (round 4): 15 seconds
- The paid reroll is allowed in all modes, ranked included. This is the designer's call. The [[vision|Vision]] says the randomized loadout "has to be fair". (round 3, answer 5)
- The reroll is paid per reroll: a repeatable developer product. (round 3, answer 6) → decided 2026-11-30 (round 4): unlimited paid rerolls within the roll window, bought with Robux or with coins (coin rerolls are expensive)
- VIP (a game pass) gives a free reroll. Open: how often (per round, per match or per day). (round 3, answer 6) → decided 2026-11-30 (round 4): one free reroll per round
- A reroll rerolls all slots. reading: that includes the knife slot if knives are rolled. Needs confirming along with the knife question. (round 3, answer 7) → decided 2026-11-30 (round 4): the knife is one standard knife, so a reroll doesn't touch it
- Why: the designer's round 3 preamble ("it needs to be pay to win in a way all games are like that") and answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Matches and free-for-all (round 3)
- No match cap. (round 3, answer 9)
- reading: "last one standing" means free-for-all rounds are won by the last player standing, and free-for-all keeps first to 5 round wins like the other modes, since the drawn-round and placement answers assume several free-for-all rounds. Needs confirming. (round 3, answer 9) → replaced 2026-11-30 (round 4): casual free-for-all is an always-running, drop-in free-for-all in each lobby, rewarded per placement; ranked free-for-all is 5 rounds (reading: exactly 5) and keeps the last-player-standing round rule
- A drawn free-for-all round: nobody scores. (round 3, answer 10) → replaced 2026-11-30 (round 4): applies to ranked free-for-all only
- Team time-out with equal total health and equal damage dealt: drawn round, nobody scores. (round 3, answer 11)
- Parties can queue in ranked free-for-all too. (round 3, answer 12)
- Why: designer's answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Ranks (round 3)
- 7 rank tiers. Names come later. (round 3, answer 13) → decided 2026-11-30 (round 4): the top tier is the top 1,000 players (reading: per mode); tier names are Claude's recommendation, still pending the designer's OK
- Ranked free-for-all placement: round wins first, then damage dealt. (round 3, answer 14)
- Why: designer's answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Monetization and the pass (round 3)
- The game should have some pay-to-win; the designer says all games are like that. (round 3, preamble)
- Coins are earned and also sold for Robux. (round 3, answer 16)
- Open: what else coins buy beyond wraps. The designer doesn't know yet. (round 3, answer 15) → decided 2026-11-30 (round 4): coins also buy rerolls, which are expensive; no other paid edge is decided
- Recommended, not decided (Claude's recommendation, replacing the one in the earlier 2026-11-30 Monetization and cosmetics entry, still pending the designer's OK): coins buy cosmetics, and rerolls only if the designer says coins can buy rerolls (open in [[Core]]); not weapons in your roll pool or better odds. Rerolls stay the paid edge. → replaced 2026-11-30 (round 4): coins buy wraps and rerolls
- Look-changing skins are on both pass tracks, but the free track has only 1 skin. (round 3, answer 17) → decided 2026-11-30 (round 4): the free track gets one skin per season, for whichever weapon we pick that season
- The season pass advances with XP and with matches played. (round 3, answer 18)
- Account levels give cosmetic looks. Open: which kinds (skins, wraps, titles, banners). (round 3, answer 19) → decided 2026-11-30 (round 4): all three: skins, wraps, and titles or banners
- For players Roblox restricts from paid random items, the reroll and the crates are hidden. (round 3, answer 8)
- Platform rule (Roblox), updated: coins are sold for Robux, so anything random bought with coins is covered by the paid random items rules (odds shown before purchase, restricted players handled). VIP is bought with Robux, so its free reroll is likely an indirect paid random item too. This coverage is Roblox policy, not a design choice. The designer chose to hide the reroll and crates from restricted players (answer 8, above), so restricted VIP players wouldn't get the free reroll. Open: say so in VIP's description, or give them something else instead (open in [[Core]]). The rest of the Platform rule bullet in the earlier 2026-11-30 Monetization and cosmetics entry stands. (round 3, answers 6, 8 and 16) → decided 2026-11-30 (round 4): restricted VIP players get something else instead (what is Claude's recommendation, pending), and coin rerolls are hidden from restricted players too
- Why: the designer's round 3 preamble ("it needs to be pay to win in a way all games are like that") and answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer), except the platform rule (Roblox policy) and the coin recommendation (Claude, replaced in round 4).

## 2026-11-30 — Look (round 3)
- The visual style follows the Knife Tools map references: [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Arena-Skyline-Edge]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]] and [[KT-Blockout-Arena-Cover-Layout]]. The answer was "the map reference". (round 3, answer 20)
- The top rule in [[Core]] becomes: a similar style to their maps, built with our own models and assets, never their art or names. (round 3, answer 20)
- Why: designer's answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Rounds and matches
- A match is first to 5 round wins. (round 2, answer 6) → replaced 2026-11-30 (round 4), free-for-all only: casual free-for-all is an always-running, drop-in mode and ranked free-for-all is 5 rounds; team modes stay first to 5
- Rounds are 2 minutes, and a match is first to 5 rounds. (round 2, answer 7) → replaced 2026-11-30 (round 4), free-for-all only: ranked free-for-all is 5 rounds; team modes stay first to 5
- reading: the [[vision|Vision]]'s "A match should be max 2 to 3 minutes" is taken as the round length, and a match has no separate cap. Needs confirming. In team modes a 5-4 match is 9 rounds: up to 18 minutes of round time, plus votes, reveals and countdowns. Free-for-all with N players can run up to 4N+1 rounds before anyone reaches 5 wins, and drawn rounds that score nobody add more. Open: whether free-for-all needs its own target or a cap. (round 2, answer 7) → decided 2026-11-30 (round 3): no match cap, and free-for-all has no separate cap (reading: it keeps first to 5) → replaced 2026-11-30 (round 4): casual free-for-all is an always-running, drop-in free-for-all in each lobby, rewarded per placement; ranked free-for-all is 5 rounds (reading: exactly 5)
- Free-for-all: the last player alive wins; at time-out, the player who dealt the most damage wins. The designer didn't object to this reading, so it is confirmed. (round 2, answer 8) → replaced 2026-11-30 (round 4): applies to ranked free-for-all only
- Free-for-all: a damage tie at time-out is a draw. (round 2, answer 8) → decided 2026-11-30 (round 3): a drawn free-for-all round scores nobody → replaced 2026-11-30 (round 4): applies to ranked free-for-all only
- Team time-out: the team with the highest total health wins; if tied, damage dealt decides. Kills are not used. This replaces round 1's "kills or damage dealt" (answer 17). (round 2, answer 9)
- Open: a team time-out with equal total health and equal damage dealt has no rule yet. (round 2, answer 9) → decided 2026-11-30 (round 3): drawn round, nobody scores
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Loadouts and rerolls
- Loadout slots: primary, secondary and gadget/utility. (round 2, answer 2) → replaced 2026-11-30 (round 3): a separate knife slot plus primary, secondary and gadget/utility, so every player is guaranteed a knife
- The "other types" of weapons are gadgets/utility. (round 2, answer 3)
- Before each round, each slot (primary, secondary, gadget/utility) is rolled. (round 2, answer 1) → replaced 2026-11-30 (round 3): the slots are now knife, primary, secondary and gadget/utility; whether the knife is rolled is open → decided 2026-11-30 (round 4): the knife is one standard knife for everyone, not rolled
- Open: whether each player rolls their own slots or the whole match shares one roll. (round 2, answer 1) → decided 2026-11-30 (round 3): each player rolls their own slots
- Players can buy a cheap reroll as an impulse buy. (round 2, answer 1)
- Open: the answer says "dev pass". Roblox calls a one-time purchase a game pass and a repeatable one a developer product; which one is meant needs confirming. (round 2, answer 1) → decided 2026-11-30 (round 3): pay per reroll, a repeatable developer product; VIP, a game pass, gives a free reroll
- Open: whether the paid reroll is allowed in ranked (fairness). (round 2, answer 1) → decided 2026-11-30 (round 3): allowed in all modes, ranked included
- The paid reroll falls under Roblox's paid random items rules: see the Platform rule (Roblox) bullet in the 2026-11-30 Monetization and cosmetics entry.
- reading: probably every weapon kills with one headshot (the answer "proball" is read as "probably all"). Needs confirming. (round 2, answer 4) → decided 2026-11-30 (round 3)
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Modes and queue
- Parties can queue in ranked team modes and in free-for-all. (round 2, answer 5) → 2026-11-30 (round 4): casual free-for-all is joined in the lobby, not queued
- Open: whether that includes ranked free-for-all, where a party can team up on solo players. (round 2, answer 5) → decided 2026-11-30 (round 3): yes, ranked free-for-all included
- The map vote happens once per match. (round 2, answer 10) → 2026-11-30 (round 4): casual free-for-all has no matches, so how its map is chosen is open (open in [[Core]])
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Ranks
- Players lose ELO/MMR on a loss. (round 2, answer 11)
- Probably 6-7 rank tiers. Names are not decided. (round 2, answer 12) → decided 2026-11-30 (round 3): 7 tiers; names later
- Each mode has its own ELO/MMR. (round 2, answer 13)
- Ranked free-for-all gives ELO/MMR by placement. (round 2, answer 14) → decided 2026-11-30 (round 3): placement is by round wins, then damage dealt
- Clans give a tag and social group, and a clan leaderboard. No clan matches. (round 2, answer 23)
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Monetization and cosmetics
- Skin crates are bought with Robux. (round 2, answer 16)
- Crates contain wraps. (round 2, answer 17)
- Look-changing skins are bought with Robux and also come from the season pass, not from crates. (round 2, answer 18) → decided 2026-11-30 (round 4): account levels also give skins
- Open: which pass track gives skins (free, paid or both). This decides whether skins can be earned without Robux; the [[vision|Vision]] says "Players unlock skins". (round 2, answer 18) → decided 2026-11-30 (round 3): both tracks, but only 1 skin on the free track
- Wraps come from coins and from crates. (round 2, answer 19) → decided 2026-11-30 (round 4): account levels also give wraps
- There are per-weapon wraps, and also universal wraps that work on any weapon. (round 2, answer 20)
- XP levels up an account level. (round 2, answer 21)
- Open: what advances the season pass, and what account levels give. (round 2, answer 21) → decided 2026-11-30 (round 3): XP and matches played advance the pass; account levels give cosmetic looks (which kinds still open) → decided 2026-11-30 (round 4): account levels give skins, wraps, and titles or banners
- The season pass has a free track and a paid Robux track. (round 2, answer 22)
- Open: what coins buy beyond wraps. The designer is unsure whether every weapon should be rollable by everyone, or players buy weapons into their roll pool or better odds, and asked for Claude's view. (round 2, answer 15) → decided 2026-11-30 (round 4): coins buy wraps and rerolls; weapons in your roll pool and better odds are not decided
- Recommended, not decided (Claude's recommendation, pending the designer's OK): every weapon can be rolled by every player. Coins buy cosmetics only: wraps, and anything else cosmetic. Don't sell weapons into your roll pool or better odds, for coins or Robux. Either one would break the [[vision|Vision]]'s "it has to be fair" and make ranked pay-to-win. Buying better odds with Robux would also be a "probability modifier item" under Roblox's paid random items rules: its effect must be explained in numbers before purchase, and the shown odds updated while it is active. (round 2, answer 15) → replaced 2026-11-30 (round 3): the designer wants some pay-to-win (round 3, preamble), so the recommendation is now: coins buy cosmetics, and rerolls only if the designer says coins can buy rerolls; not weapons in your roll pool or better odds; rerolls stay the paid edge (2026-11-30 Monetization and the pass (round 3) entry). What else coins buy is still open, and this recommendation is still pending the designer's OK. → replaced 2026-11-30 (round 4): coins buy wraps and rerolls
- Platform rule (Roblox): anything random bought directly or indirectly with Robux, or with in-game currency bought with Robux, must show every possible outcome with numerical odds summing to 100% before purchase. Re-roll purchases are explicitly covered. Odds-boosting items ("probability modifier items") must explain their effect in numbers before purchase, and the shown odds must update while they are active. For players whose PolicyService `GetPolicyInfoForPlayerAsync` returns `ArePaidRandomItemsRestricted = true`, the game must use one of the policy's options, such as hiding or removing the feature, blocking the purchase, or offering a free earnable path or direct purchase instead. So the Robux skin crates and the paid loadout reroll both need odds shown and restricted players handled. This is Roblox policy, not a design choice. Source: https://create.roblox.com/docs/production/monetization/paid-random-items → decided 2026-11-30 (round 3): restricted players get the reroll and crates hidden; coins and VIP are covered in the round 3 Platform rule bullet
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer), except the coin recommendation (Claude, replaced in round 4) and the platform rule (Roblox policy).

## 2026-11-30 — Look
- reading: the visual style is like the Knife Tools reference screenshots for now, and the designer will add references from other games. Needs confirming: "the examples" could mean those screenshots or the question's options (sci-fi/neon, realistic, stylized). If it means the screenshots, the rule below would become something like "a similar style, built with our own models and assets, never their art or names". (round 2, answer 24) → decided 2026-11-30 (round 3): the Knife Tools map references
- Either way, we build our own models and assets. We take ideas from Knife Tools, never their art, names or exact look. → replaced 2026-11-30 (round 3): a similar style to their maps, built with our own models and assets, never their art or names
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Rounds and matches
- A match is several rounds: first to a set score of round wins. The score is open (open in [[Core]]). (answer 12) → decided 2026-11-30
- Each round has a hard max timer, not a target length. (answer 14)
- The round timer is 2 minutes. (answer 15)
- The health time-out is triggered by the per-round timer (answer 16). Whether a match also has a cap is open (open in [[Core]]). → answered 2026-11-30 as a reading (no cap); needs confirming → decided 2026-11-30 (round 3): no match cap
- A total-health tie at time-out is broken by kills or damage dealt. Which comes first is open (open in [[Core]]). (answer 17) → replaced 2026-11-30: if tied, damage dealt decides; kills are not used
- Free-for-all winner, reading: the last player alive wins; if the round timer runs out, the player who dealt the most damage wins. Needs confirmation (the answer was "last alive with damage dealt"), and a damage tie has no rule yet (open in [[Core]]). (answer 3) → decided 2026-11-30 → replaced 2026-11-30 (round 4): applies to ranked free-for-all only; casual free-for-all is an always-running, drop-in mode rewarded per placement
- Unresolved: the [[vision|Vision]] says "A match should be max 2 to 3 minutes". 2-minute rounds with first-to-N means a match can run longer than that. Not settled yet (open in [[Core]]). → answered 2026-11-30 as a reading (it means per round); needs confirming → decided 2026-11-30 (round 3): no match cap
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Loadouts and weapons
- The weapon pool has knives, guns and other weapon types. Which other types is open (open in [[Core]]). (answer 8) → decided 2026-11-30
- About 10-15 weapons at launch. (answer 9)
- A loadout has several slots. How many, and which types, is open (open in [[Core]]). (answer 10) → decided 2026-11-30 → replaced 2026-11-30 (round 3): a knife slot plus primary, secondary and gadget/utility
- Only headshots can kill in one shot. Whether every weapon's headshot does is open (open in [[Core]]). (answer 11) → answered 2026-11-30 as a reading (probably all); needs confirming → decided 2026-11-30 (round 3): every weapon kills with one headshot
- The loadout re-rolls every round. (answer 13)
- The rolled loadout is revealed just before the fight. (answer 7)
- Still open: how the roll stays fair. The designer is not sure yet (open in [[Core]]). (answer 6) → partly decided 2026-11-30 (each slot is rolled before each round; own or shared roll still open) → decided 2026-11-30 (round 3): each player rolls their own slots, with a guaranteed knife slot
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Modes and queue
- Players queue from lobby pads and from a menu. (answer 1)
- After a match the player picks: back to the lobby or requeue. (answer 2)
- Ranked exists for every mode: 1v1, 2v2, 3v3, 4v4 and free-for-all. (answer 4)
- Parties can queue in all team modes. Ranked team modes and free-for-all are open (open in [[Core]]). (answer 5) → decided 2026-11-30 (whether that includes ranked free-for-all still open) → decided 2026-11-30 (round 3): ranked free-for-all included
- Map vote in all modes, ranked included. How often (once per match or every round) is open (open in [[Core]]). (answer 18) → decided 2026-11-30 → 2026-11-30 (round 4): casual free-for-all is drop-in; its map choice is open in [[Core]]
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Progression and monetization
- Ranks come from ELO/MMR: you gain ELO/MMR per win, and set ELO/MMR thresholds give set ranks. ELO loss, tiers, one ELO or one per mode, and ranked free-for-all gains are open (open in [[Core]]). (answer 19) → decided 2026-11-30 (tier count probably 6-7; names still open) → decided 2026-11-30 (round 3): 7 tiers; names later
- Casual matches pay XP and coins; ranked matches pay XP, coins and ELO. What XP levels up is open (open in [[Core]]). (answer 23) → decided 2026-11-30
- One in-game currency: coins. Robux purchases are separate. What coins buy is open (open in [[Core]]). (answer 21) → partly decided 2026-11-30 (coins buy wraps; the rest is open, Claude's recommendation pending) → decided 2026-11-30 (round 3): coins are also sold for Robux; what else coins buy is still open → decided 2026-11-30 (round 4): coins also buy rerolls, which are expensive
- Skins that change a weapon's look (as opposed to wraps) are bought with Robux. How crates and wraps are obtained is open (open in [[Core]]). The [[vision|Vision]] says players "unlock skins"; whether look-changing skins can also be earned is open (open in [[Core]]). (answer 20) → decided 2026-11-30 (which pass track gives skins still open) → decided 2026-11-30 (round 3): both tracks, but only 1 skin on the free track → decided 2026-11-30 (round 4): account levels also give skins
- Each skin belongs to one weapon and shows when you roll that weapon. (answer 24) → decided 2026-11-30 (round 4): the standard knife isn't rolled, so its skin always shows
- There is a season pass. Free and paid tracks are open (open in [[Core]]). (answer 22) → decided 2026-11-30
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Movement and feel
- "Techie" means movement tech, not a visual look. The visual style is open (open in [[Core]]). (answer 25) → answered 2026-11-30 as a reading; needs confirming → decided 2026-11-30 (round 3): the Knife Tools map references
- Movement includes slide, sprint and vault. The designer's videos may add more. (answer 26)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Scope (what's in and out)
- No trading. (answer 27)
- Clans are in. What clans do is open (open in [[Core]]). (answer 28) → decided 2026-11-30
- No modes beyond the six for now. (answer 29)
- No mode lets players pick a fixed owned weapon. (answer 30)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Project foundations
- Scripts live in `src/` and sync to Studio with Rojo. Studio MCP is for play-testing, inspecting and building only.
- All Luau uses `--!strict`.
- Server is authoritative: it validates every hit (range, line of sight, fire rate, cooldown).
- Weapon stats live in config modules in `src/shared/Weapons`.
- Work on `name/feature` branches; never commit to `main`.
