# Weapon feel

How our weapons should feel. The vision names no weapons, only that there will be a lot. Decided (see [[Decisions]]): knives, guns and gadgets/utility are in the pool, about 10-15 at launch; a loadout has three slots (primary, secondary, gadget/utility), each rolled before every round and revealed just before the fight, and players can buy a cheap reroll; only headshots can kill in one shot, probably with every weapon (to confirm). "Techie" means movement tech (slide, sprint, vault), so every weapon must feel good while sliding, sprinting and vaulting. Visual style: like the Knife Tools references for now, with references from other games still to come (reading, to confirm); our own models, never their art or assets. Numbers go in `src/shared/Weapons`; this note is the why.

## Knife
- The vision wants the whole game flashy, smooth, fast and techie; the knife should carry that.
- The vision's loadout is randomized but fair. Decided: each slot is rolled before every round and no mode lets you pick a fixed owned weapon, so a knife gets rolled like anything else and no knife is "yours".
- Sits low, just right of centre, both arms in view, crosshair clear: [[KT-Knife-Viewmodel-Rooftop-Duel]].
- Big enough to show its skin or wrap (a skin belongs to one weapon and shows when you roll it): [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Our own knife and arm models, not their ring-handle knife; visual style like the Knife Tools references for now (to confirm, see [[Decisions]]): [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-Knife-Viewmodel-Rooftop-Duel]].

## Gun
- No reference shows a gun; Knife Tools is knife-only.
- Guns are in the pool with knives and gadgets/utility (Decided, see [[Decisions]]), rolled before every round like everything else.
- Flashy, smooth and fast like the rest of the game (vision), and it must handle well while sliding, sprinting and vaulting.
- Only headshots can kill in one shot (Decided), probably with every gun (to confirm), so a body hit never kills outright and the total-health time-out stays meaningful.
- Same low framing and dot crosshair as the knife, so a knife-to-gun roll feels smooth: [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Open: recoil, fire feel, reload, aim-down-sights or not.

## Shared (recoil, hit feedback, sound, camera)
- Flashy, smooth, fast and techie. (vision)
- The vision's time-out rule (most total team health wins) makes every hit count, so every hit should read, not just kills.
- One viewmodel framing and a dot crosshair for every weapon: [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Layered kill-confirm: red hit flash, damage number with weapon icon, "Eliminated" banner, itemised XP: [[KT-Kill-Confirm-Hit-Feedback]].
- A sound cue per XP line; glow and animate it instead of plain white text: [[KT-Kill-Confirm-XP-Popup]].
- Big coloured round-end banner; kill feed and recap show the rolled weapon: [[KT-Round-Won-Banner-Kill-Feed]].
- Big centre 3-2-1, then straight into combat with the same spawn framing: [[KT-Round-Start-Countdown]].
- Camera bob and movement can't be judged from stills: [[KT-Knife-Viewmodel-Rooftop-Lane]].

## Open questions
- How much gun recoil and camera kick before it stops feeling smooth? What should firing feel like?
- Which gadgets and utility items go in the gadget/utility slot, and how should they feel?
- Which weapons can land in primary and which in secondary?
- Confirm: does every weapon kill with one headshot?
- Movement is slide, sprint and vault (Decided); the designer's video references may add more and will set the feel.
