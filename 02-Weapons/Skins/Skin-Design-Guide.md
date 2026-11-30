# Skin Design Guide

How we design, build and ship weapon skins and wraps. Source of truth: [[vision|Vision]]. Patterns from the 100 references: [[Skins-Breakdown]] (the per-game sort of the same list: [[Teammate-References-Breakdown]]). Design: [[Core]]. Decisions: [[Decisions]]. Weapon feel: [[_Feel]].

Marks: "(Vision)" means the vision's own words, "(Decided)" means a designer answer in [[Decisions]], and "Recommendation (pending designer OK)" means Claude's pick, waiting for the designer. "Unconfirmed" means research couldn't confirm it.

The references are for ideas only. Every design and name here is our own.

## 1. Rules for our skins

### Look and feel
1. **Flashy, smooth, fast.** The vision says "It should feel like flashy and like smooth. And fast." (Vision) For a skin:
   - Flashy means one clear idea, one bright accent and a real metal or gloss finish.
   - Smooth means clean surfaces and gradients rather than noisy clutter. Effects fade in and out and never pop.
   - Fast means the idea reads in under a second, and every effect burst is over in about 1 second.
2. **Techie.** The vision says "It needs to feel techie." (Vision) "Techie" means movement tech, not a visual look (Decided), so skins don't have to be sci-fi. Still, a tech flavour fits the word, and sci-fi tech is the biggest reference theme (30 of 91, [[Skins-Breakdown]]). A skin may react to movement (slide, sprint, vault) with visuals only, never with a gameplay change.

### Readability
3. **The weapon stays instantly recognisable.** Loadouts are random, and in casual free-for-all everyone's rolled slots reroll every minute (Decided; ranked free-for-all: reading), so a swap has to read instantly ([[_Feel]]). Every skin keeps the weapon's base mesh and silhouette. Paint never disguises one weapon as another. Attached parts (top tier only, see section 2) stay inside the outline.
4. **Design for the low viewmodel.** Every weapon sits low, just right of centre, with a dot crosshair ([[KT-Knife-Viewmodel-Rooftop-Lane]], [[_Feel]]). The player mostly sees the top and right side of the receiver and the top of the barrel, so the skin's main idea goes there.
   - Use at most 2 main colours plus 1 accent. A single gradient, or light and dark tones of one colour (a camo's greys, a board seam), counts as one colour. Small details under about 5% of the visible surface (wear, scuffs, rust, thin trim) don't count. Each concept's colour list labels every colour's role.
   - Details smaller than about 8 px on the 1024 map are lost in first person.
5. **Read in the kill feed.** The feed shows weapon icons, and the killer's skin is a Suggestion ([[KT-4v4-Team-Bar-HUD]], [[Core]]). A skin icon is the weapon's standard silhouette in the skin's main colours, so the weapon reads first and the skin second.
6. **Work under our map look.** Maps follow the Knife Tools references (Decided): concrete rooftops in daylight, grey and beige walls, reddish panels, orange mesh fencing and wooden ramps ([[KT-Rooftop-Arena-Central-Tower]], [[KT-Knife-Viewmodel-Rooftop-Lane]]).
   - Mid-grey and beige skins vanish against concrete, so every skin needs clear value contrast. Use a dark body with a bright accent (the most common reference recipe, 14 of them) or a light body with a dark grip.
   - Glow reads weaker in daylight, so readability never depends on glow.
   - Test every skin in real map lighting.

### Fair play
7. **Effects never hide hits, smoke or the crosshair.**
   - Nothing crosses the centre of the screen, and no particle drifts into the crosshair area.
   - One exception: a knife slash Trail. A first-person swing sweeps across the crosshair, so the slash Trail may cross the centre during the swing only. Keep its Lifetime at about 0.15 s or less, fade it out through WidthScale and Transparency, show it on your own viewmodel only, and never draw it over hit feedback.
   - Nothing looks like game feedback: no grey clouds (Smoke grenade), no white screen flashes (Flashbang), and no red flashes or pop-ups near the crosshair (hit feedback).
   - Hit flash, damage numbers and the "Eliminated" banner always draw over skin effects ([[KT-Kill-Confirm-Hit-Feedback]]). Every hit has to read, because the time-out counts total health ([[_Feel]]).
8. **No gameplay edge.**
   - Skins change nothing about model size, hitbox, sounds (loudness, timing), muzzle flash size and visibility, or tracer width, brightness and length.
   - No laser lines or beams that show where the gun aims.
   - No skin is designed to blend into the map.
   - Effects are client-side visuals. The server never reads them.

### Platform and economy
9. **Mobile budget per equipped weapon.** Recommendation (pending designer OK):

   | Item | Budget |
   |---|---|
   | SurfaceAppearance | One, with 4 maps at 1024 (plus the optional emissive mask, see section 5) |
   | ParticleEmitter | Up to 2: one continuous at about 10 particles per second or fewer, and one burst emitter fired with Emit() (about 24 particles or fewer) |
   | Beam or Trail | At most 1 |
   | PointLight | At most 1, Shadows off, Range 8 studs or less, toggled with Enabled |
   | Highlight | None during play. Inspect and shop screens only |
   | Kill effect | One burst of 32 particles or fewer, 1 s or shorter, then cleaned up |

   Why these limits:
   - One emitter makes "up to 400 particles per second (100 per second on mobile)", and large or overlapping particles cost fill rate.
   - Light cost "rises exponentially" with range, and Roblox advises disabling shadows on moving objects.
   - The first rendered Highlight costs up to about 1 ms of GPU time on mobile.
   - Test every skin at the lowest and highest Editor Quality Level. Don't switch effects by UserGameSettings.SavedQualityLevel, and watch InstanceCount in the Developer Console.

   Sources: https://create.roblox.com/docs/effects/particle-emitters ; https://create.roblox.com/docs/effects/light-sources ; https://create.roblox.com/docs/effects/highlighting ; https://create.roblox.com/docs/performance-optimization/improve

   Casual free-for-all may hold up to Roblox's 200-player server cap (reading, [[Core]] Q5). Recommendation (pending designer OK): other players' weapons show only the texture set, glow, muzzle flash and kill effect. Continuous particles, beams and trails run only on your own viewmodel and in the inspect screen.
10. **Everything is original.** Every design and name is our own. Never copy, trace or name-check another game's skins, including the 100 references. Never use trademarked words. Image-generated decals must contain no logos, real brands or text copied from anywhere.
11. **One weapon per skin.** Each skin belongs to one weapon (Decided). Universal wraps are the only cross-weapon looks (Decided). The standard knife is carried every round, so knife skins are the most-seen cosmetic ([[_Feel]]).
12. **Crate odds and restricted players.** Crates are bought with Robux and hold wraps (Decided). That makes them paid random items, so every wrap's odds are shown before purchase, summing to 100%. Players flagged ArePaidRandomItemsRestricted get crates hidden (Decided; platform rule in [[Core]], https://create.roblox.com/docs/production/monetization/paid-random-items). No look-changing skins go in crates (Decided). Buying a chosen wrap with coins isn't random, so it needs no odds.

## 2. Skins vs wraps

Decided terms ([[Decisions]], [[Core]]):
- **Skins** change one weapon's look and show when you roll that weapon; the knife's always shows. They come from Robux, the season pass or account levels, never crates.
- **Wraps** are per-weapon or universal (any weapon). They come from coins, crates and account levels.

**Recommendation (pending designer OK): how the Blender pipeline maps onto the terms.**
- **A wrap is a texture set only.** It is the Color, Normal, Roughness and Metalness maps (plus the optional emissive mask) on the weapon's shared base model. That is the pipeline's plain output, so a texture-only set is the closest thing to a wrap.
  - A per-weapon wrap is designed on one gun's UVs.
  - Universal wraps "work on any weapon" (Decided). Each one is a shared procedural node group, baked once per gun and once for the knife, so each gun gets its own maps.
  - Wraps top out at static glow, with no Roblox-side effects. A crate then never sells effects, and skins keep something wraps can't have.
- **A skin is that weapon's texture set plus Roblox-side effects**, such as particles, beams, trails, lights and, at the top tier, a kill effect. A skin may optionally add small attached mesh parts that stay inside the weapon's outline. All of it is built for one weapon.
- **One look per weapon.** A weapon shows a skin or a wrap, never both. Our design choice: one SurfaceAppearance per MeshPart, so a wrap never layers over a skin's texture. (Whether Roblox allows more than one per MeshPart wasn't researched.)
- **Gadgets.** Whether universal wraps cover the four grenades is open (section 6).

