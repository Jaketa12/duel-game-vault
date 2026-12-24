DRAFT: waiting on teammate's ideas (their first references are sorted: [[Teammate-References-Breakdown]]; Jaketa12's skin notes: [[Skins-Breakdown]], [[Skin-Design-Guide]])
# Core

Source of truth: [[vision|Vision]]. Marks: "(Vision)" its words, "(Decided)" the designer's answers, "Recommendation (pending designer OK)" Claude's picks (none pending now), "reading:" a reading still to confirm, "Suggestion" a reference detail, linked: Knife Tools (KT-, overview: [[Knife-Tools-Breakdown]]), or RIVALS (RV-) and other games' weapon skins (Skin-Refs-) (overview: [[Teammate-References-Breakdown]]). We take their ideas and a similar map style (Knife Tools'), with our own models and assets, never their art or names.

## One-sentence pitch
Randomized duels: you load in with a random loadout that "has to be fair" but also "anticipating and fun", in fast, flashy, smooth fights that need to "feel techie". (Vision) Each player rolls their own loadout around one standard knife, with paid rerolls; "techie" means movement tech. (Decided)

## Core loop
1. Queue from lobby pads or a menu, or just join the always-running casual free-for-all. (Decided)
2. Load in. (Vision) Map vote once per match; casual free-for-all's map changes every 30 minutes. (Decided)
3. The loadout is randomized: fair, "anticipating and fun". (Vision) Each player rolls their own slots: before every team round (and sees the loadout just before the fight), or every minute in casual free-for-all. (Decided) reading: ranked free-for-all too, and not team modes (Q1).
4. Fight to 5 round wins (team modes), for one 5-minute round (ranked free-for-all), or drop in and play (casual free-for-all). (Decided)
5. Rewards: XP and coins, plus ELO/MMR in ranked. (Decided)
6. Unlocks: skins, skin crates, wraps. (Vision)
7. After a match, back to the lobby or requeue. (Decided)

Suggestion: a top banner (mode, timer, cancel) and PLAY turning into CANCEL. [[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Matchmaking-Queue]]
Suggestion: a live fill count on each mode pad, pads ordered by team size along one short runway, and an E-key "Play Now" prompt on each pad. [[RV-Lobby-Runway-Team-Pads]], [[RV-Lobby-1v1-Pads-Daily-Tasks]], [[KT-Lobby-Ranked-Runway-Quests]]

## Modes
From the vision: 1v1, 2v2, 3v3, 4v4, free-for-all and ranked.
- 1v1 to 4v4: the team win rule (Vision), first to 5 round wins (Decided). See Round and match flow.
- Casual free-for-all (Decided): always running in each lobby, never ending; anyone there can join, with no player cap of its own. Placement comes from kills and damage (payout: Q4). The map changes every 30 minutes, not by vote. Everyone's rolled slots reroll every minute. reading: the real limit is the lobby server's Max Players: 200 for every creator, 700 only in an allow-list beta (Q5). Max Players is set per place on the Creator Dashboard and is read-only in scripts. https://devforum.roblox.com/t/experience-join-improvements-server-size-join-queues-and-social-slots-reservations/2294621 ; https://create.roblox.com/docs/reference/engine/classes/Players
- Ranked free-for-all (Decided): one 5-minute round, no rounds. ELO/MMR comes from kills (how: Q6). The whole match votes on the map. reading: 12 players per match (Q7), the every-minute reroll (Q1) and respawns (Q3). The old round rules (last player standing, most damage at time-out, drawn rounds, placement by round wins) are gone.
- Every mode has a ranked version; parties can play all of them, ranked free-for-all included. (Decided) Suggestion: a "+" invite slot by PLAY. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond these six for now. (Decided)
- Suggestion: bigger map variants for 4v4 and free-for-all. [[KT-Blockout-Arena-Cover-Layout]]

