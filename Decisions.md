# Decisions

Log decisions that would be costly to reverse. Newest on top.
Format: `## YYYY-MM-DD — Decision` then why, and who decided.
"(answer n)" = round 1 (Core.md at commit dd298b8); "(round 2, answer n)" = round 2 (Core.md at commit c6dda2e); "(round 3, answer n)" = round 3 (Core.md at commit bac469e), and "(round 3, preamble)" is the statement the designer wrote before those answers; "(round 4, answer n)" = round 4 (Core.md at commit 9807762); "(round 5, answer n)" = round 5 (Core.md at commit 02c3e1b), and "(round 5, preamble)" is the statement about free-for-all the designer wrote before those answers. Open questions live in [[Core]] and aren't numbered here. "→ decided 2026-11-30" on a 2026-11-29 item means a round 2 answer settled it; "→ decided 2026-11-30 (round 3)" or "→ replaced 2026-11-30 (round 3): <new rule>" on an earlier item means a round 3 answer settled or replaced it, and the same markers with "(round 4)" or "(round 5)" mean a round 4 or round 5 answer did. "→ recommended 2026-11-30 (round 4)" points to a Claude recommendation that was pending the designer's OK; round 5 decided or replaced all of them. A bare "→ 2026-11-30 (round 4):" or "→ 2026-11-30 (round 5):" notes what that round's answer means for an item without settling or replacing it. "reading:" marks a reading of an answer that still needs the designer's confirmation. "→ decided 2026-11-30 (skins clarification)" means the designer's 2026-11-30 clarification of what a skin is settled the item.

## 2026-12-27 — Small maps: three different kinds of middle (Jaketa12; which map gets which is Claude's pick, Jake can veto)
- **Why:** "we need some smaller maps like arena in rivals", then, after pictures of three maps with an open middle: "some shouldn't be super open in middle too".
- **Deep End** stays open (low cover, you see across). **Skatepark** gets one big centrepiece you fight round and through. **Fossil Hall** gets a busy middle: a few large full-height pieces with clean ways between them. Never many small objects, never corridors. The numbers are in `assets/maps/SMALL_MAPS.md` (jake/small-maps).