## 3. Rarity tiers

We have no decided rarity tiers. **Recommendation (pending designer OK):** five tiers, lowest first. Each one adds one visible thing, the short ladder the breakdown recommends ([[Skins-Breakdown]]). The names are our own and don't clash with the rank tiers (Bronze to Apex).

| Tier | UI colour | What it gets | Skin or wrap | Where it comes from |
|---|---|---|---|---|
| **Street** | grey `#8A9099` | Texture only: one paint, camo or material | Wrap only | Coins (cheap), crates (most common), account levels |
| **Tuned** | teal `#2BB3C0` | Texture with full pattern and material work; optional colour variants through SurfaceAppearance.Color tint | Wrap only | Coins, crates, account levels |
| **Charged** | violet `#8B5CF6` | Adds static glow (emissive mask). A Charged skin also gets one small Roblox-side touch, such as a tinted muzzle light | Wrap or entry skin | Crates (rarest wraps), coins (expensive), account level milestones, the free track's one skin per season, Robux |
| **Overclocked** | amber `#F59E0B` | Adds Roblox-side effects: particles, a beam or trail, a muzzle light, animation through scrolling beams or flipbooks | Skin only | Paid pass track, big account level milestones, Robux |
| **Flagship** | crimson `#E5484D` | Adds a kill effect and an equip or inspect flourish; optional small attached mesh parts | Skin only | Robux (direct purchase, never random); possibly the paid track's last reward |

Notes:
- Crates hold Street, Tuned and Charged wraps only, with odds shown (rule 12).
- The free track gives one skin per season (Decided). Under this ladder it would be a Charged skin, with Overclocked skins on the paid track.
- Prices are open ([[Core]], Q10).

## 4. 15 original skin concepts

Each name was checked against the 100 reference names in the list and against the skins we know from Call of Duty and the other referenced games. None uses a trademarked word. The mix follows the breakdown's patterns: a dark or light base with one accent, small placed glow, effects growing with tier, and techie as the biggest theme. No single reference is copied. Smear Frame and Sky Lobby were re-checked against their closest references ([[089-printstream]], [[013-glitchpop-vandal]], [[079-bellum-blackcell]]) and changed to move away from them.

| # | Name | Tier | Skin or wrap | Build |
|---|---|---|---|---|
| 1 | Formwork | Street | Wrap (universal) | Procedural in Blender |
| 2 | Cone Season | Street | Wrap (universal) | Procedural in Blender |
| 3 | Stuck Pixel | Street | Wrap (universal) | Procedural in Blender |
| 4 | Draft Sheet | Tuned | Wrap (per weapon) | Procedural, plus an image-generated decal |
| 5 | Spray Cap | Tuned | Wrap (universal) | Procedural, plus an image-generated decal |
| 6 | Thermal Readout | Tuned | Wrap (universal) | Procedural in Blender |
| 7 | Traceroute | Charged | Wrap (per weapon) | Procedural in Blender |
| 8 | Viewport | Charged | Skin | Procedural in Blender |
| 9 | Kiln Crackle | Charged | Wrap (universal) | Procedural in Blender |
| 10 | Seam Welder | Overclocked | Skin | Procedural in Blender |
| 11 | Copper Spire | Overclocked | Skin | Procedural in Blender |
| 12 | Carrier Signal | Overclocked | Skin | Procedural in Blender |
| 13 | Smear Frame | Flagship | Skin | Procedural in Blender |
| 14 | Sky Lobby | Flagship | Skin | Procedural in Blender |
| 15 | Lampmoth | Flagship | Skin | Procedural, plus an image-generated decal |

