# Decisions for Jake, 2026-12-19

**29 decisions** that are Jaketa12's and block something today: 11 hold up the launch, 14 unblock code Claude can build, and 4 are the rest. Tick each one, then record the answers in [[Decisions]].
**Most important:** 1 (the name and logo: no experience page without them), 2 (what the first release holds) and 3 (VIP and the pass on sale at launch: cafinnell needs time to make the 4 products).
Written by Claude (Jaketa12) against main 27cdde5. Anything already in [[Decisions]] is left out. cafinnell's calls are in one line at the end.

## Launch blockers
The release checklist ([[Launch-Test-Plan]] Part 2) waits on these.

- [ ] **1. Q: What is the game called, and what is its logo?** ([[Launch-Test-Plan]] Part 3 Q5; [[UI-Plan]] → Game name and logo)
  - Options: a) Randomized Duels, the place's name today b) DUEL//GAME, the working title c) a new name.
  - Recommended: no recommendation; the vault has none. The old game's logo can't be used ([[Decisions]] 2026-12-08).
  - Unblocks: the experience page, icon and thumbnails (your art, cafinnell sets them up, checklist step 7); a loading screen and `Theme.GameName`, which says "UNKNOWN" today (Claude).

- [ ] **2. Q: Does the first release go out with Relay as the only arena and match servers off?** ([[Launch-Test-Plan]] Part 3 Q2)
  - Options: a) yes, ship it; more maps and match servers come in updates b) wait for more duel maps c) wait until match servers pass S1-S4.
  - Recommended: a). Relay is the only finished arena: Hoistline and Lightwell are greybox nobody has walked yet ([PR 178](https://github.com/Jaketa12/duel-game/pull/178)). Checklist step 10 already turns match servers on in a later release. About 10 maps stays the goal.
  - Unblocks: the release's scope, and what cafinnell syncs and publishes (decide with cafinnell for the maps).

- [ ] **3. Q: Do VIP and the season pass go on sale at launch?** ([[Launch-Test-Plan]] Part 3 Q4)
  - Options: a) both b) the pass only c) neither: their cards say NOT ON SALE.
  - Recommended: a). The code is merged and was played in sap-test (VIP [PR 148](https://github.com/Jaketa12/duel-game/pull/148), pass [PR 152](https://github.com/Jaketa12/duel-game/pull/152)), and the prices are decided (499, 399, 249, 149). Only the 4 ids are missing.
  - Unblocks: cafinnell makes `SeasonPass1` and the three passes (step 4); Claude pastes the ids and moves the pass `Start` to the publish day (step 2); test P4.

- [ ] **4. Q: Is the movement anti-cheat (`ENFORCE`) on at launch?** ([[Launch-Test-Plan]] Part 3 Q3; [[Roadmap]] → Biggest blockers 7)
  - Options: a) off, as now: nobody is put back or kicked b) on, but only if test A1 passes at real ping first.
  - Recommended: b) if A1 passes before the release, otherwise a). It went off because honest players were put back ([PR 133](https://github.com/Jaketa12/duel-game/pull/133)), and while it's off the monitor logs no put-backs either (`Monitor/Flags`), so there's nothing to judge it by.
  - Unblocks: the `MovementGuard` line in release step 2; test A1 (cafinnell); acting on repeat offenders.

- [ ] **5. Q: Are private servers on at launch, and at what price?** ([[Launch-Test-Plan]] Part 3 Q7; [[Economy]] Q16)
  - Options: a) on, free b) on, for a price c) off.
  - Recommended: on; no recommendation on the price, the vault has no number. The code already handles them: no ranked, and no coins, XP or Elo there (`MatchRewards.paysHere`).
  - Unblocks: the Creator Dashboard setting (cafinnell, step 7); test S4.

- [ ] **6. Q: Who reads the Soft Sky Studio owner's Roblox messages for erasure requests, and do we also set up Roblox's RTBF templates?** ([[Launch-Test-Plan]] Part 3 Q6; [[Decisions]] 2026-12-07; with cafinnell)
  - Options: a) Jaketa12 b) cafinnell; and templates yes or no.
  - Recommended: who: no recommendation. Templates: no, use the script. The templates would cover only `PlayerData` and `PlayerData_Studio`; `Data/Erasure` also clears the leaderboards and anti-cheat records ([[Erasure-Runbook]]).
  - Unblocks: checklist step 7. Each request has a 30-day deadline.