## Weapons at launch
- Vision: "a lot". About 10-15 at launch: about 5 primaries, 4 secondaries and 4 gadgets, plus the knife. (Decided)
- Slots: knife, primary, secondary, gadget/utility. Weapon types: knives (the standard knife), guns and gadgets/utility. The knife is one standard knife for everyone: not rolled, not owned, untouched by rerolls; knife skins show on it. (Decided)
- Launch gadgets, for now (Decided): Frag grenade (area damage that chips team total health), Smoke grenade (blocks sightlines; an out against a long gun), Flashbang (a short, flashy blind), Impulse grenade (launches you; fits the movement). Med-stim (a small heal) to test later: it swings the health time-out.
- Rolls and rerolls (Decided):
  - Team modes (casual and ranked): each player rolls their own primary, secondary and gadget/utility before every round, then has 15 seconds to reroll.
  - Free-for-all: everyone's rolled slots reroll for free every minute, wanted or not (ranked: reading, Q1). Paid rerolls here: Q2.
  - Paid rerolls: unlimited in the team-mode roll window, per reroll (a cheap, repeatable developer product), in all modes, ranked included (free-for-all timing: Q2). Coins buy them too, expensively (Q10).
  - VIP (a game pass) gives more rerolls; so far, one extra free reroll a match.
  - A reroll changes every rolled slot, never the knife. Platform rule: see Progression.
- The designer wants some pay-to-win ("in a way all games are like that"), paid rerolls in ranked included. (Decided) The vision says the loadout "has to be fair".
- Only headshots kill in one shot, and every weapon's headshot does ("yes prob all"). (Decided)
- Stats live in config modules; the server validates every hit. [[Decisions]] Feel notes: [[_Feel]].
- Suggestions: a low, near-centre framing with a dot crosshair that shows skins and wraps [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Knife-Viewmodel-4v4-Arena]]; bigger headshot-kill feedback [[KT-Kill-Confirm-Hit-Feedback]]; covered rooms and long sightlines, so no range owns the map [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]].
- Suggestions from RIVALS, whose duels show a four-slot loadout close to ours (two guns, a melee-looking tool, a utility): a bottom-right hotbar in our slot order with the held slot named, a big magazine count and small reserve, a cooldown bar on the gadget slot, and the rolled slots animating on every roll and reroll [[RV-Duel-HUD-Loadout-Hotbar]], [[RV-Wildcat-Wrap-Viewmodel-Warehouse]]; a one-line role tag per weapon on the loadout reveal (RIVALS shows "Standard Primary"; ours in our own words) [[RV-Weapon-Loadout-Customize-Screen]]; a lobby try-out range holding the whole pool, owned by nobody, so a roll never hands you a weapon you've never held [[RV-Lobby-Weapons-Hall-Join-Duel]].

## Round and match flow
From the vision: a match is "max 2 to 3 minutes", and rounds "work how all the other games do": eliminate the whole other team, or have the most total team health when time runs out.

Built for 1v1 on `friend/rounds`: see [[Rounds]].

Decided (team modes):
- First to 5 round wins. Each round: the 15-second roll window, then a hard 2-minute max, which the health time-out uses. With no match cap, the vision's "2 to 3 minutes" is read as the round length.
- Time-out: the highest team total health wins, then damage dealt; kills are not used. Equal on both: drawn round, nobody scores.

Match length: a 5-4 team match is 9 rounds, up to about 18 minutes of fighting plus roll windows, votes and countdowns; ranked free-for-all is 5 minutes plus the vote; casual never ends.

The vision says "A match should be max 2 to 3 minutes"; ranked free-for-all's one round is 5 minutes, longer than that (the designer's call, round 5).

Suggested flow, from the references:
1. Map vote: three cards for about 5 seconds, then the winner for about 1. [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]]
2. Each round: a loadout reveal with a reroll button, then a big 3-2-1 countdown showing our win rule. [[KT-Round-Start-Countdown]]
3. Fight: one top bar (portraits, timer, score), an HP bar and team total health. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
4. A round banner with a one-line recap (who, how fast, what each side rolled), a time-out version, and a kill feed with weapon icons. [[KT-Round-Won-Banner-Kill-Feed]]