### 1. Formwork
- **Theme:** Rooftop build site: concrete fresh off the formwork boards, still dark and wet, with a safety-orange marking band. It is deliberately much darker than the dry concrete on our maps, so it never blends in (rule 8).
- **Colours:** wet concrete `#4A4743` (main; the board seams are a darker tone of it), grip `#2A2724` (main), safety orange `#FF6B1A` (accent), rust bleed `#A4532B` (detail).
- **Pattern:** Horizontal board grain, a grid of tie-hole dots with faint rust bleed below them, and one wide safety-orange band along the top rail where the first-person view sees it. A near-black grip.
- **Effects:** None. Non-metal, with a slightly lower roughness than dry concrete for a damp sheen; bare metal only on worn edges.
- **Tier:** Street. **Skin or wrap:** Universal wrap.
- **Build:** Procedural in Blender: Wave and Noise for the grain, Brick Texture for boards and tie holes, an edge-wear mask for bare edges.
- **Roblox-side effects:** None.
- **Knife:** Yes. The orange band runs down the spine.

### 2. Cone Season
- **Theme:** The traffic cones and barriers on our rooftops, played for fun.
- **Colours:** cone orange `#FF5A1F` (main), rubber black `#1B1B1B` (main), reflective white `#F2F2EC` (accent), scuff grey `#5A5A5A` (detail).
- **Pattern:** Solid orange body with two reflective white bands around the barrel and stock. The bands are lower roughness, so they catch the sun. Black rubber grip with scuffs.
- **Effects:** None.
- **Tier:** Street. **Skin or wrap:** Universal wrap.
- **Build:** Procedural in Blender: bands from a part mask, Noise for scuffs.
- **Roblox-side effects:** None.
- **Knife:** Yes. Orange handle with white bands, plain steel blade.

### 3. Stuck Pixel
- **Theme:** Digital camo made of dead screen pixels, with a few that got stuck on.
- **Colours:** graphite `#2E3136`, slate `#4F5661` and fog `#8C95A1` (main: three tones of one grey), stuck-pixel teal `#19E3C3` (accent, about 2% of blocks).
- **Pattern:** Square blocks in three greys, each at least 16 px on the 1024 map so they read at arm's length, plus a few single teal blocks.
- **Effects:** None. The teal is paint, not glow.
- **Tier:** Street. **Skin or wrap:** Universal wrap.
- **Build:** Procedural in Blender: snapped object-space coordinates into White Noise into a constant ColorRamp. Object space keeps the block size the same on every gun.
- **Roblox-side effects:** None.
- **Knife:** Yes.

### 4. Draft Sheet
- **Theme:** The gun's own engineering drawing printed onto it: drafting paper with white construction lines.
- **Colours:** drafting blue `#1D4F9B` (main), line white `#EAF2FF` (main; the grid is the same white, faded), red-pencil mark `#D94141` (accent).
- **Pattern:** A fine square grid, white outlines along hard edges, a few dimension arrows and numbers on the stock, and one red-pencil circle.
- **Effects:** None. Colour variants (blue, black, green paper) can come from SurfaceAppearance.Color with the TintMask alpha mode, which needs a light-grey paper area in the colour map and a baked tint mask (section 5, Bake settings step 8).
- **Tier:** Tuned. **Skin or wrap:** Per-weapon wrap, since the linework follows one gun's shape.
- **Build:** The grid and edge lines are procedural. The dimension arrows, numbers and handwriting need an image-generated decal on the stock: text and arrows must sit at exact spots, which noise can't do.
- **Roblox-side effects:** None.
- **Knife:** Yes. Drafting lines on the blade, dimensions on the handle.

### 5. Spray Cap
- **Theme:** Rooftop graffiti: a gun a crew tagged with paint markers and spray cans.
- **Colours:** primer white `#EDEBE6` (main), marker black `#151515` (main), spray magenta `#FF2E88` (accent).
- **Pattern:** Soft magenta spray fades and drips over primer, with bold black hand-drawn tags and doodles on the sides.
- **Effects:** None.
- **Tier:** Tuned. **Skin or wrap:** Universal wrap.
- **Build:** The fades and drips are procedural (Noise, plus stretched Voronoi for drips). The tags and doodles need an image-generated decal: lettering and drawn shapes don't come out of noise. It uses our own made-up lettering, never a real brand or crew. As a universal wrap, the decal is placed once per gun.
- **Roblox-side effects:** None.
- **Knife:** Yes.

### 6. Thermal Readout
- **Theme:** The gun as seen through a thermal camera: cold at the stock, hot at the chamber and muzzle.
- **Colours:** one thermal gradient, which counts as one colour: cold indigo `#1B1464`, cyan `#00B3FF`, green `#38D96B`, yellow `#FFE14D`, hot orange `#FF4D1A`, white-hot `#FFF6E0`.
- **Pattern:** A smooth gradient driven by distance from the chamber, posterised into sensor-like steps, with a faint horizontal scan texture.
- **Effects:** None. It is paint only, and it implies no thermal vision in play.
- **Tier:** Tuned. **Skin or wrap:** Universal wrap.
- **Build:** Procedural in Blender: distance from a hot-spot Empty placed at each gun's chamber, through Noise into a stepped ColorRamp.
- **Roblox-side effects:** None.
- **Knife:** Yes. Hot at the edge, cold at the pommel.