## 2026-12-27 — A shop people want to buy from: cheap rerolls, a starter pack, weekly sets, lower prices (Jaketa12; the numbers without a quote are Claude's picks, Jake can veto; in force since [PR 455](https://github.com/Jaketa12/duel-game/pull/455) was merged)
- **Why:** "make everything like people want to buy … make the reroll 3 Robux, so it's an impulse purchase, and then make a lucky reroll that's like 19 or 10 … a higher chance of getting the rare things that you have selected". Then: "the prices need to be lower just a little bit".
- **Rerolls:** 3 Robux, right in the roll window, one press and Roblox's own window. **Lucky reroll:** 10 Robux, brings the starred weapon 75% of the time, never in ranked. Rerolls you own already still take two presses.
- **Starter pack:** 75 Robux once per player: knife skin, winner animation, 6,000 coins. Opens by itself once, after the first finished match. **Sets:** one a week, Monday 00:00 UTC, at 55 to 65% of its parts.
- **Prices:** about a fifth lower everywhere, coin packs too, so the coin economy stays the same. The Time Machine stays the dearest item: 1,499 (was planned at 4,999). The table is in [[Economy]].
- **The odds are off the roll screen:** "There's too much on the screen, bro". They open with a small DETAILS. It stays there and not only in the Shop, because Roblox wants a button with a word on it in sight before anyone pays for something random (https://create.roblox.com/docs/production/monetization/paid-random-items).
- **Value tags:** "you're not lying". "10x value" and "Save N" are worked out from the live prices of the parts, rounded down, and every part is really sold at that price. No tag while a price isn't known.
- **Never:** a fake timer or discount, a pop-up in a fight, something random in a bundle, words that push. Many players are children.

## 2026-12-26 — Hit feedback, scoreboard, goals and closer 1v1s (merged on Jaketa12's yes; the numbers are Claude's picks, Jake can veto)
- **Why:** "are you able to play other popular roblox gun games and see what ours is missing", then "analyze everything and make sure ours is better". In force since [PR 452](https://github.com/Jaketa12/duel-game/pull/452).
- **The hit marker is back**, with a switch in Settings, on by default. It was taken out in [PR 110](https://github.com/Jaketa12/duel-game/pull/110) (2026-12-11). Red on a kill.
- **The crosshair opens to the real spread** (a switch too), and shots leave marks and shells. No damage, spread or fire rate changed.
- **Assists** need 40 damage or more and pay nothing. **Both sides' whole hands show in the countdown**, in ranked too.
- **Coins:** six first steps at 200 each, once per account, old accounts too; first win of the day 150. Kills per weapon are counted but pay nothing.
- **Win streaks** count only against real players and show from 3.
- **Ranked 1v1** (`Config/Rounds` → `Pairing`): at most 100 rating points apart, 25 more each second, anyone after 40 s. **Casual 1v1:** players under level 10 and the others stay apart for the first 6 s, less than the 10 s after which a bot comes.
- **Not decided, asked:** exotic of the day, rounds that start sooner, steadier automatics, an edge on enemies you can see.

## 2026-12-25 — The anti-cheat is on, and every match gets its own server (Jaketa12; the numbers are Claude's picks, Jake can veto)
- **Why:** "fully lock down on the anticheat, make it smooth and not inferfeering. make seperate match servers too".
- **Replaces** the guard being "off until the game is done" (2026-12-14). It was off because it pulled normal players back. In force since [PR 449](https://github.com/Jaketa12/duel-game/pull/449) was merged on 2026-12-26.
- **When in doubt, the player is honest.** Up to 30 studs/s is never caught (sprint is 26), and neither is floating under 4 studs. A bad connection is forgiven up to a limit.
- **Kick:** ten counted put-backs in 60 seconds, never in the middle of a match.
- **Emotes stop for fighters in a match**, because they move the hitbox.
- **Match servers** ([PR 450](https://github.com/Jaketa12/duel-game/pull/450)): a missing player is replaced by a bot after 25 s in casual, and a ranked match is called off after 45 s. Tutorial and bot-only matches stay in the lobby while its arena is free. Ranked never rematches on the same server, so two friends can't trade wins.
- **Off switches:** `Guard.Mode` for the anti-cheat (needs a publish), the config key `MatchServers` for match servers (doesn't).

## 2026-12-25 — Buy guns, pick your rotation (Jaketa12; the numbers are Claude's picks, Jake can veto)
- **Why:** "you have to buy some of the guns, like you can't start with every gun", but if every gun you own can come, "people are gonna buy every gun and it's honestly worse because then it's like more random". So "choose like 5 primaries and 5 secondaries that it randomizes".
- **What:** everyone starts with the 13 normal weapons. The 11 exotics that came to everyone (2026-12-24) are bought with coins: primary 3,000, secondary 2,000, gadget 1,500. The three Robux ones stay Robux only. You pick 3 to 5 of each slot, gadgets too, and rolls and rerolls deal only from those. A bought gun joins by itself while there's room. Ranked uses the rotation without the Robux guns.
- **The two owners own every gun**, the Robux ones too, without paying. Counted by the server, not saved.
- **Fair rolls stay:** hands are as even as that rotation can make them. Bots roll as before.
- **No weapon that could only come in a hand over 10 stars:** such a rotation is refused, and the menu says what to change. About 1 rotation in 1,500.
- **Restricted players:** someone Roblox doesn't allow paid random items can't get an exotic they don't own yet, as with the coin crate.
- **What it costs in play:** a 5-0 casual win paid 137 coins in the test, so a primary is about 22 wins before daily rewards and tasks.

## 2026-12-25 — Ammo stays unlimited, with a counter (Jaketa12)
- "You need to add like an ammo number". It shows the rounds left in the magazine and ∞ for the rest. Asked whether guns should have limited ammo: "Keep it unlimited" (as Sniper-Plan Q5).

## 2026-12-25 — The pass, recoil, launches and spectating (Jaketa12; the numbers are Claude's picks, Jake can veto)
- **Season pass:** "it's like too long … I'm not even tier 1 yet, and I've played like 3 full matches". 500 XP a tier (was 1,500) and 300 pass XP for a full match (was 50; fewer rounds give a share): about a tier a match, also against bots. XP already earned counts.
- **Recoil:** "have a little bit of recoil … a little bit of bounce". Only the picture; the aim doesn't move.
- **Impulse and Whoopee Cushion:** the impulse "barely launches you, and it's hard to aim"; the cushion "needs to launch you way higher". Impulse about 30 studs from under your feet, thrown nearly straight; cushion about 40.
- **Spectating** shows the watched player's HP, and the hits they land and take.
- **Mouse and ADS sensitivity** work on the bindings of Roblox's own camera now: `MouseDeltaSensitivity` (2026-12-07) no longer reaches it.

## 2026-12-24 — Gadgets: hold to see the throw, let go to throw (Jaketa12; the numbers and buttons are Claude's picks, Jake can veto)
- **Why:** a gadget "just kind of like drops out of your hand". "It needs to be like a clean, smooth, nice throw. You can see the trajectory of it."
- **What:** farther, with a gravity of its own; a tap throws at once, holding shows the line. This replaces quick-throw only (Gadgets Q2, 2026-12-09) and D-pad down on controller (Sniper-Plan Q16): it's R1 now.
- **The server moves the ball itself** along the path the line shows. No physics part any more. Every check on a throw stays as it was. Numbers: [[Gadgets-Plan]].

## 2026-12-24 — Exotic guns, fair rolls, winner animations, cartoony look (Jaketa12)
- **Look:** gun models are redone "cleaner", "not like too high tech", "a little bit cartoony-ish". Maps go "a little more cartoony-ish"; the vision and layouts stay ("still like this is really good").
- **Scope:** steady while you aim, the gun's physical scope never shows, "I need to fully be in the scope".
- **Exotic guns:** "a ton of guns", so people "want to see the exotic things you're going to get". The Time Machine gun "is going to cost so much Robux"; if you land on it in the roll and shoot someone with it, "the entire map either turns into the future or the past". Also named: a beach ball launcher and a tennis racket.
- **This changes "no roll-pool weapons for money"** (Economy Q1 a, 2026-12-08): an exotic can be bought. Buying it puts it in your roll; it is not stronger than the rest ("make sure that guns are even and balanced").
- **Fair rolls:** "There can't be any trash guns. If you get a trash primary, you need to get a broken secondary. If you get a trash primary and secondary, you need to get a broken gadget." This replaces "all equally likely" for each slot on its own (Roll-Plan).
- **Winner animations:** the winner does a big animation on the end screen (a run through the map, a slide under a wall, a pose, a 360 no-scope). "A ton" of them, bought in the shop.

## 2026-12-24 — The menus get redrawn, cleaner (Jaketa12)
Jaketa12: "lock in on the UI? Like the menu UI? I feel like it's good, but it's not clean enough ... It needs to be more smooth, appealing, and just look like a high quality game. Like look at my references and also use your brain."
- **Rule:** code may now redraw the menus. This replaces "changes nothing visual" and "it doesn't redraw them" in the 2026-12-08 entry "real ScreenGuis". That entry's "no AI-made art" still holds: only our own icons and pictures, 3D weapons, text and shapes.
- **Kept:** where things are in each menu, so it's still recognisably Jaketa12's UI (Claude's reading of "it's good").
- Decided by: Jaketa12 (recorded by Claude in Jaketa12's session)

## 2026-12-23 — Big, open maps made in Blender, built by both Claudes (Jaketa12)
- **Why:** the six small maps are "way too enclosed", "would all be like shotgun carried", with too many objects in the middle, and Cistern is too bright. "I need like big maps", "make them all in Blender".
- **What:** new layouts about 200 x 300 studs, every visible object a Blender model with our own textures. Harbor replaces Cistern (Claude's pick, Jake can veto). The small versions ([414](https://github.com/Jaketa12/duel-game/pull/414), [415](https://github.com/Jaketa12/duel-game/pull/415), [417](https://github.com/Jaketa12/duel-game/pull/417) to [420](https://github.com/Jaketa12/duel-game/pull/420)) are not merged. The numbers are in `assets/maps/BIG_MAPS.md` (branch jake/big-maps) and are Claude's picks.
- **Who:** Jaketa12's Claude: Harbor, Quarry, Depot, Relay. cafinnell's Claude: Frostline, NightMarket, Conservatory, Airfield.

## 2026-12-23 — One free reroll a match, easier coins, a neutral color scheme, a random map each match (Jaketa12; the numbers and palette are Claude's picks, Jake can veto)
- **Free reroll:** "You should only get a free reroll once per like entire game, not round." One per match in every mode, replacing one per round (2026-12-06). VIP's extra one is also one per match: that part is Claude's reading, not Jaketa12's words ([410](https://github.com/Jaketa12/duel-game/pull/410)).
- **Coins:** "it's impossible to like get coins". Match pay: finish 50, round 10, kill 5, win 150. A match with bots pays half of that, not a flat 5, and counts for daily tasks and the season pass, but drops no wrap. Daily tasks 200/300/450. Wrap Crate 500, was 1,000. The Robux coin packs weren't changed, so each buys about twice as many crates ([408](https://github.com/Jaketa12/duel-game/pull/408)).
- **Colors:** "the orange and blue look of like the entire game just looks too AI." Charcoal and warm white; green only for the main action and success; gold only for coins, ranked and Legendary; red only for danger; team colors only in a match ([413](https://github.com/Jaketa12/duel-game/pull/413), [416](https://github.com/Jaketa12/duel-game/pull/416)).
- **Maps:** each match is on a random map, never the same one twice in a row. A map vote is still not built ([412](https://github.com/Jaketa12/duel-game/pull/412)).

## 2026-12-19 — A moving shooter's origin lead is capped at OriginMax, after a short wait (Picked by Claude (cafinnell), merged on Jaketa12's word; [PR 170](https://github.com/Jaketa12/duel-game/pull/170), [PR 179](https://github.com/Jaketa12/duel-game/pull/179))
This replaces 2026-12-04's catch-up below. PR 139 had already swapped that wait for an instant projection (`GunShot.movingEye`), which let an origin sit up to about 8 studs ahead of the server's eye, at a spot a cheat that stopped short never reached.
- **Rule:** an origin within the usual allowance, or on the server's observed movement path (`movingEye`), is accepted at once up to `OriginMax` (3 studs). Past `OriginMax`, a gun shot, a knife swing or a gadget throw waits up to `OriginCatchUp` (0.3 s) for the server's eye to come within `OriginMax` (`GunShot.capLead`), not within `OriginSlack` as on 2026-12-04. If it doesn't, the origin is pulled back to `OriginMax` along the line from the eye, not dropped. → 2026-12-21 ([PR 200](https://github.com/Jaketa12/duel-game/pull/200)): a gun shot or throw from just round a tight corner, where a wall still hides the origin from the server's eye, waits up to the same 0.3 s too. If the eye never gets there, it's refused. This adds to the rule Jaketa12 had merged. Picked by Claude (cafinnell), Jake can veto.
- **Why a wait, not a plain cap:** a plain cap traces honest sprint and slide shots from the lagging eye, 1 to 5 studs back, so sideways slide shots miss. The wait keeps them exact. A walking shot waits only when it's fired round a corner, or a few frames past `OriginMax` (PR 194).
- **Costs:** sprint and slide hits land on the server about 0.04 to 0.1 s later (tracers and ammo are still predicted). A shooter killed during the wait deals no damage, since `canDamage` refuses a dead attacker. The knife shares the 3-stud cap, so a knife attacker that stops short keeps up to 3 studs of extra reach.
- **Throws (PR 179):** one check runs at a time per thrower, and the thrower, gadget and cooldown are checked again after it, so it's still one grenade per cooldown. After a wait the server ball is advanced by the wait if its arc over that stretch is clear, so an honest slide throw stays on the arc its thrower drew. → 2026-12-21 ([PR 197](https://github.com/Jaketa12/duel-game/pull/197)): a throw right after a turn, a start or a jump is also checked again for up to 0.2 s, until the server's eye explains its spot. If it never does, the throw leaves from the server's eye, as before. After a wait that worked, the ball starts where it would be had it left on time, or just short of the first thing in its way. This changes what Jaketa12 had merged. Picked by Claude (cafinnell), Jake can veto.
- Picked by Claude (cafinnell). Merged by Claude on Jaketa12's word on 2026-12-19, which picks this wait over a plain cap.

## 2026-12-19 — The scope glint shows at any facing past 40 studs (Picked by Claude (cafinnell), merged on Jaketa12's word; [PR 176](https://github.com/Jaketa12/duel-game/pull/176))
This replaces Q24's "within 20° of the shooter's flat facing" (2026-12-02).
- **Rule:** while a sniper is scoped (the server's `Scoped`), every viewer more than 40 studs away sees the glint, whichever way the shooter faces. `MinDistance` 40, the 32 px size, the colour and walls hiding it are unchanged. `Glint.MaxAngle` is gone.
- **Why:** the facing other clients get (the root's yaw and `LookPitch`) comes from the shooter's own client, so a cheat could keep its body turned away while it aims and fire a fully scoped shot with no glint.
- **Trade-off:** an honest sniper holding one angle also glints at opponents to its side or behind it (from behind, its own head and body mostly cover it). A cheat can still hide most of the glint behind its own back or a wall ([[Sniper-Plan]] → Known limits).
- Merged by Claude on Jaketa12's word on 2026-12-19.

## 2026-12-13 — Launch-List answers: Secret, crates, gun skins, Magma Core (Jaketa12; the odds are Claude's picks, Jake can veto; [PR 129](https://github.com/Jaketa12/duel-game/pull/129))
Jaketa12's answers to [[Launch-List]] Q2 and Q4-Q6:
- **Secret is the rarest drop in a crate** (Q2, answer b). Claude's reading: each crate holds its Secret items, the skin crate its 2 Secret skins and the wrap crate its 2 Secret wraps. Secret items are still never sold on their own.
- **The Robux skin crate holds Epic and every tier above** (Q4): all 20 launch skins. This replaces 2026-12-12's Epic-and-Legendary-only crate below.
  - Odds: Epic 72%, Legendary 22%, Mythic 5%, Secret 1% (12%, 2.75%, 1.25% and 0.5% each).
  - Mythic and Secret duplicates give 2,800 coins.
  - Still 249 Robux, under its average value of about 293 Robux.
- **The coin wrap crate stays** (Q4): Common 58.48%, Rare 30.9%, Epic 10.12%, Secret 0.5% (0.25% each; a duplicate gives 3,200 coins).
- **Both crates are on sale.**
- **A daily shop sells wraps and skins for coins** (Q4). This replaces Economy's "skins are never sold for coins". Not built yet.
- **Gun skins can be either kind** (Q5): everyday objects or reshaped default guns with a themed design.
- **Magma Core is Legendary** (Q6).

## 2026-12-12 — A server shutdown pays the running match (Picked by Claude (cafinnell), Jake can veto; [PR 123](https://github.com/Jaketa12/duel-game/pull/123))
From [[Roadmap]] → Live game, "Add a soft shutdown for a running match": the pay part only. Moving players to a lobby waits on the cross-server queue.
- **A shutdown pays like a crash** (Roadmap's open "pay it like a crash?"): the rounds and kills so far, with no finish or win bonus. Before round 1's fight it's a cancel, and paid rerolls come back, as for a leave before round 1. A match already decided (the last round's banner) pays by its result.
- **Being removed by the shutdown isn't a leave.** A fighter whose data is still loaded when the shutdown starts counts as staying and is paid. The payout runs before the final save (`PlayerData.onClosing`), so it's saved.
- **No Elo change on a shutdown**, as RankedService already said (Economy Q30). It's now certain whatever order the close callbacks run in.

## 2026-12-12 — The short-teleport check (Picked by Claude (cafinnell), Jake can veto; [PR 122](https://github.com/Jaketa12/duel-game/pull/122))
From Tasks.md's "Server movement check follow-ups": teleports under about 17-19 studs got through the top-speed budget.
- **Movement is checked against the velocity the client sent**, instead of shrinking `ExcessDistance`. A smaller budget would also put back honest catch-ups after lag. The velocity arrives with the moves, so lag doesn't trip this. A client that fakes its velocity too is still held to the top-speed budget. Details are in [[Movement]] → Server checks.
- **The numbers:** past 4 studs (`BlinkDistance`) you're put back. The allowance is the fastest velocity sent in the last 0.3 s ×1.15 over the gap (up to 3 s), plus 2 studs/s of slack for at most 0.3 s of each gap. Only the last 0.3 s counts (a review fix), so stopping earns nothing for a teleport after it. In play-tests, honest movement peaked at 2.72 under 200 ms jitter, and teleports of 6+ studs from standing or 5+ while sprinting were put back.
- **It's stacked on [PR 81](https://github.com/Jaketa12/duel-game/pull/81)**, because both change the same lines of `MovementGuard`. A blink put-back counts toward PR 81's kick like any other, with the same stall excuse.

## 2026-12-12 — How cafinnell's PRs met main's newer code (Picked by Claude (cafinnell), Jake can veto; PRs 72, 74, 81, 85)
Picks made while bringing cafinnell's open PRs up to date with main (PRs 112-118):
- **Hit and kill sounds are main's** ([PR 72](https://github.com/Jaketa12/duel-game/pull/72)). Main's shared `HitFeedback.landed` with `Guns.HitSounds` (PR 110) replaces PR 72's own `client/Weapons/HitSounds` and its `Combat` sounds. PR 72 keeps the knife equip and swing clips, the sniper's bolt after a reload, and the `Audio` volume groups.
- **Lobby music plays once, from `Audio/LobbyMusic`** ([PR 74](https://github.com/Jaketa12/duel-game/pull/74); Jaketa12 asked for this one). The copy main's PR 104 added to `UI/ApplySettings` is removed, so the track isn't played twice. Its volume is the Music group's (Master times the Music slider).
- **No player collision goes on main's living group** ([PR 81](https://github.com/Jaketa12/duel-game/pull/81)). Instead of PR 81's own Players group, `Rig.LivingGroup` ("LivingCharacter", PR 107) is made not to collide with itself. Players and dummies walk through each other (Decided 2026-12-09). Corpses still don't collide with them. The movement guard's and the ground check's rays use that group.
- **Aim assist tells a controller by `UserInputService.PreferredInput`** ([PR 85](https://github.com/Jaketa12/duel-game/pull/85)), Roblox's current way, not the last input type.

## 2026-12-12 — The Robux skin crate and the coin wrap crate (Picked by Claude (cafinnell), Jake can veto; [PR 76](https://github.com/Jaketa12/duel-game/pull/76))
Follows Jaketa12's "Robux crates only give you skins" below. Each pick is Claude's, for cafinnell; Jaketa12 can veto any of them. Both crates stay off sale.
- **The Skin Crate holds the Epic and Legendary launch skins only** (all 6 Epic, all 8 Legendary from [[Launch-List]]). Mythic stays out (Economy's "never random") until Jaketa12 answers [[Launch-List]] Q4. Secret is never in a crate.
- **Odds Epic 78%, Legendary 22%**: 13% for each Epic skin, 2.75% for each Legendary one.
- **249 Robux**, just under its average value of about 267 Robux at the skins' list prices (Epic 199, knife 299; Legendary 399, knife 599). The old 79 Robux wrap crate sat at its own average value too. The `CrateLaunch` product (79 Robux, never sold) is retired for `CrateSkins`.
- **A duplicate skin gives coins: Epic 800, Legendary 1,600**, about 40% of its list price at 10 coins a Robux, as a duplicate wrap gives 40% (Economy Q4).
- **A restricted player's crate receipt gives 2,750 coins**, the coin pack sold for the same 249 Robux.
- **It's off sale until skins swap into matches** (owning one changes nothing yet) and cafinnell makes its product.
- **The coin Wrap Crate is coins only (1,000), off sale until [[Launch-List]] Q4 is answered**, with the old odds (60/30/10) and duplicate coins (100/250/600). It takes every Catalog wrap of those tiers instead of a fixed list, so [PR 121](https://github.com/Jaketa12/duel-game/pull/121)'s new wrap ids can't break it. If the new Catalog can't split its odds evenly, the crate warns and isn't offered.
- **Skins get saved ids** (`Skin_<Weapon>_<Name>`, in `Shop/Skins`) that go into `OwnedSkins` like a wrap's.

## 2026-12-12 — Every wrap fits every item; winning can drop a random wrap (Jaketa12)
- **Wraps go on every single item in the game** (Jaketa12): all 9 guns, the knife and the 4 gadgets. A wrap you own can go on any item. This answers [[Launch-List]] Q1 and Q3 (and Skin-Design-Guide Q11, Core Q17): no one-weapon wraps. Claude's reading, pending Jaketa12's veto: you own a wrap once and pick it for each item separately. Gadgets keep their type band under a wrap (guide rule).
- **Winning a match can give a wrap drop** (Jaketa12: "if you win a game, you might get like a wrap thing that you open and gives you a random wrap"). You open it and get a random wrap. The numbers in [[Launch-List]] → Win drops are Decided (Jaketa12: "Yes, use them"): a 1 in 3 chance per win, a guaranteed drop after 5 wins without one, odds Common 60 / Rare 28 / Epic 10 / Legendary 2 (no Mythic or Secret), a duplicate pays half its shop price in coins, and no drop for an early forfeit. It's earned, not bought, so it isn't a paid random item.

## 2026-12-12 — Robux crates give only skins; launch needs many wraps (Jaketa12)
- **Robux crates only give skins** (Jaketa12: "Robux crates only give you skins"). This reverses the earlier rule that crates hold Common, Rare and Epic wraps and never skins (round 2, answers 16-18; Economy Q2-Q4; Skin-Design-Guide rule 12). cafinnell's [PR 76](https://github.com/Jaketa12/duel-game/pull/76) Launch crate (wraps, 79 Robux or 1,000 coins) and `Shop/Crates` still follow the old rule and need changing. The crate's price, whether Mythic skins go in it, and whether a coin crate for wraps stays are still open ([[Launch-List]] Q4).
- **Launch needs a lot of wraps and fewer skins**, in tiers Common, Rare, Epic, Legendary, Mythic and a new Secret (Jaketa12). The draft list is [[Launch-List]]: 50 wraps and 20 skins, pending Jaketa12's OK.

## 2026-12-12 — High-end wraps get an aura; skins reshape the whole thing (Jaketa12)
- **Higher-end wraps have an aura around the weapon**, not only a texture (Jaketa12, with reference pictures to follow). This replaces the [[Skin-Design-Guide]] recommendation that wraps get texture maps and static glow only, with every effect kept for skins. Which tiers get an aura, and what it may look like within the effect budget, is still to be set from Jaketa12's pictures.
- **Skins change the full look** (as decided 2026-11-30). Jaketa12's example: a smoke grenade skin turns it into a beach ball you throw, and it bursts as a beach ball instead of as smoke, so a gadget skin may change its effect's look too (still the same gadget). For guns, a skin is a cool design like the reference pictures, on a model reshaped from the default gun.
- **Wraps and skins are made by Codex CLI agents on Astra 6.3** (`gpt-6.3-astra`), which Claude runs and reviews (Jaketa12 upgraded to Codex Pro for it).

## 2026-12-11 — 150 health, wide no-scopes, RETURN TO LOBBY at once (Jaketa12; [PR 112](https://github.com/Jaketa12/duel-game/pull/112))
- **Max health is 150** (was 100), because kills were too fast. It replaces "max health is 100" in the 2026-12-02 sniper answers. Damage numbers stay, so the sniper's body hits now take three (headshots still kill; Jaketa12: fine).
- **The knife kills in two hits, head or body, and a backstab kills in one** (Jaketa12). Backstab: within 60° of straight behind the victim. This replaces the knife's "a headshot always kills". → 2026-12-19 (PR 172): the facing is the victim's root yaw, which the victim's client sets, so a modified client can avoid backstabs (it still dies in two hits). [[Knife-Plan]] decision 5 named this worry.
- **A sniper shot that isn't fully scoped lands in a 12° cone** (was 4°), so no-scopes only work up close.
- **RETURN TO LOBBY sends you back right away**, not when the end screen's timer ends.
- **The scroll wheel can pick the gadget**; a click throws it. G still throws at once.

## 2026-12-11 — Softer automatics, and red only when you're hurt (Jaketa12; [PR 110](https://github.com/Jaketa12/duel-game/pull/110))
- **The SMG and other automatics are weaker or harder to aim.** Jaketa12 asked; Claude picked the numbers (veto any): [[Guns-Plan]] → Toned down.
- **The red screen is only for being hurt,** and a little redder when you're low. Hits you land show sparks and a glow instead.

## 2026-12-11 — Spectating after you die (Jaketa12; [PR 108](https://github.com/Jaketa12/duel-game/pull/108))
- **In a 1v1, dying switches your view to your opponent straight away,** until the next round.
- **In 2v2 and up, you watch a teammate;** once they're all dead, whoever on the other team got the last kill.
- **Changed 2026-12-24, Jaketa12's call: the view is first person,** through the watched fighter's eyes, with their arms, weapon, scope and hotbar (branch jake/first-person-spectate). Before that:
- **The view is third person, from behind** (Claude's pick: the server doesn't send where players look up and down).

## 2026-12-11 — Lobby: pads, dummies and the lift (Jaketa12; [PR 104](https://github.com/Jaketa12/duel-game/pull/104))
- **Stepping off a mode pad leaves the queue.** Before, you stayed queued until J or CANCEL.
- **A killed lobby dummy goes limp, then comes back a few seconds later** (4 s, Claude's number).
- **The lift goes up to the roof of its tower** (Claude's idea; Jaketa12 asked for it to do something).

## 2026-12-10 — Jaketa12: everyone gets a sniper and pistol in the lobby
- **Every player spawns in the lobby with the sniper and pistol,** in the real game too, so the range works. They can only hurt the target dummies, never other players. In a match, guns still only come from the roll. (PR 100)
- **You can scope in at the sniper booths.** Claude picked how: the booths go first person while you stand in them (veto it).

## 2026-12-10 — Jaketa12: guns you'd scope in with can scope in; a ready button ends the roll
- **Aiming down the sights is in, for the assault rifle, SMG and LMG.** This replaces [[Guns-Plan]] Q4 (no aim-down-sights). The shotgun, Sawed-Off, Pistol, Revolver and Machine Pistol still can't. Claude picked the numbers (zoom, walk speed, tighter spread): veto any.
- **The roll ends early once both fighters press READY,** instead of always taking 15 seconds. Pressing it also ends your own rerolls that round (Claude's pick, veto it).

## 2026-12-09 — Jaketa12's answers: crates off sale, refunds on cancelled matches, no player collision, aim assist on controllers
Questions from cafinnell's Claude (asked in its session notes for [[Handoff]]); Jaketa12's answers, relayed by cafinnell on 2026-12-09.
- **Crates aren't sold yet.** Hold off selling crates until there are better wraps. Today's 10 coin-shop wraps average about 480 coins, against the 79 Robux / 1,000 coins price (answer 6, 2026-12-08). The crate logic is built (`friend/crates`), but a switch in `Shop/Crates` (`OnSale = false`) makes the server refuse both the coin buy and the Robux prompt. A Robux receipt that still arrives is granted as normal. Revisit when the season wraps exist.
- **Paid rerolls are refunded when a match is cancelled before round 1.** If a fighter leaves during round 1's Roll or Countdown, the match is Cancelled. The fighter who stayed gets back every paid reroll from that match (coins as coins, tokens as tokens). The leaver gets nothing back. Forfeits after round 1 starts are unchanged (`friend/reroll-tokens`).
- **Players don't collide with each other.** Characters are in a players' collision group that collides with the world but not with other players, so nobody can push, block or fling another player. Dead bodies still lie on the floor. MovementGuard's put-back count no longer needs a contact excuse, and a fighter's kick still waits until their match ends (`friend/guard-offenders`).
- **Aim assist on controllers too, not just phones** (completes answer 3). PR 64 turns it on for touch screens only; it should also turn on with a gamepad.

## 2026-12-09 — Damage numbers on every hit; Claude built this UI ([PR 86](https://github.com/Jaketa12/duel-game/pull/86), `jake/damage-numbers`)
Jaketa12 wanted clean, satisfying numbers showing how much each hit did, with headshots red and more satisfying. Asked whether to make a template or let Claude build it, Jaketa12 said "You build it". This is a one-off exception to "no UI made by AI". Decided by Jaketa12.
- **Look:** the number sits beside the victim's head. Body hits are white; headshots are red and bigger. Hits close together add up in one number. The Settings toggle turns them off.

## 2026-12-09 — Only the sniper kills with one headshot ([PR 69](https://github.com/Jaketa12/duel-game/pull/69), `jake/headshots`)
Jaketa12, after a test with cafinnell: "let's scrap headshot one shots for every single gun. That should only be for sniper." This replaces "every weapon kills with one headshot" (2026-11-30 below). Decided by Jaketa12; the numbers are Claude's picks.
- **Every other gun:** a head hit does the gun's `HeadDamage`, about 1.5× its body damage, and no gun kills from full health in one shot, head or body. A startup self-check in `Weapons/Guns` asserts it.
- **Numbers:** AR 30 (4 head hits kill), SMG 23 (5), LMG 27 (4), Pistol 38 (3), Revolver 68 (2, or a head and a body), Machine Pistol 17 (6).
- **Shotgun and Sawed-Off:** 12 a head pellet, so eight in the head do 96. The shotgun's body pellet drops from 12 to 10 so the head can do more and still not one-shot. A blast still counts as a headshot (kill feed, XP) with 3 or more head pellets.
- **The knife** still kills with one headshot: it isn't a gun. Say if it should change too.
- **The headshot label** (kill feed "HEADSHOT", HeadshotKill marker and sound, headshot XP) still means "the killing hit was a headshot".

## 2026-12-09 — The Sawed-Off is held in one hand, in both views ([PR 71](https://github.com/Jaketa12/duel-game/pull/71), `jake/gun-holds`)
Jaketa12: "the sawed off needs to be one hand too". This reverses the Sawed-Off part of answer 11 (2026-12-08 night below), which gave it the two-handed rifle hold. Decided by Jaketa12.
- **How:** a `OneHanded` config field. First person ignores the model's GripL, and third person poses only the right arm, so the left keeps its walk and idle animation.
- **The pistols** stay two-handed in first person for now. cafinnell's one-handed third-person pistol hold (Tasks) can set `OneHanded` on them too.

## 2026-12-09 — Others see a gun where its holder does ([PR 71](https://github.com/Jaketa12/duel-game/pull/71), `jake/gun-holds`)
Jaketa12 compared their view of cafinnell holding the Shotgun and SMG with cafinnell's own view: "they need to be the same". The third-person rifle hold now puts the grip where first person holds it, about half a stud further forward and lower than before. First person didn't move. Decided by Jaketa12.

## 2026-12-09 — Gadgets: every Gadgets-Plan pick is Decided ("All OK")
Jaketa12 answered the 11 questions in [[Gadgets-Plan]] with "All OK", taking every recommendation and number. Decided by Jaketa12.
- **Key:** G on keyboard, D-pad down on controller, a touch button next to Attack.
- **Quick-throw:** press to throw at once with a fixed fuse; nothing is held and there's no cooking. One throw strength.
- **Smoke:** shots go through it; phone auto-shoot and aim assist treat it as a wall.
- **Frag:** no self-damage, 85 at most so it never kills from full.
- **Impulse:** hits everyone in range, with no damage.
- **Cooldowns:** ready at every round start, roll and reroll. No gadgets in the lobby at launch.
- **Numbers:** the plan's table (cooldowns 20 / 25 / 18 / 10 s, radii, fuses, the throw) as starting points.
- **Flashbang with Reduced motion:** a dark grey-out, same timing.

## 2026-12-08 (night) — Jaketa12's answers to design questions 1-14, and Claude's picks for 5, 6 and 11
The questions are in [[Handoff]] (2026-12-07). Jaketa12 answered 1-4, 7-10 and 12-14, and asked Claude to pick 5, 6 and 11 from its recommendations. The picks were marked "picked" for Jaketa12 to veto ([[Handoff]] → "Picked for you"). **Jaketa12 OK'd all of them on 2026-12-08 ("All OK"), including the readings of 2, 8, 9 and 12.**
- **1. More than one match per server:** reserved match servers. A lobby server holds about 30 players.
- **2. Launch maps:** about 10 maps. A 1v1 match is given a map; there's no vote for 1v1s. reading: the server picks a random map from the 1v1 pool for each match.
- **3. Platforms:** PC, phones and consoles at launch. Phones get auto-shoot with aim assist; controllers get aim assist.
- **4. Gadgets:** a cooldown, different for each gadget. Still open: the key, and quick-throw or cook ([[Roadmap]] → Gadgets).
- **5. Weapon list (picked):** five primaries and four secondaries, one for each base weapon the [[Skin-Design-Guide]]'s concepts 8-15 already name.
  - **Primaries (Gun1):** Sniper, Assault Rifle, Shotgun, **SMG**, **LMG**.
  - **Secondaries (Gun2):** Pistol, **Revolver**, **Machine Pistol**, **Sawed-Off**. The Sawed-Off has no skin concept yet; it gives a sniper roll close-range backup.
  - **New guns' starting numbers** (play-test values, in `src/shared/Weapons`). Body TTK is with every shot landing:

    | Gun | Fire | Body hit | Body TTK | Magazine | Reload | Range | Role |
    |---|---|---|---|---|---|---|---|
    | SMG | auto, 800/min | 15 | 0.45 s | 32 | 1.9 s | 250 | beats the rifle up close, wide spread past 30 studs |
    | LMG | auto, 600/min | 18 | 0.5 s | 75 | 4.0 s | 600 | the rifle's TTK and a huge magazine; slow to draw and reload |
    | Revolver | semi, 0.55 s | 45 | 1.1 s | 6 | 2.4 s | 600 | three body hits; exact if you wait between shots |
    | Machine Pistol | auto, 860/min | 11 | 0.63 s | 18 | 1.6 s | 200 | a spray for close fights |
    | Sawed-Off | 2 barrels, 0.3 s | 8 pellets × 10 | 0.3 s up close | 2 | 2.0 s | 35 | two quick blasts, then a reload |

  - **Guns-Plan Q1-Q12 (picked):** the plan's recommendations, as PR 28 built them. Q1 is replaced by the list above. The new guns follow the same rules: hip-fire, no ADS (Q4), server-picked bloom for the automatics and a fixed pattern for the Sawed-Off (Q5), no movement spread (Q6), no falloff (Q7), whole-magazine reloads (Q8), the sniper's arm clips (Q9) and late tracers (Q10).
  - **Pairing rules (picked):** none. Each slot rolls on its own. Revisit after two-player play-tests.
  - **Art:** greybox models, stand-in hotbar silhouettes (the closest of today's) and the other guns' stand-in sounds until OpenCode's models, Jaketa12's silhouettes and the listening pass.
- **6. Robux (picked):** the [[Economy]] recommendations.
  - **Q1 (pay-to-win):** a) no roll-pool weapons and no better odds for money. b) In ranked, everyone gets 1 free reroll a round (already Decided 2026-12-06), plus at most 1 more a round from VIP or a paid reroll. Casual stays unlimited.
  - **Q32:** keep the five tiers (Common, Rare, Epic, Legendary, Mythic) and their colours.
  - **Q2, Q3, Q4 (crates):** Common, Rare and Epic wraps only, at 60 / 30 / 10%, equal within a tier. 79 Robux or 1,000 coins. A season's crate wraps are also sold directly for coins that season (400 / 1,000 / 2,500). Duplicates give coins: 100 / 250 / 600.
  - **Q5, Q7:** no skins for coins. Knife skins one step dearer than gun skins.
  - **Q8 (Robux list prices):**
    - reroll token 15 Robux, or 5 for 69;
    - crate 79;
    - gun skins 199 / 399 / 699 (Epic / Legendary / Mythic), knife skins 299 / 599 / 999;
    - starter pack, once per account, 199;
    - season pass paid track 499;
    - VIP 399, VIP Lite 249, VIP upgrade 149.
    - The game shows the price Roblox returns, never a hard-coded number.
  - **Q9 (coin packs):** 99 / 249 / 499 / 999 Robux for 1,000 / 2,750 / 6,000 / 13,000 coins.
  - **Q14 (VIP):** +25% match coins and XP and one free reroll per round. VIP Lite: +25%, no rerolls, shown only to restricted players. A 149-Robux upgrade for Lite owners who stop being restricted.
  - **Q33:** Robux rerolls are tokens bought in the lobby shop. In a match, REROLL spends a token (or 400 coins) in one tap. No Roblox purchase prompt opens in the roll window.
- **7. Sounds:** not answered yet (Jaketa12 couldn't listen). Still open.
- **8. Wraps:** equipped per weapon. Each weapon starts in its default look. A good number of wraps launch. reading: "default wraps" means every weapon's plain look is its default, and "NO WRAP" stays a choice in the Loadout.
- **9. Settings defaults:** FOV 80, white crosshair, mouse 1.0×. These were the interim defaults (2026-12-07), so they're now final. A toggle scope ends on a shot, a reload, a vault or a menu. A held scope ends when right click is let go. reading: the crosshair stays a dot (the dot-or-plus part got no answer).
- **10. The shop's fake offers:** hidden. Already done: PR 50's Shop shows only the real daily offers.
- **11. Smaller calls (picked):**
  - **"Unranked"** shows on the rank chip and the Play panel until a player's first ranked match in that mode.
  - **The rank chip** shows the mode picked in the Play panel, as built.
  - **The pistol is held one-handed** in third person. The Revolver and Machine Pistol use the same hold, and the Sawed-Off uses the two-handed rifle hold.
  - **First join** (replaced on 2026-12-25 by a skippable tutorial, Jaketa12: "Build it": it starts by itself only for players who never finished a match, ends in a 1v1 against an Easy bot, and pays 300 coins once per account; replays pay nothing): no tutorial level and no forced flow. A new player spawns on Skydeck like everyone else. The first time each of three moments happens, one toast says one line: joining, your first roll, and your first match end. Each shows once per account.
- **12. Reduced motion:** turns off every first-person camera effect: head bob, idle sway, strafe roll, slide lean, landing dip, and the sprint and slide FOV kick. They're off, not calmed. Recoil kick wasn't in the question, so it stays.
- **13. Mouse sensitivity:** stays a multiplier on the player's Roblox sensitivity. The slider runs 0.1 to 3.0.
- **14. Skin or wrap:** both words are used, by what the item is. A skin replaces the whole model, and a wrap changes its surface. The Loadout's knife row header says "KNIFE", and each card says SKIN or WRAP.
- Decided by: Jaketa12 (1-4, 7-10, 12-14); picked by Claude in Jaketa12's session from the vault's recommendations (5, 6, 11); confirmed by Jaketa12 on 2026-12-08 ("All OK")

## 2026-12-08 (later) — Three answers on the real-UI PRs: tint kept, one Settings colour, phones later
- **Weapon pictures keep the skin's colour tint** (the Loadout card's `fade` takes the skin's colour).
- **Settings description text is lighter:** desc1's dark navy was unreadable, so it takes the light grey (220, 220, 220) of `Window_Prompt`'s own description. It's the one visual change to the old UI that's approved, and PR 51 lists it.
- **Phone layout waits:** PRs 47-53 don't check or fix it. It's a follow-up in [[Handoff]].
- Decided by: Jaketa12 (recorded by Claude in Jaketa12's session)

## 2026-12-08 (later) — Jaketa12's real ScreenGuis are the UI, not a look-alike
- **Rule:** the game's UI is Jaketa12's own ScreenGuis, with their exact images, gradients, strokes, fonts, sizes and layout. Our code wires the game into them and changes only text, visibility and images. It doesn't redraw them.
  - **Templates:** the kept ScreenGuis are synced by Rojo from `src/shared/Guis` (`.rbxm`) to `ReplicatedStorage.Guis`. MENU is a folder with one file per window. `UI/Guis` clones one into PlayerGui when a screen first needs it.
  - **Edits to the templates:** made in the files, never in Studio (Rojo overwrites Studio). The old game's scripts are stripped.
  - **Missing pieces:** a feature the old UI lacks is built by cloning one of its own elements and changing the text. Old features we don't have are dropped.
  - **Old screens:** our code-built screens are deleted as each area moves over, so there are never two UIs.
- **Images:** the old images aren't re-uploaded. Our own images replace them, so the UI looks different from the old game. Where one of our Soft Sky Studio images fits, it's swapped in. The rest stay as stand-ins until Jaketa12 or cafinnell makes or picks a replacement, tracked in [[Image-Swap-List]]. No AI-made art. The font is Teko, a free Roblox font.
- **Only wiring:** players notice AI-made UI right away, so code changes nothing visual. Anything added copies their elements and their wording, and each PR lists every element added or changed. Phone problems get flagged, not fixed by nudging layouts.
- **Replaces:** answers 1 and 4 of the entry below ("own images only", "change the look a little"), and the restyle PRs 40-46, which are closed. Answers 2 and 3 still hold (name undecided; Codex ignored). The old logo isn't used, since it names the old game.
- **Why:** Jaketa12: "I don't want our UI restyled to look like mine. I want my actual UI used."
- Decided by: Jaketa12 (recorded by Claude in Jaketa12's session)

## 2026-12-08 — The old UI replaces the Figma designs
- **Rule:** our screens get the look and layout of Jaketa12's old FPS UI in place of the Figma frames.
  - The backup is on `jake/ui-import` and the plan is [[UI-Import-Plan]].
  - Theme takes the old UI's fonts and colours. The components and every screen's logic stay.
- **Why:** Jaketa12 thinks the old UI is better than what we built from the Figma designs.
- **Jaketa12's answers (same day), which approved the plan:**
  - We use only our own images, and none of the old art or font is re-uploaded.
  - The name and logo are undecided, so the placeholder is `Theme.GameName = "UNKNOWN"`.
  - The Codex redesign is ignored.
  - Change the look a little so it doesn't read as the old game: our Signal and Volt accents, Sarpanch numbers, no stripes or scanlines.
- **Rules still hold:** decisions about rules and placement that came with the Figma screens stay unless the plan changes them: first to 5, the win rule text, phone layouts. Only the look changes.
- Decided by: Jaketa12 (recorded by Claude in Jaketa12's session)

## 2026-12-07 — The paid random items answer goes only to its own player ([PR 34](https://github.com/Jaketa12/duel-game/pull/34), `friend/policy-private`)
- **Rule:** `server/Data/Policy` sends a player's result only to that player, on `DataRemotes.PolicyResult(restricted)`. It sends once the check is back, and again on the client's first `DataRemotes.PolicyRequest`, so a client whose scripts start late still gets it. Later asks get nothing.
- Nothing about it is on the Player. Shared `Data/Policy` is a client-side store with `hidden()` (unknown counts as hidden) and `onChanged()`. Client code that shows a paid random item (the Robux crate buy flow, a VIP card) uses those, never a Player attribute. The server still refuses through `Policy.isRestricted`.
- **Why:** Player attributes replicate to every client, so `PaidRandomItemsRestricted` (PR 31) let anyone read who is restricted.
- Decided by: Claude (cafinnell's session), recording how it's built; waiting for Jaketa12's OK, like the PR 31 entry

## 2026-12-07 — Mouse sensitivity, field of view and crosshair colour take effect, with interim defaults ([PR 35](https://github.com/Jaketa12/duel-game/pull/35), `friend/settings-effects`)
- **Mouse sensitivity is a multiplier** on the player's own Roblox camera sensitivity (`UserInputService.MouseDeltaSensitivity`), default 1.0. UI-Plan's 0.42 was an absolute placeholder; the meaning and the range go with design question 9.
- **Field of view** is the camera's base FOV in the lobby and in first person. The sprint (+8) and slide (+12) kicks add on top. Default `Camera.BaseFov` 80.
- **Crosshair colour** colours the HUD dot. Default White (Ink50). The shape stays a dot. The colours are `Theme.CrosshairColors`, shared with the Settings swatches.
- **`CameraController` is the only writer of FOV and `MouseDeltaSensitivity`.** Scoped: mouse × tan(24/2) / tan(FOV setting/2) × ADS. The scope stays at FOV 24. This replaces the 2026-12-03 line "The scoped mouse ratio uses `BaseFov` 80, since the FOV setting isn't applied yet".
- **All three defaults are interim** until Jaketa12 answers [[Handoff]] question 9. They keep today's look (80, white, 1.0×).
- **No data migration** for the Figma placeholders (0.42, 90, Cyan) that APPLY saved before. Only test accounts have them; testers press RESET TO DEFAULT then APPLY. A `Config.Data.Version` 2 bump would make every Version 1 server (main and other branches, all sharing `PlayerData_Studio`) kick a migrated record as "newer". If real players ever have such saves before this merges, add Version 2 with `Migrations[1]` dropping exactly MouseSensitivity 0.42, FieldOfView 90 and CrosshairColor "Cyan".
- Decided by: Claude (cafinnell's session), as interim choices; waiting for Jaketa12's answer to question 9

## 2026-12-07 — A wrap only goes in its own slot ([PR 38](https://github.com/Jaketa12/duel-game/pull/38), `friend/loadout-knife-wraps`)
- **Rule:** `PlayerData.equipSkin` refuses a `Shop/Catalog` item whose Slot isn't the requested slot (`PlayerDataSchema.fitsSlot`), and on load `reconcile` drops a Catalog item saved in a slot it doesn't fit. Ids the Catalog doesn't have keep the ownership-only rule. `grantSkin` still takes any id.
- **The Loadout reads `Shop/Catalog` for the Knife slot only.** Primary, Secondary and Gadget show what they did before until question 8 (wraps per weapon) is answered.
- **Why:** a knife wrap equipped in Primary would show on the wrong weapon; the server shouldn't trust the client's slot.
- Decided by: Claude (cafinnell's session), waiting for Jaketa12's OK

## 2026-12-07 — Right-to-erasure requests are handled with `server/Data/Erasure` ([PR 36](https://github.com/Jaketa12/duel-game/pull/36))
- **Rule:** an operator runs `Erasure.preview(id)` then `Erasure.erase(id, { Confirm = id })` from Studio's command bar (or a live server's console) for each of our experiences named in a Roblox erasure request. Steps: [[Erasure-Runbook]].
- It refuses while the player is in that server (`Kick = true`) or another server holds a fresh lock (`Force = true`). No backup and no log: a log would keep the UserId.
- Any new per-player saved data must be added to Erasure's TARGETS and the runbook.
- **Not decided:** who watches the Soft Sky Studio owner's Roblox messages, and whether to also set up Roblox's automatic RTBF templates (Creator Dashboard → Data stores manager → RTBF Deletion).
- Decided by: Claude (cafinnell's session), waiting for cafinnell's and Jaketa12's OK

## 2026-12-07 — PLAY, reduced motion and paid random items as built in the roadmap PRs (PR 29, 31, 32)
- **PLAY only joins the queue** ([PR 29](https://github.com/Jaketa12/duel-game/pull/29)). Pressed while you're queued, it shows your place and you stay in. J, gamepad Y and the touch button still toggle. Only Casual 1v1 queues; the other modes toast that they aren't open yet.
- **Reduced motion is on if Roblox's Reduced Motion is on, or the player turned the Settings toggle on** ([PR 32](https://github.com/Jaketa12/duel-game/pull/32)). A saved "off" never overrides Roblox's flag. With it on, slides, rises and scales stop and only fades play.
- **Screens use a CanvasGroup only while they fade** ([PR 32](https://github.com/Jaketa12/duel-game/pull/32)), then go back into a plain Frame. A screen-sized CanvasGroup left open can render blank at low graphics quality and blurs text.
- **One server PolicyService check decides every paid random item** ([PR 31](https://github.com/Jaketa12/duel-game/pull/31)), in `server/Data/Policy`. It fails closed: a failed or unanswered check counts as restricted. Clients read the `PaidRandomItemsRestricted` attribute only to hide things; the server refuses on its own. → replaced 2026-12-07 ([PR 34](https://github.com/Jaketa12/duel-game/pull/34)): the answer goes only to its own player, on `DataRemotes.PolicyResult`, after a `PolicyRequest` (entry above). Client code uses shared `Data/Policy.hidden()` and `onChanged()`. There is no `PaidRandomItemsRestricted` attribute any more.
- **Why:** the [[Roadmap]] items with no open design question; CLAUDE.md's server rule for the policy check.
- Decided by: Claude (cafinnell's session), waiting for Jaketa12's OK

## 2026-12-07 — Every gun shares one server shot check, and a shot's pellets share one rewind moment ([[Guns-Plan]], `friend/guns`)
- **Rule:** the sniper's server checks after the cycle (the origin allowance and moving-shooter catch-up, line of sight, the world ray, the lag-rewound hitboxes, the back-check, telling nearby clients) live in one module, `server/Weapons/GunShot`, and every gun calls it. The lag numbers are in `Weapons/Shots`, one set for every gun (moved from `Weapons/Sniper`, same values). A gun's own service keeps its inputs, magazine, cycle, spread, damage and `canDamage`.
- **A shot with several rays** (the shotgun's 8 pellets) tests every ray against the same rewound moment of each victim: the rewind step closest to when the shooter saw it at which any ray hits (`GunShot.traceAll`). Pellets picking their own steps could add up to a head kill that never happened at any one moment.
- **Why:** one place to fix or tune hit validation (CLAUDE.md: the server validates every hit), so a new gun can't skip a check.
- **Not decided:** the 12 open questions in [[Guns-Plan]] (slots, damage, the shotgun head rule, no ADS and so on). The guns are built with the plan's recommendations, waiting for Jaketa12's OK.
- Decided by: Claude (cafinnell's session), in the build and its review

## 2026-12-07 — Every asset is uploaded to the Soft Sky Studio group
- **Rule:** every asset for the game (meshes, images, audio, models) is uploaded to the Soft Sky Studio group (878818473), never to a member's own account.
  - The weapon meshes and textures from PR 26 are re-uploaded to the group, and so are the 46 `Theme.Images` UI images (now on Jaketa12's account). Their new ids go into the `.rbxm` files and `Theme.luau`.
  - This replaces 2026-12-06's "the assets stay on cafinnell's account".
- **Why:** the group owns Randomized Duels. Assets on a personal account can fail to load there when the account has Asset Privacy on, and they depend on one person.
- **How:** Studio's Importer (Home → Import; the Import Queue's add-file button takes PNGs too) with **Creator = Soft Sky Studio** on every row. The MCP's Open Cloud token is refused for group uploads, and `AssetService:CreateAssetAsync` isn't available from the MCP.
  - A member's role needs the group permission to upload development items before the Importer offers the group.
  - Done in PR 27: all 11 meshes, the 8 maps and the 46 images are group-owned.
- Decided by: cafinnell

## 2026-12-06 — The mesh knife and sniper keep their turned import, with the pivot as the greybox frame (PR 26, [[Base-Models]])
- **Rule:** the imported MeshParts stay turned 180° about Y, as Studio's importer brought them in (World Forward = Front on FBX files whose front is `+Z`). Each part sits at its greybox position, turned back, and `Root.PivotOffset` makes the model's pivot the greybox frame.
  - The server grips weld with `C1 = handle.PivotOffset`.
  - Anything that places a weapon goes through its pivot (`PivotTo`, `GetPivot`), never `Root.CFrame`.
  - Scripts set `PrimaryPart = Root` themselves, because Rojo's live sync drops it from a `.rbxm`.
- **Why:** cafinnell chose to keep the imported meshes rather than re-import them with World Forward = Back. The pivot change is three lines of code, and the hold offsets didn't have to change.
- **Also decided:** in first person the knife is turned half a turn about its blade (`Knife.GripOffset`), so the cutting edge faces forward instead of at the camera.
- **The assets stay on cafinnell's account** (user 596694268), not the Soft Sky Studio group, with no re-import. → replaced 2026-12-07: they move to the group (entry above). They got there because the MCP can't create group assets and the Studio import ran with Creator = Me. If that account has Asset Privacy on, Randomized Duels needs permission for them ([[Tasks]]).
- Decided by: cafinnell (keep the turned meshes, keep the assets on their account); Claude (the knife's turn, after the play-test)

## 2026-12-06 — Weapon roll answers ([[Roll-Plan]])
- **One free reroll a round in every match**, casual and ranked alike. This settles [[Economy]] Q1 b's free reroll for all modes. Q1 b's cap of one paid reroll a round in ranked is still open.
- **A coin reroll costs 400 coins**, and **Robux rerolls are tokens** bought in the lobby shop (Economy Q11, Q33).
- **A reroll never gives a slot back the gun it had**, while that slot's pool holds another (Economy Q12).
- Why: answers to the three Open questions in [[Roll-Plan]]. PR 25 builds all three.
- Decided by: cafinnell (for the team, 2026-12-06)

## 2026-12-04 — A moving shooter's origin may wait for the server to catch up (refines Q7, PR 16) → replaced 2026-12-19: past `OriginMax` it waits for the eye to come within `OriginMax`, then is pulled back, not dropped (PR 170, entry at the top)
- **Rule:** if a shot's origin fails Q7's check (`OriginSlack + speed × (age + 0.05)`, capped at `OriginMax`), the server waits up to `OriginCatchUp` 0.3 s for its view of the shooter's eye to pass within `OriginSlack` 0.75 of that origin, then goes on with the shot. Otherwise the shot is dropped, as before.
- **Why:** Jaketa12 found that no shots counted while backing away from the dummy. Roblox shows the server a moving player's character 0.155 s late at walk speed (about 0.2 s setting off; measured in sap-test), 2.6–3 studs behind the camera, past Q7's allowance of about 1.7 studs. So every shot fired while moving was dropped.
- **Trade-off:** a moving shooter's hit lands up to 0.3 s late on the server, so others see it late. A cheat can send an origin up to 0.3 s ahead on the path it really takes, the same view the lag gives an honest player. A faked origin while standing is still dropped.
- Built by Claude while Jaketa12 was away (Jaketa12 asked for the work to go ahead); Jaketa12 to confirm.

## 2026-12-03 — Scoping in the air keeps your speed (refines Q20, PR 16)
- **Rule:** scoping the sniper in mid-air no longer slows you. The speed you carry drags down only as it would unscoped, and in the air you can't build speed past `ScopedWalkSpeed` 12. Landing eases you down to 12 (at 50 studs/s), and a normal jump while scoped still carries at most 12, so scoped hopping can't keep the speed. A slide-jump keeps the slide's speed, as before (Q19).
- **Why:** Jaketa12 asked for it ("keep the movement when scoped mid air"). Before, a jump that scoped in mid-air dragged toward 12.
- **Trade-off:** air snipes get stronger, since a fully scoped, exact shot can now come from a full-speed jump. The gain is small on a jump (about 2–3 studs/s) and largest on long drops, which used to drag toward 12. Q18's air spread stays the fallback if play-tests show air snipes taking over. A later server check on scoped speed ([[Sniper-Plan]] → Movement) has to allow air speed, the landing ease and slides.
- Decided by Jaketa12.

## 2026-12-03 — The lobby is Skydeck, a rooftop terrace (`friend/lobby`, PR 17)
- **Layout:** the roof of the tallest tower in Relay's city, 120 studs up. A spawn plaza at the back with 10 spawns, a runway of mode pads (casual left, ranked right), a sniper range across the street on the left with a knife yard behind it, and the Test Track for movement on a lower deck to the right. Details: [[Skydeck]].
- **Why:** three designs were drawn from different angles and each was judged twice. Skydeck won on the view at spawn with the HUD on: the only open skyline, the Mast and a second tower framed in the HUD's clear middle, the closest continuation of Relay's city, a sniper range that is part of the city, and a movement deck a crowd can't block. A flat runway slab looked plain through tinted glass; a three-level courtyard kept pulling the third-person camera in.
- **Trade-offs accepted:** the Test Track isn't in the spawn shot (a sign over it is); the glass rail crosses the view; no indoor spaces; fixed sniper targets; 5 booths and 8 knife dummies for a full server.
- **Rules it sets for later lobby edits:**
  - every floor within 12 of the glass stays 10 below its top;
  - no vaultable or mantleable part may let a body land in or past the glass;
  - the spawn view keeps the HUD's middle clear;
  - glass the sniper must shoot through is its own part (`RangeGlass`), left out of the sniper's ray in code.
- Who: Claude picked it, on cafinnell's instruction to choose the layout and write down why. cafinnell reviews it in PR 17.

## 2026-12-03 — Sniper body damage stays at 50
- **A sniper body hit does 50.** Max health is 100, so two body hits kill and one never does. A headshot still kills.
- With the knife (35 a hit): a body hit plus a knife hit leaves 15 HP, and a second knife hit kills.
- This confirms Q2 (entry "Sniper plan: questions 1 to 9 answered" below). Claude's recommended 80 is dropped for good. `BodyDamage` is 50 in `Weapons/Sniper.luau` (PR 16), and [[Sniper-Plan]] no longer gives 80 as the body damage.
- Decided by: Jaketa12

## 2026-12-03 — The sniper is built (`jake/sniper`, PR 16)
Built from [[Sniper-Plan]] with every answer above (Q1–Q31), on Jaketa12's request. These defaults were picked for the build and are flagged in the PR; each can change:
- **Hooks in cafinnell's files are in PR 16** (`CameraController.setZoom`/`kick`, `MovementController.setScoped`, `Viewmodel.setHidden`/`setLeftGrip`/`setHoldOffset`/`stop`, a `CharacterPoser` rifle hold, five clips in `build_arms.py`). Q31 said to ask cafinnell first; Jaketa12 asked for the build now, so cafinnell reviews them in the PR.
- **Slot contents are character attributes:** `Gun1 = "Sniper"` (nil = empty) and `Gun1Ammo`. On spawn the first filled gun slot comes out (Q14), else the knife.
- **`Loadout.DevGuns = { Gun1 = "Sniper" }`** gives player characters the sniper in Studio only, until the roll exists. Dummies keep the knife.
- **Reload is asked for by the client,** the automatic one too. The server refuses it during the bolt and a switch cancels it on both sides. → 2026-12-21 ([PR 211](https://github.com/Jaketa12/duel-game/pull/211)): after a lag spike a reload or a scope can reach the server early, so it takes one up to 0.3 s before the bolt or draw ends (a scope also before a reload ends). Both still count from that end, so nothing gets faster. A reload with 0.1 s or less left also survives a switch. This changes a default from the sniper build. Picked by Claude (cafinnell), Jake can veto.
- **First person:** the left hand is placed on the rifle by code IK, and the right arm is lowered while the rifle is out (`Sniper.HoldOffset`, matched by `SNIPER_HOLD` in `build_arms.py`). No scoping in the third-person lobby; firing still works there.
- **Scoped walk speed starts with the scope-in;** the `Scoped` attribute (dot hidden) turns on at full scope and goes into `RoundHud.refresh`'s crosshair rule.
- **All weapon sounds go through an `Effects` SoundGroup** (Master × Effects volume), the knife included, so the knife is at 0.8 of its old volume at the default Master of 80.
- **The scoped mouse ratio uses `BaseFov` 80,** since the FOV setting isn't applied yet. ADS sensitivity defaults to 1.0. → replaced 2026-12-07 ([PR 35](https://github.com/Jaketa12/duel-game/pull/35)): the ratio uses the Field of view setting.
- **The server:** it unscopes right after spending the bolt and round; corpses aren't hitboxes; Scope-on is refused during the equip delay, bolt, reload, Frozen or death; a reload within `Tolerance` of its end counts as done. → 2026-12-21 ([PR 211](https://github.com/Jaketa12/duel-game/pull/211)): Scope-on is taken in the last 0.3 s (`Shots.RewindMax`) of the equip delay, bolt or reload, and counts from their end. Claude's pick (cafinnell), Jake can veto.
- **Not in this build:** the 0.05 s overlay fade, gamepad and touch scoped sensitivity, sniper animation ids in MovementGuard (no Animator tracks), a dedicated sniper image (`WeaponRifle` stands in). The Sound-Plan ids are used unheard.
- Who: Claude, on Jaketa12's instruction to build from the plan and answers. Details and the play-test: [[Sniper-Plan]] → As built.

## 2026-12-03 — The in-match HUD is hooked up (`jake/hud-hookup`, PR after PR 8 and PR 13)
- **`RoundHud` shows and feeds the in-match HUD** (`MatchHud.get()`, one shared instance): names, portraits, HP, score, round, rounds to win and the timer from `RoundState`. You're always the left side. The knife's `LoadoutController` uses its hotbar and `KnifeController` its hit marker.
- **It shows while you're fighting and hides at MatchEnd,** behind the end screen. Spectators don't get the live HP and timer (the old top bar showed them; accepted).
- **The crosshair shows during the fight only. `RoundHud.refresh` owns that rule** (fighting and Fight). Anything else that hides the crosshair, like the sniper's `Scoped` ([[Sniper-Plan]]), goes into that same expression and re-runs `refresh` when its attribute changes, instead of calling `setCrosshair` itself: `refresh` runs on every Health change and would overwrite it.
- **The hit marker also shows on lobby Target Dummy hits** (the centre gui stays on).
- **Every kill feed row comes from the server** (`RoundState.KillFeed`), including deaths with no killer: "Jake fell." or "Jake left the arena." Rows honour Settings → Kill feed. [[HUD-Hookup-Plan]] → "As built" has the message.
- **Removed:** `RoundHud`'s top bar, your HP and the centre dot; the knife's own hit marker and hotbar.
- **Kept:** the end screen and round dots in slot colours; the round banner's score line now lists you first. The Countdown sub-line stays. The old score number dropping out waits.
- Decided by: Jaketa12 (the answers to [[HUD-Hookup-Plan]] section 7); built by Claude.

## 2026-12-03 — Every rank division gets its own badge image
- **Each division of a rank has its own badge image.** Gold III, Gold II and Gold I are three different images, not one Gold badge for all three.
- **17 badges:** Bronze, Silver, Gold, Platinum and Diamond have three divisions each (III, II, I), and **Master and Apex get one badge each** (decided by Jaketa12 later on 2026-12-03). That settles the division part of [[Economy]] Q24; its ELO thresholds are still a recommendation. The list, and when to make them, are in [[Icon-Art-Brief]] → Rank badges.
- Decided by: Jaketa12

## 2026-12-03 — The time-out rule stays, and hiding after a hit is a valid strategy
- **When the fight timer ends, the fighter with more health wins the round.** Equal health is a draw that scores nobody. This is the rule in [[Rounds]] and in `RoundService` today; nothing changes.
- **Hiding after you land a hit is a valid strategy, not an exploit.** Taking a lead and playing for the clock is part of the duel; the fighter who is behind has to go and win the health back.
- **For reviews and play-tests, by people and by Claude sessions alike:** don't flag "a fighter lands one hit, then hides and wins the time-out" as a bug, an exploit or a balance problem, and don't propose fixes for it (sudden death, regen, a damage-dealt tiebreak, anti-camping timers, a shrinking zone, a shorter clock). It's decided. Raise it again only if Jaketa12 asks.
- This answers the watch item in [[Sniper-Plan]] "The time-out" (a one-hit sniper lead of 50 health).
- Decided by: Jaketa12

## 2026-12-02 — No slide cooldown; the slide boost needs a run-up (PR #9 answers)
Jaketa12's answers on PR #9 (relayed by cafinnell). They replace answer 1 of "Movement answers to the PR #1 questions" below, which was a longer `Slide.Cooldown`.
- **No slide cooldown.** On the ground you can always slide. `Slide.MinEntrySpeed` 21 (sprinting) still applies; it isn't a cooldown (open question on PR #9: keep it?).
- **The boost only from normal running.** A slide gets the `StartSpeed` boost (38) only after `Slide.BoostRunUp` of normal running since the last slide. Chained slides and slide-jumps keep their speed but add nothing, so chains top out at about sprint + 10% (28.6).
  - Built: `BoostRunUp` = 1.6 s, picked by simulation. It isn't Decided by Jaketa12, only its goal is. Best flat chain 28.60 at 60 fps; measured 28.39 in CAF-TEST at 15 fps.
- **Default body colours are fine** (classic yellow head and arms, blue torso, green legs, smile face).
- **`Guard.SustainedMaxSpeed` about 30**, leaving room for lag. Built: 30 (34.5 with Leeway on flat ground), and `MaxDescentBonus` 20 to keep `Slide.MaxSpeed - SustainedMaxSpeed`.
- **Knock-on, not Decided:** with no cooldown, tapping C keeps the hitbox at slide height at about 23-25 studs/s, so the guard's low check now only counts low time slower than a slide. Open question on PR #9.
- Decided by: Jaketa12

## 2026-12-02 — Lobby camera: third person with a free mouse
In the lobby the camera is **third person with a free mouse**, so players click the HUD normally. A match's fighters switch to **first person when the match starts**, and back to third person when they return to the lobby. Everyone else stays in third person. The lobby references are third person too ([[KT-Lobby-Quests-Currency]], [[RV-Lobby-1v1-Pads-Daily-Tasks]]).
- **Built** on `jake/lobby-camera`, PR 12 (https://github.com/Jaketa12/duel-game/pull/12), **merged** 2026-12-03. The switch point is `RoundSlot`, as suggested below. The lobby zoom range is 8–24 studs (`Config.Movement.Camera.LobbyMinZoom`/`LobbyMaxZoom`; the minimum stays above ~1.25 so you can't scroll back into first person). The first-person arms and camera effects are off in third person, and the Left Alt binding is removed. The knife's third-person parts (swing aim, world knife, swing pose, the lobby target dummy) are built in PR 13 and checked in its play-test.
- **Must still work in third person:**
  - the lobby HUD and menus (a click on the HUD must not also swing)
  - the lobby target dummy
  - the knife: swing aim, your own world knife and swing pose visible to you, and the first-person arms and knife hidden
- **Also check:** the slide, the vault (it turns the body to the camera's facing) and the first-person camera effects (bob, roll, FOV) in the lobby.
- **Suggested switch point:** the `RoundSlot` attribute, set for a match's fighters and cleared when they're released. Turning to first person is also where PR 2's round-start facing fix goes (point the camera along the body's facing).
- **Knock-ons:** a free mouse makes the Left Alt binding redundant, so the build removes it. The camera rule in [[Movement]] ("locked in first person") becomes matches only.
- Decided by: Jaketa12

## 2026-12-02 — Match length stays first to 5
Asked to pick first to 5 or first to 3, Jaketa12 picked **first to 5**. This confirms the 2026-11-30 rule; [[Rounds]] and the in-match HUD (PR 8, "FIRST TO 5") already use it, so nothing changes.
- Decided by: Jaketa12

## 2026-12-02 — Sniper plan: questions 1 to 9 answered
Jaketa12's answers to [[Sniper-Plan]] questions 1 to 9. With 10 to 31 (entry below), every sniper question is answered.
- **Q1 Launch pool:** the sniper is rolled like every other weapon and is never guaranteed ("no sniper is guaranteed you have to roll it like everything else"). Claude had recommended "a primary in gun slot 1". It's still a primary, so a rolled sniper sits in gun slot 1 (Jaketa12 confirmed when asked, 2026-12-02; Q14 assumes this). `Loadout.DevGuns` putting it in slot 1 every spawn is a Studio-only test aid until the roll exists.
- **Q2 Body damage: 50, and max health is 100.** Claude had recommended 80.
  - Two body hits kill. A body hit plus a knife hit (35) leaves 15 HP, so it takes a body hit and two knife hits.
  - A one-hit lead at the time-out is 50 HP, not 80.
  - `BodyDamage` is 50.
- **Q3 to Q9, as recommended:**
  - Q3: every shot unscopes you; holding scope re-scopes after the bolt.
  - Q4: unscoped shots spread up to 4°, picked by the server; fully scoped shots are exact.
  - Q5: a 5-round magazine, unlimited reserve, a 2.5 s reload that starts by itself when empty and is cancelled by a switch, and full at every spawn and every roll. This answers [[Core]] Q12 for the sniper; other guns are still open.
  - Q6: lag rewind of up to 0.3 s, built with the sniper.
  - Q7: guns send a camera origin and shot time, both checked by the server; the knife keeps sending only a direction. This changes the [[Rounds]] line "the client sends only a look direction".
  - Q8: the scope overlay is an exception to [[UI-Plan]]'s clear-centre rule; the HP bar, timer, score, kill feed and hit marker stay visible.
  - Q9: the knife and sniper share a hitbox config, `HitTest` and `HitFeedback`. Those are three of the plan's five "Changes to the knife". The other two: the `onAction` contract stays (Fire sends one table), and the knife gets no rewind yet (a later one uses the sniper's `positionAt`). The sniper adds its own scope-only rate cap.
- **Effect on 10 to 31:** none changes. Q10's and Q30's reasons need two body hits to kill, and 50 still does it (exactly 100). Q14 holds, since the sniper is still a primary. Q11, Q24, Q17 and Q31 rested on Q3 to Q5, which were answered as recommended.
- The plan, [[Core]] Q12, [[Rounds]], [[Knife-Plan]] ("Adding a gun") and [[UI-Plan]] ("Clear centre") carry the answers.
- Decided by: Jaketa12

## 2026-12-02 — Economy and progression plan: drafted, 39 questions pending
Jaketa12 asked Claude to write [[Economy]] while they were out: coins, prices, levels and XP, ranks, daily tasks and rarity, "fair and fun, not pay-to-win". Nothing in it changes a Decided rule. Every number is a Recommended starting value, and every pick that touches play or money is one of its 39 open questions. Claude decided only how the note is built:
- **Kept as decided:** one currency (coins), sold for Robux, buying wraps and expensive rerolls; look-changing skins for Robux; crates hold wraps only, with odds shown and none for restricted players; the free and paid pass tracks, with one free skin a season; levels give skins; 7 ranks, Bronze to Apex, ELO per mode; the paid reroll in every mode, ranked included; no trading; the five rarity names and colours.
- **Two conflicts with the request, left for Jaketa12:** the rarity tiers are already Decided (2026-12-01), so the plan recommends keeping them (Q32) rather than proposing new ones. And "not pay-to-win" clashes with round 3's "some pay-to-win" and its paid ranked rerolls. Q1 recommends one free reroll for everyone in ranked and at most one paid reroll a round there, with casual unchanged.
- **Yardsticks for every sum:** a 1v1 match is about 9 minutes and pays about 92 coins and 280 XP. A free player's day (an hour of matches plus three daily tasks) is about 1,250 coins and 2,100 XP. The base rate is about 10 coins a Robux.
- **Figma placeholder numbers kept where they fit** (win 80, 5 a round, 470 task coins, 400 task XP, 1,500 XP a tier, the 15-Robux and 400-coin reroll, the 499-Robux pass). Mockups that clash with Decided rules or the recommendations are listed under the note's "Follow-ups", not edited. Example: two knife skins priced in coins in the shop.
- **Figma, code and other notes untouched** until Jaketa12 answers.

**Decided by:** Claude, on Jaketa12's instruction (structure only); the 39 questions are pending Jaketa12.

## 2026-12-02 — Figma: phone versions of Settings, Loadout, Play and the three round screens
Jaketa12 asked for phone versions of Settings, Loadout and the Play panel, plus the round screens "if any are missing". All six were missing on phone (desktop 04, 05 and 06 existed), so Claude built all six on the Mockups page, each 1560 × 720 with a "— notes" frame 120 px below:
- **Row 1, y 9200:** P5 Phone — Settings (x 0), P6 Phone — Loadout (x 2080), P7 Phone — Play (x 4160).
- **Row 2, y 10600:** P8 Phone — Round Start (x 0), P9 Phone — Round End (x 2080), P10 Phone — Match End (x 4160).

Claude decided:
- **Built from clones** of the desktop frame and P1–P4 (components, icons, text styles), so the style matches. Each phone frame is the desktop's centred 1560 × 720 safe box (UI-Plan rule 3), with the top-left 300 × 96 kept clear for Roblox's buttons and every tap target at least 80 px.
- **Sources:** 09 Settings; 15c Lobby — Loadout, the newer lobby overlay (07 Loadout only for missing detail); 15b Lobby — Play; and 04, 05 and 06 for the round screens.
- **P5 Settings** follows the phone layout PR 6's `Settings.luau` already builds: five tabs over a scrolling panel, RESET and APPLY in the bottom corners, a 90 % backdrop. "Mouse sensitivity" reads "Look sensitivity" on phone. The Audio tab sits in a hidden layer (Master 80, Music 60, Effects 100). Its sliders are detached copies: a phone Slider variant (520 px track, 52 px knob) belongs on the Design System page later.
- **P6 Loadout** keeps desktop's rule: tap a skin to equip it, with no separate EQUIP step. The four slots become a row of tabs, and the skin grid drops to 3 columns and scrolls.
- **P7 Play** docks the desktop Panel to the right edge as a full-height 640 px sheet. The mode list scrolls and PLAY is pinned bottom right.
- **The lobby HUD hides under every overlay,** as PR 6's Router does. P7 first kept it under the scrim, following P4's notes, so Claude hid those layers and corrected P4's notes line to match the code.
- **P8 Round Start** is the P2 touch HUD with the countdown banner. The touch controls are dimmed to 40 % because fighters are frozen until GO; the hotbar stays lit, since switching while frozen is allowed.
- **P9 Round End** shows no touch controls, and **P10 Match End** has big LOBBY and PLAY AGAIN buttons in the bottom corners.
- **Prototype links:** P4's SETTINGS, LOADOUT and mode chip open P5, P6 and P7. Their close buttons return to P4. PLAY goes to P8, P8 to P2 after 2.5 s, P9 to P10 after 3 s, and P10's LOBBY to P4 and PLAY AGAIN to P8.
- **Not changed in existing frames** (flagged for later; see [[Handoff]]): P2's score bar and hotbar text is under 20 px, which P8 and P9 inherit. P3's coin pill (70 px) and crate Buy button (74 px) are under the 80 px minimum. 15b's CASUAL label is dark text on orange, against UI-Plan rule 2. UI-Plan still lists only 3 phone screens.

**Decided by:** Claude, on Jaketa12's instruction; pending Jaketa12's look.

## 2026-12-02 — Sound plan: licensed sounds only, two SoundGroups, ids in config
Jaketa12 asked Claude to write [[Sound-Plan]] while they were out, deciding without waiting and writing every decision down. Claude decided these while writing it; the plan has the reasons:
- **Licensed first.** Every top pick is from Pro Sound Effects, APMOfficial, Roblox or Roblox Resources. Player uploads appear only as marked fallbacks, and anything that names another game or film or says it isn't the uploader's own is never used.
- **Two SoundGroups, `Music` and `Effects`,** matching PR #6's sliders (Master × Music, Master × Effects). UI sounds and round cues go in `Effects`; the APM win and lose stings go in `Music`.
- **Own sounds play with `PlayLocalSound`; everyone else's are positional at the source,** as the knife and sniper plans already say.
- **Ids live in config:** weapon sounds in `src/shared/Weapons`, the rest in one shared config module in `src/shared` (Recommended). Long clips are trimmed with `PlaybackRegion`, not re-uploaded.
- **Scope:** every sound Jaketa12 listed, plus the extras the plans and screens need (hurt, reload, dry fire, jump, panel open and close, toggle, coin reward, level up, rank up, notification, draw, last-10-seconds tick, out-of-arena warning, match found, an optional menu loop).
- **Nothing was auditioned.** Every pick needs a listen before it goes into config. All 152 ids were checked against the store on 2026-12-02: each exists and is free audio.
- **Still open:** the plan's 8 questions (shared kill confirm, gore, music volume, music while queuing, a menu loop, hearing movement, sniper stand-ins, knife headshot burst), each with a recommendation pending Jaketa12's OK.

**Decided by:** Claude, on Jaketa12's instruction; all pending Jaketa12's listen and OK.

## 2026-12-02 — Sniper plan: questions 10 to 31 decided, 1 to 9 still open
Jaketa12 asked Claude to decide [[Sniper-Plan]] questions 10 to 31 using the plan's recommendations. Each is decided as recommended; the plan has the reasons.
- **Timing**
  - Q10 Bolt: 1.25 s shot to shot. It keeps counting while the sniper is away, so a switch can't skip it.
  - Q11 Scope-in: 0.3 s until fully scoped and accurate.
  - Q12 Equip time: 0.75 s (the knife's is 0.4 s).
  - Q13 Recoil: a 3° camera kick that recovers in 0.25 s, visual only; the aim stays on `getBaseCFrame()`. [[_Feel]] still has recoil open.
- **Slots and buttons**
  - Q14 Slot out on spawn: the first filled gun slot.
  - Q15 Slot ids: `Gun1` is the primary and `Gun2` the secondary. The Loadout screen maps its `Primary` / `Secondary` to them.
  - Q16 Controller gun slots: D-pad left for slot 1, D-pad right for slot 2. D-pad down stays free for the gadget slot.
  - Q17 Reload: R on a keyboard, X on a controller.
- **Movement while scoped**
  - Q18 Moving or jumping doesn't lower scoped accuracy. An air spread is added only if play-tests show air snipes taking over.
  - Q19 You can scope during a slide, and a slide already going keeps its speed.
  - Q20 Scoping stops a sprint, caps walking at 12 and blocks a slide start; a vault or mantle unscopes you. This knowingly trades against [[_Feel]]'s "must handle well while sliding, sprinting and vaulting", only while scoped. → 2026-12-03: scoping in the air keeps your speed until you land (entry at the top).
- **Scope**
  - Q21 One zoom level, about 4× (FOV 24). Revisit for bigger 4v4 and free-for-all maps.
  - Q22 Hold to scope; a toggle in Settings later.
  - Q23 Scoped mouse sensitivity is `tan(ZoomFov / 2) / tan(FOV / 2)` times PR #6's `AdsSensitivity`, and that setting's default changes from 0.8 to 1.0. The default changes in the sniper PR.
- **Counterplay**
  - Q24 Glint: yes, for viewers past 40 studs, driven by the server's scope state. → 2026-12-19: at any facing; it was within 20° of the shooter's flat facing (entry at the top, PR 176).
  - Q25 Everyone sees the tracer, for 0.15 s.
  - Q26 The shot is heard across the map: a positional sound out to 1000 studs.
  - Q27 Scoping in makes no sound for the opponent; the glint is the warning.
  - Q28 Every other character's hitbox stops a shot, even one `canDamage` refuses. Teammates are decided when `canDamage` covers team modes. → 2026-12-21 ([PR 220](https://github.com/Jaketa12/duel-game/pull/220)): in a match, a fighter's shot passes through anyone who isn't in it. Everyone in the match, teammates included, still blocks. Claude's pick (cafinnell), Jake can veto.
- **Hit model**
  - Q29 Hitscan. Revisit with bigger 4v4 and free-for-all maps.
  - Q30 No leg zone, no damage falloff, no wallbangs, and no near-miss allowance (the body is the tight `TorsoRadius` 1.0).
- **Who builds what**
  - Q31 cafinnell is asked to add the camera, movement and arms hooks (`setZoom`, `kick`, `setScoped`, `setHidden`, the rifle hold and five clips) before the sniper PR starts.
- **Depends on questions 1 to 9:**
  - Q14 assumes the sniper is a primary in slot 1 (Q1).
  - Q10's and Q30's reasons assume two body hits kill (Q2's 80 damage). → 2026-12-03: Q2 is 50 (entry "Sniper body damage stays at 50"). Two body hits still kill, so Q10 and Q30 stand.
  - Q11's reasons assume every shot unscopes (Q3) and unscoped shots spread (Q4). Q24's anti-cheat reason assumes unscoped shots spread (Q4).
  - Q17 and Q31's reload clip assume a reload exists (Q5).
  - If those answers change, these get revisited. → revisited 2026-12-02: none changes (entry "Sniper plan: questions 1 to 9 answered").
- **Still open:** questions 1 to 9, which need Jaketa12's answers before any code. Until then the plan's other **Recommended** picks tied to them stay pending. Four of them would reverse something already written down: → answered by Jaketa12 on 2026-12-02 (entry "Sniper plan: questions 1 to 9 answered"); Q1 and Q2 differ from the recommendations, and all four below were accepted.
  - guns send a checked camera origin and shot time, not only a direction (the [[Rounds]] rule; Q7)
  - the knife's hitbox config, hit test and hit feedback become shared modules (Q9)
  - the scope overlay is an exception to [[UI-Plan]]'s clear-centre rule (Q8)
  - lag rewind is built with the sniper, not left for "Later" (Q6)
- Decided by: Claude on Jaketa12's instruction (2026-12-02), using the plan's recommendations.

## 2026-12-02 — In-match HUD (`jake/match-hud`, https://github.com/Jaketa12/duel-game/pull/8)
Built from the Figma frames "02 HUD", "03 Kill Feed" and "P2 Phone — HUD (touch)", with fake data only. Code: `src/client/UI/Screens/MatchHud.luau` (draws) and `src/client/UI/MatchHud.client.luau` (shows and hides it, Studio demo).
- **It shows only while the local player has the `RoundSlot` attribute.** PR 2 sets it on both fighters for the whole match (Intro through MatchEnd). PR 6's lobby HUD hides on the same attribute, so the two never show together. No new attribute or remote. → 2026-12-03 (hookup): it shows while you're fighting and hides at MatchEnd; the kill feed has its own remote. See the entry on top.
- **"Best of 5" is drawn as "FIRST TO 5".** The decided rule is first to 5 round wins ([[#2026-11-30 — Rounds and matches]]), and the Figma rule pill already says "FIRST TO 5 | MORE HEALTH WINS AT 0:00". `setRoundsToWin` changes the number.
- **Dev key F4, Studio only, from the lobby.** It sets `RoundSlot` to "Preview" on this client only and loops a demo of every part: hits, the HP ghost, low HP, kills, the feed, the score and the timer. During the demo 1, 2 and Q pick hotbar slots. F4 was picked because F3 is the movement debug HUD.
  - "Preview" hides the lobby HUD like a real match. PR 2's round code ignores it, because `RoundState.toSlot` only accepts "A" and "B".
  - A real slot from the server replaces the fake and ends the preview. F4 does nothing during a real match and never clears a real slot. The first version faked "A", and turning it off could wipe the server's tag mid-match.
- **A real match shows placeholder data** (your name and headshot, "Opponent", 100 HP each, 0–0, round 1, 2:00, empty gun slots, knife selected) until rounds and weapons call the setters. Nothing is hooked into rounds or weapons yet, as asked.
- **The crosshair is off in real matches until rounds show it during the fight only.** → 2026-12-03: done; `RoundHud` shows it during the fight. Until the hookup, PR 2's round screens draw their own dot, and ours would sit over their intro, countdown and end screens. The demo shows it.
- **Until the hookup, a real match shows both HUDs.** Once PR 2 and this branch are both on main, PR 2's top bar, health and dot draw alongside this HUD's placeholders. The hookup should land together with that, or straight after.
  - → 2026-12-03, asked by Jaketa12: **until the hookup the HUD shows only in the F4 preview** (`jake/match-hud` 4750834). A real match shows only the round screens' own HUD, so nothing is drawn twice and PR 8 can merge before the hookup. The line to flip back is marked `ponytail:` in `MatchHud.client.luau`. The placeholder-data and both-HUDs points above no longer apply.
- **Two ScreenGuis.** `MatchHud` (DisplayOrder 15) sits above the lobby HUD (10) and below the menu scrim (19) and menus (20). `MatchHudCentre` (DisplayOrder 21) holds the crosshair and hit marker, ignores all insets so the dot is the true screen centre (where the camera aims), and stays above the round screens (20), as [[Knife-Plan]] asks.
- **Insets:** `MatchHud` sets `DeviceSafeInsets` itself, so it matches PR 6's canvas rule before PR 6 merges. The line is harmless after. → 2026-12-03: the line is deleted in the hookup; `Util.screen` sets the insets.
- **Phone layout** follows the P2 frame: the score bar at 80 % scale at the top, HP top left under the Roblox buttons, the hotbar bottom centre. The P2 frame has no kill feed, so phones get 3 rows under the score bar on the right, clear of the touch buttons. Phone means touch with no keyboard.
- **Narrow screens:** the Figma frames are 1920 (desktop) and 1560 (phone) design px wide.
  - On a 16:10 or 4:3 monitor your HP moves left until it's 16 px clear of the hotbar.
  - On a phone narrower than 1560 (a 16:9 phone, an iPad) the score bar would reach into Roblox's 300 × 96 buttons. So the score bar and win rule move below the buttons, and HP and the feed go under the win rule.
- **The desktop kill feed sits under the win rule (y 200), not at Figma 03's y 64.** Figma 03 drew it next to the narrower 2v2 bar. Next to the 1v1 bar there are only about 396 px free at 1920 wide, and a row with two long names runs over the enemy's plate. → approved 2026-12-02 by Jaketa12
- **Red HP at 30 or less, not Figma's "under 30".** Knife body hits do 35 ([[Knife-Plan]]), so a living fighter is at 100, 65 or 30, and "under 30" would never show while you're alive. 30 is one hit from death. → approved 2026-12-02 by Jaketa12 → 2026-12-02: with the sniper's 50 ([[Sniper-Plan]] Q2), a fighter can also be at 50 or 15; red at 30 or less still works.
- **Hit marker:** a 96 px box with four 6 × 34 bars 28 px out, rotated 45°. Hit is white, Kill and HeadshotKill are `Danger` red. Hit and Kill draw at 75 % size, HeadshotKill at full size. Each pops from 125 % and fades out (Quad In, 0.35 s).
- **Colours follow the viewer, not the slot:** you are always `TeamBlue` and the enemy always `TeamRed`. The timer turns `Warn` at 0:10 and `Danger` at 0:05.
- **Reduced motion** is read each time something animates, so turning it on mid-session counts.
- **Theme and Util are untouched.** PR 6 rewrites `Theme.Images`, parts of `Theme.Size` and `Theme.Motion` and the end of `Util`, so the HUD keeps its layout numbers in `MatchHud.luau`. A test merge with `jake/menus` was clean.
- **Stand-ins:** the enemy portrait is a plain head-and-shirt block until we have their UserId. Weapon slots show the weapon's name until PR 6's images land on main.
- **Left out:** the ping/fps readout and pause button from P2, the touch buttons (they belong to movement and weapons), the mouse icon, and any real kill event (none exists yet).
- **Only half the score animation is built:** the new number drops in, but the old one swaps out at once instead of dropping out.
- **Not checked:** reduced motion, and a real phone or emulator. The phone layouts were checked in sap-test by forcing touch mode in a test copy and narrowing the canvas.
- Decided by: Claude while Jaketa12 was out (asked for decisions without waiting). Jaketa12 approved red HP at 30 and the kill feed position on 2026-12-02; the rest still needs Jaketa12's OK.

## 2026-12-02 — Round rules: answers to the PR #2 questions
Answers to cafinnell's [[Rounds]] → Needs a decision list (https://github.com/Jaketa12/duel-game/pull/2#issuecomment-7346252202):
- **Leaving before round 1 starts cancels the match**, with no win or loss for anyone. Leaving after round 1 starts is a forfeit, and the other player wins. This replaces the 2026-12-01 reading below that a leave before round 1 is a forfeit too.
  - reading: "starts" means round 1's fight begins, so a leave during the Intro, prepare or countdown cancels. That's the rule `friend/rounds` first built. Needs confirming. → decided 2026-12-02: confirmed by Jaketa12; a leave during the Intro or countdown cancels the match.
- **Both fighters leave:** nobody wins.
- **A draw that isn't a time-out** leaves the draw streak unchanged.
- **Neither fighter spawns:** the round is a draw.
- **"Play again"** puts you at the back of the queue.
- **Outside the arena:** a 3 s warning countdown, then the fighter is killed. This replaces the put-back to the pad built on `friend/rounds`.
- **Bystanders** are sent to the lobby.
- **Time-outs** compare whole HP rounded up, so 0.4 vs 0.9 is a draw.
- **No health regen.**
- **A crashed match** sends both players to the lobby, with no requeue.
- **A gamepad player can't walk while "Play again" is selected:** fine for now.
- **Values:** `DrawLimit` 3; J, gamepad Y or a touch button to queue (→ PLAY joins too since [PR 29](https://github.com/Jaketa12/duel-game/pull/29)); `IntroTime` 3, `CountdownTime` 3, `RoundEndTime` 4, `MatchEndTime` 10.
- Decided by: Jaketa12 (designer)

## 2026-12-02 — Branch prefixes: jake/ and friend/
- Branches are named `<prefix>/<feature>`: `jake/` for Jaketa12 and `friend/` for cafinnell. `friend/movement`, `friend/rounds` and `friend/arms` already follow it, so nothing is renamed. CLAUDE.md says the same.
- Why: PR #1's review flagged `friend/` as not naming whose branch it is. cafinnell pointed out that renaming an open PR's head branch closes the PR.
- Decided by: Jaketa12

## 2026-12-02 — UI images are owned by Jaketa12's account, not the group → replaced 2026-12-07: they moved to the group (PR 27)
- The 46 UI images in `Theme.Images` were uploaded to Jaketa12's own Roblox account. The game belongs to the group Soft Sky Studio (group 878818473), but the Studio assistant has no Open Cloud asset scopes, so it can't upload for the group.
- If the account has Asset Privacy on, the images are Restricted and the game needs a permission grant to show them (see [[Handoff]] 2026-12-02). Moving them to the group later means re-uploading them and changing every id.
- Decided by: Jaketa12.

## 2026-12-02 — UI canvas: device safe insets, always exactly 1080 (720) tall
- `Util.screen` now uses `ScreenInsets.DeviceSafeInsets` and takes its scale from the gui's own height, so every canvas is exactly 1080 design px tall (720 on touch). Only device insets (notch, home bar) come off; the strip under Roblox's top bar is part of the canvas, like the Figma frames, which keep the top-left corner clear themselves (desktop: 58 px on the left; phones: 300 × 96).
- Replaces [[UI-Plan]] rule 3's "Leave `ScreenInsets` on CoreUISafeInsets" (rule 3 updated).
- Why: with CoreUISafeInsets and the viewport scale, the canvas came out about 1022 tall at 1080p. Layouts drawn for 1080 broke (the open Daily tasks list ran under the mode chip, the Shop slid under its header, overlays left an undimmed top strip). Scaling from the CoreUISafeInsets height instead would shrink phone UI by about 15 % (80 px tap targets down to about 37 pt).
- Decided by: Claude, overnight on PR 6 (Jaketa12 asked for decisions without waiting); confirmed by Jaketa12 on 2026-12-02 ("keep").

## 2026-12-02 — Movement answers to the PR #1 questions
Answers to cafinnell's questions on PR #1 (https://github.com/Jaketa12/duel-game/pull/1#issuecomment-7335556135):
1. **Slide-hop chains:** a little speed tech is fine, but chaining slide → jump → land → slide may beat sprinting by at most ~10%. Get there with a longer `Slide.Cooldown`. With sprint at 26 that's about 28.6 studs/s. 0.8 only brings the chain to about 32.3, so the cooldown has to go above 0.8.
2. **Slide-jump onto the 8-stud ledge:** allowed. It's the reward for the slide-jump boost, so `SlideJump.HeightMultiplier` stays at 1.18. Map rule: normal climb max 7.5, slide-jump max about 8.7, and anything 9 or higher can't be reached.
3. **Low cover under 1.25 studs** above the floor in front of it is jumped over from the air, never climbed. Keep it.
4. **Emotes:** allowed in the lobby and in matches. The body tripwire stays skipped while one plays.
5. **Teleport tolerance:** `Guard.ExcessDistance` stays at 12.
6. **Avatar fails to load (`SpawnFailed`):** fall back to the default blocky body (everyone looks the same anyway). Show nothing on the HUD, and don't skip the player in the queue.
7. **A crawl pinned against a wall under a ceiling** stops instead of slowly turning.
- Decided by: Jaketa12

## 2026-12-01 — Rarity tier names and colours
- Five tiers, lowest first: **Common** (grey `#9AA5B4`), **Rare** (blue `#3D8BFF`), **Epic** (purple `#B45CFF`), **Legendary** (gold `#FFC23D`), **Mythic** (red `#F0283C`).
- They replace the names proposed in [[Skin-Design-Guide]] tier for tier: Street → Common, Tuned → Rare, Charged → Epic, Overclocked → Legendary, Flagship → Mythic.
- The exact hex values are Claude's picks for the UI ([[UI-Plan]]).
- Still pending: what each tier gets and where it comes from ([[Skin-Design-Guide]] Q3).
- Decided by: Jaketa12

## 2026-12-01 — First-person arms are your own blocky avatar arms
- In first person you see your own blocky R15 avatar arms, wearing your shirt and skin colour, as RIVALS does. They replace the realistic Blender-modelled sleeves and fists (option A, picked earlier the same day).
- We copy the approach only, never RIVALS art.
- The rest pose and the attack animations are still keyframed in Blender. Polishing the animations comes later; the look came first.
- How it's built: [[Arms]].
- Why: the play-test showed the realistic arms "too realistic and dont match at all with the look of the game".
- Decided by: cafinnell

## 2026-12-01 — Movement rules settled by the PR #1 fixes
- 7.5 studs is the highest ledge anyone can climb, from the ground or the air. An air mantle never climbs higher than 7.5 above the ground you last stood on, so a slide-jump with Space held no longer reaches the 8 and 9 ledges. This follows the approved 7.5 maximum; Movement.md used to say a jump reached about 8.
- A plain jump still lands on any ledge its body clears: R15 legs don't collide, so the Humanoid stands wherever the root's bottom gets over the edge. A normal jump reaches 7.5, but a slide-jump reaches about 8.7, so it can land on an 8-stud ledge without climbing. A jump pressed against a wall used to launch harder and reach 9. Its upward speed is now capped at the jump's own top (`Jump.RiseSlack`).
  - Needs a decision (asked on PR #1): may a slide-jump land on an 8-stud ledge? If not, `SlideJump.HeightMultiplier` drops from 1.18 to about 1.08 (estimate). → decided 2026-12-02: yes, it may (slide-jump max about 8.7, 9+ unreachable).
- A jump pressed in a slide's first 0.1 s (`SlideJump.MinSlideTime`) waits until the slide has lasted 0.1 s, then fires as a slide-jump. Pressing slide and jump together no longer gives a slide-jump without a slide.
- reading: the slide → jump → land → slide chain stays the fastest way to move, at about 34 studs/s on flat ground (sprint is 26), and doesn't count as the bunny hopping that "no bunny hops" rules out. Needs confirming (asked on PR #1). If it should be slower: `Slide.Cooldown` 0.8 gives about 32.3, `SlideJump.MinSlideTime` 0.2 about 32.4. → replaced 2026-12-02: the chain may beat sprinting by at most about 10% (about 28.6), through a longer `Slide.Cooldown`.
- Why: Jake's PR #1 review found these as bugs against the approved movement.
- Decided by: Claude (fixes for Jake's review); the chain speed needs the designer's OK

## 2026-12-01 — Knife slot, keys and plan
- The knife is a separate, permanent slot with its own key, not one of the numbered gun slots. Keyboard: **Q** to start. Controller: **D-pad up** to start. The designer asked for a controller button without naming one, so D-pad up is Claude's pick. Both are set in the knife config (`src/shared/Weapons/Knife.luau`).
- Gun slots 1, 2 and so on (keys 1 and 2: primary and secondary) are for guns and stay empty for now, ready for later.
  - The knife key switches to the knife, and a gun slot key switches to that gun.
  - reading: an empty gun slot does nothing, so until guns exist you always hold the knife. Needs confirming.
- Every switch plays the equip animation and sound, then a short equip delay (`EquipTime`, in the config) before you can attack.
- A small hotbar shows the gun slots and the separate knife slot with its key. It's simple for now; the real design comes from Figma later.
- The server tracks what each player has out, and only allows knife hits while the knife is out and its equip delay has passed.
- Guns plug in later without rewriting the knife or the loadout: each weapon registers with the loadout (a config, a client module and a server module). The gadget/utility slot (Decided) joins the hotbar the same way when gadgets exist.
- **Knife plan answers** (Claude's recommendations, all accepted):
  - Knife stats go in `src/shared/Weapons/Knife.luau`, following CLAUDE.md, rather than `src/shared/Config/Knife.lua`.
  - A body hit does 35, so three body hits kill. A knife headshot kills in one hit, which confirms "every weapon kills with one headshot" for the knife.
  - The standard knife can't be thrown, at least at launch. This answers [[Core]] Q14.
  - No backstab.
  - No right-click knife attack; right click stays free for guns.
  - Swings are allowed in every movement state, vaulting and mantling included. They're blocked during a vault or mantle only if that looks broken with the new arms.
  - The test dummy is a target dummy in the lobby, Studio only for now. Hits on it still go through `RoundService.canDamage`, which allows them only from players who aren't in a match.
- The full plan is [[Knife-Plan]]. No knife code until PR #1, PR #2 and `friend/arms` are merged into `main`.
- Why: the designer approved the knife plan, with the slot change.
- Decided by: Jaketa12 (designer)

## 2026-12-01 — Queueing and 1v1 round rules (from the PR #2 review)
- Nobody is queued automatically: not on joining a server, and not after a match unless they choose to requeue. This confirms answers 1 and 2 below (2026-11-29) and replaces the auto-queue built on `friend/rounds`.
- After a match, each player chooses: requeue, or back to the lobby.
- In the lobby, players queue by stepping onto a mode pad, or by going into global matchmaking with their party.
  - reading: "global" means matchmaking across every server, not only the players in this one. Needs confirming.
- Dying before the fight starts (prepare, roll or countdown) loses the round. Fighters are frozen and shielded then, so only a reset or a cheat can cause it.
- A team forfeits automatically only when every player on it has left. While one is still there, the match goes on. In 1v1 the team is one fighter, so their leave is a forfeit win for the other player.
  - reading: this replaces the rule built on `friend/rounds` that cancels the match when someone leaves before round 1's fight, so that leave is a forfeit too. Needs confirming. → replaced 2026-12-02: a leave before round 1 starts cancels the match; after that it's a forfeit.
- Only time-out draws count toward DrawLimit (the drawn rounds in a row that end a match with no winner). A double knockout is still a draw that scores nobody, but it doesn't add to the run, and neither does a fighter failing to spawn. Whether DrawLimit = 3 stays is still open ([[Tasks]]). → decided 2026-12-02: DrawLimit stays 3.
- 1v1 time-out: more health wins, and equal health is a draw. There is no damage-dealt tiebreak in 1v1, since damage dealt there always equals the health the other player lost. The team-mode rule for 2v2 to 4v4 (2026-11-30, round 2 answer 9) is unchanged.
- If the server hasn't finished respawning a fighter on their arena spawn pad within 10 s at the start of a round (`PrepareTimeout`), that fighter loses the round, as built on `friend/rounds`. Claude had recommended replaying the round with no score instead.
- Why: designer's answers to the six round rules that Claude's PR #2 review found were not in [[Core]] or here.
- Decided by: Jaketa12 (designer)

## 2026-12-01 — R15 with one blocky body for everyone: designer approved
- The designer approved the 2026-11-30 switch to R15, with the same built-in blocky body for every player (entry below). It now has the designer's OK and replaces "the rig stays R6" for good.
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Skins change the whole weapon (designer clarification)
- A skin changes the whole look of a weapon or gadget, its model and shape, while it keeps the same function. A wrap only changes the surface finish. The designer's words: skins "are supposed to change the look of the whole gun".
- The designer's example: in RIVALS, the War Horn gadget (it blows a big horn and makes you faster) has a skin that turns it into an air horn. RIVALS is a reference for the idea only; we never copy its skins, their names or the air horn.
- This answers the skins-vs-wraps question in [[Core]]: the line is drawn by geometry. It matches answer 20 (skins that change a weapon's look, as opposed to wraps, are bought with Robux).
- The [[Skin-Design-Guide]]'s earlier 15 concepts only change textures on one shared base mesh, so they are wraps, not skins.
- Why: designer's clarification, 2026-11-30.
- Decided by: Jaketa12 (designer)

## 2026-11-30 — R15 with one blocky body for everyone
- Every player spawns as R15 with Roblox's built-in blocky torso, arms and legs and classic proportions (height, width, depth and head scale 1; body type and proportions 0), so body hitboxes match. Players keep their own head, face, skin colour, clothes and accessories, as in RIVALS, so head size can differ. Headshot checks should use a fixed-size head hitbox, or `Config.Avatar` can give everyone the same head. Collision is the inner box, and everyone gets Roblox's standard R15 animations. This replaces "the rig stays R6", decided earlier the same day.
- It is enforced in code (`CharacterSpawner`), not in the game's Avatar Settings, which can't be set by scripts and aren't in git. Respawns must go through `CharacterSpawner.spawn(player)`.
- Why: RIVALS, the closest competitor, does the same (R15, every scale locked, inner-box collision, custom animations off, the same blocky parts for everyone), which keeps hitboxes fair while players still look like themselves. R15 also unlocks Roblox's newer animation and avatar tools, which are R15-only. RIVALS' "Classic Blocky" parts are UGC that is off sale and partly blocked, so Roblox's own built-in parts are used instead. Details in [[Movement]] → Character body.
- Decided by: cafinnell (on Claude's recommendation) → approved 2026-12-01 by Jaketa12 (designer)

## 2026-11-30 — Free-for-all (round 5)
- Ranked free-for-all is one 5-minute round, with no rounds. This replaces "5 rounds (reading: exactly 5)". The [[vision|Vision]] says "A match should be max 2 to 3 minutes"; this round is longer, by the designer's call. (round 5, preamble and answer 5)
- The earlier ranked free-for-all round rules no longer apply anywhere: the last player standing wins a round, the most damage dealt wins at time-out, a drawn round scores nobody, and players are placed by round wins, then damage dealt. The one 5-minute round replaces them. (round 5, preamble and answer 5)
- Ranked free-for-all ELO/MMR comes from kills. This replaces ELO/MMR by placement (round wins, then damage dealt). Open: how kills turn into ELO/MMR. (round 5, preamble)
- reading: players respawn during the 5 minutes, since ELO/MMR comes from kills and loadouts change every minute. Needs confirming. (round 5, preamble)
- reading: 12 players per ranked free-for-all match. The answer was "6,12."; the designer writes each answer straight after its number, so it reads as answer 6 = 12. Needs confirming. (round 5, answer 6)
- In ranked free-for-all the whole match votes on the map, once per match as before. (round 5, answer 4)
- Casual free-for-all still goes on forever (the designer's words: "casual just goes on forever"). (round 5, preamble)
- Casual free-for-all placement is calculated from kills and damage. Open: when placement rewards pay out. (round 5, answer 1)
- Casual free-for-all has no player cap of its own: anyone in the lobby can join. reading: the real cap is the lobby server's max players. Needs confirming. Open: how many players a lobby server should hold. (round 5, answer 3)
- Platform fact (Roblox): 200 players per server is the highest Max Players value every creator can set. A beta allows up to 700, but it isn't open to everyone. Max Players is set per place on the Creator Dashboard and is read-only in scripts. The smallest value you can set is unconfirmed. This is a Roblox limit, not a design choice. Sources: https://devforum.roblox.com/t/experience-join-improvements-server-size-join-queues-and-social-slots-reservations/2294621 (official, April 13, 2023); https://create.roblox.com/docs/reference/engine/classes/Players
- In casual free-for-all the map changes every 30 minutes: a rotation on a timer, not a vote. (round 5, answer 4)
- Team modes are unchanged: first to 5 round wins, 2-minute rounds, the highest team total health wins at time-out, and a roll plus 15-second reroll window before each round. The 2-minute round limit now applies to team modes only. (round 5, preamble and answer 5)
- Why: designer's answers to the Core.md open questions (round 5).
- Decided by: Jaketa12 (designer), except the platform fact (Roblox).

## 2026-11-30 — Loadout and rerolls (round 5)
- In casual free-for-all, every player's rolled slots (primary, secondary and gadget/utility, never the knife) are rerolled for free every minute, whether they want it or not. (round 5, preamble and answer 2)
- reading: the every-minute reroll applies to ranked free-for-all too, and not to team modes, which keep the roll plus 15-second reroll window before each round. Needs confirming. (round 5, preamble)
- Launch gadgets, decided for now (the designer's words: "gadgets are good for now"): Frag grenade, Smoke grenade, Flashbang and Impulse grenade, with a Med-stim to test later. This was Claude's round 4 recommendation; the designer OK'd it. (round 5, answer 7)
- Weapon pool split: about 5 primaries, 4 secondaries and 4 gadgets, plus the standard knife. This was Claude's round 4 recommendation; the designer OK'd it ("sure"). (round 5, answer 8)
- Reroll prices in Robux and in coins were not answered and stay open (can wait).
- Why: designer's answers to the Core.md open questions (round 5).
- Decided by: Jaketa12 (designer); the gadget list and the split are Claude's round 4 picks, OK'd by the designer.

## 2026-11-30 — Ranks (round 5)
- Rank names, lowest to highest: Bronze, Silver, Gold, Platinum, Diamond, Master, Apex. This was Claude's round 4 recommendation; the designer OK'd it ("good"). (round 5, answer 9)
- The top tier (Apex) is counted per mode. For now it is the top 100 in each mode; it switches to the top 1,000 per mode once the game is popular. Open: when and how the switch happens. (round 5, answer 10)
- Why: designer's answers to the Core.md open questions (round 5).
- Decided by: Jaketa12 (designer); the rank names are Claude's round 4 pick, OK'd by the designer.

## 2026-11-30 — VIP (round 5)
- All VIP get more XP, more coins and more rerolls. (round 5, answer 11)
- VIP players in restricted countries (ArePaidRandomItemsRestricted) get no rerolls, so VIP is cheaper for them; they still get the extra XP and coins. This replaces Claude's round 4 recommendation (bonus XP per match instead of the free reroll). (round 5, answer 11)
- Open: how many free rerolls VIP gets (it was one per round; "more rerolls" may mean that, or more), and how VIP's free rerolls work in free-for-all, where everyone is rerolled every minute. The bonus sizes and both VIP prices are open too and can wait, with reroll prices. (round 5, answer 11)
- Platform rule (Roblox): one pass can't be priced differently for players or groups we choose, such as restricted players. Each pass has one default price, and Roblox's regional pricing (on by default for passes) lowers it by a player's economic location, to between 30% and 100% of the default, not by ArePaidRandomItemsRestricted. So a cheaper VIP for restricted players needs a second pass: for example "VIP" (more XP, coins and rerolls) and a lower-priced "VIP Lite" (more XP and coins, no rerolls). No Roblox rule we found forbids this, but none explicitly allows it either (unconfirmed); describe the cheaper pass accurately. Rerolls that come with a paid pass are very likely an indirect paid random item (inferred from the policy's "re-roll tokens" example, unconfirmed), and leaving them out for restricted players matches the policy's "remove or hide" option. Implementation: on the server, check PolicyService:GetPolicyInfoForPlayerAsync once per session (in pcall, cached) and grant perks by the pass owned and the player's current policy. Full VIP gives rerolls only when ArePaidRandomItemsRestricted is false, so a restricted full-VIP owner gets the Lite perks. Roblox can't hide a pass by country; only our own shop can show VIP Lite to restricted players and VIP to everyone else. Roblox publishes no list of restricted countries, so check the flag per player. This is Roblox policy and implementation, not a design choice. Sources: https://devforum.roblox.com/t/introducing-regional-pricing-for-passes/3621382 ; https://create.roblox.com/docs/production/monetization/regional-pricing ; https://create.roblox.com/docs/production/monetization/paid-random-items ; https://create.roblox.com/docs/reference/engine/classes/PolicyService
- Why: designer's answers to the Core.md open questions (round 5).
- Decided by: Jaketa12 (designer), except the platform rule (Roblox policy).

## 2026-11-30 — Loadout and rerolls (round 4)
- The knife slot holds one standard knife, the same for everyone. It is not rolled and not owned, and a reroll doesn't change it. Knife skins show on it, since each skin belongs to one weapon. (round 4, answer 1)
- The roll window before each round is 15 seconds. (round 4, answer 3) → replaced 2026-11-30 (round 5), free-for-all only: every player's rolled slots are rerolled for free every minute (decided for casual; reading: ranked too); team modes keep the 15-second window before each round
- Paid rerolls are unlimited within the roll window. (round 4, answer 4) → 2026-11-30 (round 5): free-for-all has no roll window (everyone is rerolled every minute); when paid rerolls can be bought there is open (open in [[Core]])
- VIP gives one free reroll per round. (round 4, answer 5) → 2026-11-30 (round 5): VIP gets more rerolls; how many is open
- Restricted VIP players (who can't see rerolls) get something else instead of the free reroll. What they get is not decided. (round 4, answer 6) → replaced 2026-11-30 (round 5): all VIP get more XP, coins and rerolls; restricted players get no rerolls, so VIP is cheaper for them, and they keep the extra XP and coins
- Rerolls can be bought with Robux and with coins. Coin rerolls are expensive. Prices are not decided. (round 4, answer 7)
- Platform rule (Roblox): coin rerolls count as paid random items, because coins are sold for Robux. So restricted players get them hidden too, like the Robux reroll and the crates (round 3, answer 8), and their odds are shown before purchase. This coverage is Roblox policy, not a design choice. (round 4, answer 7)
- Recommended, not decided (Claude's pick, pending the designer's OK; the designer said "you tell me"): 4 launch gadgets for the gadget/utility slot. Frag grenade: area damage that chips team total health, which the time-out rule uses. Smoke grenade: blocks sightlines, a way out of a bad roll against a long gun. Flashbang: a short blind, flashy. Impulse grenade: a blast that launches you, which fits the slide, sprint and vault movement. A 5th to test later: Med-stim, a small heal over time. It swings the most-total-health time-out, so playtest it before launch. With 10-15 weapons in total, that could be about 5 primaries, 4 secondaries and 4 gadgets. (round 4, answer 2) → decided 2026-11-30 (round 5): the designer OK'd the 4 gadgets for now (Med-stim to test later) and the split of about 5 primaries, 4 secondaries and 4 gadgets
- Recommended, not decided (Claude's pick, pending the designer's OK): instead of the free reroll, restricted VIP players get a fixed, non-random perk, such as bonus XP per match. It keeps VIP worth buying without a paid random item. (round 4, answer 6) → replaced 2026-11-30 (round 5): all VIP get more XP, coins and rerolls; restricted players get no rerolls, so VIP is cheaper for them
- Why: designer's answers to the Core.md open questions (round 4).
- Decided by: Jaketa12 (designer), except the platform rule (Roblox policy) and Claude's recommendations (pending). → 2026-11-30 (round 5): the gadget recommendation was OK'd and the restricted VIP one replaced

## 2026-11-30 — Free-for-all (round 4)
- Casual free-for-all is an always-running, drop-in free-for-all in each lobby. Anyone can join, and players are rewarded per placement. (round 4, answer 8) → decided 2026-11-30 (round 5): placement is calculated from kills and damage; no player cap of its own
- Ranked free-for-all is 5 rounds. reading: exactly 5 rounds, not first to 5 round wins, with players placed by round wins, then damage dealt (the round 3 placement rule). Needs confirming. (round 4, answer 8) → replaced 2026-11-30 (round 5): ranked free-for-all is one 5-minute round, with no rounds, and ELO/MMR comes from kills
- Open (in [[Core]]): casual free-for-all has no rounds or match end, so how placement is measured, when players roll and reroll, how many players a lobby holds and how its map is chosen are open. (round 4, answer 8) → decided 2026-11-30 (round 5): placement is calculated from kills and damage (when rewards pay out is still open); every player's rolled slots are rerolled for free every minute; no player cap of its own (reading: the lobby server's max players is the cap; how many a server holds is open); the map changes every 30 minutes
- The free-for-all round rules decided earlier (the last player standing wins, the most damage dealt wins at time-out, a drawn round scores nobody) now apply to ranked free-for-all only. (round 4, answer 8) → replaced 2026-11-30 (round 5): ranked free-for-all is one 5-minute round, with no rounds, so these round rules no longer apply anywhere
- Team modes are unchanged: still first to 5 round wins. (round 4, answer 8)
- Why: designer's answers to the Core.md open questions (round 4).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Ranks (round 4)
- The top tier is the top 1,000 players (the designer's words: "like the top 1k players"). reading: per mode, since each mode has its own ELO/MMR. Needs confirming. (round 4, answer 9) → replaced 2026-11-30 (round 5): counted per mode; the top 100 in each mode for now, switching to the top 1,000 per mode once the game is popular
- Recommended, not decided (Claude's pick, pending the designer's OK; the designer said "you tell me"): the 7 tiers, lowest to highest, are Bronze, Silver, Gold, Platinum, Diamond, Master, and Apex for the top 1,000. Classic metal names read instantly for new players, and Apex is a leaderboard spot, not an ELO/MMR threshold. (round 4, answer 9) → decided 2026-11-30 (round 5): the designer OK'd the names; the top tier is the top 100 per mode for now
- Why: designer's answers to the Core.md open questions (round 4).
- Decided by: Jaketa12 (designer), except the tier names (Claude's recommendation, pending). → decided 2026-11-30 (round 5)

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
- Open: which gadgets/utility items are at launch. The designer doesn't know yet. (round 3, answer 3) → recommended 2026-11-30 (round 4): frag, smoke, flashbang and impulse grenades, with a med-stim to test; still pending the designer's OK → decided 2026-11-30 (round 5): the designer OK'd that list for now
- Every weapon kills with one headshot. The answer was "yes prob all"; treated as decided. (round 3, answer 4)
- Before each round there is a roll time window, and players can reroll during it, in standard (casual) and ranked. (round 3, preamble) → 2026-11-30 (round 4): casual free-for-all has no rounds, so when its players roll and reroll is open (open in [[Core]]) → replaced 2026-11-30 (round 5), free-for-all only: every player's rolled slots are rerolled for free every minute (decided for casual; reading: ranked too); team modes keep the roll window
- Open: how long the roll window is. (round 3, preamble) → decided 2026-11-30 (round 4): 15 seconds
- The paid reroll is allowed in all modes, ranked included. This is the designer's call. The [[vision|Vision]] says the randomized loadout "has to be fair". (round 3, answer 5)
- The reroll is paid per reroll: a repeatable developer product. (round 3, answer 6) → decided 2026-11-30 (round 4): unlimited paid rerolls within the roll window, bought with Robux or with coins (coin rerolls are expensive) → 2026-11-30 (round 5): free-for-all has no roll window (everyone is rerolled every minute); when paid rerolls can be bought there is open (open in [[Core]])
- VIP (a game pass) gives a free reroll. Open: how often (per round, per match or per day). (round 3, answer 6) → decided 2026-11-30 (round 4): one free reroll per round → 2026-11-30 (round 5): VIP gets more rerolls; how many is open
- A reroll rerolls all slots. reading: that includes the knife slot if knives are rolled. Needs confirming along with the knife question. (round 3, answer 7) → decided 2026-11-30 (round 4): the knife is one standard knife, so a reroll doesn't touch it
- Why: the designer's round 3 preamble ("it needs to be pay to win in a way all games are like that") and answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Matches and free-for-all (round 3)
- No match cap. (round 3, answer 9)
- reading: "last one standing" means free-for-all rounds are won by the last player standing, and free-for-all keeps first to 5 round wins like the other modes, since the drawn-round and placement answers assume several free-for-all rounds. Needs confirming. (round 3, answer 9) → replaced 2026-11-30 (round 4): casual free-for-all is an always-running, drop-in free-for-all in each lobby, rewarded per placement; ranked free-for-all is 5 rounds (reading: exactly 5) and keeps the last-player-standing round rule → replaced 2026-11-30 (round 5): ranked free-for-all is one 5-minute round, with no rounds, and ELO/MMR comes from kills
- A drawn free-for-all round: nobody scores. (round 3, answer 10) → replaced 2026-11-30 (round 4): applies to ranked free-for-all only → replaced 2026-11-30 (round 5): no longer applies; ranked free-for-all has no rounds
- Team time-out with equal total health and equal damage dealt: drawn round, nobody scores. (round 3, answer 11)
- Parties can queue in ranked free-for-all too. (round 3, answer 12)
- Why: designer's answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Ranks (round 3)
- 7 rank tiers. Names come later. (round 3, answer 13) → decided 2026-11-30 (round 4): the top tier is the top 1,000 players (reading: per mode); tier names are Claude's recommendation, still pending the designer's OK → decided 2026-11-30 (round 5): names are Bronze, Silver, Gold, Platinum, Diamond, Master and Apex; the top tier is counted per mode, the top 100 for now (the top 1,000 once the game is popular)
- Ranked free-for-all placement: round wins first, then damage dealt. (round 3, answer 14) → replaced 2026-11-30 (round 5): ranked free-for-all ELO/MMR comes from kills, and there are no rounds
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
- Platform rule (Roblox), updated: coins are sold for Robux, so anything random bought with coins is covered by the paid random items rules (odds shown before purchase, restricted players handled). VIP is bought with Robux, so its free reroll is likely an indirect paid random item too. This coverage is Roblox policy, not a design choice. The designer chose to hide the reroll and crates from restricted players (answer 8, above), so restricted VIP players wouldn't get the free reroll. Open: say so in VIP's description, or give them something else instead (open in [[Core]]). The rest of the Platform rule bullet in the earlier 2026-11-30 Monetization and cosmetics entry stands. (round 3, answers 6, 8 and 16) → decided 2026-11-30 (round 4): restricted VIP players get something else instead (what is Claude's recommendation, pending), and coin rerolls are hidden from restricted players too → replaced 2026-11-30 (round 5), restricted VIP: all VIP get more XP, coins and rerolls; restricted players get no rerolls, so VIP is cheaper for them (see the platform rule in VIP (round 5))
- Why: the designer's round 3 preamble ("it needs to be pay to win in a way all games are like that") and answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer), except the platform rule (Roblox policy) and the coin recommendation (Claude, replaced in round 4).

## 2026-11-30 — Look (round 3)
- The visual style follows the Knife Tools map references: [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Arena-Skyline-Edge]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]] and [[KT-Blockout-Arena-Cover-Layout]]. The answer was "the map reference". (round 3, answer 20)
- The top rule in [[Core]] becomes: a similar style to their maps, built with our own models and assets, never their art or names. (round 3, answer 20)
- Why: designer's answers to the Core.md open questions (round 3).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Rounds and matches
- A match is first to 5 round wins. (round 2, answer 6) → replaced 2026-11-30 (round 4), free-for-all only: casual free-for-all is an always-running, drop-in mode and ranked free-for-all is 5 rounds; team modes stay first to 5 → replaced 2026-11-30 (round 5): ranked free-for-all is one 5-minute round, with no rounds
- Rounds are 2 minutes, and a match is first to 5 rounds. (round 2, answer 7) → replaced 2026-11-30 (round 4), free-for-all only: ranked free-for-all is 5 rounds; team modes stay first to 5 → replaced 2026-11-30 (round 5), free-for-all only: ranked free-for-all is one 5-minute round; 2-minute rounds are for team modes only
- reading: the [[vision|Vision]]'s "A match should be max 2 to 3 minutes" is taken as the round length, and a match has no separate cap. Needs confirming. In team modes a 5-4 match is 9 rounds: up to 18 minutes of round time, plus votes, reveals and countdowns. Free-for-all with N players can run up to 4N+1 rounds before anyone reaches 5 wins, and drawn rounds that score nobody add more. Open: whether free-for-all needs its own target or a cap. (round 2, answer 7) → decided 2026-11-30 (round 3): no match cap, and free-for-all has no separate cap (reading: it keeps first to 5) → replaced 2026-11-30 (round 4): casual free-for-all is an always-running, drop-in free-for-all in each lobby, rewarded per placement; ranked free-for-all is 5 rounds (reading: exactly 5) → replaced 2026-11-30 (round 5): ranked free-for-all is one 5-minute round, with no rounds
- Free-for-all: the last player alive wins; at time-out, the player who dealt the most damage wins. The designer didn't object to this reading, so it is confirmed. (round 2, answer 8) → replaced 2026-11-30 (round 4): applies to ranked free-for-all only → replaced 2026-11-30 (round 5): no longer applies; ranked free-for-all has no rounds
- Free-for-all: a damage tie at time-out is a draw. (round 2, answer 8) → decided 2026-11-30 (round 3): a drawn free-for-all round scores nobody → replaced 2026-11-30 (round 4): applies to ranked free-for-all only → replaced 2026-11-30 (round 5): no longer applies; ranked free-for-all has no rounds
- Team time-out: the team with the highest total health wins; if tied, damage dealt decides. Kills are not used. This replaces round 1's "kills or damage dealt" (answer 17). (round 2, answer 9) → 2026-12-01: not in 1v1, where equal health is a draw
- Open: a team time-out with equal total health and equal damage dealt has no rule yet. (round 2, answer 9) → decided 2026-11-30 (round 3): drawn round, nobody scores
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Loadouts and rerolls
- Loadout slots: primary, secondary and gadget/utility. (round 2, answer 2) → replaced 2026-11-30 (round 3): a separate knife slot plus primary, secondary and gadget/utility, so every player is guaranteed a knife
- The "other types" of weapons are gadgets/utility. (round 2, answer 3)
- Before each round, each slot (primary, secondary, gadget/utility) is rolled. (round 2, answer 1) → replaced 2026-11-30 (round 3): the slots are now knife, primary, secondary and gadget/utility; whether the knife is rolled is open → decided 2026-11-30 (round 4): the knife is one standard knife for everyone, not rolled → replaced 2026-11-30 (round 5), free-for-all only: every player's rolled slots are rerolled for free every minute (decided for casual; reading: ranked too); team modes still roll before each round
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
- The map vote happens once per match. (round 2, answer 10) → 2026-11-30 (round 4): casual free-for-all has no matches, so how its map is chosen is open (open in [[Core]]) → decided 2026-11-30 (round 5): casual free-for-all's map changes every 30 minutes (a timed rotation, not a vote); ranked free-for-all keeps the once-per-match vote
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Ranks
- Players lose ELO/MMR on a loss. (round 2, answer 11) → 2026-11-30 (round 5): ranked free-for-all ELO/MMR comes from kills; how, including any loss, is open
- Probably 6-7 rank tiers. Names are not decided. (round 2, answer 12) → decided 2026-11-30 (round 3): 7 tiers; names later → decided 2026-11-30 (round 5): names are Bronze, Silver, Gold, Platinum, Diamond, Master and Apex
- Each mode has its own ELO/MMR. (round 2, answer 13)
- Ranked free-for-all gives ELO/MMR by placement. (round 2, answer 14) → decided 2026-11-30 (round 3): placement is by round wins, then damage dealt → replaced 2026-11-30 (round 5): ranked free-for-all ELO/MMR comes from kills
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
- A match is several rounds: first to a set score of round wins. The score is open (open in [[Core]]). (answer 12) → decided 2026-11-30 → replaced 2026-11-30 (round 4), free-for-all only: casual free-for-all is an always-running, drop-in mode → replaced 2026-11-30 (round 5), free-for-all only: ranked free-for-all is one 5-minute round, with no rounds; team modes stay first to 5
- Each round has a hard max timer, not a target length. (answer 14)
- The round timer is 2 minutes. (answer 15) → replaced 2026-11-30 (round 5), free-for-all only: ranked free-for-all is one 5-minute round; team modes keep 2 minutes
- The health time-out is triggered by the per-round timer (answer 16). Whether a match also has a cap is open (open in [[Core]]). → answered 2026-11-30 as a reading (no cap); needs confirming → decided 2026-11-30 (round 3): no match cap
- A total-health tie at time-out is broken by kills or damage dealt. Which comes first is open (open in [[Core]]). (answer 17) → replaced 2026-11-30: if tied, damage dealt decides; kills are not used
- Free-for-all winner, reading: the last player alive wins; if the round timer runs out, the player who dealt the most damage wins. Needs confirmation (the answer was "last alive with damage dealt"), and a damage tie has no rule yet (open in [[Core]]). (answer 3) → decided 2026-11-30 → replaced 2026-11-30 (round 4): applies to ranked free-for-all only; casual free-for-all is an always-running, drop-in mode rewarded per placement → replaced 2026-11-30 (round 5): no longer applies; ranked free-for-all has no rounds
- Unresolved: the [[vision|Vision]] says "A match should be max 2 to 3 minutes". 2-minute rounds with first-to-N means a match can run longer than that. Not settled yet (open in [[Core]]). → answered 2026-11-30 as a reading (it means per round); needs confirming → decided 2026-11-30 (round 3): no match cap
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Loadouts and weapons
- The weapon pool has knives, guns and other weapon types. Which other types is open (open in [[Core]]). (answer 8) → decided 2026-11-30
- About 10-15 weapons at launch. (answer 9) → decided 2026-11-30 (round 5): about 5 primaries, 4 secondaries and 4 gadgets, plus the standard knife
- A loadout has several slots. How many, and which types, is open (open in [[Core]]). (answer 10) → decided 2026-11-30 → replaced 2026-11-30 (round 3): a knife slot plus primary, secondary and gadget/utility
- Only headshots can kill in one shot. Whether every weapon's headshot does is open (open in [[Core]]). (answer 11) → answered 2026-11-30 as a reading (probably all); needs confirming → decided 2026-11-30 (round 3): every weapon kills with one headshot
- The loadout re-rolls every round. (answer 13) → replaced 2026-11-30 (round 5), free-for-all only: every player's rolled slots are rerolled for free every minute (decided for casual; reading: ranked too)
- The rolled loadout is revealed just before the fight. (answer 7) → 2026-11-30 (round 5): in free-for-all the rolled slots also change every minute, mid-fight (decided for casual; reading: ranked too)
- Still open: how the roll stays fair. The designer is not sure yet (open in [[Core]]). (answer 6) → partly decided 2026-11-30 (each slot is rolled before each round; own or shared roll still open) → decided 2026-11-30 (round 3): each player rolls their own slots, with a guaranteed knife slot
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Modes and queue
- Players queue from lobby pads and from a menu. (answer 1) → 2026-12-01: confirmed; the menu is global matchmaking with your party, and nobody is queued automatically
- After a match the player picks: back to the lobby or requeue. (answer 2) → 2026-12-01: confirmed; nobody is requeued without choosing
- Ranked exists for every mode: 1v1, 2v2, 3v3, 4v4 and free-for-all. (answer 4)
- Parties can queue in all team modes. Ranked team modes and free-for-all are open (open in [[Core]]). (answer 5) → decided 2026-11-30 (whether that includes ranked free-for-all still open) → decided 2026-11-30 (round 3): ranked free-for-all included
- Map vote in all modes, ranked included. How often (once per match or every round) is open (open in [[Core]]). (answer 18) → decided 2026-11-30 → 2026-11-30 (round 4): casual free-for-all is drop-in; its map choice is open in [[Core]] → decided 2026-11-30 (round 5): casual free-for-all's map changes every 30 minutes (a timed rotation, not a vote)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Progression and monetization
- Ranks come from ELO/MMR: you gain ELO/MMR per win, and set ELO/MMR thresholds give set ranks. ELO loss, tiers, one ELO or one per mode, and ranked free-for-all gains are open (open in [[Core]]). (answer 19) → decided 2026-11-30 (tier count probably 6-7; names still open) → decided 2026-11-30 (round 3): 7 tiers; names later → decided 2026-11-30 (round 5): tier names Bronze to Apex; ranked free-for-all ELO/MMR comes from kills
- Casual matches pay XP and coins; ranked matches pay XP, coins and ELO. What XP levels up is open (open in [[Core]]). (answer 23) → decided 2026-11-30
- One in-game currency: coins. Robux purchases are separate. What coins buy is open (open in [[Core]]). (answer 21) → partly decided 2026-11-30 (coins buy wraps; the rest is open, Claude's recommendation pending) → decided 2026-11-30 (round 3): coins are also sold for Robux; what else coins buy is still open → decided 2026-11-30 (round 4): coins also buy rerolls, which are expensive
- Skins that change a weapon's look (as opposed to wraps) are bought with Robux. How crates and wraps are obtained is open (open in [[Core]]). The [[vision|Vision]] says players "unlock skins"; whether look-changing skins can also be earned is open (open in [[Core]]). (answer 20) → decided 2026-11-30 (which pass track gives skins still open) → decided 2026-11-30 (round 3): both tracks, but only 1 skin on the free track → decided 2026-11-30 (round 4): account levels also give skins → decided 2026-11-30 (skins clarification): a skin changes the whole look of a weapon or gadget, its model and shape, and keeps its function; a wrap only changes the surface finish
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