Suggestion: a slim top bar of team-colour tiles with big round scores and the timer between them (plus team total health), and no daily tasks on the fight HUD (RIVALS keeps them on screen mid-duel). [[RV-Dockyard-Container-Yard]], [[RV-Duel-HUD-Loadout-Hotbar]]

## Progression and unlocks
From the vision: players unlock skins, grind for ranks, get skin crates and wraps, "all the good stuff".

Decided:
- Ranks come from ELO/MMR (gained on a win, lost on a loss) with set thresholds, one ELO/MMR per ranked mode; ranked free-for-all's comes from kills (Q6).
- 7 tiers, lowest first: Bronze, Silver, Gold, Platinum, Diamond, Master, Apex. Apex is a per-mode leaderboard spot: the top 100 in each mode for now, the top 1,000 once the game is popular (when: Q8).
- Casual pays XP and coins; ranked adds ELO/MMR. Casual free-for-all pays by placement (Q4). XP raises an account level, which gives skins, wraps, and titles or banners.
- Coins, the one in-game currency, are earned in play and sold for Robux; they buy wraps and expensive rerolls. No other paid edge (weapons in your pool, better odds) is decided.
- Skin crates are bought with Robux and contain wraps. Wraps also come from coins, for one weapon or universal.
- Skins change the whole look of one weapon or gadget, its model and shape, and it works the same; wraps change only the finish. So the skin/wrap line is drawn by geometry, and the [[Skin-Design-Guide]]'s earlier 15 texture-only concepts are wraps. (The designer's example, an idea only: in RIVALS, the War Horn gadget has an air horn skin.) A skin shows when you roll its weapon (the knife's, always). Skins come from Robux, the season pass or account levels, not crates.
- The season pass has a free and a paid Robux track, advanced by XP and matches played. Both have skins; the free track one per season, for a weapon we pick.
- Clans give a tag, a social group and a clan leaderboard.
- VIP (a game pass): more XP, more coins and more rerolls (rerolls: Q9; sizes and prices: Q10). Players in restricted countries get no rerolls, so their VIP is cheaper and still gives the extra XP and coins.

Platform rule (Roblox): random items bought with Robux, directly, indirectly or via Robux-bought coins, must show every outcome's odds (summing to 100%) before purchase; odds boosters must state their effect in numbers, and the shown odds must update while they are active. If PolicyService:GetPolicyInfoForPlayerAsync returns ArePaidRandomItemsRestricted = true (per player; Roblox lists no countries), hide the feature, block the purchase, or offer a free earnable path or direct purchase. Restricted players get crates and all rerolls (Robux, coin and VIP) hidden. (Decided) https://create.roblox.com/docs/production/monetization/paid-random-items ; https://create.roblox.com/docs/reference/engine/classes/PolicyService

Implementation note: a pass has one default price, never per player or group (regional discounts follow economic location, not this flag), so a cheaper VIP for restricted players means a second, reroll-free pass that our own shop shows to restricted players (Roblox can't hide a pass by country; a Listed pass also appears outside the game, and what an unlisted pass can do is unconfirmed), with perks set by the pass owned plus the player's current flag, so it doesn't matter who buys which. Describe it accurately; no rule found forbids or explicitly allows this. https://devforum.roblox.com/t/introducing-regional-pricing-for-passes/3621382 ; https://create.roblox.com/docs/production/monetization/passes

Suggestions: daily coin quests and an XP bar showing the next reward [[KT-Lobby-Quests-Currency]]; XP per kill with itemised bonuses, such as headshot or a weak-roll kill [[KT-Kill-Confirm-XP-Popup]]; an ELO leaderboard wall in the lobby [[KT-Lobby-Matchmaking-Queue]]; the killer's skin in the kill feed [[KT-4v4-Team-Bar-HUD]].

Suggestions from the 2026-11-30 references ([[Teammate-References-Breakdown]]):
- Daily tasks paying coins scaled by difficulty, with a jump-to-pads button, a 7-step streak and short timed events. [[RV-Daily-Tasks-Streak-Event]], [[RV-Lobby-1v1-Pads-Daily-Tasks]]
- Long-term goals (RIVALS calls them Contracts; our name TBD) worded by weapon type, slot or map, never one named weapon, so roll luck can't block them (open: Q20). [[RV-Contracts-Weapon-Map-Goals]]
- A pass tooltip stating exactly what the next level needs (XP and matches played). [[RV-Season-Pass-Track]]
- A collection screen to dress every weapon in the pool, never to pick one: set its skin and wrap, preview it side-on and in first person, and see lifetime stats per weapon. [[RV-Weapon-Loadout-Customize-Screen]]
- Themed skin sets across the knife and several weapons, sold as bundles, since a gun or gadget skin shows only when its weapon is rolled (the knife's always shows); colourways of one skin model could cheaply supply account-level skins and the free track's one skin per season. [[RV-Shop-Skin-Bundles]], [[Skin-Refs-Valorant]], [[Skin-Refs-Apex-Legends]]
- Universal wraps as flat colours, with one button to put a wrap on every weapon (Siege's says "Equip to all", ours in our own words). The skin/wrap line itself is now Decided (above). [[Skin-Refs-Apex-Legends]], [[Skin-Refs-Counter-Strike-2]], [[Skin-Refs-Rainbow-Six-Siege]]
- Jaketa12's [[Skin-Design-Guide]] (2026-11-30) has its own skin recommendations, all pending the designer: a five-tier ladder (Common, Rare, Epic, Legendary, Mythic; the names and colours were decided on 2026-12-01) with wraps in the bottom three and skins in the top three, wraps as texture-only, an optional emissive mask for glow, per-weapon effect budgets for mobile, 15 original whole-model skin concepts, its 15 earlier concepts re-filed as wraps, wrap and skin pipelines with a per-weapon skin template, and 21 open questions of its own. Its patterns come from [[Skins-Breakdown]].
- Make knife skins the showpiece: the knife is in every round, and none of the 98 skin images shows a knife. [[Skin-Refs-Call-of-Duty]], [[_Feel]]

Seen in the references but already ruled out by Decided items: what look like extra currencies (RIVALS keys and gold tickets; coins are the one currency), and look-changing skins from random draws (COD Mobile; skins come from Robux, the season pass or account levels, not crates). Not decided: RIVALS-style weapon unlocks (weapons in your roll pool are an undecided paid edge, see above) and per-weapon levels (Q25). [[Teammate-References-Breakdown]]

## Game feel
From the vision: flashy, smooth and fast, and it "needs to feel techie".
- "Techie" means movement tech, not a visual look. (Decided)
- Movement: slide, sprint and vault. (Decided) The designer's videos may add more.
- Visual style: like the Knife Tools map references, with our own models and assets. (Decided) [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Arena-Skyline-Edge]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]], [[KT-Blockout-Arena-Cover-Layout]] References from other games may follow.
- Suggestion: layered kill feedback (hit flash, damage number, "Eliminated" banner, XP lines). [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: compact arenas around one landmark, so players meet in seconds. [[KT-Rooftop-Arena-Central-Tower]]
- Suggestion: the glass-and-chevron lobby runway [[KT-Lobby-Mode-Pads-Teleport]] and rooftop skyline arenas [[KT-Rooftop-Arena-Skyline-Edge]] as layout and mood references.
- reading: RIVALS (2026-11-30) is a layout and idea reference, not a style reference; the Decided style (like the Knife Tools maps) stands unless the designer adds RIVALS to it. [[Teammate-References-Breakdown]]
- Suggestion: catwalks over ground lanes and vaultable routes up to perches, with a counter for every perch (a flank, a broken sightline, cover below), so no rolled weapon owns the map and movement tech pays off; colour-coded cover as callouts. [[RV-Dockyard-Barn-Catwalk-Interior]], [[RV-Dockyard-Rooftop-Sniper-Overlook]], [[RV-Dockyard-Container-Yard]]
- Suggestion: skins that read at viewmodel size: one dominant colour and one focal motif, small placed glow, the weapon kept recognisable (a wrap keeps the base outline; a skin keeps the weapon's size and key cues). [[Skin-Refs-COD-Mobile]], [[Skin-Refs-Destiny-2]], [[_Feel]]
- Suggestion: Auto Sprint and a mobile sprint button, so the Decided sprint is easy to hold through slides and vaults. [[KT-Settings-Controls]]

## What makes us different
- The randomized loadout "makes it different". (Vision) The references are knife-only ([[Knife-Tools-Breakdown]]); here each player rolls their own slots around one standard knife, with no fixed owned weapon. (Decided)
- A "techie" feel (Vision), meaning movement tech. (Decided)
- Suggestion: the roll as a reveal moment before each fight. [[KT-Map-Vote-Result-Reveal]]
- Suggestion: team total health on the HUD, since the time-out uses it. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
- A skins and wraps collection. (Vision) Suggestion: it replaces their Knives tab. [[KT-Lobby-Quests-Currency]]
- RIVALS, a Roblox gun-duel game, already has a four-slot loadout like ours, but its weapon screen shows locked weapons and weapon levels, so its weapons look unlocked rather than rolled. The roll is still what sets us apart. Suggestion: make the roll visible (the reveal, and the hotbar animating). [[RV-Duel-HUD-Loadout-Hotbar]], [[RV-Weapon-Loadout-Customize-Screen]]

## What we're NOT doing
The vision says "I'm not sure what I don't want". These cuts are the designer's answers. (Decided)
- No trading, though their nav bar has it. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond the six for now (their lobby has a Zombies leaderboard).
- No fixed owned-weapon picker in any mode.
- No clan matches, and no look-changing skins in crates.

## Open questions
Answered 2026-11-29 and 2026-11-30 (rounds 1-5, and the designer's skins clarification): see [[Decisions]].

### Free-for-all rolls and respawns
1. Confirm the every-minute reroll covers both free-for-alls, not team modes (which keep the pre-round roll and 15-second window).
2. Paid rerolls in free-for-all: when can players buy one? a) Any time b) In a short window after each minute roll c) Not in free-for-all (this would reverse the decided "paid rerolls in all modes")
3. Do players respawn in ranked free-for-all (reading: yes), and with what loadout? a) Respawn, keeping it until the next minute roll b) Respawn with a fresh roll c) No respawns in ranked