### 7. Traceroute
- **Theme:** Circuit board: the gun as a populated PCB.
- **Colours:** solder mask `#0F2A1E` (main), copper `#C8793A` (main: traces and pads), glow cyan `#22E4FF` (accent).
- **Pattern:** Grid-snapped copper traces running the length of the gun, via dots and rows of polished copper pads, with no text.
- **Effects:** A few main traces glow cyan (static emissive mask). Everything else is matte, apart from the lower-roughness pads.
- **Tier:** Charged. **Skin or wrap:** Per-weapon wrap.
- **Build:** Procedural in Blender: Voronoi with Manhattan distance on snapped coordinates for the traces, Brick Texture for pads. The traces are thin, so bake with enough samples (Bake settings step 4). Readable text would need a decal, so leave it out.
- **Roblox-side effects:** Glow through the SurfaceAppearance emissive mask only. Start with a low EmissiveStrength and tune it in daylight.
- **Knife:** Yes. The traces run out to the blade tip.

### 8. Viewport
- **Theme:** Hologram, or a model in a 3D editor: a dark matte gun drawn over by its own glowing wireframe.
- **Colours:** viewport charcoal `#23262B` (main; the faint background grid is a lighter tone, `#3A3F47`), wire teal `#2FF3E0` (main: the wire grid covers the whole body), selection orange `#FF9F1C` (accent: one ring).
- **Pattern:** An evenly spaced glowing wire grid over the body, a faint background grid, and one orange "selected" ring around the barrel.
- **Effects:** The wires and the orange ring glow (static emissive mask). Two glow colours come from the colour map under a near-white EmissiveTint; this follows from Roblox's emissive formula and is untested (section 5).
- **Tier:** Charged. **Skin or wrap:** Skin.
- **Build:** Procedural in Blender, in object space, not UV space: UV-space lines break and turn at every UV seam and island rotation. Draw the grid as a lattice: lines wherever the surface crosses evenly spaced planes along X, Y and Z (Object coordinates, scaled, into Fract and a Math compare). The lines stay continuous across seams but thicken where a surface runs nearly parallel to a plane, so check the flat sides. For a literal own-wireframe look, Cycles' Wireframe node on the triangulated base mesh is an alternative; it follows the mesh's real, uneven edges. Both are untested. Bake with enough samples for thin lines (Bake settings step 4).
- **Roblox-side effects:** Emissive mask, plus a teal muzzle-flash PointLight (Shadows off).
- **Knife:** Yes.

### 9. Kiln Crackle
- **Theme:** Kiln-fired ceramic whose crackle glaze still glows from the kiln.
- **Colours:** celadon glaze `#A8C3B0` (main; the glaze shadow `#6F8F7C` is a darker tone), soot `#2A2522` (main, near the muzzle), ember orange `#FF7A1A` (accent, under the cracks).
- **Pattern:** A glossy, low-roughness glaze with a two-scale crackle network and soot near the muzzle.
- **Effects:** The cracks glow ember orange (static emissive mask).
- **Tier:** Charged. **Skin or wrap:** Universal wrap.
- **Build:** Procedural in Blender: Voronoi distance-to-edge at two scales.
- **Roblox-side effects:** Emissive mask only.
- **Knife:** Yes.

