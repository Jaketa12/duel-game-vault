# Knife Viewmodel 4v4 Arena
#knife #map #ui
Source: Knife Tools screenshot · [[Knife-Tools-Breakdown]]

![[KT-Knife-Viewmodel-4v4-Arena.png]]

## What it shows
A first-person 4v4 on a red and blue grid-block "PROTOTYPE" arena with a long ramp. Blocky grey arms hold a silver serrated knife with a black ring handle, lying across the lower centre, blade pointing left. A top bar shows four avatars per team, a 0:55 timer and 0-0 score; "100 HP" sits at bottom centre, and some distant players have green outlines (team unclear).

## What's good
- Minimal HUD: one top bar for all 8 players, timer and score, plus one HP bar.
- The knife sits low and leaves the centre crosshair clear.

## What we take
- The same top strip, plus a team-total-health number and a current-weapon icon.
- One shared viewmodel framing for every random weapon so swaps feel smooth; track it in [[_Feel]].
- Our own knife models, not this ring-handle design.

## Fit with the vision
- 4v4 fits the [[vision|Vision]]'s modes; the 0:55 timer fits team modes' 2-minute round max (Decided, see [[Decisions]]).
- The HP bar supports the most-total-team-health time-out rule.
- Clash: knife-only vs our randomized but fair loadouts; the greybox arena isn't a clash: visual style follows the Knife Tools map references (03-Maps), built with our own models and assets, never their art or names (see [[Decisions]]).

## Related
- [[KT-4v4-Team-Bar-HUD]]: same team top bar
- [[KT-Blockout-Arena-Cover-Layout]]: same arena style
- [[KT-Knife-Viewmodel-Rooftop-Duel]]: knife framing on another map