### Casual free-for-all
4. When do placement rewards pay out? a) At each 30-minute map change b) When you leave c) Every few minutes
5. Lobby size: "infinite" isn't possible. Confirm the cap is the lobby server's Max Players (200 for every creator, 700 only in an allow-list beta). How many should a lobby server hold?

### Ranked free-for-all
6. How do kills become ELO? a) Rank players by kills (damage breaks ties), then ELO by placement b) ELO per kill, minus some per death c) Something else
7. Confirm 12 players per match (the answer "6,12").

### Ranks
8. When does the top tier switch from the top 100 to the top 1,000 per mode? a) By hand at a season start b) Automatically once a mode passes a set number of ranked players

### VIP and prices
9. How many free rerolls is VIP's "more rerolls", and how do they work in free-for-all, where everyone rerolls every minute? a) 1 per team round and 1 per free-for-all minute roll b) More (how many, and per what in free-for-all?)
10. Prices (can wait): rerolls in Robux and in coins, both VIP prices (full and restricted), and VIP's extra XP and coins.

Questions 11-25 come from the 2026-11-30 references: [[Teammate-References-Breakdown]].

### Weapons and gadgets
11. Platforms: PC only, or mobile and console too? If mobile or console, do guns get aim assist, and is it on in ranked? [[KT-Settings-Controls]]
12. Ammo: does each gun have a magazine with limited reserve ammo and reloads, or unlimited reserve? [[RV-Duel-HUD-Loadout-Hotbar]] → 2026-12-02: the sniper has a 5-round magazine, unlimited reserve and a 2.5 s reload that starts by itself when empty ([[Sniper-Plan]] Q5, Jaketa12). Other guns are still open.
13. Gadgets: a) single use per round in team modes, and per life or per minute roll in free-for-all b) a cooldown shown on the slot in every mode c) something else? [[RV-Duel-HUD-Loadout-Hotbar]]
14. Can the standard knife be thrown? [[KT-Settings-Controls]] → decided 2026-12-01: no, not at launch ([[Decisions]])

