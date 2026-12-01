# Skin Design Guide

How we design, build and ship skins and wraps. Source of truth: [[vision|Vision]]. Patterns from the 100 references: [[Skins-Breakdown]] (the per-game sort of the same list: [[Teammate-References-Breakdown]]). Design: [[Core]]. Decisions: [[Decisions]]. Weapon feel: [[_Feel]].

Marks: "(Vision)" means the vision's own words, "(Decided)" means a designer answer in [[Decisions]], and "Recommendation (pending designer OK)" means Claude's pick, waiting for the designer. "Suggestion" means an idea taken from a reference. "Unconfirmed" means research couldn't confirm it.

**Rewritten 2026-11-30 after the designer's clarification.** A skin replaces the look of the whole weapon or gadget, its model and shape, and keeps its function. A wrap only changes the surface finish (Decided, [[Decisions]]). The 15 concepts this guide had before only change textures on one shared base mesh, so they are now wraps (section 5). Section 4 has 15 new whole-model skins.

The references (the 100 skin images, and RIVALS) are for ideas only. Every design and name here is our own. RIVALS gave us the skin idea: an item becomes a different object and still does the same job. We never copy a RIVALS skin, its names or models, or its air horn.

Contents: [[#1. Rules for our skins and wraps|1. Rules]] · [[#2. Skins vs wraps|2. Skins vs wraps]] · [[#3. Rarity tiers|3. Rarity tiers]] · [[#4. 15 original skin concepts|4. Skin concepts]] · [[#5. 15 wrap concepts|5. Wrap concepts]] · [[#6. Pipelines|6. Pipelines]] · [[#7. Open questions|7. Open questions]]

## 1. Rules for our skins and wraps

"Base weapon" means a weapon's default model, the one everyone sees with no skin.

### Look and feel
1. **Flashy, smooth, fast.** The vision says "It should feel like flashy and like smooth. And fast." (Vision) For a skin or wrap:
   - Flashy means one clear idea, one bright accent and a real metal or gloss finish. For a skin, the transformation itself is the one idea.
   - Smooth means clean surfaces and gradients rather than noisy clutter. Effects fade in and out and never pop.
   - Fast means the idea reads in under a second, and every effect burst is over in about 1 second.
2. **Techie.** The vision says "It needs to feel techie." (Vision) "Techie" means movement tech, not a visual look (Decided), so skins don't have to be sci-fi. Still, a tech flavour fits the word, and sci-fi tech is the biggest reference theme (30 of 91, [[Skins-Breakdown]]). A skin may react to movement (slide, sprint, vault) with visuals only, never with a gameplay change.

### Readability
3. **The weapon stays instantly recognisable.** Loadouts are random, and in casual free-for-all everyone's rolled slots reroll every minute (Decided; ranked free-for-all: reading), so a swap has to read instantly ([[_Feel]]). A wrap keeps the base weapon's mesh and silhouette. A skin replaces the model but keeps the weapon's size envelope and the cues that say what it is (rules 13 to 15). Neither paint nor shape ever disguises one weapon, or one weapon type, as another.
4. **Design for the low viewmodel.** Every weapon sits low, just right of centre, with a dot crosshair ([[KT-Knife-Viewmodel-Rooftop-Lane]], [[_Feel]]). The player mostly sees the top and right side of the receiver and the top of the barrel, so the main idea goes there. On a skin, that is where the object's best-known feature goes (a dial, a lens, a gauge).
   - Use at most 2 main colours plus 1 accent. A single gradient, or light and dark tones of one colour (a camo's greys, a board seam), counts as one colour. Small details under about 5% of the visible surface (wear, scuffs, rust, thin trim) don't count. Each concept's colour list labels every colour's role.
   - Details smaller than about 8 px on the 1024 map are lost in first person.
5. **Read in the HUD and the kill feed.** The feed shows weapon icons, and showing the killer's skin there is a Suggestion ([[KT-4v4-Team-Bar-HUD]], [[Core]]). Recommendation (pending designer OK):
   - The kill feed shows the base weapon's silhouette in the skin's or wrap's main colours, so the weapon reads first and the cosmetic second.
   - The hotbar may show the skin's model, with the weapon's own name as the label. In cafinnell's RIVALS screenshots, the gadget slot shows the War Horn in its air horn skin, the label names the held weapon ("Revolver", "Wildcat"), and the Wildcat's icon doesn't show its wrap ([[RV-Duel-HUD-Loadout-Hotbar]], [[RV-Wildcat-Wrap-Viewmodel-Warehouse]]). That comes from two screenshots only (Unconfirmed).
6. **Work under our map look.** Maps follow the Knife Tools references (Decided): concrete rooftops in daylight, grey and beige walls, reddish panels, orange mesh fencing and wooden ramps ([[KT-Rooftop-Arena-Central-Tower]], [[KT-Knife-Viewmodel-Rooftop-Lane]]).
   - Mid-grey and beige looks vanish against concrete, so every skin and wrap needs clear value contrast. Use a dark body with a bright accent (the most common reference recipe, 14 of them) or a light body with a dark grip.
   - Glow reads weaker in daylight, so readability never depends on glow.
   - Test every skin and wrap in real map lighting.

### Fair play
7. **Effects never hide hits, smoke or the crosshair.**
   - Nothing crosses the centre of the screen, and no particle drifts into the crosshair area.
   - One exception: a knife skin's slash Trail. A first-person swing sweeps across the crosshair, so the slash Trail may cross the centre during the swing only. Keep its Lifetime at about 0.15 s or less, fade it out through WidthScale and Transparency, show it on your own viewmodel only, and never draw it over hit feedback.
   - No movement Trails on the viewmodel. A Roblox Trail leaves its segments in world space, so on a viewmodel moved to the camera every frame, a flick turn or a strafe sweeps the streak across the screen, crosshair included. A movement reaction uses something locked to the viewmodel instead, such as a ParticleEmitter with LockedToPart at Core.
   - Kill effects. The victim is exactly where the crosshair is, and in 4v4 or a crowded free-for-all the next target is often right behind. Recommendation (pending designer OK): a kill effect plays at the victim's feet, away from head height, as a flat ring or outline that never fills the crosshair area. It lasts 0.5 s or less, never draws over a living player and always draws under hit feedback.
   - Nothing looks like game feedback: no grey clouds (Smoke grenade), no white screen flashes (Flashbang), and no red flashes or pop-ups near the crosshair (hit feedback).
   - Hit flash, damage numbers and the "Eliminated" banner always draw over skin effects ([[KT-Kill-Confirm-Hit-Feedback]]). Every hit has to read, because the time-out counts total health ([[_Feel]]).
8. **No gameplay edge.**
   - Skins and wraps change nothing about the hitbox, the stats, the timings (equip, fire rate, reload, throw, fuse, cooldown), sound loudness and timing, muzzle flash size and visibility, or tracer width, brightness and length. Weapon parts never block or take hits: CanCollide, CanTouch and CanQuery are off on every skin part ([[#Skin pipeline]]).
   - The sight picture stays the base weapon's: the same iron sights or scope overlay, the same zoom, no clearer or wider view.
   - No laser lines or beams that show where the gun aims.
   - No skin or wrap is designed to blend into the map.
   - Effects are client-side visuals. The server never reads them.
   - RIVALS shows what to guard against. Its fan wiki says skins "change the shape and appearance of a weapon, with some skins affecting gameplay" (https://robloxrivals.miraheze.org/wiki/Wraps). Its skins page lists a knife skin with "a silent equip sound", a rifle skin that "can actually change the reload time" and adds small iron sights, and shield skins with a larger view (https://robloxrivals.miraheze.org/wiki/Skins). That page shows vandalism, so these examples are Unconfirmed. Each one would break this rule here.

### Platform and economy
9. **Mobile budget per equipped weapon.** Recommendation (pending designer OK). Wraps use only the SurfaceAppearance row; the effect rows are for skins (section 2). Mesh triangle budgets are in the [[#Skin pipeline]].

   | Item | Budget |
   |---|---|
   | SurfaceAppearance | One texture set, 4 maps at 1024 (plus the optional emissive mask, see [[#Wrap pipeline]]) |
   | ParticleEmitter | Up to 2: one continuous at about 10 particles per second or fewer, and one burst emitter fired with Emit() (about 24 particles or fewer) |
   | Beam or Trail | At most 1 |
   | PointLight | At most 1, Shadows off, Range 8 studs or less, toggled with Enabled |
   | Highlight | None during play. Inspect and shop screens only |
   | Kill effect | One burst of 32 particles or fewer, 0.5 s or shorter, at the victim's feet (rule 7), then cleaned up |

   Why these limits:
   - One emitter makes "up to 400 particles per second (100 per second on mobile)", and large or overlapping particles cost fill rate.
   - Light cost "rises exponentially" with range, and Roblox advises disabling shadows on moving objects.
   - The first rendered Highlight costs up to about 1 ms of GPU time on mobile.
   - Test every skin at the lowest and highest Editor Quality Level. Don't switch effects by UserGameSettings.SavedQualityLevel, and watch InstanceCount in the Developer Console.

   Sources: https://create.roblox.com/docs/effects/particle-emitters ; https://create.roblox.com/docs/effects/light-sources ; https://create.roblox.com/docs/effects/highlighting ; https://create.roblox.com/docs/performance-optimization/improve

   Casual free-for-all may hold up to Roblox's 200-player server cap (reading, [[Core]] Q5). Recommendation (pending designer OK): other players' weapons show only the model, texture set, glow, muzzle flash, kill effect and gadget detonation garnish (the garnish sits inside the base detonation, which everyone sees, and the thrower is rarely watching their own grenade). Continuous particles, beams and trails run only on your own viewmodel and in the inspect screen.
10. **Everything is original.** Every design and name is our own. Never copy, trace or name-check another game's skins, including the 100 references and RIVALS. RIVALS is our reference for the skin idea only, never for a skin, a name or a model, and never the air horn. Never use trademarked words. Image-generated decals must contain no logos, real brands or text copied from anywhere.
11. **One weapon per skin.** Each skin belongs to one weapon or gadget (Decided). Universal wraps are the only cross-weapon looks (Decided). The standard knife is carried every round, so knife skins are the most-seen cosmetic ([[_Feel]]).
12. **Crate odds and restricted players.** Crates are bought with Robux and hold wraps (Decided). That makes them paid random items, so every wrap's odds are shown before purchase, summing to 100%. Players flagged ArePaidRandomItemsRestricted get crates hidden (Decided; platform rule in [[Core]], https://create.roblox.com/docs/production/monetization/paid-random-items). No skins go in crates (Decided). Buying a chosen wrap with coins isn't random, so it needs no odds. Duplicate wraps from crates are open ([[Core]] Q18, [[RV-Backpack-Duplicate-Cosmetics]]).

### Skins: a new model, the same weapon
13. **Same function, same gameplay.** A skin keeps its weapon's function exactly (Decided, designer clarification 2026-11-30). How we hold that:
    - The stats come from the weapon's config module in `src/shared/Weapons`, the same for every skin (project rule).
    - The server checks every hit the same way: range, line of sight, fire rate, cooldown (project rule).
    - The muzzle and throw origins come from config, never from the skin's geometry. Skin attachments drive effects only.
    - The same timings: equip, fire, reload, throw, fuse and cooldown.
    - No gameplay edge (rule 8).
14. **Reads instantly as its weapon type.** Random loadouts, the every-minute reroll in casual free-for-all and the kill feed all depend on it (rule 3). A skin keeps:
    - the weapon's size envelope. Recommendation (pending designer OK): within about 10% of the base weapon's bounding box on every axis, in first person and on the third-person model. On thin axes (a blade's thickness, a pistol's width), a round or bulky object is flattened to fit, and a mock-up checks that it still reads (Q8);
    - where the muzzle points: a clear forward opening at the base muzzle position. No skin geometry extends in front of the base muzzle plane. The Muzzle attachment sits flush with the skin's front-most face, never recessed inside a ring, grille, cup or guard, so the muzzle flash shows from the side as well as on the base gun (rule 8);
    - a magazine or reload point wherever the base weapon has one (a battery, a plug, an eyepiece case), at the base magazine's length and position, so a long magazine still sticks out below the grip. Any stock, foregrip or support grip the base has stays too;
    - the grip where the hand holds it, at the base grip angle;
    - for a scoped weapon, a scope-like part where the base scope is;
    - for a non-scoped gun, a front post and a rear notch (or the base reticle) at the base sight positions, with nothing taller in the sight line. Whether guns aim down sights is still open ([[_Feel]]), and this bullet applies if they do;
    - for a gadget, a hand-sized throwable with a pin and a ring for the throw animation to pull (the base pin-pull pose hooks a finger through a ring), plus its type band (below).

    **Gadget type bands.** Recommendation (pending designer OK). Players react to a thrown grenade by its type: they run from a frag and turn away from a flashbang. So every skin of a gadget, and its base model, keeps one fixed type cue in the hand, in flight and on the floor: a full ring of the type colour round the body, about a fifth of its height or more, so it reads from any side. The band doesn't count toward rule 4's colour limit, and no other ring or large area on a skin uses another type's band colour.

    | Gadget | Type band |
    |---|---|
    | Frag grenade | hazard yellow `#FFD000` |
    | Smoke grenade | lime `#7CFF3A` |
    | Flashbang | flash white `#F4F4EE` |
    | Impulse grenade | magenta `#FF2D95` |

    If a base gadget model gets a signature shape of its own, its skins keep that shape too (Q15). Whether a thrown gadget keeps its skin in flight, or switches to the base model once it leaves the hand, is open (Q20).

    The object should share the item's action or shape: a pump for a pump-action, a dial for a revolver cylinder, a light-maker for the flashbang. Our RIVALS research inferred this pattern from its skin names (a loud gadget becomes other loud things). It is an inference, not a rule any source states.
15. **Same rig.** A skin keeps the weapon's hand positions (GripR, GripL), its named moving parts (Magazine, Slide, Bolt, Cylinder, Pump, Pin and so on) on the same Motor6D names, and its named attachment points (Muzzle, BladeTip, ThrowPoint and so on). One set of animations and one set of effect code then works for every skin of that weapon. Roblox animations move parts by name: "The part which is controlled depends on the name of the Pose" (https://raw.githubusercontent.com/Roblox/creator-docs/main/content/en-us/reference/engine/classes/Pose.yaml). The template is in the [[#Skin pipeline]].
16. **Sound.** Recommendation (pending designer OK): a skin may layer or swap sounds only if the weapon still sounds like its type. That means the same timing and loudness, every key cue kept (equip, fire, reload, pin pull, bounce, detonation) and nothing silent. The RIVALS knife skin with a silent equip (rule 8) is the lesson.
17. **The core effect stays the base weapon's.** Recommendation (pending designer OK, Q21). The frag's explosion, the smoke cloud, the flash, the impulse burst, the muzzle flash and the tracers keep their size, colour language and timing on every skin. An Overclocked or Flagship skin may add a small garnish inside them (about 12 particles or fewer, half a second or less), but never one that resizes or recolours them. The muzzle PointLight belongs to the base weapon only, with its colour and range from config, the same on every skin: a skin never adds or tints a muzzle light. RIVALS goes further: richer skins there add their own effects, such as "custom fire and explosions" (https://techwiser.com/roblox-rivals-all-utility-skins/). We don't, because with random loadouts every effect has to read the same.

## 2. Skins vs wraps

### Decided
- **Skins change the whole model.** A skin changes the whole look of a weapon or gadget, its model and shape, while it keeps the same function. The designer said skins "are supposed to change the look of the whole gun" (Decided, designer clarification 2026-11-30, [[Decisions]]).
- **The designer's example.** In the Roblox game RIVALS, the War Horn gadget blows a big horn and makes you faster, and one of its skins turns it into an air horn. Its other skins (a trumpet, a megaphone and more) are all still the same speed-boost gadget (https://robloxrivals.miraheze.org/wiki/War_Horn). It already appears in our vault: the red-and-white canister in the gadget slot of [[RV-Wildcat-Wrap-Viewmodel-Warehouse]] and [[RV-Duel-HUD-Loadout-Hotbar]] is, by our research's reading, the War Horn in that skin. An idea only: we never copy it.
- **Wraps change only the surface finish.** They are per-weapon or universal (any weapon) and come from coins, crates and account levels (Decided).
- **Where skins come from:** Robux, the season pass (both tracks; the free track gives one skin per season, for a weapon we pick) and account levels, never crates (Decided).
- This answers the skin/wrap question [[Core]] used to ask (Q26): the line is drawn by geometry. It matches round 1 answer 20: skins that change a weapon's look, as opposed to wraps, are bought with Robux (Decided).

### What each one may change
**Recommendation (pending designer OK).** Wraps get the texture maps and static glow only. Everything that moves, lights up the scene or makes a sound belongs to skins.

| | Wrap | Skin |
|---|---|---|
| Model and shape | The base model, unchanged | A new model inside the weapon's envelope (rule 14) |
| Texture maps (Color, Normal, Roughness, Metalness) | Yes | Yes |
| Static glow (emissive mask) | Yes, top wrap tier (Charged) | Yes |
| Colour variants (SurfaceAppearance.Color tint) | Yes | Yes |
| Particles, beams, trails, lights, equip effect | No | Overclocked and up |
| Equip or inspect flourish, kill effect | No | Flagship |
| Sound swaps | No | Only if the designer approves rule 16 |
| Animations | The base set | The base set (shared rig, rule 15). Custom inspect animations are open (Q17) |

Terms:
- **Equip effect** (Overclocked and up): one burst of 12 particles or fewer, or one light or Beam on for 0.6 s or less, at the skin's template attachments.
- **Equip or inspect flourish** (Flagship): a longer or layered sequence than an equip effect, still within rule 9's budget and over in about 1 s (rule 1).

Why: a crate then never sells shape or effects, and every skin offers something no wrap can. Glow stays allowed on wraps because it is one more baked map and needs no Roblox-side effect instances at runtime ([[#Wrap pipeline]]).

### Do skins take wraps?
**Recommendation (pending designer OK): not at launch.** A weapon shows either its base model with a wrap, or a skin with the skin's own finish.
- RIVALS lets them stack. Its fan wiki says glowing skins "will change the color of the players equipped skin, depending on the equipped Wrap Colors", and its wrap search notes "The Glass Wrap is often paired with the AUG Assault Rifle skin" (https://robloxrivals.miraheze.org/wiki/Wraps).
- Ours are baked to one model's UVs, so a wrap on a skin needs its own bake for every wrap and skin pair. Scripts can't change SurfaceAppearance maps either ([[#Wrap pipeline]]).
- A cheaper later option: skins built with a tint mask could take universal flat-colour wraps through SurfaceAppearance.Color (Q6).

### Other slots
RIVALS gives each weapon four slots: Skin, Wrap, Charm and Finisher ([[RV-Weapon-Loadout-Customize-Screen]]). Charms and finishers are open ([[Core]] Q15). This guide covers skins and wraps only.

## 3. Rarity tiers

We have no decided rarity tiers. **Recommendation (pending designer OK):** one five-tier ladder for both skins and wraps, lowest first. Each tier adds one visible thing, as the breakdown recommends ([[Skins-Breakdown]]). Wraps fill the bottom three tiers and skins the top three, so the two meet at Charged. The names are our own and don't clash with the rank tiers (Bronze to Apex). In the UI, the tier always shows with the type ("Charged Skin", "Charged Wrap").

| Tier | UI colour | What a wrap gets | What a skin gets | Wraps come from | Skins come from |
|---|---|---|---|---|---|
| **Street** | grey `#8A9099` | One paint, camo or material | (no skins) | Coins (cheap), crates (most common), account levels | — |
| **Tuned** | teal `#2BB3C0` | Full pattern and material work; optional colour variants through SurfaceAppearance.Color tint | (no skins) | Coins, crates, account levels | — |
| **Charged** | violet `#8B5CF6` | Adds static glow (emissive mask). The top wrap tier | Entry skin: a new model with the base weapon's sounds and animations, texture and optional static glow, no Roblox-side effects | Crates (rarest wraps), coins (expensive), account level milestones | Account levels, the free track's one skin per season, Robux |
| **Overclocked** | amber `#F59E0B` | — | Adds Roblox-side effects: particles, a beam or trail, a light, an equip effect, and sound swaps if rule 16 is approved | — | The paid pass track, big account level milestones, Robux |
| **Flagship** | crimson `#E5484D` | — | Adds a kill effect and an equip or inspect flourish; leads a themed set (one per set) | — | Robux (direct purchase or bundle, never random); possibly the paid track's last reward |

Notes:
- Crates hold Street, Tuned and Charged wraps only, with odds shown (rule 12). No skin is ever in a crate (Decided).
- Every source above is a Decided source: skins from Robux, the pass and account levels; wraps from coins, crates and account levels. What the ladder adds is which tier comes from where.
- Depth of change sets the tier, as in RIVALS, where commons often list no extras and higher tiers add sounds, animations and effects (Miraheze skins page; https://timesaver.gg/blog/roblox-rivals-best-skins-tier-list). Their tiers aren't ours, and RIVALS sells skins in random cases, which we never do.
- Themed sets sold as bundles fit the Flagship tier: a set covers the knife and several weapons, so it shows more often ([[RV-Shop-Skin-Bundles]], [[Core]]).
- Prices are open ([[Core]] Q10).

## 4. 15 original skin concepts

Each one replaces the whole model and keeps the function (rules 13 to 17). The spread:
- 3 for the standard knife, since it is in every round and its skins are the most-seen cosmetic.
- 1 for each launch gadget: Frag, Smoke, Flashbang and Impulse grenade.
- 8 for gun archetypes. The primaries and secondaries aren't named yet, so each is a placeholder ("assault-rifle-type primary (weapon list pending)") until the weapon list exists (Q1).

The mix: fun everyday objects in the spirit of the designer's example, plus techie and flashy machines that fit the vision. Each object shares its weapon's action or shape (rule 14). The names share no word with any of the 100 reference names, checked word by word against all 100: the 98 notes in the References folder plus #75 Arcade Rhythm and #80 Emberscald, which exist only in [[Skin-Refs-Call-of-Duty]]. They match no skin we know of from the eight referenced games (Valorant, Call of Duty, COD Mobile, Counter-Strike 2, Apex Legends, The Finals, Rainbow Six Siege, Destiny 2) or RIVALS; a fetch of the RIVALS fan-wiki skins list found none of the 15 objects or names. A full check against every skin in those games wasn't done (Unconfirmed). None uses a trademark, and none is a horn of any kind. No concept copies a single reference.

Triangle counts are targets at or under about 80% of the per-weapon caps in the [[#Skin pipeline]], to leave headroom (Recommendation, pending). Every texture is 1024×1024, made in the [[#Wrap pipeline]]'s bake.

| # | Name | Weapon | Becomes | Tier |
|---|---|---|---|---|
| 1 | Hot Section | Standard knife | A snapped-off jet-engine turbine blade | Flagship |
| 2 | Left Click | Standard knife | A 3D desktop pointer arrow | Overclocked |
| 3 | Pomade Flick | Standard knife | A greaser's flick comb, locked open | Charged |
| 4 | Pip Pin | Frag grenade | A cracked-open pomegranate | Overclocked |
| 5 | Hive Hush | Smoke grenade | A beekeeper's smoker | Charged |
| 6 | Lantern Room | Flashbang | A hand-sized lighthouse lantern | Overclocked |
| 7 | Pop Kicker | Impulse grenade | A pinball pop bumper | Overclocked |
| 8 | Quadfold | Assault-rifle-type primary (weapon list pending) | A folded racing drone | Overclocked |
| 9 | Soft Peaks | SMG-type primary (weapon list pending) | A retro hand mixer | Charged |
| 10 | Presta Pump | Shotgun-type primary (weapon list pending) | A workshop bike pump | Charged |
| 11 | Meridian Tube | Sniper-type primary (weapon list pending) | A brass refracting telescope | Overclocked |
| 12 | Needle Drop | LMG-type primary (weapon list pending) | A chrome-and-walnut jukebox | Flagship |
| 13 | Bad Hair Day | Pistol-type secondary (weapon list pending) | A salon hair dryer | Charged |
| 14 | Collect Call | Revolver- or hand-cannon-type secondary (weapon list pending) | A rotary telephone | Flagship |
| 15 | Price Check | Machine-pistol-type secondary (weapon list pending) | A checkout barcode scanner | Overclocked |

Suggestion: three themed sets, each with a knife and one Flagship lead ([[RV-Shop-Skin-Bundles]]). **Home** (lead: Collect Call): Pomade Flick, Pip Pin, Hive Hush, Soft Peaks, Presta Pump, Bad Hair Day, Collect Call. **Machine** (lead: Hot Section): Hot Section, Lantern Room, Quadfold, Meridian Tube. **Funhouse** (lead: Needle Drop): Left Click, Pop Kicker, Needle Drop, Price Check. The set names share no word with the 100 reference names; they weren't checked against RIVALS bundle names (Unconfirmed).

### 1. Hot Section
- **Weapon:** the standard knife.
- **Becomes:** a single jet-engine turbine blade snapped off its rotor: a slightly twisted, ceramic-white airfoil chipped at the tip to show heat-tinted metal, with its stepped root wrapped in black tape as the handle.
- **Theme:** a jet engine's hot section. Speed for "fast", engineering for "techie".
- **Still reads as a knife:** the airfoil fills the base blade's outline, tip forward, with its leading edge on the cutting side. The taped root sits where the base handle is, and the root's flat platform reads as a guard. The airfoil is flattened to the base blade's thickness, so its twist is shallow; a mock-up checks that it still reads as a turbine blade (rule 14).
- **Colours:** thermal-coat white `#F2F5F8` (main: the airfoil, a cool bright white that stands out from beige walls), dark nickel `#5E6168` (main: the root; the tape `#1C1C1E` is a darker tone), cooling-hole orange `#FF7A2E` (accent: a row of tiny holes along the leading edge), heat tint `#4B5FC8` to `#D9A94E` (detail: the chipped tip only). Flagged for the in-map lighting test (rule 6).
- **Materials:** matte ceramic coat (roughness about 0.6, non-metal), bare alloy at the chips and root (metal, roughness about 0.35), cloth tape (roughness about 0.9).
- **Roblox-side effects:**
  - Emissive mask on the cooling holes.
  - Equip: a quick puff of orange sparks at Guard (an Emit() burst of 12 particles or fewer).
  - A pale orange slash Trail (rule 7's exception: Lifetime about 0.15 s or less, own viewmodel only). It is the skin's one Beam or Trail (rule 9).
  - Kill effect: a flat ring of orange sparks at the victim's feet (24 particles or fewer, 0.5 s or less, rule 7).
- **Sound:** keep the base knife's. Swap idea (pending, rule 16): a faint turbine spool layered under the equip sound, same length and loudness.
- **Tier:** Flagship. Leads the Machine set.
- **Build:**
  - Blender: the airfoil from a lofted cross-section (a curve with a bevel profile, or a bevelled plane given a shallow Simple Deform twist), the root as an extruded stepped profile, and the tape as a Screw-modifier spiral of a closed flat-rectangle profile, so it stays watertight. One mesh plus the invisible Root. About 2,400 triangles (knife cap 3,000).
  - Texture: procedural bake. A Noise and tip-distance mask for the chips, a ColorRamp for the heat tint, a row of dots (Brick Texture squashed to dots) masked to the leading edge for the cooling holes, and Wave for the tape. No decal: nothing needs text or exact placement.
- **Animation fit:** GripR on the taped root at the base grip point. BladeBase and BladeTip at the airfoil's root and tip, so the slash Trail spans the base arc. Guard on the root platform.

### 2. Left Click
- **Weapon:** the standard knife.
- **Becomes:** a 3D desktop pointer arrow that seems to have fallen out of a screen, glossy white with a black rim, its point the blade and its stubby tail wrapped in a grey grip.
- **Theme:** the desktop interface: techie, and a bit silly.
- **Still reads as a knife:** the arrow is stretched to the base blade's length and flattened to its thickness, point forward, with one long edge on the base cutting edge. The black rim is a bevel band inside that thickness. The tail is the handle, and the notch where the tail meets the head reads as a guard. A mock-up checks that the thin arrow still reads as a pointer (rule 14).
- **Colours:** pointer white `#F5F6F8` (main), rim black `#121316` (main; the grip `#3A3D44` is a lighter tone of it), selection blue `#2F7BFF` (accent: a thin inner line).
- **Materials:** glossy plastic (roughness about 0.25), soft rubber grip (about 0.85).
- **Roblox-side effects:**
  - Emissive mask on the blue line.
  - A selection-blue slash Trail (rule 7's exception).
  - Equip: a small blue ring burst at Guard (12 particles or fewer).
- **Sound:** keep the base knife's. Swap idea (pending): a soft click layered under the equip sound, same timing.
- **Tier:** Overclocked.
- **Build:**
  - Blender: a 2D pointer outline drawn as a curve, extruded and bevelled so the black rim is the bevel band; the grip wrap as a Screw spiral of a closed profile, so it stays watertight. About 1,500 triangles.
  - Texture: procedural bake: flat colours from the part mask, a little gloss on the edges. No decal.
- **Animation fit:** GripR on the tail. BladeBase and BladeTip at the head's base and point. Guard at the notch.

### 3. Pomade Flick
- **Weapon:** the standard knife.
- **Becomes:** a greaser's flick comb locked open like a switchblade: a chrome spine tapering to a point, a fan of tortoiseshell teeth along one edge, and a black-chrome handle with a cherry-red inlay.
- **Theme:** the old-school barbershop. An everyday object that already pretends to be a knife.
- **Still reads as a knife:** the spine runs along the base blade's spine to the same point. The teeth sit inside the blade's outline and read as a serrated edge. The handle and its flick lever sit where the base handle and guard are. It is modelled open, since the base knife has no fold joint; if the knife's rig gets one, the comb could flick open on equip.
- **Colours:** tortoiseshell amber `#B5651D` mottled with `#3B1F0E` (main: one pattern), black chrome `#2F3236` (main: the handle, a dark grip for rule 6; the spine is a bright chrome tone of it, `#C9CED6`), cherry red `#C8102E` (accent: the inlay). Flagged for the in-map lighting test (rule 6).
- **Materials:** glossy celluloid (roughness about 0.2), polished chrome on the spine (metal, about 0.1), black chrome on the handle (metal, about 0.2).
- **Roblox-side effects:** none. An entry skin: the new model is the whole reward.
- **Sound:** keep the base knife's.
- **Tier:** Charged. Suggestion: an account-level reward, or the free track's one skin of a season.
- **Build:**
  - Blender: the comb from a thin bevelled strip with an Array modifier for the teeth (applied), the handle as a bevelled box. About 2,000 triangles.
  - Texture: procedural bake: Noise through a ColorRamp for the tortoiseshell, flat chrome. No decal. Chrome needs Lighting.EnvironmentSpecularScale near 1.
- **Animation fit:** GripR on the handle. BladeBase and BladeTip along the spine. Guard at the lever.

### 4. Pip Pin
- **Weapon:** Frag grenade.
- **Becomes:** a ripe pomegranate, its leathery red rind cracked open on one side to show glossy seeds, bound round its middle with hazard-yellow twine, with a second twine loop tied through its spiky crown. The crown and loop are the pin, and the stalk and leaf are the lever.
- **Theme:** fruit, and a nod to the word itself: "grenade" comes from the French word for pomegranate (general knowledge).
- **Still reads as a frag:** a round, hand-sized throwable at the base frag's size. The twine round its middle is the frag type band (hazard yellow, rule 14), so it reads as a frag in the hand, in flight and on the floor. The crown is the Pin part the throw animation pulls, with the twine loop at the base ring's position, and the leaf lies where the base lever is. The explosion is the base frag's (rule 17).
- **Colours:** rind red `#A3162B` (main; the cracks a darker tone, `#5E0B17`), pith cream `#F1E3C6` (main: the inner rind at the crack), seed red `#E8344E` (accent: the seeds), leaf green `#4E7A2E` (detail), plus the frag type band, hazard yellow `#FFD000` (the twine and its loop).
- **Materials:** waxy rind (roughness about 0.45), glassy seeds (about 0.08), matte leaf, rough twine (about 0.9).
- **Roblox-side effects:** on detonation, a garnish of about 12 leaf-green (`#4E7A2E`) particles inside the base explosion, half a second or less, never resizing or recolouring it (rule 17). Green, not red, because frags land where players aim, and red specks on a target would look like hit feedback (rule 7). Other players see the garnish too (rule 9). Nothing in the hand.
- **Sound:** keep the base pin pull, bounce and explosion. Swap idea (pending): a juicy pop layered on the pin pull, same timing.
- **Tier:** Overclocked.
- **Build:**
  - Blender: a UV sphere with a six-point crown extruded, the crack cut and sculpted, and seeds as instanced low-poly spheres merged into the crack. The crack is closed: the seed bed is the surface that caps it, bridged to the rind's edge, so the mesh stays watertight. The twine band is a low torus, and the loop a small low-segment torus joined to the crown. The crown and loop are a separate Pin object. About 2,000 triangles (gadget cap 2,500).
  - Texture: procedural bake: Noise for the rind's blotches, Voronoi cells for the seeds, baked into the normal map, Wave for the twine's twist. No decal.
- **Animation fit:** GripR at the base hand-hold. Pin is the crown with its twine loop, on the base Pin's Motor6D; the loop sits where the base ring is, so the pin-pull pose hooks it. ThrowPoint at the centre.

### 5. Hive Hush
- **Weapon:** Smoke grenade.
- **Becomes:** a beekeeper's smoker: a smoke-blackened tin can with a pointed spout lid carrying a little wire bail, a small leather bellows strapped to its side and a lime enamel honeycomb band round its middle.
- **Theme:** beekeeping. A real tool whose whole job is making smoke.
- **Still reads as a smoke grenade:** a canister at the base smoke grenade's size and shape. The honeycomb band is the smoke type band (lime, rule 14), so it reads as a smoke in the hand, in flight and on the floor. The spout lid is the Pin part, with its wire bail at the base ring's position, and the bellows lies where the base lever is. The cloud is the base smoke cloud (rule 17).
- **Colours:** blackened tin `#3E4247` (main; dents in a worn lighter tone, `#62676D`), leather tan `#8A5A33` (main: the bellows), soot `#2B2B2B` (detail, at the spout), plus the smoke type band, lime `#7CFF3A`, which is also the accent (the honeycomb band). The band is lime rather than honey amber so it can't be mistaken for the frag's yellow.
- **Materials:** galvanised metal with a spangle pattern (metal, roughness about 0.5), leather (about 0.7), enamel band (about 0.3), steel wire bail (metal).
- **Roblox-side effects:** none.
- **Sound:** keep the base smoke grenade's.
- **Tier:** Charged.
- **Build:**
  - Blender: a cylinder and cone lid, the bellows as two boards joined by a zig-zag accordion (Array modifier), the wire bail as a thin bent tube on the lid, and light dent sculpting. About 2,000 triangles (gadget cap 2,500).
  - Texture: procedural bake: Voronoi cells in the roughness for the galvanised spangle, and a hex-grid node group (offset rows of cells) for the honeycomb. No built-in node makes hexagons, so the group joins the shared library. No decal.
- **Animation fit:** GripR at the base hand-hold. Pin is the spout lid with its wire bail; the bail sits where the base ring is, so the pin-pull pose hooks it. ThrowPoint at the centre.

### 6. Lantern Room
- **Weapon:** Flashbang.
- **Becomes:** the lantern room off the top of a lighthouse, shrunk to hand size: a ribbed glass lens inside a blackened bronze cage with brass trim, a white-enamelled gallery rail round its base, and a dark cap with a ring handle on top.
- **Theme:** lighthouses. A light-maker for the light-making gadget.
- **Still reads as a flashbang:** the cage is the size of the base canister. The gallery rail is the flashbang type band (flash white, rule 14), so it reads as a flashbang in the hand, in flight and on the floor. Its body is dark, not red, so it can't be confused with Pip Pin in flight. The cap's ring handle is the Pin part (a pull ring), and a bronze strap lies where the base lever is. The flash is the base flash (rule 17).
- **Colours:** blackened bronze `#3B3127` (main: the cage and cap; the cap a darker tone, `#24201B`), lens amber `#FFE7A3` (accent: the lens core), brass `#B08D57` (detail: thin trim on the cage edges), verdigris `#4E9A84` (detail: in the crevices), plus the flashbang type band, flash white `#F4F4EE` (the gallery rail). The dark body with a bright lens and band follows rule 6's first recipe. Flagged for the in-map lighting test (rule 6).
- **Materials:** blackened bronze (metal, roughness about 0.5), brass trim (metal, about 0.35), white enamel rail (about 0.4), and glass faked with colour and the emissive core. No transparency: the Transparency alpha mode has community reports of showing black on low-end Android ([[#Wrap pipeline]], Unconfirmed 13).
- **Roblox-side effects:**
  - Emissive mask on the lens core.
  - Equip: the lens flickers on for about 0.4 s (a PointLight on Core, warm amber and never white, per rule 7; Range 4 or less, Shadows off, toggled with Enabled).
- **Sound:** keep the base flashbang's. Swap idea (pending): a clockwork whir layered on the pin pull, same timing.
- **Tier:** Overclocked.
- **Build:**
  - Blender: the lens as a smooth, low-segment Screw-modifier lathe; its ribs are modelled only on a separate high-poly copy (a sawtooth-profile lathe) and baked down to the normal map with Selected to Active (Bake settings step 6). The cage is simple 6-sided bars, the gallery rail a low ring, the cap a cone, and the ring a torus of about 16×6 segments (the separate Pin object). About 2,000 triangles (gadget cap 2,500).
  - Texture: procedural bake: bronze and brass with cavity grime and verdigris from a cavity mask, and the lens ribs from the high-poly bake. No decal.
- **Animation fit:** GripR on the cage at the base hand-hold. Pin is the ring. ThrowPoint at the lens centre.

### 7. Pop Kicker
- **Weapon:** Impulse grenade.
- **Becomes:** a pinball pop bumper torn off the playfield: a black base, a thin chrome skirt and a glowing cyan dome that kicks away anything that touches it.
- **Theme:** pinball. A bumper's job is launching things, which is the Impulse grenade's job too.
- **Still reads as an impulse grenade:** a puck-round throwable at the base size. The magenta rubber ring round its body is the impulse type band (rule 14), so it reads as an impulse grenade in the hand, in flight and on the floor. The dome's top ring is the Pin part (a pull ring), and the skirt sits where the base lever is. The launch blast is the base impulse effect (rule 17).
- **Colours:** base black `#141519` (main), dome cyan `#18C6E6` (main), rubber-ring magenta `#FF2D95` (accent; the rubber ring is also the impulse type band), chrome `#C7CCD3` (detail: the thin skirt).
- **Materials:** plastic dome (roughness about 0.15), chrome (metal, about 0.1), rubber (about 0.8).
- **Roblox-side effects:**
  - Emissive mask on the dome ring.
  - Equip: one cyan blink (PointLight on Core, Range 4 or less, Shadows off, toggled with Enabled).
  - Detonation garnish: about 10 magenta sparks inside the base impulse effect, 0.4 s or less.
- **Sound:** keep the base impulse grenade's. Swap idea (pending): a bumper thock layered on the burst, same timing and loudness.
- **Tier:** Overclocked.
- **Build:**
  - Blender: lathe profiles (Screw modifier) for the dome, skirt and base, with the top ring as the separate Pin object. About 1,800 triangles.
  - Texture: procedural bake for the materials and the emissive ring (a radial gradient). The printed art on top of the dome's cap, inside the top ring, is an image-generated decal in the skin's own black, cyan and magenta, our own made-up graphic with no text or logos, because a crisp illustration doesn't come out of noise.
- **Animation fit:** GripR at the base hand-hold. Pin is the top ring. ThrowPoint at the dome centre.

### 8. Quadfold
- **Weapon:** assault-rifle-type primary (weapon list pending).
- **Becomes:** a racing drone folded flat into a rifle: carbon arms swung forward along the barrel, two stopped propellers folded back along the sides behind the muzzle, the camera pod riding on top as the rear sight, and the battery pack clipped underneath as the magazine.
- **Theme:** drone racing: speed, tech and LED glow.
- **Still reads as a rifle:** it fills the base rifle's envelope. The muzzle is a clear bore at the tip of the drone's nose, the skin's front-most point, with the props and their guards behind it (rule 14). The battery is the Magazine part at the base magazine position, so a reload swaps the battery. The landing skid is the pistol grip at the base angle.
- **Sights:** a front post on the nose and a rear notch cut into the back edge of the camera pod, at the base sight positions. The pod is no taller than the base rear sight, so nothing rises into the sight line (rule 14).
- **Colours:** carbon black `#17181B` (main; the weave a lighter tone, `#2A2C31`), race orange `#FF5F15` (main: arm tips and prop guards), LED cyan `#20E3FF` (accent: underglow strips).
- **Materials:** carbon fibre (roughness about 0.3, woven normal), anodised aluminium standoffs (metal, about 0.35), rubber skid.
- **Roblox-side effects:**
  - Emissive mask on the LED strips.
  - Equip: a cyan chase along the top (a Beam between RailBack and RailFront, TextureSpeed about 2, enabled for 0.6 s). It is the skin's one Beam or Trail (rule 9).
  - While sprinting or sliding: a few cyan motes at Core, on the receiver side (a continuous ParticleEmitter with LockedToPart on, about 10 particles per second or fewer, own viewmodel and inspect only, rule 9). Locked to the viewmodel, so a flick turn can't sweep it across the screen (rule 7).
- **Sound:** keep the base fire and reload. Swap idea (pending): a motor spin-up layered under the equip sound, never on fire.
- **Tier:** Overclocked (was Flagship; Hot Section leads the Machine set).
- **Build:**
  - Blender: hard-surface: bevelled plates and arm strips, props as twisted planes with Solidify, and a rounded camera pod. Separate objects: Root (the body), Magazine (the battery) and any part the base rifle animates, such as a charging handle. About 6,500 triangles (primary cap 8,000).
  - Texture: procedural bake: Wave or Checker into bump for the carbon weave, and the LED mask from the part mask. No decal: no logos or text.
- **Animation fit:** GripR on the skid. GripL on the folded front arm, where the base handguard is. MagazineAttach on the battery. Muzzle at the nose tip, flush with the front, at the base muzzle point.

### 9. Soft Peaks
- **Weapon:** SMG-type primary (weapon list pending).
- **Becomes:** a retro hand mixer in mint enamel turned on its side: twin wire beaters lie forward under the barrel and stop behind the muzzle, the handle loop is the grip, and the power-cord block clicks in below as the magazine.
- **Theme:** a 1950s kitchen. Spinning beaters for a fast-firing gun.
- **Still reads as an SMG:** a compact body in the base SMG envelope, flattened from the mixer's round body to the base receiver's width; a mock-up checks that it still reads as a mixer (rule 14). The muzzle is a short chrome nozzle at the very front, ahead of the beater tips, so nothing surrounds it (rule 14). The cord block is the Magazine part at the base magazine position, and the handle loop is the grip at the base angle.
- **Sights:** a front post on the nozzle and a rear notch on the top of the handle loop, at the base sight positions. The speed dial sits on the right side, below the sight line, and nothing on top of the body is taller than the sights (rule 14).
- **Colours:** mint enamel `#9ED9C4` (main), charcoal phenolic `#2B2A2E` (main: handle and cord block, so the light body has a dark grip, rule 6), cherry red `#D7263D` (accent: the speed dial), chrome `#C9CED6` (detail: the thin beater wire and the nozzle).
- **Materials:** glossy enamel (roughness about 0.3), phenolic resin (about 0.4), chrome wire (metal).
- **Roblox-side effects:** none.
- **Sound:** keep the base SMG's.
- **Tier:** Charged.
- **Build:**
  - Blender: a subdivided rounded body, decimated, and beaters from bevelled curves (an Array of wire loops). Magazine as a separate object. About 5,500 triangles.
  - Texture: procedural bake. The speed dial uses dots, not numbers, so no decal.
- **Animation fit:** GripR on the handle loop. GripL on the front of the body, where the base foregrip is. MagazineAttach on the cord block. Muzzle at the nozzle tip, ahead of the beaters.

### 10. Presta Pump
- **Weapon:** shotgun-type primary (weapon list pending).
- **Becomes:** a chunky workshop bike pump laid on its side: the red steel tube is the barrel, a sliding rubber sleeve is the pump you rack, the pressure gauge sits on the right side of the tube, angled up so the player sees its face, and the coiled hose loops along the left side.
- **Theme:** the bike workshop. A pump for a pump-action. If the base shotgun turns out not to be a pump-action, the sleeve stays fixed.
- **Still reads as a shotgun:** a fat tube with a wide muzzle (the valve head is a ring around a clear bore, flush with the front). The sleeve is the Pump part at the base pump position. Shells load through the base loading port, and the folded foot bracket is the grip.
- **Sights:** a bead on the valve head at the base bead position, with nothing taller along the top of the tube. The gauge sits off to the side, out of the sight line (rule 14).
- **Colours:** workshop red `#C1272D` (main: the tube), rubber black `#161616` (main: sleeve, hose and stock), gauge yellow `#FFC300` (accent: the needle and rim), gauge white `#F2F2EE` (detail: the face).
- **Materials:** powder-coated steel (roughness about 0.45), rubber (about 0.85), chrome valve head (metal).
- **Roblox-side effects:** none.
- **Sound:** keep the base shotgun's (a Charged skin keeps the base sounds, section 3).
- **Tier:** Charged.
- **Build:**
  - Blender: cylinders, a Screw-modifier coil for the hose and a disc for the gauge, with Pump as a separate object. About 4,500 triangles.
  - Texture: procedural bake. The gauge has tick marks only (a radial pattern) and no numbers, so no decal.
- **Animation fit:** GripR on the foot-bracket grip. GripL on the Pump sleeve. Muzzle at the valve-head ring.

### 11. Meridian Tube
- **Weapon:** sniper-type primary (weapon list pending).
- **Becomes:** a brass refracting telescope with a midnight-blue enamel tube, its little finder scope riding on top as the sniper sight and its folded tripod legs as the stock and bipod.
- **Theme:** an old observatory. Precise optics for the precise gun.
- **Still reads as a sniper:** the long tube fills the base envelope, and the muzzle is the objective-lens end, with a clear bore flush with the lens face; no dew shield sticks out past it (rule 14). The focus slider is the Bolt part if the base sniper has a bolt, and an eyepiece case clipped below is the Magazine.
- **Sights:** scoped. The finder scope sits exactly where the base scope is, and the scoped view is the base sniper's overlay and zoom (rule 8).
- **Colours:** midnight enamel `#1B2A4A` (main), brass `#C2A15A` (main: rings, finder and knobs), tick white `#F5F1E1` (accent: engraved degree ticks around the focus rings, faintly glowing).
- **Materials:** glossy enamel (roughness about 0.25, a faint orange-peel normal), polished brass (metal, about 0.2), black leather at the grip.
- **Roblox-side effects:**
  - Emissive mask on the ticks.
  - Equip: an amber glint runs down the tube (a Beam between RailBack and RailFront with a soft gradient texture, 0.6 s).
- **Sound:** keep the base sniper's. Swap idea (pending): a brass click of the focus ring on the bolt cycle, same timing.
- **Tier:** Overclocked.
- **Build:**
  - Blender: lathe profiles (Screw modifier) for the tube sections, rings and lens cell, and bevelled boxes for the tripod legs. Bolt and Magazine are separate objects. About 6,500 triangles (primary cap 8,000).
  - Texture: procedural bake: the ticks from a radial pattern in object coordinates, cavity grime on the brass. No decal.
- **Animation fit:** GripR at the leather-wrapped rear grip. GripL on the folded tripod leg under the tube. Bolt is the focus slider. MagazineAttach on the eyepiece case. Muzzle at the objective.

### 12. Needle Drop
- **Weapon:** LMG-type primary (weapon list pending).
- **Becomes:** a chrome-and-walnut jukebox squeezed into a machine-gun frame: its glowing arched top is the feed cover, a strip of records feeds in like the ammo belt, and its chrome legs fold down as the bipod.
- **Theme:** the diner jukebox: chrome and warm light.
- **Still reads as an LMG:** a heavy body in the base LMG envelope. The arched top is the base feed-cover part and opens in the base reload. The record strip is the Belt part on the base belt path, and the record box is the Magazine. The muzzle is a chrome barrel whose grille shroud stops behind its tip, so the clear bore at the tip is the front-most point (rule 14).
- **Sights:** a front post on the barrel and a rear notch on the back edge of the arch, at the base sight positions. The arch is no taller than the base feed cover and rear sight, so nothing rises into the sight line (rule 14).
- **Colours:** walnut `#5A3A22` (main), chrome `#CBD0D7` (main), sunset gradient from orange `#FF8A00` to magenta `#E5338C` (accent: the arch, one gradient), record black `#111111` (detail).
- **Materials:** lacquered walnut (roughness about 0.3), chrome (metal, about 0.1), vinyl (about 0.2), plastic light tubes.
- **Roblox-side effects:**
  - Emissive mask on the arch.
  - Equip flourish: the arch lights chase (a Beam between RailBack and RailFront, TextureSpeed about 2, 0.8 s).
  - Kill effect: a flat ring of orange-magenta glints at the victim's feet (24 particles or fewer, 0.5 s or less, rule 7).
  - A Highlight in the inspect screen only.
- **Sound:** keep the base fire and reload. Swap idea (pending): a vinyl crackle on equip and a short needle scratch at the start of the reload, same timing and loudness.
- **Tier:** Flagship. Leads the Funhouse set.
- **Build:**
  - Blender: a bevelled walnut box, the arch from a bevelled curve, and the records as cylinders on a curve (Array plus Curve modifier) for the Belt. Separate objects: Root, FeedCover, Belt and Magazine (names follow the base rig). About 6,500 triangles (primary cap 8,000).
  - Texture: procedural bake: Wave and Noise for the walnut grain, with the arch gradient into the emissive mask. The record labels are plain colours, so no decal.
- **Animation fit:** GripR on the trigger housing. GripL on the front handle. FeedCover and Belt move in the base reload. MagazineAttach on the record box. Muzzle at the barrel tip, ahead of the grille shroud.

### 13. Bad Hair Day
- **Weapon:** pistol-type secondary (weapon list pending).
- **Becomes:** a salon hair dryer in glossy pink: the nozzle is the barrel, the handle is the grip, and the cord's plug slides into the bottom of the handle as the magazine.
- **Theme:** the salon.
- **Still reads as a pistol:** the dryer body fills the base pistol envelope, flattened from round to an oval section at the base slide's width; a mock-up checks that it still reads as a hair dryer (rule 14). The nozzle is the barrel, and its open end, a clear bore flush with the front, is the muzzle (rule 14). The handle is the grip at the base angle, and the plug is the Magazine. The rear filter cap is the Slide part and kicks back if the base pistol animates a slide; the chrome intake grille sits recessed in that cap, at the back.
- **Sights:** a front post on the nozzle and a rear notch on the filter cap, at the base sight positions. The top of the dryer body is no higher than the base slide, so nothing rises into the sight line (rule 14).
- **Colours:** salon pink `#FF6FAE` (main), matte black `#1A1A1D` (main: handle and nozzle), mint `#6FE3C1` (accent: the heat switch), chrome `#C9CED6` (detail: the grille).
- **Materials:** glossy plastic (roughness about 0.2), soft-touch handle (about 0.7), chrome grille (metal).
- **Roblox-side effects:** none.
- **Sound:** keep the base pistol's (a Charged skin keeps the base sounds, section 3).
- **Tier:** Charged.
- **Build:**
  - Blender: a subdivided cylinder body scaled to an oval section, the grille as an Array of rings and a bent-cylinder handle. Slide and Magazine are separate objects. About 3,500 triangles (secondary cap 5,000).
  - Texture: procedural bake. No decal.
- **Animation fit:** GripR on the handle, and GripL on the grip if the base pistol is held two-handed. Slide is the filter cap. MagazineAttach on the plug. Muzzle at the nozzle's open end, flush with the front.

### 14. Collect Call
- **Weapon:** revolver- or hand-cannon-type secondary (weapon list pending).
- **Becomes:** a black resin rotary telephone squeezed into a revolver: the finger dial is the cylinder, the handset lies along the top as the barrel, and the curly cord loops from the grip to the frame.
- **Theme:** the retro telephone. A dial that turns like a cylinder.
- **Still reads as a revolver:** the dial sits at the base cylinder's position and size. It is the Cylinder part, so it turns in the base fire animation if the base rig turns its cylinder. To turn like a cylinder it spins on the barrel axis, so its face, with the finger holes, faces the rear, toward the camera; it is thick enough that the holes also show on its rim. A mock-up checks that the holes read from the low right view (rule 4); if they don't, the dial becomes a thick drum with the holes round its rim. The muzzle is a short brass tube at the front of the handset, just past the earpiece cup, so nothing surrounds the bore (rule 14). The grip angle and size are the base's, and the hook switch is the hammer. If the base turns out to be a magazine-fed hand cannon, there is no Cylinder to map to: the dial stays fixed, and a slice of the telephone's base block becomes the Magazine in the grip.
- **Sights:** a front post on the brass muzzle tube and a rear notch on the hook switch, at the base sight positions. The handset's earpiece and mouthpiece cups are no taller than the front post, so nothing rises into the sight line (rule 14).
- **Colours:** phenolic black `#141414` (main), dial cream `#EDE3CC` (main: the dial plate and handset caps), brass `#B99350` (accent: the finger stop, muzzle tube and trim).
- **Materials:** glossy phenolic resin (roughness about 0.25), cream enamel (about 0.35), brass (metal, about 0.3), cloth-covered cord (about 0.9).
- **Roblox-side effects:**
  - Equip flourish: two brass glint bursts at the dial a beat apart, like a phone's double ring (Emit() twice at Core, 6 particles or fewer each, about 0.8 s in all).
  - Kill effect: a flat ring of brass glints at the victim's feet (24 particles or fewer, 0.5 s or less, rule 7).
- **Sound:** keep the base revolver's. Swap idea (pending): the dial's ratchet tick layered on the cylinder turn, same timing.
- **Tier:** Flagship (was Overclocked). Leads the Home set.
- **Build:**
  - Blender: the dial as a thick disc with ten finger holes (Array and Boolean, then cleaned up), the handset as a bent tube with a short brass muzzle tube, and the cord as a Screw-modifier coil along a curve. Cylinder is a separate object. About 4,000 triangles (secondary cap 5,000).
  - Texture: procedural bake. The dial shows dots, not numbers, so no decal.
- **Animation fit:** GripR on the grip (GripL too, if the base holds it two-handed). Cylinder is the dial (for a magazine-fed base: Magazine is the base-block slice, with MagazineAttach on it). Muzzle at the brass tube's tip.

### 15. Price Check
- **Weapon:** machine-pistol-type secondary (weapon list pending).
- **Becomes:** a rugged checkout barcode scanner in safety yellow and graphite, its scan window glowing green on the front of the head just behind the muzzle, a long battery pack sticking out below the grip and a coiled cable dropping from the grip.
- **Theme:** the supermarket checkout. Rapid beeps for a rapid-fire gun.
- **Still reads as a machine pistol, not a pistol:** the scanner head is flattened to the base receiver's width and fits the base envelope; a mock-up checks that it still reads as a scanner (rule 14). The battery pack is the Magazine part, at the base machine pistol's magazine length and position, sticking out below the grip the way the base's long magazine does. Any stock, foregrip or support grip the base has stays in the same place: a folding counter stand as the stock, a rubber cable boot as the foregrip. The bore sits on a short snout just ahead of the scan window, flush with the skin's front-most point (rule 14), and the scan trigger is the trigger. The window glows but casts no line or beam (rule 8).
- **Sights:** a front post on the snout and a rear notch on the back edge of the head, at the base sight positions, with nothing taller in the sight line (rule 14).
- **Colours:** safety yellow `#FFC20E` (main), graphite `#2C2F33` (main), scan green `#39FF88` (accent: the window ring).
- **Materials:** rugged plastic (roughness about 0.55, fine bump), rubber overmould (about 0.8), glass window (about 0.05).
- **Roblox-side effects:**
  - Emissive mask on the window ring.
  - Equip: a small green burst at Core (8 particles or fewer).
- **Sound:** keep the base fire. Swap idea (pending): one checkout beep on equip only, never on fire.
- **Tier:** Overclocked.
- **Build:**
  - Blender: a bevelled hard-surface body and the cable as a Screw-modifier coil. Magazine is a separate object. About 3,500 triangles.
  - Texture: procedural bake. The barcode label is White Noise on snapped coordinates through a threshold (stripes only, no digits), so no decal.
- **Animation fit:** GripR on the grip, and GripL where the base has a support hand (on the cable boot, if that is the foregrip). MagazineAttach on the battery pack. Muzzle at the snout's tip, ahead of the window.

## 5. 15 wrap concepts

These are the 15 concepts this guide had before the clarification. Some were labelled skins; all of them only change the texture on the base model, so they are all wraps now (Decided). Their details are kept. Changes:
- **Effects moved out.** Under section 2, wraps keep the texture set and static glow only, so every particle, beam, trail, light, kill effect and attached part was taken out of W8 and W10 to W15. Each entry lists what was moved. Suggestion: a moved effect can come back on a skin with the same theme, within rules 7, 9 and 17 (muzzle lights and movement Trails can't).
- **Re-tiered.** The top wrap tier is now Charged, so the former Overclocked and Flagship concepts (W10 to W15) are Charged wraps.
- **Wrap kinds.** The concepts that were skins (W8, W10 to W15) needed a kind, per-weapon or universal. The kinds given are Recommendations (pending designer OK).
- **Names.** Each name was checked against the 100 reference names and the skins we know from Call of Duty and the other referenced games, and none uses a trademarked word. Smear Frame and Sky Lobby were re-checked against their closest references ([[089-printstream]], [[013-glitchpop-vandal]], [[079-bellum-blackcell]]) and changed to move away from them. Two names share a word with RIVALS skins from our research: Stuck Pixel (RIVALS has a pixel skin set) and Lampmoth (RIVALS has a lava-lamp skin). See Q19.

| # | Name | Tier | Was | Kind | Build |
|---|---|---|---|---|---|
| W1 | Formwork | Street | Street wrap | Universal | Procedural in Blender |
| W2 | Cone Season | Street | Street wrap | Universal | Procedural in Blender |
| W3 | Stuck Pixel | Street | Street wrap | Universal | Procedural in Blender |
| W4 | Draft Sheet | Tuned | Tuned wrap | Per weapon | Procedural, plus an image-generated decal |
| W5 | Spray Cap | Tuned | Tuned wrap | Universal | Procedural, plus an image-generated decal |
| W6 | Thermal Readout | Tuned | Tuned wrap | Universal | Procedural in Blender |
| W7 | Traceroute | Charged | Charged wrap | Per weapon | Procedural in Blender |
| W8 | Viewport | Charged | Charged skin | Universal (recommended) | Procedural in Blender |
| W9 | Kiln Crackle | Charged | Charged wrap | Universal | Procedural in Blender |
| W10 | Seam Welder | Charged | Overclocked skin | Per weapon (recommended) | Procedural in Blender |
| W11 | Copper Spire | Charged | Overclocked skin | Universal (recommended) | Procedural in Blender |
| W12 | Carrier Signal | Charged | Overclocked skin | Per weapon (recommended) | Procedural in Blender |
| W13 | Smear Frame | Charged | Flagship skin | Per weapon (recommended) | Procedural in Blender |
| W14 | Sky Lobby | Charged | Flagship skin | Universal (recommended) | Procedural in Blender |
| W15 | Lampmoth | Charged | Flagship skin | Per weapon (recommended) | Procedural, plus an image-generated decal |

### W1. Formwork (wrap)
- **Theme:** Rooftop build site: concrete fresh off the formwork boards, still dark and wet, with a safety-orange marking band. It is deliberately much darker than the dry concrete on our maps, so it never blends in (rule 8).
- **Colours:** wet concrete `#4A4743` (main; the board seams are a darker tone of it), grip `#2A2724` (main), safety orange `#FF6B1A` (accent), rust bleed `#A4532B` (detail).
- **Pattern:** Horizontal board grain, a grid of tie-hole dots with faint rust bleed below them, and one wide safety-orange band along the top rail where the first-person view sees it. A near-black grip.
- **Glow:** None. Non-metal, with a slightly lower roughness than dry concrete for a damp sheen; bare metal only on worn edges.
- **Tier:** Street. **Kind:** Universal.
- **Build:** Procedural in Blender: Wave and Noise for the grain, Brick Texture for boards and tie holes, an edge-wear mask for bare edges.
- **Knife:** Yes. The orange band runs down the spine.

### W2. Cone Season (wrap)
- **Theme:** The traffic cones and barriers on our rooftops, played for fun.
- **Colours:** cone orange `#FF5A1F` (main), rubber black `#1B1B1B` (main), reflective white `#F2F2EC` (accent), scuff grey `#5A5A5A` (detail).
- **Pattern:** Solid orange body with two reflective white bands around the barrel and stock. The bands are lower roughness, so they catch the sun. Black rubber grip with scuffs.
- **Glow:** None.
- **Tier:** Street. **Kind:** Universal.
- **Build:** Procedural in Blender: bands from a part mask, Noise for scuffs.
- **Knife:** Yes. Orange handle with white bands, plain steel blade.

### W3. Stuck Pixel (wrap)
- **Theme:** Digital camo made of dead screen pixels, with a few that got stuck on.
- **Colours:** graphite `#2E3136`, slate `#4F5661` and fog `#8C95A1` (main: three tones of one grey), stuck-pixel teal `#19E3C3` (accent, about 2% of blocks).
- **Pattern:** Square blocks in three greys, each at least 16 px on the 1024 map so they read at arm's length, plus a few single teal blocks.
- **Glow:** None. The teal is paint, not glow.
- **Tier:** Street. **Kind:** Universal.
- **Build:** Procedural in Blender: snapped object-space coordinates into White Noise into a constant ColorRamp. Object space keeps the block size the same on every gun.
- **Knife:** Yes.

### W4. Draft Sheet (wrap)
- **Theme:** The gun's own engineering drawing printed onto it: drafting paper with white construction lines.
- **Colours:** drafting blue `#1D4F9B` (main), line white `#EAF2FF` (main; the grid is the same white, faded), red-pencil mark `#D94141` (accent).
- **Pattern:** A fine square grid, white outlines along hard edges, a few dimension arrows and numbers on the stock, and one red-pencil circle.
- **Glow:** None. Colour variants (blue, black, green paper) can come from SurfaceAppearance.Color with the TintMask alpha mode, which needs a light-grey paper area in the colour map and a baked tint mask ([[#Wrap pipeline]], Bake settings step 8).
- **Tier:** Tuned. **Kind:** Per weapon, since the linework follows one gun's shape.
- **Build:** The grid and edge lines are procedural. The dimension arrows, numbers and handwriting need an image-generated decal on the stock: text and arrows must sit at exact spots, which noise can't do.
- **Knife:** Yes. Drafting lines on the blade, dimensions on the handle.

### W5. Spray Cap (wrap)
- **Theme:** Rooftop graffiti: a gun a crew tagged with paint markers and spray cans.
- **Colours:** primer white `#EDEBE6` (main), marker black `#151515` (main), spray magenta `#FF2E88` (accent).
- **Pattern:** Soft magenta spray fades and drips over primer, with bold black hand-drawn tags and doodles on the sides.
- **Glow:** None.
- **Tier:** Tuned. **Kind:** Universal.
- **Build:** The fades and drips are procedural (Noise, plus stretched Voronoi for drips). The tags and doodles need an image-generated decal: lettering and drawn shapes don't come out of noise. It uses our own made-up lettering, never a real brand or crew. As a universal wrap, the decal is placed once per gun.
- **Knife:** Yes.

### W6. Thermal Readout (wrap)
- **Theme:** The gun as seen through a thermal camera: cold at the stock, hot at the chamber and muzzle.
- **Colours:** one thermal gradient, which counts as one colour: cold indigo `#1B1464`, cyan `#00B3FF`, green `#38D96B`, yellow `#FFE14D`, hot orange `#FF4D1A`, white-hot `#FFF6E0`.
- **Pattern:** A smooth gradient driven by distance from the chamber, posterised into sensor-like steps, with a faint horizontal scan texture.
- **Glow:** None. It is paint only, and it implies no thermal vision in play.
- **Tier:** Tuned. **Kind:** Universal.
- **Build:** Procedural in Blender: distance from a hot-spot Empty placed at each gun's chamber, through Noise into a stepped ColorRamp.
- **Knife:** Yes. Hot at the edge, cold at the pommel.

### W7. Traceroute (wrap)
- **Theme:** Circuit board: the gun as a populated PCB.
- **Colours:** solder mask `#0F2A1E` (main), copper `#C8793A` (main: traces and pads), glow cyan `#22E4FF` (accent).
- **Pattern:** Grid-snapped copper traces running the length of the gun, via dots and rows of polished copper pads, with no text.
- **Glow:** A few main traces glow cyan (static emissive mask). Everything else is matte, apart from the lower-roughness pads. Start with a low EmissiveStrength and tune it in daylight.
- **Tier:** Charged. **Kind:** Per weapon.
- **Build:** Procedural in Blender: Voronoi with Manhattan distance on snapped coordinates for the traces, Brick Texture for pads. The traces are thin, so bake with enough samples (Bake settings step 4). Readable text would need a decal, so leave it out.
- **Knife:** Yes. The traces run out to the blade tip.

### W8. Viewport (wrap)
- **Theme:** Hologram, or a model in a 3D editor: a dark matte gun drawn over by its own glowing wireframe.
- **Colours:** viewport charcoal `#23262B` (main; the faint background grid is a lighter tone, `#3A3F47`), wire teal `#2FF3E0` (main: the wire grid covers the whole body), selection orange `#FF9F1C` (accent: one ring).
- **Pattern:** An evenly spaced glowing wire grid over the body, a faint background grid, and one orange "selected" ring around the barrel.
- **Glow:** The wires and the orange ring glow (static emissive mask). Two glow colours come from the colour map under a near-white EmissiveTint; this follows from Roblox's emissive formula and is untested ([[#Wrap pipeline]]).
- **Tier:** Charged. **Kind:** Universal (recommended: the object-space lattice fits any gun).
- **Build:** Procedural in Blender, in object space, not UV space: UV-space lines break and turn at every UV seam and island rotation. Draw the grid as a lattice: lines wherever the surface crosses evenly spaced planes along X, Y and Z (Object coordinates, scaled, into Fract and a Math compare). The lines stay continuous across seams but thicken where a surface runs nearly parallel to a plane, so check the flat sides. For a literal own-wireframe look, Cycles' Wireframe node on the triangulated base mesh is an alternative; it follows the mesh's real, uneven edges. Both are untested. Bake with enough samples for thin lines (Bake settings step 4).
- **Moved out (section 2):** the teal muzzle-flash PointLight.
- **Knife:** Yes.

### W9. Kiln Crackle (wrap)
- **Theme:** Kiln-fired ceramic whose crackle glaze still glows from the kiln.
- **Colours:** celadon glaze `#A8C3B0` (main; the glaze shadow `#6F8F7C` is a darker tone), soot `#2A2522` (main, near the muzzle), ember orange `#FF7A1A` (accent, under the cracks).
- **Pattern:** A glossy, low-roughness glaze with a two-scale crackle network and soot near the muzzle.
- **Glow:** The cracks glow ember orange (static emissive mask).
- **Tier:** Charged. **Kind:** Universal.
- **Build:** Procedural in Blender: Voronoi distance-to-edge at two scales.
- **Knife:** Yes.

### W10. Seam Welder (wrap)
- **Theme:** A workshop-welded prototype: blued steel plates, fresh weld beads and heat tint at the muzzle. Fits the rooftop build-site look.
- **Colours:** blued steel `#2B3A4A` (main), one heat-tint gradient near the muzzle, straw `#D9A441` to purple `#6B4FA0` to blue `#3D6FD1` (main, counts as one), weld glow `#CFE8FF` (accent, on the weld beads). The beads are bare steel `#B7BEC6` (detail).
- **Pattern:** Panel seams with rippled weld beads (normal detail), and heat-tint bands near the muzzle.
- **Glow:** The weld beads glow faintly (static emissive mask).
- **Tier:** Charged (was Overclocked). **Kind:** Per weapon (recommended: the seams follow one gun's panels).
- **Build:** Procedural in Blender: Wave and Voronoi ripples into Bump for the beads, a gradient for the heat bands.
- **Moved out (section 2):** the per-shot sparks (a burst ParticleEmitter), the blue-white muzzle PointLight, and the knife's blue-white slash Trail.
- **Knife:** Yes. A weld seam down the spine.

### W11. Copper Spire (wrap)
- **Theme:** The lightning rod on the tallest roof: storm-charged copper going green.
- **Colours:** copper `#B8683A` (main; the grip is a dark oxidised tone of it, `#3B2A22`), verdigris `#3FA58C` (main), arc white-violet `#D8C8FF` (accent).
- **Pattern:** Hammered copper (normal detail) with verdigris creeping out of seams and edges, a dark oxidised grip, and thin veins near the chamber.
- **Glow:** The veins glow (static emissive mask).
- **Tier:** Charged (was Overclocked). **Kind:** Universal (recommended: the cavity mask and a per-gun chamber hot-spot, as in W6, fit any gun).
- **Build:** Procedural in Blender: Noise bump for the hammering, a cavity or edge mask plus Noise for the verdigris, and Noise ridges for the veins.
- **Moved out (section 2):** the arc that jumped across the receiver (a Beam between two Attachments, with its jagged texture), the PointLight flicker with it, and the knife's guard-to-tip arc.
- **Knife:** Yes. Verdigris along the spine, veins near the guard.

### W12. Carrier Signal (wrap)
- **Theme:** A live radio signal riding the gun: a graphite body with one waveform running stock to muzzle.
- **Colours:** graphite `#1E2024` (main; the panels are a lighter tone, `#34383F`), signal lime `#9DFF3C` (accent), peak white `#F4FFE6` (detail, at the wave peaks).
- **Pattern:** Matte graphite panels, oscilloscope tick marks, and a sine waveform along the side.
- **Glow:** The waveform glows (static emissive mask). It no longer scrolls.
- **Tier:** Charged (was Overclocked). **Kind:** Per weapon (recommended: the waveform follows one gun's length).
- **Build:** Procedural in Blender: a sine band made with Math nodes along the gun's length.
- **Moved out (section 2):** the scrolling waveform Beam along the top rail (TextureSpeed about 1 to 2) and its fx-wave.png texture, and the Beam along the knife's spine.
- **Knife:** Yes. The waveform runs down the blade.

### W13. Smear Frame (wrap)
- **Theme:** Animation smear frames: the weapon looks like it's moving even when still. Built for our movement tech.
- **Colours:** matte graphite `#2A2C31` (main), bone `#E3DCCB` (main: flat fills and hatching), smear violet `#A35BFF` (accent: the ghost lines).
- **Pattern:** A flat matte graphite body with no outlines. Bone-coloured flat fills on the trailing panels, stretched backwards like a smear frame, speed-line hatching on the stock, and thin violet ghost lines just behind each fill.
- **Glow:** The violet ghost lines glow softly (static emissive mask).
- **Tier:** Charged (was Flagship). **Kind:** Per weapon (recommended: the fills are masked to one gun's trailing panels).
- **Build:** Procedural in Blender, all in object space: stretched Wave along the gun's length for the hatching; the bone fills and ghost lines are bands from an object-space gradient along the length, masked to the trailing panels by the part mask, with each ghost band a fixed distance behind its fill. This avoids offsetting an edge mask: a Bevel, AO or pointiness mask is computed at each shading point, and shader nodes can't re-sample it at a shifted position.
- **Moved out (section 2):** the violet streak while sliding or sprinting (a Trail between TrailA and TrailB), the violet ring echo kill effect, the equip glint (a burst ParticleEmitter), the inspect-screen Highlight, and the knife's violet slash Trail.
- **Knife:** Yes. Bone fills and ghost lines on the blade.

### W14. Sky Lobby (wrap)
- **Theme:** The lobby at the top of the tower: polished dark terrazzo, a touch of brass, warm light.
- **Colours:** terrazzo charcoal `#1E2023` (main), stone-chip grey `#9AA0A6` (main: cool grey chips in two tones), warm amber light `#FFC56B` (accent), brushed brass `#C9A045` (detail: small trim only).
- **Pattern:** Polished dark terrazzo on the main panels: cool grey stone chips set in charcoal, with no veins and no gold in the stone. Brass appears only as thin trim at the rail ends and on the trigger guard. One thin warm light strip along the top rail.
- **Glow:** The light strip glows amber (static emissive mask).
- **Tier:** Charged (was Flagship). **Kind:** Universal (recommended: terrazzo fits any gun, with the trim placed by the part mask).
- **Build:** Procedural in Blender: Voronoi cells, thresholded and varied in size, for the chips over a low-roughness charcoal matrix; stretched Noise into Bump for the brushed brass trim.
- **Moved out (section 2):** the equip light sweep (a Beam on RailBack and RailFront), the warm amber kill glints (a burst ParticleEmitter), the warm muzzle PointLight, and the optional terrazzo rail cover (an added mesh part; wraps never change the model).
- **Knife:** Yes. Terrazzo handle, a thin brass pommel ring, polished blade.

### W15. Lampmoth (wrap)
- **Theme:** A night moth drawn to a lamp: dusty wings over the stock, a glowing lamp core at the receiver.
- **Colours:** charcoal wing `#2B2521` (main), wing ash `#9C8F7A` (main; the eye-spot centres are a lighter tone, `#EADFC8`), lamp glow `#FFE9B0` (accent: the lamp core and eye-spot rings). The dark base keeps it readable on beige concrete.
- **Pattern:** Soft wing-scale texture, two large eye-spots on the sides of the stock, veins radiating from the receiver, and one lamp-core window above the trigger.
- **Glow:** The lamp core and eye-spot rings glow faintly (static emissive mask).
- **Tier:** Charged (was Flagship). **Kind:** Per weapon (recommended: the eye-spot decal sits on one gun's stock).
- **Build:** The wing scales and wear are procedural. The eye-spots and wing veins need an image-generated decal on the stock: noise gives generic camo, not a recognisable moth wing.
- **Moved out (section 2):** the fluttering moths (a flipbook ParticleEmitter with its fx-moth.png sprite sheet) and their equip scatter, the wing-dust kill burst, the core PointLight and its equip flicker, the optional wing fins (added mesh parts), and the knife's dust slash Trail.
- **Knife:** Yes. An eye-spot on the handle.

## 6. Pipelines

Both pipelines share one Blender texture workflow: procedural shader nodes baked to four 1024×1024 maps, used in Roblox as SurfaceAppearances. A wrap is a texture set on the base model. A skin is a whole new model with its own texture set. Files live in the duel-game repo, not the vault.

### Wrap pipeline

**The rule.** Every wrap is made with procedural shader nodes in Blender on a shared base model of its weapon (same UVs for every wrap of that weapon). It is baked to Color, Normal, Roughness and Metalness maps at 1024×1024 and used in Roblox as a SurfaceAppearance on the weapon's MeshPart. Wraps have no Roblox-side effects (Recommendation, pending: section 2, Q4).

Image-generated decals (W4, W5 and W15, and skins that need one, such as Pop Kicker) go into the same node graph as an Image Texture before the bake. Their output is still the same maps.

Recommendation (pending designer OK): an optional **fifth map, an emissive mask**, for Charged wraps and skins. The breakdown says the four maps have no glow channel ([[Skins-Breakdown]]). That's true of those four, but Roblox's SurfaceAppearance has had EmissiveMaskContent since it went live on 2026-02-12, so static glow lines no longer need extra parts. Roblox renders the glow; nothing animated is baked. Sources: https://devforum.roblox.com/t/emissive-masks-are-now-live-for-published-experiences/4357705 ; https://devforum.roblox.com/t/studio-beta-emissive-masks/4034414

#### Base model and UV rules
- One base mesh per weapon: each gun, the standard knife and each gadget (its default look and the source of its skin template, [[#Skin pipeline]]). Our own models. Every wrap of that weapon uses it, unchanged. Whether wraps are baked on a gadget's base mesh depends on Q11.
- **One UV map** with every island inside 0 to 1 and **no overlapping islands**. Roblox allows overlaps, but overlapping islands share pixels in a bake. Use near-uniform texel density: texture streaming asks for it, and atlases only for textures seen together. https://create.roblox.com/docs/art/modeling/texture-specifications ; https://devforum.roblox.com/t/introducing-texture-streaming/4144855
- If a weapon has several MeshParts (for example a magazine for the reload), lay all of them out in one shared 0-to-1 space. One texture set then serves the whole weapon, and each part gets a clone of the same SurfaceAppearance. (Practical recommendation, untested.)
- Export **one material** ("Mesh objects can only have one material assigned") **with tangents** ("Roblox also expects imported meshes to include tangents"). Triangulate before both baking and export so the tangent basis matches. That is common advice, unconfirmed (see Unconfirmed). https://create.roblox.com/docs/reference/engine/classes/SurfaceAppearance
- Paint a **part mask** (a Color Attribute, for example red = receiver, green = barrel, blue = grip) onto the base mesh, so node groups can put stripes and accents on the right parts and the mesh keeps one material.
- Apply scale and keep every weapon at real-world relative size, so object-space patterns (camo, grids) come out the same size on every weapon. (Practical tip, not from the research.)
- Remove any helper UV maps (for decal projection) before export.

#### Node-group library
One shared `.blend` library of node groups, used by wraps and skins alike. Each group outputs Base Color, Roughness, Metallic, Normal or Height, Emissive Mask and Tint Mask, so any group drops into any base material.
- **Materials:** painted metal, bare and brushed metal, polymer, rubber grip, ceramic glaze.
- **Patterns:** stripes and bands (from the part mask), camo, pixel camo (snapped coordinates), grids and wireframes, circuit traces (Manhattan Voronoi), cracks (Voronoi distance-to-edge), marble, waveforms, hex grid (for Hive Hush).
- **Wear:** edge wear, scratches, cavity grime.
- **Universal wraps:** one group per wrap, applied to every weapon's base material and baked per weapon.

Where the library and each `.blend` live in the repo is open (Q14).

#### Bake settings
From the Blender 5.3 manual (https://docs.blender.org/manual/en/latest/render/cycles/baking.html), current as of 2026-11-30.
1. **Scene.** Render Engine: Cycles (GPU is fine). "Cycles uses the render settings (samples, bounces, …) for baking." Under Bake, set Output Target to Image Textures and turn on Clear Image. Margin: type Extend or Adjacent Faces, size 8 to 16 px at 1024.
2. **Images.** Image Editor > New, 1024×1024, no alpha (a TintMask alpha is packed in afterwards, step 8). Color Space: **sRGB** for color, **Non-Color** for normal, roughness, metalness, emissive and tint mask. Normal maps "should never have a color conversion applied". https://docs.blender.org/manual/en/latest/editors/image/image_settings.html ; https://docs.blender.org/manual/en/latest/render/shader_nodes/displacement/normal_map.html
3. **Target node.** For each pass, add an unconnected Image Texture node holding that pass's image, then click it so it is the active, selected node. With several materials, each needs its own active node pointing at the same image: "If a material does not contain an active and selected image texture node, nothing will be baked for this material."
4. **Samples.** The research only clears low samples for a Diffuse bake with only Color checked, which returns the pass colour "independent of sampling refinement". Use 16 to 64 samples for the Normal bake when it has fine bump noise, for anti-aliasing. For Emit and Roughness bakes of fine patterns (Traceroute's traces, Draft Sheet's grid, Viewport's wires), also use 16 or more; that these bakes anti-alias with more samples the same way is our assumption, untested.

Bake in this order: Roughness and Normal first, with the Principled BSDF connected, then every emission-trick pass, then reconnect the Principled BSDF once at the end.

5. **Roughness.** With the Principled BSDF connected to Material Output > Surface: Bake Type Roughness.
6. **Normal.** Principled BSDF still connected. Bake Type: Normal, Space: Tangent, Swizzle +X +Y +Z. Blender bakes in the OpenGL convention by default, and Roblox "only supports OpenGL format - Tangent Space normal maps", so **don't flip green**. A single-object bake captures the material's Normal or Bump input. For modelled high-poly detail, use Selected to Active with Extrusion or Max Ray Distance, or a Cage.
7. **Emission-trick passes.** Add an Emission shader, set Strength 1.0 (it makes the result "the exact same color as the Color input") and connect it to Material Output > Surface. For each pass below, plug that pass's node chain into the Emission Color and bake **Emit** into the pass's image. https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/emission.html
   - **Color:** the Base Color chain, into the sRGB image. This is safer than Diffuse with only Color checked, because Cycles bakes metal areas dark in that pass (known behaviour, not in the manual). Diffuse Color-only is fine for looks with no metal.
   - **Metalness:** the chain that feeds Principled Metallic. Blender 5.3 has no Metallic bake type.
   - **Emissive mask** (optional fifth map): the glow mask, white for glow, black for none.
   - **Tint mask** (TintMask variants only): the node group's Tint Mask output, white where the Color tint applies, into a Non-Color image.
   - When all are done, reconnect the Principled BSDF to Material Output > Surface.
8. **Pack the tint mask** (TintMask variants only; untested, see Unconfirmed 14). Copy the baked tint mask into color.png's alpha channel without premultiplying, for example in the Blender compositor or an image tool, and save color.png as RGBA. Practical check: the RGB must not darken where the alpha is low, which would mean it was premultiplied.
9. **Save.** Image > Save As (Shift+Alt+S). Baked images are not saved automatically. PNG, 8-bit: color and normal as RGB (color as RGBA after step 8); roughness, metalness, emissive and tint mask as BW, matching Roblox's single-channel 8-bit grayscale spec. Leave "Save as Render" off for data maps. https://docs.blender.org/manual/en/latest/editors/image/editing.html

#### Files per wrap
Recommendation (pending designer OK): `assets/wraps/<weapon>/<wrap-name>/` for per-weapon wraps, and `assets/wraps/universal/<wrap-name>/<weapon>/` for universal wraps (one bake per weapon), in the duel-game repo, lowercase with hyphens. Examples: `assets/wraps/knife/draft-sheet/`, `assets/wraps/universal/formwork/knife/`.

| File | Map | Format |
|---|---|---|
| `color.png` | ColorMap | sRGB, RGB 8-bit (RGBA only for TintMask variants) |
| `normal.png` | NormalMap | Non-Color, RGB 8-bit, OpenGL tangent space |
| `roughness.png` | RoughnessMap (black smooth, white rough) | Non-Color, BW 8-bit |
| `metalness.png` | MetalnessMap (black non-metal, white metal) | Non-Color, BW 8-bit |
| `emissive.png` | EmissiveMaskContent (optional) | Non-Color, BW 8-bit |
| `tint.png` | Tint mask, packed into color.png's alpha (TintMask variants only; not uploaded on its own) | Non-Color, BW 8-bit |

#### Import into Roblox
1. Import each base mesh **once** (.fbx or .gltf) as a MeshPart, and reuse that one mesh asset for every copy. Meshes batch into one draw call when "SurfaceAppearances are identical if present". https://create.roblox.com/docs/art/modeling/3d-importer ; https://create.roblox.com/docs/performance-optimization/improve
2. The base weapon's Model follows the same skin template as every skin ([[#Skin pipeline]]), so code treats the default look and skins alike.
3. Upload the PNGs, through the 3D Importer or as separate images (.png, .jpg, .tga, .bmp).
4. At edit time in Studio, add a SurfaceAppearance under a copy of the weapon's MeshPart and set the maps:
   - ColorMap, NormalMap, RoughnessMap and MetalnessMap. Charged wraps also get EmissiveMaskContent, EmissiveStrength and EmissiveTint.
   - Leave AlphaMode on Overlay. Opaque is beta.
   - For tint variants, use TintMask with a non-premultiplied alpha in color.png (Bake settings step 8). Tinting only affects the ColorMap and works best on near-white areas, so one map can serve several variants. Test this, since the spec lists ColorMap as RGB 24-bit.
   https://create.roblox.com/docs/art/modeling/surface-appearance ; https://create.roblox.com/docs/reference/engine/enums/AlphaMode
5. **Glow notes** (wraps and skins), from the emissive announcement:
   - Final colour = (Mask × EmissiveStrength × EmissiveTint + light) × ColorMap.
   - A black colour-map area can't glow, so paint the glow colour under the mask lines. Very high strength clips to white.
   - The glow colour comes from the colour map, so two glow colours under a white tint should work. This is derived from the formula, untested.
   - Emissives show at all quality levels and don't light nearby geometry.
6. Keep **Lighting.EnvironmentSpecularScale near 1**. At 0, metalness has no effect. https://create.roblox.com/docs/environment/lighting
7. Store one prebuilt SurfaceAppearance per wrap under ReplicatedStorage (for example `Wraps/<Weapon>/<wrap-name>/`). Where these instances live in the Rojo repo is open (Q14). Studio MCP is used only for building and testing, never to edit synced scripts (project rule).

#### Applying a wrap at runtime
Scripts can't change a SurfaceAppearance's textures: "most SurfaceAppearance properties cannot be modified by scripts". ColorMap, NormalMap, RoughnessMap, MetalnessMap, their Content variants and EmissiveMaskContent are Plugin Security, and game scripts that set them get a "lacking capability Plugin" error. So we **swap prebuilt instances**:
1. The server owns which wrap each player has equipped per weapon and checks ownership. Never trust the client.
2. The server publishes each player's equipped look per weapon as an attribute, on the player or on their weapon model (for example the wrap ID). Attributes the server sets replicate to every client.
3. Every client applies the looks it sees. On every roll or reroll (every round, and every minute in casual free-for-all) and whenever a player's attribute changes, it finds the matching prebuilt SurfaceAppearance, calls Clone(), destroys the old one on that weapon's MeshPart and parents the clone there. It does this for its own viewmodel and for every other player's visible world-model weapon, because a SurfaceAppearance a client parents doesn't replicate to anyone else. (Alternative: the server swaps the SurfaceAppearance on world models, and each client swaps only its own viewmodel.) If the player has a skin equipped for that weapon, the skin shows instead and the wrap isn't applied (section 2, pending).
4. Runtime-safe changes: Color (tint). EmissiveStrength and EmissiveTint are writable according to the emissive announcement, but the API reference doesn't agree, so test in a published place first (unconfirmed).
5. AssetService:CreateSurfaceAppearanceAsync can build a new SurfaceAppearance from Content at runtime, but prebuilt wraps don't need it. Its details are unconfirmed.

Sources: https://create.roblox.com/docs/reference/engine/classes/SurfaceAppearance ; https://create.roblox.com/docs/art/modeling/surface-appearance ; https://create.roblox.com/docs/reference/engine/classes/AssetService ; community threads (not official): https://devforum.roblox.com/t/is-it-possible-to-change-surfaceappearance-properties-with-a-script/1567813 , https://devforum.roblox.com/t/my-script-is-lacking-a-capability-plugin/4599347

#### Resolution and memory
- 1024×1024 is our size. Roblox's sizing guidance gives 256×256 for objects about 5×5 studs, 512×512 for about 10×10 and 1024 for around 20×20 studs. The performance guide says most images need "at most 512x512 pixels" unless they fill much of the screen, and a first-person viewmodel does.
- A 1024 texture uses four times the graphics memory of a 512 one. File size on disk doesn't matter.
- Texture streaming (on by default since 2025-12-12) loads low quality first and raises it within each device's memory budget, which helps when many different looks are on screen.
- https://create.roblox.com/docs/art/modeling/texture-specifications ; https://create.roblox.com/docs/performance-optimization/improve ; https://devforum.roblox.com/t/introducing-texture-streaming/4144855

#### Unconfirmed (textures, both pipelines)
1. **Maximum resolution.** The texture specs say both "up to 4096×4096 pixel texture resolutions (4K)" and "up to 1024×1024 pixel spaces for texture maps". 1024 is safe. Whether 2K or 4K renders on every device is unconfirmed; the streaming post says 4K rendering is in Studio Beta.
2. **Runtime emissive writes.** The announcements say EmissiveStrength and EmissiveTint can be scripted; the API reference and PBR guide name only Color. Test before any scripted glow pulse.
3. **CreateSurfaceAppearanceAsync.** Unchecked: whether it runs on the client, the server or both; its full key list (NormalMap and RoughnessMap keys are assumed); and its EditableImage size limits.
4. **MeshPart only.** The docs only describe SurfaceAppearance on a MeshPart. No explicit "MeshPart only" sentence was found.
5. **Colour spaces.** No Roblox doc says how each map is read. We assume ColorMap is sRGB and the rest are linear.
6. **Tangents.** Roblox's tangent-basis method isn't documented. Triangulating before bake and export is common advice, not an official rule.
7. **Blender UI details**, from the interface rather than the manual text: Normal swizzle +X +Y +Z as the default, the 16 px default margin, the "Save as Render" checkbox, and that a single-object Normal bake includes the Bump or Normal input.
8. **Metal darkening.** Cycles darkening metal in the Diffuse Color pass is known behaviour but not on the baking page, hence the emission trick for Color.
9. **Neon with a SurfaceAppearance.** How Material = Neon behaves on a MeshPart that also has a SurfaceAppearance wasn't found. Use the emissive mask.
10. **Highlight limit.** The 255-Highlight limit comes from the current Highlighting guide only, not cross-checked on the API reference.
11. **Mobile particle cap.** "100 per second on mobile" is from the effects guide. The API reference gives no Rate maximum.
12. **Streaming for effect textures.** Whether ParticleEmitter and Beam textures stream conflicts within the streaming post.
13. **Community reports (unverified):** SurfaceAppearance staying at low mip levels on mobile, and the Transparency alpha mode showing black on low-end Android. Another reason to avoid cutouts.
14. **TintMask with RGB colour maps.** TintMask needs alpha, but the spec lists ColorMap as RGB 24-bit. The alpha-packing step (Bake settings step 8) is untested too. Test both before relying on tint variants.

### Skin pipeline

**The rule.** Each skin is its own model, built in Blender to the weapon's skin template: the same scale envelope, pivot and named attachment points. It is textured the same way as a wrap (procedural shader nodes baked to the four 1024×1024 maps, plus the optional emissive mask, or a decal where needed), imported as MeshParts with SurfaceAppearances, and swapped at runtime by cloning a prebuilt skin model. Animated or premium effects are done in Roblox with particles, beams and lights, not in the texture. Skin files go in `assets/skins/<weapon>/<skin-name>/` in the duel-game repo (mesh and maps), not the vault.

**Why whole-model swaps.** A script can't change a MeshPart's mesh: MeshId "cannot be changed directly by scripts, as the collision geometry of the mesh cannot be recomputed in real time". MeshPart:ApplyMesh and AssetService:CreateMeshPartAsync can change a mesh from script (the second yields and throws on failure), but cloning a prebuilt Model is simpler and also carries the skin's SurfaceAppearances, which scripts can't set either. https://raw.githubusercontent.com/Roblox/creator-docs/main/content/en-us/reference/engine/classes/MeshPart.yaml ; https://raw.githubusercontent.com/Roblox/creator-docs/main/content/en-us/reference/engine/classes/AssetService.yaml

#### Skin template (one per weapon)
Recommendation (pending designer OK). Built once with each base weapon, before any of its skins:
- **Envelope:** the base weapon's bounding box as a guide object in the template `.blend`, with the rule 14 limits (about 10% either way; thin axes flattened to fit).
- **Muzzle plane:** the base muzzle plane as a guide. No skin geometry goes in front of it, and Muzzle sits flush with the skin's front-most face (rule 14).
- **Sights:** on non-scoped guns, the base front-post and rear-notch positions and the sight line between them as guides, with nothing taller in that line (rule 14; applies if guns aim down sights).
- **Type band:** on gadgets, the band's position on the base model (rule 14).
- **Pivot:** Root at the grip, facing the base weapon's forward (the muzzle direction), at real-world scale with scale applied.
- **Names:** the parts and attachments below, in the same places as on the base weapon. The base weapon's own Model follows the template too.

| Name | Kind | On | Used for |
|---|---|---|---|
| `Root` | MeshPart, the Model's PrimaryPart | All | The hand joint attaches here (Motor6D Part1); invisible, or the main body |
| `GripR`, `GripL` | Attachment | All (GripL on two-handed guns) | Hand positions; the viewmodel arms line up here |
| `Muzzle` | Attachment | Guns | The base weapon's muzzle flash and muzzle PointLight (Shadows off, toggled for a few frames; colour and range from config, the same on every skin, rule 17), shot bursts. Flush with the skin's front-most face (rule 14). Effects only: the server's ray origin comes from config |
| `MagazineAttach` | Attachment on `Magazine` | Guns with a magazine | Reload effects |
| `Core` | Attachment | Guns, gadgets | Idle particles, a core light, equip bursts (receiver side, away from the crosshair) |
| `RailBack`, `RailFront` | Attachment | Guns | A Beam along the top rail (two different attachments; the beam stops if either is removed) |
| `BladeBase`, `BladeTip` | Attachment | Knife | The slash Trail and a spine Beam |
| `Guard` | Attachment | Knife | Equip burst |
| `ThrowPoint` | Attachment | Gadgets | Throw and detonation garnish. Effects only: the throw origin comes from config |
| `Magazine`, `Slide`, `Bolt`, `Cylinder`, `Pump`, `FeedCover`, `Belt`, `Pin` | Moving MeshParts | Wherever the base weapon has them | Joined to Root by Motor6D with the base rig's names, so the base animations move them |

Put each attachment on the part that carries it (Muzzle on the body, MagazineAttach on Magazine) so it follows the animation. The final part names are fixed when each base weapon and its animations are made.

#### Modelling in Blender
1. Open the weapon's template `.blend` and model inside the envelope, keeping the cues in rule 14.
2. Make every moving part a separate object, named exactly as in the template, with its origin at the template part's pivot. Merge static pieces into as few meshes as possible: draw calls scale with distinct mesh and material pairs.
3. **Triangle budget.** Roblox's hard limit: "Individual meshes can not exceed 20,000 triangles", per MeshPart, not per model. Meshes must be watertight, with no 0-thickness faces. https://create.roblox.com/docs/art/modeling/specifications
   Recommendation (pending designer OK), per skin, all parts together, including Root and the moving parts. Aim for the target, about 80% of the cap, to leave headroom:

   | Weapon | Cap (triangles) | Target |
   |---|---|---|
   | Standard knife | 3,000 | 2,400 |
   | Gadget | 2,500 | 2,000 |
   | Secondary | 5,000 | 4,000 |
   | Primary | 8,000 | 6,500 |

   These are our numbers, inferred from Roblox's example for a baseline device ("stay below 1,000 draw calls and 1,000,000 triangles", https://create.roblox.com/docs/performance-optimization/design.md) and a casual free-for-all that may hold up to 200 players.
4. **UVs:** one UV map, with all of the skin's parts sharing one 0-to-1 space, no overlaps and near-uniform texel density (the wrap pipeline's UV rules).
5. **Texture:** node groups from the shared library, baked with the wrap pipeline's Bake settings to `color.png`, `normal.png`, `roughness.png` and `metalness.png` (plus `emissive.png`) at 1024×1024. Use a decal only for what noise can't do: crisp illustrations and exact markings, never logos or copied text (rule 10). Modelled detail can be baked down to the normal map with Selected to Active (Bake settings step 6).
6. **Export:** one material per mesh, triangulated, FBX with tangents. Attachments: place them in Studio after import (the safe route). The importer turns objects whose names end in "_Att" into Attachments (https://create.roblox.com/docs/parts/meshes), but how other names, such as Muzzle_Att, come through is Unconfirmed.

#### Files per skin
`assets/skins/<weapon>/<skin-name>/`, lowercase with hyphens, for example `assets/skins/knife/hot-section/`. Until the guns are named, use the placeholder type (`assets/skins/rifle/quadfold/`) and rename the folder once the weapon list exists.

| File | What it is |
|---|---|
| `<skin-name>.fbx` | The mesh: every part as its own object, named per the template |
| `color.png`, `normal.png`, `roughness.png`, `metalness.png` | The four maps, same formats as the wrap table |
| `emissive.png` | Optional emissive mask |
| `fx-*.png` | Beam, Trail or particle textures for Roblox-side effects, about 256 px or less |

Where each skin's `.blend` lives (Git LFS?) is open (Q14).

#### Import and set-up in Studio
1. Import the FBX with the 3D Importer. "Import Only As Model" is on by default, and with FBX each mesh becomes a MeshPart inside the top-level Model. Leave "Merge Meshes" off (moving parts must stay separate), keep "Use Imported Pivot" on, and leave "Make Double Sided" off unless the mesh has open or thin shells. https://create.roblox.com/docs/art/modeling/3d-importer
2. Set the Model's PrimaryPart to Root. Join static parts to Root with WeldConstraint and moving parts with Motor6D, using the base rig's names. Every part needs a weld or a Motor6D: "Make sure EVERY SINGLE PART inside the model has EITHER a Weld / Motor6D!!!" (https://devforum.roblox.com/t/how-to-animate-tool-parts-guns-knifes-etc/359484).
3. On every part:
   - Anchored off.
   - CanCollide, CanTouch and CanQuery off. "CanCollide must be disabled for CanQuery to take effect"; with CanQuery off, hit raycasts never touch the weapon.
   - CollisionFidelity Box, the lowest memory. Set it in Studio: scripts can't read or set it at runtime, and collision geometry stays in memory even with collisions off.
   - Massless on, so a third-person weapon doesn't change the character's physics.
   - RenderFidelity Automatic (highest detail under 250 studs, so the viewmodel is always at full detail). Don't use Precise "on too many meshes".
   - CastShadow off on viewmodel parts if wanted (it can cause shadow artifacts on the part itself).

   https://raw.githubusercontent.com/Roblox/creator-docs/main/content/en-us/reference/engine/classes/BasePart.yaml ; https://create.roblox.com/docs/performance-optimization/improve ; https://create.roblox.com/docs/projects/performance-optimization/memory ; https://raw.githubusercontent.com/Roblox/creator-docs/main/content/en-us/reference/engine/classes/TriangleMeshPart.yaml
4. Add one SurfaceAppearance per MeshPart with the skin's maps (and the emissive settings, Glow notes in the wrap pipeline's Import steps). Parts that share the texture set get clones of the same SurfaceAppearance.
5. Add the template's Attachments in the same places, then the skin's effect instances (ParticleEmitter, Beam, Trail, PointLight) under them, disabled.
6. Save the Model as `SkinModels/<Weapon>/<SkinId>`. Where Model files live in the Rojo project is open (Q14). Studio MCP is used only for building and testing, never to edit synced scripts (project rule).

#### Swapping a skin at runtime
Recommendation (pending designer OK), from the research:
1. **Ownership.** The client asks for a skin through a RemoteEvent. The server checks ownership (never trust the client) and sets an attribute on the Player, for example `Skin_Knife = "hot-section"`. Attribute names may use only alphanumerics plus `.` `-` `/` `_`, must be 100 characters or fewer and must not start with "RBX". Clients react through GetAttributeChangedSignal and never assume a value has arrived, since replication order isn't guaranteed. https://create.roblox.com/docs/scripting/attributes
2. **Swap steps.** Destroy the current skin model; `template:Clone()`; set the clone's Root CFrame to the grip; point the grip Motor6D (Part0 = the hand or viewmodel root, Part1 = the clone's Root, the rig's Motor6D name); parent it in. Clone() returns the copy with Parent nil, and welds and motors inside it point to the copies. Never edit the template itself: a server script that recoloured a ReplicatedStorage model changed it for everyone (https://devforum.roblox.com/t/changing-properties-of-model-in-replicated-storage-for-specific-player-using-a-server-script/1768373).
3. **Viewmodel.** A client-only arms model under the Camera, moved to the camera every RenderStepped; each client's Camera is local and NotReplicated. The weapon joins it with a Motor6D: C0 holds the base offset, and C1 handles hip-fire versus aiming. An AnimationController with an Animator inside the viewmodel plays the weapon's viewmodel animations; a locally created Animator doesn't replicate its tracks, which is what we want. https://devforum.roblox.com/t/the-first-person-element-of-a-first-person-shooter/160434 ; https://raw.githubusercontent.com/Roblox/creator-docs/main/content/en-us/reference/engine/classes/Animator.yaml
4. **Third-person model.** The server clones the skin's world model under the character and joins it to the R15 RightHand with a Motor6D, so normal replication shows it to everyone. (Alternative: each client builds world models from the attribute, which keeps skin geometry off the server.) Characters are R15 (Decided, [[Decisions]]). With AvatarJointUpgrade, on by default for new places, R15 joints are AnimationConstraints, and "Code that assumes character joints are Motor6Ds... will not find joints on upgraded characters", so never look up character joints by class. https://raw.githubusercontent.com/Roblox/creator-docs/main/content/en-us/reference/engine/classes/AnimationConstraint.yaml
5. **When.** Swap on every roll and reroll (every round, and every minute in casual free-for-all) and whenever the attribute changes.
6. **Effects.** Clone each effect into its named Attachment, and set Beam and Trail Attachment0 and Attachment1 once on equip. During play, only toggle Enabled or call Emit(): "property changes to ParticleEmitters can have a dramatic impact on performance." Destroy everything on unequip. On other players' weapons, add only what rule 9 allows.
7. **Config.** `src/shared/Weapons/<Weapon>.luau` keeps the stats and can list the weapon's skins (id, display name, template path, tier). Suggestion from the research; the project rule puts weapon stats in those modules.

#### Effect notes
- **Particles:** LockedToPart on for the viewmodel, LightEmission 1 for glow, Transparency sequences to fade in and out. Sphere and Cylinder shapes don't display correctly on an Attachment. Flipbooks cost memory and may switch off on low-memory devices. https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter.md
- **Beams:** TextureSpeed for scrolling energy, CurveSize0 and CurveSize1 for arcs. https://create.roblox.com/docs/effects/beams
- **Trails:** FaceCamera on, or the trail can vanish edge-on. https://create.roblox.com/docs/effects/trails
- **Lights:** Shadows off on weapon lights. The range cap is 120 studs; keep ours tiny. https://create.roblox.com/docs/effects/light-sources ; https://devforum.roblox.com/t/extended-light-ranges-doubling-the-limit-to-120/3954367
- **Glow:** Neon parts glow (https://create.roblox.com/docs/parts.md ; https://create.roblox.com/docs/parts/materials) but emit no real light (https://create.roblox.com/docs/resources/beyond-the-dark/custom-characters). On a SurfaceAppearance mesh, prefer the emissive mask.
- **Highlight:** inspect and shop screens only. Keep one instance alive and toggle Enabled. Adding or removing one causes rebuild spikes. https://create.roblox.com/docs/effects/highlighting

#### Storage, streaming and memory
- **Where templates live.** "Don't store everything in ReplicatedStorage. The client loads everything that is in this container." ReplicatedStorage isn't streamed. With a small catalog, keep the templates there for instant swaps. As it grows, move them to ServerStorage and have the server clone only the skins in use (a community pattern). https://create.roblox.com/docs/performance-optimization/design.md ; https://create.roblox.com/docs/workspace/streaming ; https://devforum.roblox.com/t/need-help-on-weapon-skin-system/1731770
- **Streaming.** Characters and their attached weapons live in Workspace and follow streaming. A small duel arena likely keeps both players streamed in.
- **Instancing.** "multiple meshes with the same MeshContent are handled in a single draw call". Two players with the same skin batch together; different skins can't. Upload each mesh once and reuse it.
- **First appearance.** ContentProvider:PreloadAsync does nothing for SurfaceAppearance textures, which stream in at runtime, so expect a brief texture pop-in the first time a skin appears. https://raw.githubusercontent.com/Roblox/creator-docs/main/content/en-us/reference/engine/classes/ContentProvider.yaml
- **Mobile.** Check GraphicsMeshParts and GraphicsTexture in the Developer Console on a real phone: Studio's emulator "isn't accurate for memory usage". Use 1024 textures for the viewmodel; reuse one mesh with a SurfaceAppearance.Color tint for colour variants.

#### Unconfirmed (skin pipeline)
1. **Attribute replication.** Server-to-client replication of attributes is stated in Roblox's DevForum release threads (https://devforum.roblox.com/t/attributes-now-available/1066934), not outright on the creator docs pages fetched. It is widely relied on.
2. **"_Att" names.** Whether the importer's "_Att" suffix works for names like Muzzle_Att on non-avatar meshes. Place attachments in Studio instead.
3. **Weapon Motor6D on upgraded characters.** Whether a Motor6D we add between RightHand and the weapon's Root animates correctly on an AvatarJointUpgrade character. Motor6D "remains appropriate" for non-avatar rigs, but no official answer covers tools. Test in Studio, or check the place's AvatarJointUpgrade setting.
4. **Camera children.** That models under the Camera stay client-only isn't stated for its children, though it is the standard viewmodel pattern.
5. **Triangle cap.** The spec still says 20,000 per mesh; whether a late-2026 increase happened is unchecked.
6. **Budgets.** Roblox gives no per-weapon budget. Ours are inferred from its scene example.
7. **Importer file size.** No official maximum was found.
8. **PreloadAsync for meshes.** Whether it preloads MeshPart mesh data isn't documented.
9. **DoubleSided.** Whether scripts can change it isn't documented. Set it at import.

## 7. Open questions
1. **Weapon list.** Name the about 5 primaries and 4 secondaries. Skins need base models and templates, so concepts 8 to 15 stay placeholders until then.
2. **Sound swaps** (rule 16). May skins layer or swap sounds if the weapon still sounds like its type?
3. **Rarity tiers** (section 3). One ladder of Street, Tuned, Charged, Overclocked and Flagship, with wraps in the bottom three and skins in the top three? Are the names, UI colours, what each tier gets and where each comes from OK? Is the free track's seasonal skin Charged?
4. **Effect split** (section 2). Wraps get texture and static glow only; particles, beams, lights, kill and equip effects and sound swaps belong to skins? And is the emissive mask OK as a fifth map? Your pipeline names four.
5. **Which skin to build first?** Suggestion: a knife skin, since everyone carries the knife every round. Pomade Flick (Charged) tests the whole skin pipeline (template, model, bake, import, swap) with no effects; Hot Section then adds effects. For wraps, Traceroute tests all four maps plus the emissive mask.
6. **Skins and wraps together** (section 2). No stacking at launch? RIVALS stacks them, but ours would need a bake per wrap and skin pair. Later, flat-colour universal wraps on skins through a tint mask?
7. **HUD and kill feed** (rule 5). Base weapon silhouette in the cosmetic's colours in the feed, and the skin's model on the hotbar with the weapon's own name as the label?
8. **Envelope and budgets.** Is about 10% the right size envelope (rule 14)? On thin axes (a blade's thickness, a pistol's width), is flattening the object OK, or should the rule use a per-axis tolerance, about 10% on length and height plus a small fixed allowance on width? Are the triangle caps and the 80% targets OK (Skin pipeline)?
9. **Effects on other players' weapons** (rule 9). Only the model, texture, glow, muzzle flash, kill effect and gadget detonation garnish, or full effects within some distance? Casual free-for-all may hold up to 200 players.
10. **Kill effects.** Fine in ranked too? Should the victim see them? Are rule 7's limits OK: at the victim's feet, a flat ring or outline, 0.5 s or less?
11. **Universal wraps on gadgets.** Do they cover the four grenades, or only the knife and guns? (Gadgets get skins either way: Decided.)
12. **Colour variants.** Are tint variants of a wrap or skin sold separately, unlocked inside the item, or free?
13. **Prices** for every tier. Open ([[Core]], Q10).
14. **Repo layout.** Where do the node library, each `.blend` (large files; Git LFS?), the prebuilt skin Models and the wrap SurfaceAppearances live? Rojo can sync model files, so they could go in `src/shared`, but that isn't researched here.
15. **Base models and rigs.** Each base weapon's rig (for example a Cylinder part on the revolver, a Pump on the shotgun, a Pin on every grenade) has to exist before its skins. The knife comes first.
16. **Map lighting and Bloom.** How glow reads depends on the map's lighting and any BloomEffect, which aren't set yet.
17. **Custom animations.** May Flagship skins add their own inspect animation (RIVALS skins add animations), or do all skins share the base set (rule 15)?
18. **Themed sets.** Do the three suggested sets (section 4) work as bundles, each with a knife skin and one Flagship lead (Collect Call, Hot Section, Needle Drop)?
19. **Two wrap names.** Stuck Pixel and Lampmoth share a word with RIVALS skins. Rename them?
20. **Gadget type cue** (rule 14). Is one fixed type band per gadget OK (frag hazard yellow, smoke lime, flashbang white, impulse magenta, also on the base models)? And once thrown, does a gadget keep its skin model with the band, or switch to the base model so the skin shows only in the hand?
21. **Core effects** (rule 17). Do skins keep the base weapon's core effect (the explosion, smoke, flash, impulse burst, muzzle flash and light, and tracers), adding only a small garnish? RIVALS lets richer skins replace them.

Tags: #skin #wrap #design #pipeline