### 10. Seam Welder
- **Theme:** A workshop-welded prototype: blued steel plates, fresh weld beads and heat tint at the muzzle. Fits the rooftop build-site look.
- **Colours:** blued steel `#2B3A4A` (main), one heat-tint gradient near the muzzle, straw `#D9A441` to purple `#6B4FA0` to blue `#3D6FD1` (main, counts as one), weld glow `#CFE8FF` (accent, on the weld beads). The beads are bare steel `#B7BEC6` (detail).
- **Pattern:** Panel seams with rippled weld beads (normal detail), and heat-tint bands near the muzzle.
- **Effects:** The weld beads glow faintly. Each shot throws a few tiny sparks from the weld nearest the muzzle, with a blue-white muzzle light flash. No smoke (rule 7).
- **Tier:** Overclocked. **Skin or wrap:** Skin.
- **Build:** Procedural in Blender: Wave and Voronoi ripples into Bump for the beads, a gradient for the heat bands.
- **Roblox-side effects:** Emissive mask. A burst ParticleEmitter (Emit about 5 per shot, LightEmission 1, small and short-lived). A muzzle PointLight toggled with Enabled.
- **Knife:** Yes. A weld seam down the spine and a blue-white slash Trail (rule 7's slash exception: Lifetime about 0.15 s or less, own viewmodel only).

### 11. Copper Spire
- **Theme:** The lightning rod on the tallest roof: storm-charged copper going green.
- **Colours:** copper `#B8683A` (main; the grip is a dark oxidised tone of it, `#3B2A22`), verdigris `#3FA58C` (main), arc white-violet `#D8C8FF` (accent).
- **Pattern:** Hammered copper (normal detail) with verdigris creeping out of seams and edges, a dark oxidised grip, and thin veins near the chamber.
- **Effects:** The veins glow. Every few seconds a small arc jumps across the receiver side (never near the crosshair) for about 0.15 s.
- **Tier:** Overclocked. **Skin or wrap:** Skin.
- **Build:** Procedural in Blender: Noise bump for the hammering, a cavity or edge mask plus Noise for the verdigris, and Noise ridges for the veins.
- **Roblox-side effects:** Emissive mask. A Beam between two receiver Attachments with a jagged arc texture and CurveSize for the bend, toggled with Enabled. A PointLight flicker with the arc (Shadows off, Range about 6).
- **Knife:** Yes. The arc jumps from guard to tip (Beam between the knife's BladeBase and BladeTip).

### 12. Carrier Signal
- **Theme:** A live radio signal riding the gun: a graphite body with one waveform running stock to muzzle.
- **Colours:** graphite `#1E2024` (main; the panels are a lighter tone, `#34383F`), signal lime `#9DFF3C` (accent), peak white `#F4FFE6` (detail, at the wave peaks).
- **Pattern:** Matte graphite panels, oscilloscope tick marks, and a sine waveform along the side.
- **Effects:** The waveform glows. A waveform scrolls forward along the top rail, constantly and without per-shot changes.
- **Tier:** Overclocked. **Skin or wrap:** Skin.
- **Build:** Procedural in Blender: a sine band made with Math nodes along the gun's length. The beam's small waveform texture (fx-wave.png, 256 px or less) is also made in Blender.
- **Roblox-side effects:** Emissive mask. A Beam between RailBack and RailFront with TextureSpeed about 1 to 2.
- **Knife:** Yes. The waveform runs down the blade, and the Beam runs along the spine.

### 13. Smear Frame
- **Theme:** Animation smear frames: the weapon looks like it's moving even when still, and leaves an afterimage when you move. Built for our movement tech.
- **Colours:** matte graphite `#2A2C31` (main), bone `#E3DCCB` (main: flat fills and hatching), smear violet `#A35BFF` (accent: the ghost lines).
- **Pattern:** A flat matte graphite body with no outlines. Bone-coloured flat fills on the trailing panels, stretched backwards like a smear frame, speed-line hatching on the stock, and thin violet ghost lines just behind each fill.
- **Effects:**
  - The violet ghost lines glow softly.
  - While sliding or sprinting, a short violet streak trails the weapon, on your own viewmodel and in the inspect screen only (rule 9). Check in first person that it never crosses the screen centre (rule 7).
  - Kill effect: a brief violet ring echo at the victim, 0.5 s or less.
  - Equip: a quick violet glint.
  - Visuals only; no gameplay change.
- **Tier:** Flagship. **Skin or wrap:** Skin.
- **Build:** Procedural in Blender, all in object space: stretched Wave along the gun's length for the hatching; the bone fills and ghost lines are bands from an object-space gradient along the length, masked to the trailing panels by the part mask, with each ghost band a fixed distance behind its fill. This avoids offsetting an edge mask: a Bevel, AO or pointiness mask is computed at each shading point, and shader nodes can't re-sample it at a shifted position.
- **Roblox-side effects:**
  - Emissive mask.
  - A Trail between TrailA and TrailB, Lifetime about 0.2 s, enabled only while sliding or sprinting, own viewmodel and inspect only.
  - A burst ParticleEmitter for the kill echo and equip glint.
  - A Highlight in the inspect screen only.
- **Knife:** Yes, and the best fit of all: a violet slash Trail (rule 7's slash exception: Lifetime about 0.15 s or less, own viewmodel only). The Trail docs list "a sword slashing through the air" as a use.

### 14. Sky Lobby
- **Theme:** The lobby at the top of the tower: polished dark terrazzo, a touch of brass, warm light.
- **Colours:** terrazzo charcoal `#1E2023` (main), stone-chip grey `#9AA0A6` (main: cool grey chips in two tones), warm amber light `#FFC56B` (accent), brushed brass `#C9A045` (detail: small trim only).
- **Pattern:** Polished dark terrazzo on the main panels: cool grey stone chips set in charcoal, with no veins and no gold in the stone. Brass appears only as thin trim at the rail ends and on the trigger guard. One thin warm light strip along the top rail.
- **Effects:**
  - The light strip glows amber.
  - Equip: one soft light sweep along the top rail, about 0.6 s.
  - Kill effect: a small burst of warm amber glints at the victim.
  - The muzzle flash light is warm amber.
- **Tier:** Flagship. **Skin or wrap:** Skin.
- **Build:** Procedural in Blender: Voronoi cells, thresholded and varied in size, for the chips over a low-roughness charcoal matrix; stretched Noise into Bump for the brushed brass trim.
- **Roblox-side effects:**
  - Emissive mask.
  - A Beam on RailBack and RailFront with a soft gradient texture, enabled once on equip.
  - A burst ParticleEmitter for the kill glints (24 particles or fewer).
  - A muzzle PointLight (Shadows off).
  - Optional: a small terrazzo rail cover that stays inside the outline.
- **Knife:** Yes. Terrazzo handle, a thin brass pommel ring, polished blade.

### 15. Lampmoth
- **Theme:** A night moth drawn to a lamp: dusty wings over the stock, a glowing lamp core at the receiver.
- **Colours:** charcoal wing `#2B2521` (main), wing ash `#9C8F7A` (main; the eye-spot centres are a lighter tone, `#EADFC8`), lamp glow `#FFE9B0` (accent: the lamp core and eye-spot rings). The dark base keeps it readable on beige concrete.
- **Pattern:** Soft wing-scale texture, two large eye-spots on the sides of the stock, veins radiating from the receiver, and one lamp-core window above the trigger.
- **Effects:**
  - The lamp core and eye-spot rings glow faintly.
  - Idle: two or three tiny moths flutter by the core, on the receiver side, never near the crosshair.
  - Equip: the lamp core flickers on and a few moths scatter from it, about 0.6 s.
  - Kill effect: a puff of glittering lamp-glow wing dust at the victim, not grey (rule 7).
- **Tier:** Flagship. **Skin or wrap:** Skin.
- **Build:** The wing scales and wear are procedural. The eye-spots and wing veins need an image-generated decal on the stock: noise gives generic camo, not a recognisable moth wing. The moth sprite sheet (fx-moth.png, 2×2 frames, 256 px or less for the whole sheet) is rendered in Blender: a simple low-poly moth flapping over 4 frames, against a transparent background.
- **Roblox-side effects:**
  - Emissive mask.
  - A flipbook ParticleEmitter for the moths (Grid2x2 with fx-moth.png, about 1 per second, LockedToPart on). On equip, the same emitter fires Emit(3) for the scatter.
  - A burst ParticleEmitter for the dust (32 particles or fewer).
  - A PointLight on the core (Shadows off, Range about 4), toggled with Enabled for the equip flicker.
  - Optional: small wing fins on the stock, if they pass the outline rule.
- **Knife:** Yes. Eye-spot on the handle, a dust slash Trail (rule 7's slash exception: Lifetime about 0.15 s or less, own viewmodel only).

## 5. Blender Pipeline

**The rule.** Every skin is made with procedural shader nodes in Blender on a shared base gun model (same UVs for every skin of that gun). It is baked to Color, Normal, Roughness and Metalness maps at 1024×1024, and used in Roblox as a SurfaceAppearance on the gun's MeshPart. Animated or premium effects are done in Roblox with particles, beams and lights, not in the texture. Skin textures are saved in `assets/skins/<gun>/<skin-name>/` in the duel-game repo, not the vault.

Image-generated decals (concepts 4, 5 and 15) go into the same node graph as an Image Texture before the bake. Their output is still the same maps.

Recommendation (pending designer OK): add an optional **fifth map, an emissive mask**, for Charged tier and up. The breakdown says the four maps have no glow channel ([[Skins-Breakdown]]). That's true of those four, but Roblox's SurfaceAppearance has had EmissiveMaskContent since it went live on 2026-02-12, so static glow lines no longer need extra parts. Roblox renders the glow; nothing animated is baked. Sources: https://devforum.roblox.com/t/emissive-masks-are-now-live-for-published-experiences/4357705 ; https://devforum.roblox.com/t/studio-beta-emissive-masks/4034414

### Base model and UV rules
- One base mesh per gun and one for the standard knife: our own models. Every skin and wrap of that weapon uses it, unchanged.
- **One UV map** with every island inside 0 to 1 and **no overlapping islands**. Roblox allows overlaps, but overlapping islands share pixels in a bake. Use near-uniform texel density: texture streaming asks for it, and atlases only for textures seen together. https://create.roblox.com/docs/art/modeling/texture-specifications ; https://devforum.roblox.com/t/introducing-texture-streaming/4144855
- If a gun has several MeshParts (for example a magazine for the reload), lay all of them out in one shared 0-to-1 space. One texture set then serves the whole gun, and each part gets a clone of the same SurfaceAppearance. (Practical recommendation, untested.)
- Export **one material** ("Mesh objects can only have one material assigned") **with tangents** ("Roblox also expects imported meshes to include tangents"). Triangulate before both baking and export so the tangent basis matches. That is common advice, unconfirmed (see the end of this section). https://create.roblox.com/docs/reference/engine/classes/SurfaceAppearance
- Paint a **part mask** (a Color Attribute, for example red = receiver, green = barrel, blue = grip) onto the base mesh, so node groups can put stripes and accents on the right parts and the mesh keeps one material.
- Apply scale and keep every gun at real-world relative size, so object-space patterns (camo, grids) come out the same size on every gun. (Practical tip, not from the research.)
- Remove any helper UV maps (for decal projection) before export.

### Node-group library
One shared `.blend` library of node groups. Each group outputs Base Color, Roughness, Metallic, Normal or Height, Emissive Mask and Tint Mask, so any group drops into any base material.
- **Materials:** painted metal, bare and brushed metal, polymer, rubber grip, ceramic glaze.
- **Patterns:** stripes and bands (from the part mask), camo, pixel camo (snapped coordinates), grids and wireframes, circuit traces (Manhattan Voronoi), cracks (Voronoi distance-to-edge), marble, waveforms.
- **Wear:** edge wear, scratches, cavity grime.
- **Universal wraps:** one group per wrap, applied to every gun's base material and baked per gun (rule in section 2).

Where the library and each skin's `.blend` live in the repo is open (section 6).

### Bake settings
From the Blender 5.3 manual (https://docs.blender.org/manual/en/latest/render/cycles/baking.html), current as of 2026-11-30.
1. **Scene.** Render Engine: Cycles (GPU is fine). "Cycles uses the render settings (samples, bounces, …) for baking." Under Bake, set Output Target to Image Textures and turn on Clear Image. Margin: type Extend or Adjacent Faces, size 8 to 16 px at 1024.
2. **Images.** Image Editor > New, 1024×1024, no alpha (a TintMask alpha is packed in afterwards, step 8). Color Space: **sRGB** for color, **Non-Color** for normal, roughness, metalness, emissive and tint mask. Normal maps "should never have a color conversion applied". https://docs.blender.org/manual/en/latest/editors/image/image_settings.html ; https://docs.blender.org/manual/en/latest/render/shader_nodes/displacement/normal_map.html
3. **Target node.** For each pass, add an unconnected Image Texture node holding that pass's image, then click it so it is the active, selected node. With several materials, each needs its own active node pointing at the same image: "If a material does not contain an active and selected image texture node, nothing will be baked for this material."
4. **Samples.** The research only clears low samples for a Diffuse bake with only Color checked, which returns the pass colour "independent of sampling refinement". Use 16 to 64 samples for the Normal bake when it has fine bump noise, for anti-aliasing. For Emit and Roughness bakes of fine patterns (Traceroute's traces, Draft Sheet's grid, Viewport's wires), also use 16 or more; that these bakes anti-alias with more samples the same way is our assumption, untested.

Bake in this order: Roughness and Normal first, with the Principled BSDF connected, then every emission-trick pass, then reconnect the Principled BSDF once at the end.

5. **Roughness.** With the Principled BSDF connected to Material Output > Surface: Bake Type Roughness.
6. **Normal.** Principled BSDF still connected. Bake Type: Normal, Space: Tangent, Swizzle +X +Y +Z. Blender bakes in the OpenGL convention by default, and Roblox "only supports OpenGL format - Tangent Space normal maps", so **don't flip green**. A single-object bake captures the material's Normal or Bump input. For modelled high-poly detail, use Selected to Active with Extrusion or Max Ray Distance, or a Cage.
7. **Emission-trick passes.** Add an Emission shader, set Strength 1.0 (it makes the result "the exact same color as the Color input") and connect it to Material Output > Surface. For each pass below, plug that pass's node chain into the Emission Color and bake **Emit** into the pass's image. https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/emission.html
   - **Color:** the Base Color chain, into the sRGB image. This is safer than Diffuse with only Color checked, because Cycles bakes metal areas dark in that pass (known behaviour, not in the manual). Diffuse Color-only is fine for skins with no metal.
   - **Metalness:** the chain that feeds Principled Metallic. Blender 5.3 has no Metallic bake type.
   - **Emissive mask** (optional fifth map): the glow mask, white for glow, black for none.
   - **Tint mask** (TintMask variants only): the node group's Tint Mask output, white where the Color tint applies, into a Non-Color image.
   - When all are done, reconnect the Principled BSDF to Material Output > Surface.
8. **Pack the tint mask** (TintMask variants only; untested, see Unconfirmed 14). Copy the baked tint mask into color.png's alpha channel without premultiplying, for example in the Blender compositor or an image tool, and save color.png as RGBA. Practical check: the RGB must not darken where the alpha is low, which would mean it was premultiplied.
9. **Save.** Image > Save As (Shift+Alt+S). Baked images are not saved automatically. PNG, 8-bit: color and normal as RGB (color as RGBA after step 8); roughness, metalness, emissive and tint mask as BW, matching Roblox's single-channel 8-bit grayscale spec. Leave "Save as Render" off for data maps. https://docs.blender.org/manual/en/latest/editors/image/editing.html

### Files per skin
`assets/skins/<gun>/<skin-name>/` in the duel-game repo, lowercase with hyphens, for example `assets/skins/knife/copper-spire/`. Universal wraps get one folder per gun.

| File | Map | Format |
|---|---|---|
| `color.png` | ColorMap | sRGB, RGB 8-bit (RGBA only for TintMask variants) |
| `normal.png` | NormalMap | Non-Color, RGB 8-bit, OpenGL tangent space |
| `roughness.png` | RoughnessMap (black smooth, white rough) | Non-Color, BW 8-bit |
| `metalness.png` | MetalnessMap (black non-metal, white metal) | Non-Color, BW 8-bit |
| `emissive.png` | EmissiveMaskContent (optional) | Non-Color, BW 8-bit |
| `tint.png` | Tint mask, packed into color.png's alpha (TintMask variants only; not uploaded on its own) | Non-Color, BW 8-bit |
| `fx-*.png` | Beam, Trail or particle textures for Roblox-side effects | Small, about 256 px or less |

### Import into Roblox
1. Import each base mesh **once** (.fbx or .gltf) as a MeshPart, and reuse that one mesh asset for every copy. Meshes batch into one draw call when "SurfaceAppearances are identical if present". https://create.roblox.com/docs/art/modeling/3d-importer ; https://create.roblox.com/docs/performance-optimization/improve
2. Add the standard Attachments to the template MeshPart (see Where effects attach).
3. Upload the PNGs, through the 3D Importer or as separate images (.png, .jpg, .tga, .bmp).
4. At edit time in Studio, add a SurfaceAppearance under a copy of the gun's MeshPart and set the maps:
   - ColorMap, NormalMap, RoughnessMap and MetalnessMap. Charged and up also get EmissiveMaskContent, EmissiveStrength and EmissiveTint.
   - Leave AlphaMode on Overlay. Opaque is beta.
   - For tint variants, use TintMask with a non-premultiplied alpha in color.png (Bake settings step 8). Tinting only affects the ColorMap and works best on near-white areas, so one map can serve several variants. Test this, since the spec lists ColorMap as RGB 24-bit.
   https://create.roblox.com/docs/art/modeling/surface-appearance ; https://create.roblox.com/docs/reference/engine/enums/AlphaMode
5. **Glow notes**, from the emissive announcement:
   - Final colour = (Mask × EmissiveStrength × EmissiveTint + light) × ColorMap.
   - A black colour-map area can't glow, so paint the glow colour under the mask lines. Very high strength clips to white.
   - The glow colour comes from the colour map, so two glow colours under a white tint should work. This is derived from the formula, untested.
   - Emissives show at all quality levels and don't light nearby geometry.
6. Keep **Lighting.EnvironmentSpecularScale near 1**. At 0, metalness has no effect. https://create.roblox.com/docs/environment/lighting
7. Store one prebuilt SurfaceAppearance per skin, with its effect instances, under ReplicatedStorage (for example `Skins/<Gun>/<skin-name>/`). Where these instances live in the Rojo repo is open (section 6). Studio MCP is used only for building and testing, never to edit synced scripts (project rule).

### Applying a skin at runtime
Scripts can't change a SurfaceAppearance's textures: "most SurfaceAppearance properties cannot be modified by scripts". ColorMap, NormalMap, RoughnessMap, MetalnessMap, their Content variants and EmissiveMaskContent are Plugin Security, and game scripts that set them get a "lacking capability Plugin" error. So we **swap prebuilt instances**:
1. The server owns which skin or wrap each player has equipped and checks ownership. Never trust the client.
2. The server publishes each player's equipped look per weapon as an attribute, on the player or on their weapon model (for example the skin or wrap ID). Attributes the server sets replicate to every client.
3. Every client applies the looks it sees. On every roll or reroll (every round, and every minute in casual free-for-all) and whenever a player's attribute changes, it finds the matching prebuilt SurfaceAppearance, calls Clone(), destroys the old one on that weapon's MeshPart and parents the clone there. It does this for its own viewmodel and for every other player's visible world-model weapon, because a SurfaceAppearance a client parents doesn't replicate to anyone else. (Alternative: the server swaps the SurfaceAppearance on world models, and each client swaps only its own viewmodel.)
4. Runtime-safe changes: Color (tint). EmissiveStrength and EmissiveTint are writable according to the emissive announcement, but the API reference doesn't agree, so test in a published place first (unconfirmed).
5. AssetService:CreateSurfaceAppearanceAsync can build a new SurfaceAppearance from Content at runtime, but prebuilt skins don't need it. Its details are unconfirmed.
6. Effects: clone each prebuilt effect into its named Attachment, and set Beam and Trail Attachment0 and Attachment1 once on equip. On other players' weapons, add only the effects rule 9 allows. During play, only toggle Enabled or call Emit(). "property changes to ParticleEmitters can have a dramatic impact on performance." Destroy everything on unequip.

Sources: https://create.roblox.com/docs/reference/engine/classes/SurfaceAppearance ; https://create.roblox.com/docs/art/modeling/surface-appearance ; https://create.roblox.com/docs/reference/engine/classes/AssetService ; community threads (not official): https://devforum.roblox.com/t/is-it-possible-to-change-surfaceappearance-properties-with-a-script/1567813 , https://devforum.roblox.com/t/my-script-is-lacking-a-capability-plugin/4599347

### Where effects attach
Recommendation (pending designer OK): the same Attachment names on every base model, so one effect preset fits every gun.

| Attachment | On | Used for |
|---|---|---|
| `Muzzle` | Guns | Muzzle flash, muzzle PointLight (Shadows off, toggled for a few frames), shot bursts (kill effects play at the victim, not here) |
| `Core` | Guns | Idle particles, core light (receiver side, away from the crosshair) |
| `RailBack`, `RailFront` | Guns | A Beam along the top rail (two different attachments; the beam stops if either is removed) |
| `TrailA`, `TrailB` | Guns | A Trail for movement streaks (width comes from their distance) |
| `BladeBase`, `BladeTip` | Knife | The slash Trail and a spine Beam |
| `Guard` | Knife | Equip burst |

Effect notes:
- **Particles:** LockedToPart on for the viewmodel, LightEmission 1 for glow, Transparency sequences to fade in and out. Sphere and Cylinder shapes don't display correctly on an Attachment. Flipbooks cost memory and may switch off on low-memory devices. https://create.roblox.com/docs/reference/engine/classes/ParticleEmitter.md
- **Beams:** TextureSpeed for scrolling energy, CurveSize0 and CurveSize1 for arcs. https://create.roblox.com/docs/effects/beams
- **Trails:** FaceCamera on, or the trail can vanish edge-on. https://create.roblox.com/docs/effects/trails
- **Lights:** Shadows off on weapon lights. The range cap is 120 studs; keep ours tiny. https://create.roblox.com/docs/effects/light-sources ; https://devforum.roblox.com/t/extended-light-ranges-doubling-the-limit-to-120/3954367
- **Glow:** Neon parts glow (https://create.roblox.com/docs/parts.md ; https://create.roblox.com/docs/parts/materials) but emit no real light (https://create.roblox.com/docs/resources/beyond-the-dark/custom-characters). On a SurfaceAppearance mesh, prefer the emissive mask.
- **Highlight:** inspect and shop screens only. Keep one instance alive and toggle Enabled. Adding or removing one causes rebuild spikes. https://create.roblox.com/docs/effects/highlighting

### Resolution and memory
- 1024×1024 is our size. Roblox's sizing guidance gives 1024 for objects around 20×20 studs. The performance guide says most images need "at most 512x512 pixels" unless they fill much of the screen, and a first-person viewmodel does.
- A 1024 texture uses four times the graphics memory of a 512 one. File size on disk doesn't matter.
- Texture streaming (on by default since 2025-12-12) loads low quality first and raises it within each device's memory budget, which helps when many different skins are on screen.
- https://create.roblox.com/docs/art/modeling/texture-specifications ; https://create.roblox.com/docs/performance-optimization/improve ; https://devforum.roblox.com/t/introducing-texture-streaming/4144855

### Unconfirmed
1. **Maximum resolution.** The texture specs say both "up to 4096×4096 pixel texture resolutions (4K)" and "up to 1024×1024 pixel spaces for texture maps". 1024 is safe. Whether 2K or 4K renders on every device is unconfirmed.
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

## 6. Open questions
1. **Skins vs wraps mapping** (section 2). Is a wrap texture-only (topping out at static glow), and a skin the texture set plus Roblox-side effects plus optional small parts? Can a weapon show a skin or a wrap but never both?
2. **Rarity tiers** (section 3). Five tiers named Street, Tuned, Charged, Overclocked and Flagship? Are the names, UI colours, what each tier gets and where each is sold OK? Is the free track's seasonal skin Charged?
3. **Which concept to build first?** Suggestion: start on the knife, since everyone carries it every round. One option is Traceroute (Charged), which tests all four maps plus the emissive mask without Roblox-side effects. Then Copper Spire or Smear Frame to test effects.
4. **Emissive mask as a fifth map** for Charged and up. Your pipeline names four maps.
5. **Small attached mesh parts on Flagship skins.** Allowed at all, given the shared base model?
6. **Effects on other players' weapons.** Only texture, glow, muzzle flash and kill effect (rule 9), or full effects within some distance? Casual free-for-all may hold up to Roblox's 200-player server cap (reading, [[Core]] Q5).
7. **Kill effects.** Fine in ranked too? Should the victim see them?
8. **Universal wraps on gadgets.** Do they cover the four grenades, or only the knife and guns?
9. **Repo layout.** Where do the node library, each skin's `.blend` (large files; Git LFS?) and the prebuilt SurfaceAppearance instances live? Rojo can sync model files, so they could go in `src/shared`, but that is not researched here.
10. **Base models.** Skins need our own base mesh per gun, but the launch guns aren't named yet (about 5 primaries and 4 secondaries, Decided). The knife model comes first.
11. **Map lighting and Bloom.** How glow reads depends on the map's lighting and any BloomEffect, which aren't set yet.
12. **Colour variants.** Are tint variants (rarity Tuned and up) sold separately, unlocked inside the item, or free?
13. **Prices** for every tier. Open ([[Core]], Q10).

Tags: #skin #design #pipeline