### Cosmetics
15. Beyond skins, wraps, titles and banners, do we want any of these: charms (a small item on the weapon), finishers (a kill effect), stickers, arm or glove cosmetics, or tracers that match a skin? [[RV-Weapon-Loadout-Customize-Screen]], [[Skin-Refs-Call-of-Duty]], [[Skin-Refs-Counter-Strike-2]]
16. Is a colourway (same model, new colours) a skin or a wrap? A paint-only look on the base model is a wrap, since skins change the whole model and wraps only the finish (Decided). reading: a colourway of a skin keeps the skin's model, so it stays a skin and can't be in crates; but a finish-only recolour of a skin could just as well be read as a wrap on a skin, which matters for crates. Open: which reading holds, how a skin's colourways are sold (the [[Skin-Design-Guide]] asks how colour variants are sold, its Q12), and whether skins take wraps at all (its Q6). [[Skin-Refs-Valorant]], [[Skin-Refs-Apex-Legends]]
17. Do wraps (universal ones especially) cover the four gadgets, and the magazine and other moving parts? (Gadget skins fit the decided definition, and a skin's model includes its magazine.) See the [[Skin-Design-Guide]]'s Q11. [[RV-Shop-Skin-Bundles]], [[Skin-Refs-Rainbow-Six-Siege]]
18. When a crate gives a wrap the player already owns: a) bank it to redeem for a future weapon's wrap (needs weapons added after launch, not decided) b) convert it to coins c) duplicates can't drop. The odds are shown before purchase either way (platform rule). [[RV-Backpack-Duplicate-Cosmetics]]
19. How far may skins stray from our Knife Tools-like style toward toy, comic or pastel looks, and how much glow or effect may they show in first person before they hide the target or the crosshair? Should heavy effects show only in menus and the loadout reveal? [[Skin-Refs-Valorant]], [[Skin-Refs-COD-Mobile]]