- [ ] **7. Q: Do the sound plan's six smaller picks stand: one shared kill and headshot sound (Q1), volumes 80/60/100 (Q3), lobby music while queuing (Q4), no menu loop yet (Q5), others hear your movement (Q6), the knife headshot ding only (Q8)?** ([[Sound-Plan]] Q1, Q3-Q6, Q8)
  - Options: a) all six b) change some (say which).
  - Recommended: a). Q1, Q4 and Q6 are built that way already (one shared hit set in `Weapons/Guns`, [PR 74](https://github.com/Jaketa12/duel-game/pull/74), [PR 73](https://github.com/Jaketa12/duel-game/pull/73)); the rest are the plan's picks, to tune after a listen.
  - Unblocks: test W8 (you, Studio solo), which the checklist waits on.

- [ ] **8. Q: How gory may hits sound?** ([[Sound-Plan]] Q2)
  - Options: a) dry, no blood b) some wet stabs allowed.
  - Recommended: a): it keeps the tone light and the maturity questionnaire's answers simple (checklist step 7).
  - Unblocks: swapping being hurt off the engine's `ouch.ogg`, and the knife's hit layer (Claude); test W8.

- [ ] **9. Q: If the sniper's stand-in shot, bolt and scope sounds don't sound like a bolt rifle, what do we use?** ([[Sound-Plan]] Q7)
  - Options: a) make or buy our own and upload them to the group b) player uploads with no stated origin c) keep the stand-ins.
  - Recommended: a): the plan keeps to licensed sounds so nothing gets taken down ([[Sound-Plan]] → Decisions).
  - Unblocks: test W8; the gun sound rows in [[Roadmap]] → Sounds (you listen, cafinnell uploads, Claude wires).

- [ ] **10. Q: Fix the small-phone text, or accept it?** ([[Launch-Test-Plan]] PH5)
  - Options: a) fix the match history text (about 7 px at 667×375), and check the "PLATINUM III" rank chip on a phone b) accept both.
  - Recommended: a) for the history text: [[UI-Plan]] rule 2 makes 20 px at 1080p the smallest. The chip: look on a phone first.
  - Unblocks: test PH5; a small fix in the profile's recent matches ([PR 154](https://github.com/Jaketa12/duel-game/pull/154); Claude).

- [ ] **11. Q: Once match servers are on, do we accept their two known gaps or fix them?** ([[Launch-Test-Plan]] S5)
  - Options: a) accept both: the rank-up window doesn't show after a match server ([PR 153](https://github.com/Jaketa12/duel-game/pull/153)), and a console player with cross-play off can't meet one with it on b) fix the rank-up window only c) fix both.
  - Recommended: no recommendation. Neither matters while match servers are off (decision 2).
  - Unblocks: test S5, which the checklist lists; turning match servers on later.

## Unblocks code Claude can build

- [ ] **12. Q: How should rounded reroll odds read, and where does Roblox's rounding note go?** ([[Roadmap]] → Robux products, "Add Roblox's rounding note")
  - Options: a) 33.333%, with the note under the odds b) 33.3%, with the note c) as now.
  - Recommended: a), as [[Economy]] → Rerolls says. Today the roll window shows 33.3% with no note (`RoundHud`), and tokens are paid, so Roblox's paid random items rule wants the note. Best done before launch.
  - Unblocks: a one-file change in the roll window (Claude).

- [ ] **13. Q: Keep Season 1's pass as Claude built it?** ([[Economy]] Q18)
  - Options: a) yes b) change the tiers, rewards or 8 weeks (say which).
  - Recommended: a): it follows Economy's table (50 tiers of 1,500 XP, the free Epic skin at tier 20, the paid Legendary at 40), and each match adds 50 pass XP, so "matches played" counts (Decided, round 3). Coins stand in for titles and banners until decision 24.
  - Unblocks: clears "Claude's picks, Jake can veto" in `Shop/SeasonPass`; selling the pass (decision 3).

- [ ] **14. Q: Does VIP's +25% XP count toward the season pass?** ([[Economy]] Q34)
  - Options: a) yes, as main does today (`PlayerData.addXp` feeds the pass) b) no, the pass counts XP before the bonus.
  - Recommended: b): otherwise VIP is a paid way to catch up on a 499 pass, and daily tasks already count XP before VIP (`MatchRewards`).
  - Unblocks: a small server change (Claude), before VIP and the pass go on sale.

- [ ] **15. Q: Merge PR 185 as built: a SKINS row (the Shop has no tabs), and a duplicate skin receipt paying the skin crate's duplicate coins?** ([PR 185](https://github.com/Jaketa12/duel-game/pull/185) → For Jaketa12)
  - Options: a) yes b) yes, with another duplicate rule (say which) c) hold it.
  - Recommended: a): the server already refuses the prompt for a skin you own, so a duplicate needs two quick buys or a crate landing first, and it pays what the crate pays (Epic 800, Legendary 1,600, Mythic 2,800).
  - Unblocks: 18 skins on sale for Robux; cafinnell makes the 18 products (keys in the PR).

