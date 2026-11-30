# Kill Confirm Hit Feedback
#feel #mechanic #ui
Source: Knife Tools screenshot · [[Knife-Tools-Breakdown]]

![[KT-Kill-Confirm-Hit-Feedback.png]]

## What it shows
A first-person kill in what looks like a 1v1 rooftop duel. The enemy flashes red with a big "999" next to a knife icon; a centre banner reads "Eliminated" plus their name, over "+50 XP Headshot" and "+100 XP Kill". The top bar shows 0:05, score 1-0 and a skull on the enemy portrait; top right looks like a kill-feed entry.

## What's good
- The kill reads instantly: flash, number, banner and XP stacked at screen centre.
- Itemised XP explains the reward (headshot plus kill).

## What we take
- Layered kill-confirm (hit flash, damage number, banner, itemised XP) in our own effects (visual style follows the Knife Tools map references in 03-Maps, built with our own models and assets, never their art or names; see [[Decisions]]); track it in [[_Feel]].
- Kill-feed entries with a weapon icon, so random loadouts read at a glance.

## Fit with the vision
- Supports the [[vision|Vision]]'s flashy, fast feel; Decided: ELO/MMR sets rank: win or loss in team modes, kills in ranked free-for-all ([[Decisions]]).
- 999 hints at one-hit kills (unclear if real damage). Decided: only headshots can one-shot, and this kill was a headshot. Body hits must leave health meaningful, since our time-out rule uses most total team health.

## Related
- [[KT-Kill-Confirm-XP-Popup]]: same XP reward moment
- [[KT-Round-Won-Banner-Kill-Feed]]: kill feed and round end
- [[KT-Duel-HUD-Timer-Scoreboard]]: same top bar