### Progression and lobby
20. Long-term goals (RIVALS calls them Contracts): a) by weapon type, slot or map b) by one named weapon, which depends on roll luck c) none. [[RV-Contracts-Weapon-Map-Goals]]
21. Casual free-for-all never ends, so how does it count toward the pass's "matches played"? a) Time played b) XP only c) Something else. [[RV-Season-Pass-Track]]
22. Ranked in the lobby: a) a ranked pad per mode b) one ranked lane with a mode pick c) the menu only (this would narrow the decided "queue from lobby pads or a menu" for ranked). And does ranked unlock at an account level? [[KT-Lobby-Ranked-Runway-Quests]], [[RV-Lobby-Runway-Team-Pads]]
23. Lobby extras: a join or watch button for friends' live duels, and a promo-code board? (Roblox's rules on rewarding likes are unchecked.) [[RV-Lobby-Weapons-Hall-Join-Duel]]
24. Free random rewards, like a streak prize wheel or contract boxes: yes or no? Anything random bought with Robux, directly or indirectly, or with coins (which are sold for Robux) must show every outcome's odds before purchase, and restricted players need one of the rule's options: hide it, block the purchase, or offer a free earnable path or direct purchase (Decided platform rule; crates and rerolls are hidden). [[RV-Daily-Tasks-Streak-Event]]
25. Do weapons get their own levels or mastery (RIVALS levels each weapon, with key purchases)? Decided so far: XP raises an account level. Related and still open: whether players can buy weapons into their roll pool ("No other paid edge" under Progression). [[RV-Weapon-Loadout-Customize-Screen]]