- [ ] **16. Q: Keep PR 186's analytics events and funnel as Claude picked them?** ([PR 186](https://github.com/Jaketa12/duel-game/pull/186); [[Roadmap]] → Add analytics)
  - Options: a) keep all b) cut some events or funnel steps (say which).
  - Recommended: a): about 25 of Roblox's 100 SKUs (with the names from [PR 215](https://github.com/Jaketa12/duel-game/pull/215)), each logged after the balance change so it can't touch coins, and it only shows in the published game, so it needs to be in the release to have launch-day numbers.
  - Unblocks: merging PR 186; the Dashboard's Economy and Funnels pages. A shop funnel comes after.

- [ ] **17. Q: Do players see how many rerolls each one used?** ([[Economy]] Q15; [[UI-Plan]] → Opponent during the roll window)
  - Options: a) each player's total at round end, free, VIP and paid together, with no source b) also live on the opponent's side of the roll window c) neither.
  - Recommended: a): it shows how much rerolling shaped a round without telling the lobby who spent Robux (Economy Q15).
  - Unblocks: the round-end banner's counts and the roll window's opponent status ([[Roadmap]] → UI screens; Claude).

- [ ] **18. Q: What do account levels give besides 100 coins?** ([[Economy]] Q19)
  - Options: a) Economy's milestones: wraps at levels 3, 15, 25, 40 and 60, skins at 10, 30, 50, 75 and 100, titles and banners between b) coins only, as now c) a shorter list.
  - Recommended: a): the XP curve is already Q19's (`Config/Data`), and the wraps and skins it names exist now (58 wraps, 20 skins). Only the title and banner levels wait on decision 24.
  - Unblocks: level rewards and a "next reward" line in the lobby (Claude).

- [ ] **19. Q: Can a Robux pack or bundle include wraps?** ([[Economy]] Q6)
  - Options: a) yes, shown at their coin price, with any "% off" counted over the Robux-priced parts only b) no, packs hold skins and coins only.
  - Recommended: a): wraps can already be had for Robux through coins, so it adds no edge, and showing the coin price keeps the discount honest.
  - Unblocks: Economy's starter pack (199 Robux, once per account, Decided): an Epic knife skin, a Common wrap and 1,000 coins, all in the game now. Claude builds it; cafinnell makes its product.

- [ ] **20. Q: Do timed offers and bundles follow Economy's honest-offer rules?** ([[Economy]] Q38; [[Skin-Design-Guide]] Q18)
  - Options: a) yes: no pop-up (the Shop's dot instead), 7 days or more, every item also sold alone, "View Item" wording b) Figma's version: a pop-up once a session and a 23-hour timer.
  - Recommended: a): Roblox's guidance calls very short discounts and urgent messages to minors unfair ([[Economy]] → Roblox rules).
  - Unblocks: real bundles and the Figma 14 offer (the three themed sets' lead skins, Hot Section, Needle Drop and Collect Call, are in the game); a Shop dot that lights only for something new (Claude).

- [ ] **21. Q: OK Economy's Apex and decay rules?** ([[Economy]] Q27, Q28)
  - Options: a) yes: Apex is the top 100 in a mode and Master or above; Master and up lose 25 a day after 14 days without a ranked match (never below 2,200), and Apex needs a match in the last 7 days b) Apex is the top 100 only, no decay c) other numbers.
  - Recommended: a): with few ranked players at launch, a plain top 100 could hold Silvers, and decay keeps the board live without touching casual players.
  - Unblocks: the Apex rank, a 100-row board (25 today) and decay (Claude).

- [ ] **22. Q: How do ranked seasons reset, and what do they give?** ([[Economy]] Q29)
  - Options: a) Economy's: seasons match the pass (8 weeks), ratings move halfway to 1,000, the next 3 matches at K 64; rewards are rank banners and titles, by the highest rank reached that season, plus an Epic wrap for Master and Apex b) no reset c) a full reset.
  - Recommended: a): a soft reset keeps the climb fresh without wiping it, and the rewards are looks only. Season 1 lasts 56 days, so the reset is needed by its end.
  - Unblocks: the reset (Claude, code only). Its rewards wait on decision 24 and banner art.

