# Weapon feel

How our weapons should feel. The vision names no weapons, only that there will be a lot. Decided (see [[Decisions]]): knives, guns and gadgets/utility are in the pool, about 10-15 at launch: about 5 primaries, 4 secondaries and 4 gadgets, plus the standard knife; the launch gadgets are the Frag grenade, Smoke grenade, Flashbang and Impulse grenade, with a Med-stim to test later; a loadout has a guaranteed knife slot with one standard knife for everyone, plus primary, secondary and gadget/utility, each rolled before every round and revealed just before the fight; in casual free-for-all (reading: ranked too) everyone's three rolled slots also reroll for free every minute, wanted or not; in team modes players can reroll those three slots during a 15-second roll window before each round, with unlimited paid rerolls in that window; paid rerolls are allowed in every mode, ranked included (when free-for-all players can buy one is open, see [[Core]]; the vision says the loadout "has to be fair"), all VIP get more rerolls (players in restricted countries get a cheaper VIP with none), and rerolls can also be bought with coins, at a high price; every weapon kills with one headshot, and only headshots kill in one shot. "Techie" means movement tech (slide, sprint, vault), so every weapon must feel good while sliding, sprinting and vaulting. Visual style: follows the Knife Tools map references (03-Maps), built with our own models and assets, never their art or names. Numbers go in `src/shared/Weapons`; this note is the why.

## Knife
- The vision wants the whole game flashy, smooth, fast and techie; the knife should carry that.
- The vision's loadout is randomized but fair. Decided: everyone carries the same standard knife in its own slot every round; it isn't rolled or owned, and rerolls never touch it. That makes it the most-used weapon, so its feel matters most.
- Sits low, just right of centre, both arms in view, crosshair clear: [[KT-Knife-Viewmodel-Rooftop-Duel]].
- Big enough to show its skin or wrap. A skin belongs to one weapon and everyone carries the knife every round, so knife skins are the most-seen cosmetic: [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Our own knife and arm models, not their ring-handle knife: [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-Knife-Viewmodel-Rooftop-Duel]].

## Gun
- No reference shows a gun; Knife Tools is knife-only.
- Guns are in the pool with knives and gadgets/utility (Decided, see [[Decisions]]), rolled before every round (every minute in casual free-for-all; reading: ranked too) like everything else.
- Flashy, smooth and fast like the rest of the game (vision), and it must handle well while sliding, sprinting and vaulting.
- Every gun kills with one headshot, and only headshots kill in one shot (Decided), so a body hit never kills outright and the total-health time-out stays meaningful.
- Same low framing and dot crosshair as the knife, so going from knife to gun feels smooth: [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Open: recoil, fire feel, reload, aim-down-sights or not.

## Shared (recoil, hit feedback, sound, camera)
- Flashy, smooth, fast and techie. (vision)
- The vision's time-out rule (most total team health wins) makes every hit count, so every hit should read, not just kills.
- One viewmodel framing and a dot crosshair for every weapon: [[KT-Knife-Viewmodel-Rooftop-Lane]].
- In free-for-all the loadout changes every minute, so a weapon swap has to read instantly.
- Layered kill-confirm: red hit flash, damage number with weapon icon, "Eliminated" banner, itemised XP: [[KT-Kill-Confirm-Hit-Feedback]].
- A sound cue per XP line; glow and animate it instead of plain white text: [[KT-Kill-Confirm-XP-Popup]].
- Big coloured round-end banner; kill feed and recap show the rolled weapon: [[KT-Round-Won-Banner-Kill-Feed]].
- Big centre 3-2-1, then straight into combat with the same spawn framing: [[KT-Round-Start-Countdown]].
- Camera bob and movement can't be judged from stills: [[KT-Knife-Viewmodel-Rooftop-Lane]].

## Open questions
- How much gun recoil and camera kick before it stops feeling smooth? What should firing feel like?
- Launch gadgets are Decided (see [[Core]]): frag, smoke, flashbang and impulse grenades, with a med-stim to test later. How should each one feel?
- With the standard knife in its own slot, what can land in primary and what in secondary? The split is Decided: about 5 primaries, 4 secondaries and 4 gadgets.
- Movement is slide, sprint and vault (Decided); the designer's video references may add more and will set the feel.
