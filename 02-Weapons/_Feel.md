# Weapon feel

How our weapons should feel. The vision names no weapons, only that there will be a lot. Decided (see [[Decisions]]): knives, guns and gadgets/utility are in the pool, about 10-15 at launch: about 5 primaries, 4 secondaries and 4 gadgets, plus the standard knife; the launch gadgets are the Frag grenade, Smoke grenade, Flashbang and Impulse grenade, with a Med-stim to test later; a loadout has a guaranteed knife slot with one standard knife for everyone, plus primary, secondary and gadget/utility, each rolled before every round and revealed just before the fight; in casual free-for-all (reading: ranked too) everyone's three rolled slots also reroll for free every minute, wanted or not; in team modes players can reroll those three slots during a 15-second roll window before each round, with unlimited paid rerolls in that window; paid rerolls are allowed in every mode, ranked included (when free-for-all players can buy one is open, see [[Core]]; the vision says the loadout "has to be fair"), all VIP get more rerolls (players in restricted countries get a cheaper VIP with none), and rerolls can also be bought with coins, at a high price; every weapon kills with one headshot, and only headshots kill in one shot. "Techie" means movement tech (slide, sprint, vault), so every weapon must feel good while sliding, sprinting and vaulting. Visual style: follows the Knife Tools map references (03-Maps), built with our own models and assets, never their art or names. Numbers go in `src/shared/Weapons`; this note is the why.

References: Knife Tools (KT-), RIVALS (RV-, our first gun references) and other games' weapon skins (Skin-Refs-), with overviews in [[Knife-Tools-Breakdown]] and [[Teammate-References-Breakdown]]. Cues taken from references are suggestions until the designer decides them.

## Knife
- The vision wants the whole game flashy, smooth, fast and techie; the knife should carry that.
- The vision's loadout is randomized but fair. Decided: everyone carries the same standard knife in its own slot every round; it isn't rolled or owned, and rerolls never touch it. That makes it the most-used weapon, so its feel matters most.
- Sits low, just right of centre, both arms in view, crosshair clear: [[KT-Knife-Viewmodel-Rooftop-Duel]].
- Big enough to show its skin or wrap. A skin belongs to one weapon and everyone carries the knife every round, so knife skins are the most-seen cosmetic: [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Our own knife and arm models, not their ring-handle knife: [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-Knife-Viewmodel-Rooftop-Duel]].
- None of the 98 skin images shows a knife, so knife skins are ours to design. Suggestion: put one motif on the blade face the low framing shows: [[Skin-Refs-Valorant]], [[Skin-Refs-Call-of-Duty]], [[Skin-Refs-COD-Mobile]]. Decided 2026-11-30: a skin changes the whole model and a wrap only the finish, so a knife skin is a whole new knife model that works the same ([[Decisions]]).
- Suggestion: carry the knife in the lobby too, so its skin stays on show between matches: [[KT-Lobby-Ranked-Runway-Quests]].

## Gun
- Knife Tools is knife-only; the first gun references are RIVALS screenshots: [[RV-Wildcat-Wrap-Viewmodel-Warehouse]], [[RV-Dockyard-Rooftop-Sniper-Overlook]], [[RV-Duel-HUD-Loadout-Hotbar]].
- Guns are in the pool with knives and gadgets/utility (Decided, see [[Decisions]]), rolled before every round (every minute in casual free-for-all; reading: ranked too) like everything else.
- Flashy, smooth and fast like the rest of the game (vision), and it must handle well while sliding, sprinting and vaulting.
- Every gun kills with one headshot, and only headshots kill in one shot (Decided), so a body hit never kills outright and the total-health time-out stays meaningful.
- Same low framing and dot crosshair as the knife, so going from knife to gun feels smooth: [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Their guns sit low near centre, and a wrap covers most of the gun while it's held: [[RV-Wildcat-Wrap-Viewmodel-Warehouse]], [[RV-Dockyard-Container-Yard]]. A scoped long gun sits low right and leaves the centre clear: [[RV-Dockyard-Rooftop-Sniper-Overlook]].
- Suggestion: ammo reads on the hotbar, with a big magazine count, a small reserve beside it and the held weapon's name above: [[RV-Duel-HUD-Loadout-Hotbar]].
- Open: recoil, fire feel, reload, ammo, aim-down-sights or not.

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
- Suggestion: a new roll must read instantly. Animate the rolled slots changing on the hotbar at every roll and reroll, name the held weapon, and keep the viewmodel clearly framed during swaps: [[RV-Duel-HUD-Loadout-Hotbar]].
- Suggestion: if gadgets recharge, show a cooldown bar on the gadget slot: [[RV-Wildcat-Wrap-Viewmodel-Warehouse]].
- Suggestion: skins and wraps must read at viewmodel size. Use one dominant colour and one focal motif on the faces the low framing shows, keep glow small and placed, keep the weapon recognisable (a wrap keeps the base outline; a skin keeps the weapon's size and key cues), and put nothing over the sights or the crosshair: [[Skin-Refs-Counter-Strike-2]], [[Skin-Refs-COD-Mobile]], [[Skin-Refs-Destiny-2]]. The [[Skin-Design-Guide]] (rules 3-8) adds limits on colours, detail size, daylight contrast and effects that could pass for game feedback.
- Suggestion: settings that keep movement smooth, such as Auto Sprint, a mobile sprint button, look sensitivity and a press-or-release throw for gadgets: [[KT-Settings-Controls]].
- Suggestion: a lobby try-out range with the whole pool, to tune feel and learn every weapon before rolling it: [[RV-Lobby-Weapons-Hall-Join-Duel]].

## Open questions
- How much gun recoil and camera kick before it stops feeling smooth? What should firing feel like?
- Launch gadgets are Decided (see [[Core]]): frag, smoke, flashbang and impulse grenades, with a med-stim to test later. How should each one feel?
- With the standard knife in its own slot, what can land in primary and what in secondary? The split is Decided: about 5 primaries, 4 secondaries and 4 gadgets.
- Movement is slide, sprint and vault (Decided); the designer's video references may add more and will set the feel.
- Ammo: a magazine with limited reserve and reloads, or unlimited reserve? (Q12 in [[Core]])
- Gadgets: single use per round in team modes (and per life or per minute roll in free-for-all), or a cooldown shown on the slot in every mode? (Q13 in [[Core]])
- Can the standard knife be thrown? Knife Tools has an "Instant Throw" setting, but what it throws is unclear. (Q14 in [[Core]])
- How much skin glow or effect is allowed in first person before it hides the target or the crosshair? Should heavy effects show only in menus and the loadout reveal? (Q19 in [[Core]])