- [ ] **23. Q: Do ranked leavers wait before queuing ranked again, and do repeated forfeit wins stop paying Elo?** ([[Economy]] Q30)
  - Options: a) Economy's: 5, 15, then 60 minutes for leaves within 24 hours; a third forfeit win over the same player in 24 hours pays no Elo b) no cooldown c) other numbers.
  - Recommended: a): in 1v1 a leave costs exactly a loss, so rage-quitting is free and faster than playing it out, and an alt that always leaves could pump its main.
  - Unblocks: leaver cooldowns and the forfeit-farming rule (Claude, in cafinnell's `RankedService`).

- [ ] **24. Q: Do titles and banners exist, sold for coins (titles 300, banners 500)?** ([[Economy]] Q39)
  - Options: a) both b) titles only for now c) neither.
  - Recommended: a), as Economy says: a non-random coin sink, and the pass, levels and ranked seasons all hand them out. What a banner is isn't in the vault yet: say what it looks like and where it shows.
  - Unblocks: titles (text only, Claude can build now); banners need your art; the title and banner rewards in decisions 13, 18 and 22.

- [ ] **25. Q: Does the kill feed show the killer's skin or wrap?** ([[Skin-Design-Guide]] Q7; [[Roadmap]] → Stale vault notes, "Kill feed colours")
  - Options: a) the base weapon's silhouette in the skin's or wrap's colours (the guide's rule 5) b) white, as [[UI-Plan]] rule 1 keeps the fight HUD c) the weapon's name only, as now.
  - Recommended: no recommendation: the two vault rules disagree.
  - Unblocks: [[Roadmap]] → UI screens, "Show the killer's skin or wrap in the kill feed" (Claude).

## The rest

- [ ] **26. Q: Does free-for-all come after launch, or get designed now?** ([[Core]] Q1-Q7; [[Roadmap]] → Biggest blockers 4)
  - Options: a) after launch: the FFA pad stays closed b) design it now: respawns, arena spot, HUD and pay (Economy Q13, Q17, Q26, Q37).
  - Recommended: a): no free-for-all map exists, and it needs room for about 12 in ranked and a rotation pool in casual ([[Roadmap]] → Maps).
  - Unblocks: a clear answer for every free-for-all row (Claude, cafinnell's maps).

- [ ] **27. Q: What are the duel maps' themes and names?** ([[Roadmap]] → Maps, "Decide the launch map list"; with cafinnell)
  - Options: a) you set them b) cafinnell's Claude proposes a list and you pick.
  - Recommended: no recommendation; the vault has none.
  - Unblocks: duel maps past Relay, Hoistline and Lightwell, then team maps (cafinnell, then OpenCode's art).

- [ ] **28. Q: Besides skins, wraps, titles and banners, which cosmetic slots launch (kill effects, charms, finishers, stickers)?** ([[Core]] Q15)
  - Options: a) none at launch b) kill effects (Figma's pass shows two) c) others (say which).
  - Recommended: a): Season 1 and the 20 launch skins are built without them, and Economy keeps kill effects off the pass until this is settled.
  - Unblocks: Season 2's rewards and skin effect work (you, then OpenCode, then Claude).

- [ ] **29. Q: Add an "Equip to all" button now that every wrap fits every item?** ([[Economy]] Q35; [[Decisions]] 2026-12-12)
  - Options: a) yes, in the Loadout b) no: each item is picked on its own, as now.
  - Recommended: a): Q35's pick includes it, and with 14 items one tap saves 13.
  - Unblocks: one Loadout button (Claude, cloned from an existing button in your UI).

**Not listed** (they block only small or later rows): pause and Settings mid-match, an idle rule, party size and requeue (Economy Q36, Q37), clans, the Elo window for pairing, when Apex goes to the top 1,000 (Core Q8), colourways (Core Q16), contracts and weapon mastery (Core Q20, Q25), inspect animations (Skin-Design-Guide Q17), ambience, whether others hear reloads, near-miss whizz, a spread crosshair and damage direction (UI-Plan rule 6), the "Eliminated" text, role tags in the roll, and the six [[Rounds]] readings to OK.

**cafinnell's:** who publishes, staging and version numbers (Part 3 Q1); maps through Rojo and keeping PrototypeMap; [[Relay]] Open 2-9 (its spot in Randomized Duels, the dock, zoom, handedness, impulse heights); an impulse launch reaching 19-tall tops ([PR 178](https://github.com/Jaketa12/duel-game/pull/178)); the C-tap low hitbox and `Slide.MinEntrySpeed` 21; movement feel tuning; drafts 166-168 and 177, ready or closed; a dummy near the sniper booths; Max Players and the maturity questionnaire.

Tags: #decisions #launch
Related: [[Launch-Test-Plan]], [[Roadmap]], [[Economy]], [[Sound-Plan]], [[UI-Plan]], [[Tasks]], [[Decisions]]
