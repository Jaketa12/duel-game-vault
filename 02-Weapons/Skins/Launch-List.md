# Launch list: wraps and skins

Draft by Claude, 2026-12-12, for Jaketa12, who asked for "a lot of wraps" and fewer skins, in tiers from Common up to Mythic and Secret. Rules: [[Skin-Design-Guide]]. Decisions: [[Decisions]] (2026-12-12: high-end wraps get an aura, and skins reshape the whole thing). Prices and sources: [[Economy]]. Aura ideas: [[Aura-Wrap-Refs]]. We take their energy only, never their designs or names.

Everything here is a Recommendation (pending Jaketa12's OK) unless it says Decided.

**Counts:** 50 wraps (14 Common, 12 Rare, 10 Epic, 8 Legendary, 4 Mythic, 2 Secret) and 20 skins (6 Epic, 8 Legendary, 4 Mythic, 2 Secret).

**Decided 2026-12-12 (Jaketa12):** every wrap goes on every item (9 guns, the knife, 4 gadgets), and winning a match can drop a random wrap ([[Decisions]]). So the "Kind" column below only names the item a wrap is designed on first: its motif then goes on all 14. That's 50 x 14 = 700 texture sets.

## Read first: where this clashes with the notes
1. **Crates.** Decided before: crates hold Common, Rare and Epic wraps and never skins (Decisions round 2 answers 16-18; 2026-12-08 night answer 6, Economy Q2-Q4; guide rule 12). Jaketa12 said today that "Robux crates only give you skins", which reverses that rule. It isn't in [[Decisions]] yet. PR 76's Launch crate (wraps, 79 Robux or 1,000 coins) and `Shop/Crates` still follow the old rule. The 79 Robux price was set for about 790 coins of wraps, so a crate of skins (199 to 999 Robux each) needs a new price.
2. **Mythic skins were "never random".** Economy's Robux table and the guide's section 3 sell Mythic skins only on their own or in a bundle. Putting them in a Robux crate changes that (Q4).
3. **A sixth tier.** The five tiers and their colours are Decided (2026-12-01) and already built into Figma, [[UI-Plan]] and `Theme.luau`. Secret is new and needs a colour and its own Decisions entry.
4. **Wraps above Epic.** The guide and Economy stop wraps at Epic, with Legendary and Mythic for skins only. The `Tier` type in `Shop/Catalog` allows only Common, Rare and Epic. Economy has no coin price for a Legendary or Mythic wrap.
5. **Effects.** The 2026-12-12 decision replaces two parts of the guide: section 2 (wraps get texture and glow only) and rule 17 (a gadget skin keeps the base burst). The guide hasn't been updated yet.

## 1. The tier ladder
**Order, lowest to rarest:** Common, Rare, Epic, Legendary, Mythic, Secret. Jaketa12 listed Secret before Mythic. I'd put it on top, for two reasons:
- Mythic stays the top tier you can buy or earn.
- Secret is the rarest, because it's hidden and can't be bought.

The other way to do it is to make Secret a hidden tag on any tier instead of a tier of its own (Q2).

| Tier | What a wrap gets | Where wraps come from | Skins in this tier | Card colour |
|---|---|---|---|---|
| Common | One paint, camo or material. Texture only (4 maps) | Coin shop 250; levels; free pass track; coin crate (if kept, Q4) | None | grey `#9AA5B4` (Decided) |
| Rare | A full pattern, with one decal allowed and tint variants. No glow | Coin shop 600; levels; both pass tracks; coin crate | None | blue `#3D8BFF` (Decided) |
| Epic | Glow lines (emissive mask) plus a **small aura**: one emitter using shared sprites (motes, sparks, squares) | Coin shop 1,500; levels 25 and 60; paid pass track; coin crate | A new model with the base sounds and optional glow, and no effects. From Robux 199 (knife 299), the Robux crate, levels and the free track's skin | purple `#B45CFF` (Decided) |
| Legendary | Glow plus a **themed aura** with its own sprites (the reference pictures' level), and an equip burst | Coin shop (no price yet; suggest 3,500); paid pass track; events; coin crate at low odds | Adds effects: equip burst, slash trail, a light, and a new look for a gadget's burst. From Robux 399 (knife 599), the Robux crate, paid track tier 40 and levels 50 and 100 | gold `#FFC23D` (Decided) |
| Mythic | Glow plus a **big aura**: the themed emitter and one Beam ring or swoosh round the gun, an equip flourish, and a kill ring at the victim's feet | The paid pass track's top wrap (one a season); events; the coin shop after its season (suggest 8,000) | Adds a kill effect and an equip flourish. From Robux 699 (knife 999), and the Robux crate if Q4 says yes | red `#F0283C` (Decided) |
| Secret | Mythic's look and budget. Shows as "???" until you unlock it | One hidden challenge each. Never sold and never in a crate | The same as wraps | Proposal: a near-black `#0E0F14` card with a white `#F4F6FF` label and a slowly turning rainbow border (a UIGradient) |

**Epic gets a small aura, not glow only (my call).** Magma Core is already being built as an Epic wrap with an aura (Tasks, `jake/first-wraps`). Shared sprites keep Epic cheap to make, and Legendary still stands out with sprites shaped to its theme.

**The Robux skin crate (proposal):** Epic and Legendary skins, plus Mythic if Q4 says yes. Every skin in the crate is also sold directly at its list price, so the crate is never the only way to get one. Restricted players never see crates, so they can still buy skins directly. Secret skins are never in a crate.

### Aura rules (every tier with an aura)
- **Placement:** the aura goes around the gun, never in front of the sights. Emitters sit on the sides of the receiver and under the barrel. Nothing rises into the sight line or crosses the crosshair (guide rule 7).
- **First person:** keep it faint, at about a third of the shop rate, with low LightEmission and no PointLight. It clears the moment you aim or scope; Magma Core already does this.
- **Other players** see the full aura in third person, in the lobby and on the inspect screen, out to about 60 studs. Show less in crowded free-for-all servers (guide rule 9).
- **Budget:** guide rule 9: at most 2 emitters and 1 Beam or Trail, plus 1 PointLight in third person only.
- **Colours:** no grey clouds, no white flashes, and no bright red near the crosshair, because those look like smoke, a flashbang or hit feedback (rule 7).
- **Card art:** a Blender render of the gun at a 3/4 angle with its aura, on a dark card, like the reference pictures.
- **How it's built:** procedural Blender shader nodes, with at most one image-generated decal. Bake to Color, Normal, Roughness and Metalness, plus the emissive mask. No photo textures. The aura sprites are rendered in Blender too, as Magma Core's are.

### Every wrap on every item (Decided 2026-12-12)
- One node group per wrap, in object space, baked onto all 14 items: the 9 guns, the knife and the 4 gadgets. On a gadget the wrap leaves its type band alone, and it avoids the other gadgets' band colours.
- The 12 wraps marked with one weapon were designed for that weapon's shape (linework, a motif on its stock). Each still goes on all 14: the motif is placed per item.
- About 700 bakes. They're scripted, but someone still has to look at each one. Formwork and Magma Core exist on one gun each so far.

### Win drops (Decided 2026-12-12: Jaketa12 OK'd these numbers)
Jaketa12: winning a match can give a drop you open for a random wrap.
- **When:** a match win that pays `WinCoins`, with a 1 in 3 chance. No drop for a forfeit before `ForfeitMinRound`, the rule that already stops win farming. One drop per match at most.
- **Pity:** if 5 wins in a row give nothing, the 6th gives a drop, so a bad run never goes long.
- **Odds** (shown on the drop before you open it): Common 60%, Rare 28%, Epic 10%, Legendary 2%. Mythic and Secret wraps never drop.
- **Duplicates:** a wrap you already own turns into coins, at half its shop price (PR 76's crate already pays duplicate coins).
- **Opening:** the drop waits in your inventory until you open it in the lobby. The opening screen has to be built from Jaketa12's UI templates.
- It's earned, never bought, so it isn't a paid random item. Restricted players can still get drops.

## 2. Wraps (50)
- **Ids:** W1 to W15 are the guide's, with their full specs still in section 5 there. W16 is Magma Core (in progress; its id is new). W17 to W50 are new.
- **Names:** checked by eye against the 100 reference names. Not checked against every skin in every game (Unconfirmed). Guide Q19 (Stuck Pixel and Lampmoth share a word with RIVALS skins) is still open.

### Common (14): all universal, texture only
| Id | Name | Theme | Colours | Pattern |
|---|---|---|---|---|
| W1 | Formwork | Fresh dark concrete on a rooftop build site | `#4A4743` `#2A2724` `#FF6B1A` `#A4532B` | Board grain, tie-hole dots with rust drips, one orange band on the top rail |
| W2 | Cone Season | Traffic cones | `#FF5A1F` `#1B1B1B` `#F2F2EC` `#5A5A5A` | Solid orange, two shiny white bands, a scuffed black grip |
| W3 | Stuck Pixel | Pixel camo with a few stuck pixels | `#2E3136` `#4F5661` `#8C95A1` `#19E3C3` | Big grey blocks (16 px or more), about 2% of them teal |
| W17 | Load Bearing | Hazard stripes on site gear | `#121212` `#F2B705` `#3A3A3A` | Black and amber diagonal stripes on the barrel and stock, plain black grip |
| W18 | Splat Range | Paintball at night | `#16171B` `#FF4FA3` `#2FD3FF` `#B6FF3B` | Matte black with bright paint splats and short drips |
| W19 | Selvedge | Raw denim | `#1F2E4D` `#E8892B` `#C9CED6` | Indigo twill weave, orange stitch lines along the edges, small rivet dots |
| W20 | Layup | Carbon fibre | `#17181B` `#2A2C31` `#3DDC97` | Woven carbon in the normal map, one mint stripe down the top |
| W21 | Two Scoop | Ice cream | `#FFB3C7` `#A8E6CF` `#3B2A20` | Strawberry top, mint bottom, a wavy drip line between, chocolate grip |
| W22 | Rind & Seed | Watermelon | `#2E6B30` `#7FB24A` `#FF5A6E` `#1A1A1A` | Striped green rind on the stock and grip, pink flesh with black seeds on the receiver |
| W23 | Court Leather | Street basketball | `#E2661B` `#B44E12` `#1A1A1A` | Pebbled orange leather in the normal map, black seams curving round the receiver |
| W24 | Quarry Vein | Polished black marble | `#18191C` `#F1EEE6` `#7C7F86` | Glossy black stone, white veins, a few grey cloudy patches |
| W25 | Inside the Lines | A kid's crayon drawing | `#FFF8E7` `#2D6CDF` `#FF8A00` `#1C1C1C` | Waxy blue and orange scribbles on paper white, dark grip |
| W26 | Pop Sheet | Bubble wrap | `#BFE3FF` `#7FB8E6` `#1E2A36` | Rows of shiny raised bubbles in the normal map, navy grip |
| W27 | Old Walnut | A gunsmith's classic | `#5A3A22` `#2E3540` `#C9A45C` | Walnut grain on the stock and grip, blued steel, thin brass pins |

### Rare (12)
| Id | Name | Kind | Theme | Colours | Pattern |
|---|---|---|---|---|---|
| W4 | Draft Sheet | Assault Rifle | The gun's own engineering drawing | `#1D4F9B` `#EAF2FF` `#D94141` | Grid, white edge lines, a decal of dimension arrows; tint variants |
| W5 | Spray Cap | U | Rooftop graffiti | `#EDEBE6` `#151515` `#FF2E88` | Magenta spray fades and drips, a decal of made-up tags |
| W6 | Thermal Readout | U | Seen through a thermal camera | `#1B1464` `#00B3FF` `#FFE14D` `#FF4D1A` | A stepped heat gradient, hottest at the chamber, faint scan lines |
| W28 | Contour Line | U | A hiking map | `#3E4A2F` `#E9E1C8` `#E2572B` | Cream contour lines on olive, one orange summit mark on the receiver |
| W29 | Shed Skin | U | Python scales | `#1C1A17` `#D8CBA8` `#6B5A3A` | Scale cells (Voronoi) with bone and tan blotches on black |
| W30 | Star Chart | U | An old sky atlas | `#101B3A` `#F3E6B5` `#C9A045` | Star dots joined into made-up shapes, an engraved brass ring on the barrel |
| W31 | Dazzle Coat | U | Old warship dazzle camo | `#F2F2EE` `#141518` `#3C6FB5` | Bold black, white and blue stripes clashing at sharp angles |
| W32 | Sprinkle Glaze | U | A glazed doughnut | `#5B3220` `#F7E6C4` `#FF5DA2` `#38C6F4` | Glossy chocolate glaze dripping over dough, bright sprinkles |
| W33 | Spiral Dye | U | Tie-dye | `#FF4FA3` `#FFB000` `#2FD3FF` `#2A1B3D` | A spiral of crinkled colour bands centred on the receiver, dark grip |
| W34 | Rain Delay | U | Rain on a window at night | `#0F1E33` `#3A6EA5` `#FFB547` | Drops and runs in the normal map on deep blue, soft amber light spots |
| W35 | Dusk Line | U | Our rooftop city at dusk | `#FF8A3D` `#7A3FA0` `#15131C` | An orange-to-violet sky along the gun, a black skyline band along the bottom edge |
| W36 | Deep End | U | Pool tiles | `#1E8FD8` `#BDEBFF` `#0B2A4A` | Small blue mosaic tiles with grout, one navy lane stripe along the barrel |

### Epic (10): glow plus a small aura
| Id | Name | Kind | Theme | Colours | Pattern and glow | Small aura |
|---|---|---|---|---|---|---|
| W7 | Traceroute | SMG | A circuit board | `#0F2A1E` `#C8793A` `#22E4FF` | Copper traces and pads; the main traces glow cyan | Cyan "bit" squares rise off the receiver |
| W8 | Viewport | U | A 3D-editor wireframe | `#23262B` `#2FF3E0` `#FF9F1C` | A wire lattice and one orange ring, all glowing | Tiny wire-cube motes |
| W9 | Kiln Crackle | U | Kiln-fired glaze | `#A8C3B0` `#2A2522` `#FF7A1A` | Crackle glaze; the cracks glow ember orange | Ember flecks drift up |
| W10 | Seam Welder | Shotgun | A welded prototype | `#2B3A4A` `#D9A441` `#3D6FD1` `#CFE8FF` | Weld beads and heat tint at the muzzle; the beads glow | Now and then a blue-white weld spark drops |
| W12 | Carrier Signal | LMG | A live radio signal | `#1E2024` `#9DFF3C` `#F4FFE6` | One glowing sine wave from stock to muzzle | Lime pulse dots ride the wave |
| W13 | Smear Frame | Knife | Cartoon smear frames | `#2A2C31` `#E3DCCB` `#A35BFF` | Bone fills and speed hatching; violet ghost lines glow | Violet motes, and a small violet blink on equip |
| W14 | Sky Lobby | U | The tower's terrazzo lobby | `#1E2023` `#9AA0A6` `#FFC56B` `#C9A045` | Dark terrazzo, brass trim, a glowing amber light strip | Slow amber dust motes |
| W16 | Magma Core | Sniper | A lava river through obsidian | `#211722` `#E12E08` `#FF6816` `#FFC23D` | Obsidian plates, a lava current, glowing scope rings | Its own (`jake/first-wraps`): embers in first person; a ring of fire and orbiting shards in third person |
| W37 | Field Lines | U | Ferrofluid on a magnet | `#0B0B0E` `#3A2F5C` `#FF3D9A` | Black liquid-metal spikes in the normal map, an oily sheen, thin glowing magenta field lines | Dark droplets hover and snap back to the gun |
| W38 | Rose Window | U | A stained-glass window | `#141414` `#2C5BFF` `#FFB52E` `#18A36B` | Black lead lines in a round rose pattern; jewel panes glow as if lit from behind | Coloured light motes |

Magma Core's ring of fire and orbiting shards in third person are bigger than this Epic line allows (Q6).

### Legendary (8): glow plus a themed aura
| Id | Name | Kind | Theme | Colours | Pattern and glow | Aura |
|---|---|---|---|---|---|---|
| W11 | Copper Spire | U | A storm-charged lightning rod | `#B8683A` `#3FA58C` `#D8C8FF` | Hammered copper and verdigris; the veins glow | Small violet-white arcs crackle over the receiver; one zap on equip |
| W15 | Lampmoth | Assault Rifle | A night moth at a lamp | `#2B2521` `#9C8F7A` `#FFE9B0` | Wing scales, an eye-spot decal on the stock; the lamp core glows | Two or three small moths flutter round the receiver and scatter on equip |
| W39 | Snap Light | U | Glow sticks at a night party | `#0D0D12` `#FF2E9F` `#2EF2FF` | A black body with glowing liquid-neon swirls in pink and cyan | Neon droplets loop lazily round the gun; a crack of sparks on equip |
| W40 | Skimmer | U | A dragonfly | `#0E2A30` `#1FC8B4` `#5B7CFF` | Dark teal with wing-vein panels that shift from teal to blue with the angle; the veins glow faintly | Two small dragonflies dart round the gun and hover; shimmer motes |
| W41 | Moto Roost | U | Motocross racing | `#F4F5F7` `#1F5BFF` `#FF7A00` `#16171A` | White race plastics, big blue and orange slash shapes, a black grip; the slash edges glow | Tan dirt puffs kick off the back; speed lines on equip |
| W42 | Thousand Folds | Knife | Origami | `#F5F1E8` `#22305E` `#E8603C` | Creased paper facets in the normal map, indigo ink along the spine, a small seal stamp (decal, no text); the ink line glows | Two paper cranes circle the blade and unfold on equip |
| W43 | Sleight | Revolver | Stage magic | `#121214` `#8E1B2B` `#E1B654` | Black lacquer, a red velvet grip, glowing gold stars and swirls on the cylinder | Gold stars twinkle round the cylinder; a puff of violet stage smoke on equip |
| W44 | Scoville | Sawed-Off | Chilli peppers | `#B3121D` `#1E5F2A` `#FF7A1A` | Glossy chilli-red barrels, a stem-green grip, glowing heat orange toward the muzzles | Wavy heat wisps and tiny embers rise off the barrels |

### Mythic (4): glow, a big aura, equip flourish and kill ring
| Id | Name | Kind | Theme | Colours | Pattern and glow | Aura, equip and kill |
|---|---|---|---|---|---|---|
| W45 | Polar Night | U | Northern lights over a frozen night | `#0B1430` `#36F2A0` `#9B5CFF` `#EAF2FF` | Navy with aurora curtains along the gun and star specks; the aurora glows | A green and violet aurora ribbon (Beam) arcs over the gun while star specks fall. Equip: the ribbon sweeps in. Kill: a flat aurora ring at the feet |
| W46 | Moon Jelly | U | A swarm of glowing jellyfish | `#07131F` `#3DE0FF` `#FF7AD9` `#F2E9FF` | Ink-dark sea with jelly bells and trailing threads that glow | Two or three jellies drift and pulse round the gun, with a slow ring of light (Beam) under it. Equip: they pulse together. Kill: a soft cyan pulse ring at the feet |
| W47 | Stoop Dive | Sniper | A falcon in a full-speed dive | `#3A4A5C` `#F2EFE6` `#FFC21A` `#16181C` | Slate feather bars on the stock, cream barring underneath, a yellow eye ring on the scope cap; the feather edges glow | Feather wisps stream back along the gun, and a wind swoosh (Beam) wraps the barrel. Equip: a wing flick of feathers. Kill: a ring of feathers at the feet |
| W48 | Sungrazer | Knife | A comet passing the sun | `#E9F6FF` `#2B6CFF` `#FFB547` `#14161C` | An icy blade with a glowing gold-to-blue tail streak along the spine, dark grip | Frost specks drift off the blade. Slash: a comet-dust trail (0.15 s or less, your own view only). Equip: the tail flares. Kill: a ring of comet dust at the feet |

### Secret (2): Mythic's budget, hidden until unlocked
| Id | Name | Kind | Theme | Colours | Pattern and glow | Aura and kill | Unlock (example) |
|---|---|---|---|---|---|---|---|
| W49 | Hidden Ink | U | Secret notes in invisible ink under a blacklight | `#0D0C12` `#B26BFF` `#3DF5FF` | Matte black with glowing doodles, arrows and made-up symbols (one decal, no real words) | Faint violet blacklight motes; symbols float off and fade. Kill: a ring of symbols at the feet | Find the five ink marks hidden round the lobby |
| W50 | Fair Weather | U | A slice of perfect sky | `#2F7DE1` `#FFFFFF` `#FFD36B` `#1A2433` | Deep sky blue with soft painted clouds, a glowing gold sun-ray rim on the edges, dark grip | Small clouds orbit and a faint rainbow ring (Beam) circles the gun. Kill: a tiny rainbow ring at the feet | Win a match on every launch map |

## 3. Skins (20)
Every skin belongs to one weapon (Decided). S1 to S15 are the guide's skin concepts 1 to 15, with their full specs there. S16 to S20 are new.

**Kept on every skin** (guide rules 13 to 15):
- The same function, stats and timings.
- A size within about 10% of the base weapon's.
- A clear muzzle at the base muzzle point.
- Sights where the base has them, with nothing taller in the sight line.
- A scope where the base scope is, and a magazine where the base has one.
- On gadgets, a type band.

Gun skins keep the base muzzle flash, tracer and sound timing on every shot.

**Gadget bursts may now look different** (Decided 2026-12-12), within these limits:
- The burst keeps the base size, timing and loudness.
- **Frag:** keeps a hazard-yellow ring at its real 12-stud radius, so the danger still reads.
- **Smoke:** the cloud hides you exactly as well as the base cloud: the same 10-stud sphere, the same thickness, and 12 s. Check it side by side. Phone aim assist uses the same sphere.
- **Flashbang:** the pop in the world may change, but the on-screen whiteout and the Reduced motion grey-out stay the base ones.
- **Impulse:** keeps a magenta ring at its real 10-stud radius.

**Gun skins come in two styles.** S8 to S15 turn the gun into an everyday object, the guide's style. Jaketa12 described gun skins as "a cool design on a model reshaped from the default gun", and S18 and S20 do that. See Q5.

### Epic (6): new model, base sounds, no effects
| Id | Name | Weapon | Becomes | Look | Effects |
|---|---|---|---|---|---|
| S3 | Pomade Flick | Knife | A greaser's flick comb, locked open | Tortoiseshell teeth, a chrome spine, a black-chrome handle, a cherry inlay | None: the base slash |
| S5 | Hive Hush | Smoke | A beekeeper's smoker | Blackened tin, leather bellows, a lime honeycomb band | The base cloud |
| S9 | Soft Peaks | SMG | A retro hand mixer on its side | Mint enamel, charcoal grip, cherry dial | Base |
| S10 | Presta Pump | Shotgun | A workshop bike pump, with the sleeve as the pump | A red tube, black rubber, a yellow gauge on the side | Base |
| S13 | Bad Hair Day | Pistol | A salon hair dryer | Glossy pink, a black handle, a mint switch | Base |
| S18 | Bayou Jaw | Sawed-Off | The default Sawed-Off reshaped into an alligator snout: a ridged back on top, teeth along the sides below the sight line, both bores open at the snout tip | Swamp olive `#4D5B2E`, belly cream `#E8DDB5`, an amber eye `#FFB000` | Base |

### Legendary (8): adds equip effects, trails and burst looks
| Id | Name | Weapon | Becomes | Look | Effects |
|---|---|---|---|---|---|
| S2 | Left Click | Knife | A 3D desktop pointer arrow | Glossy white, a black rim, a glowing blue inner line | Equip: a small blue ring burst. Slash: a blue trail |
| S4 | Pip Pin | Frag | A cracked pomegranate tied with hazard-yellow twine | Rind red, cream pith, a yellow twine band | Burst: the fruit splits, and dark rind chunks, pith flecks and leaves fly inside the base blast. The yellow ring keeps its full radius. No bright red specks |
| S6 | Lantern Room | Flashbang | A hand-sized lighthouse lantern | Blackened bronze, a glowing amber lens, a white rail band | Equip: the lens flickers. Burst: an amber lens flare and one short beam turn inside the base flash. The screen whiteout is the base one |
| S7 | Pop Kicker | Impulse | A pinball pop bumper | A black base, a cyan dome, a magenta rubber band | Equip: one cyan blink. Burst: a magenta kick ring at the real radius, a cyan bumper flash and light pips (no numbers) |
| S8 | Quadfold | Assault Rifle | A folded racing drone, with the battery as the magazine | Carbon black, race orange, cyan LEDs | Equip: a cyan light chase along the top. Sprint and slide: a few cyan motes, locked to the gun, in your own view |
| S11 | Meridian Tube | Sniper | A brass telescope, with the finder as the scope | Midnight enamel, brass, glowing ticks | Equip: an amber glint runs down the tube. The scope view is the base one |
| S15 | Price Check | Machine Pistol | A checkout barcode scanner, with a long battery as the magazine | Safety yellow, graphite, a glowing green window that casts no beam | Equip: a small green burst |
| S16 | Fresh Catch | Knife | A fish frozen stiff: its head forward as the tip, its twine-wrapped tail as the handle | Silver-blue `#9FB8C8`, a dark teal back `#1F4E5F`, frost `#EAF6FF`, twine `#C49A6C` | Equip: a frost puff. Slash: a short water-spray arc (0.15 s or less, your own view only) |

### Mythic (4): adds kill effects and flourishes
| Id | Name | Weapon | Becomes | Look | Effects |
|---|---|---|---|---|---|
| S1 | Hot Section | Knife | A snapped-off jet-engine turbine blade | Ceramic white, dark nickel, glowing orange cooling holes | Equip: orange sparks. Slash: a pale orange trail. Kill: a ring of sparks at the feet |
| S12 | Needle Drop | LMG | A chrome-and-walnut jukebox, with records as the belt | Walnut, chrome, a glowing orange-to-magenta arch | Equip: the arch lights chase. Kill: an orange-magenta glint ring at the feet |
| S14 | Collect Call | Revolver | A rotary telephone, with the dial as the cylinder | Black resin, a cream dial, brass | Equip: a double-ring brass glint. Kill: a brass glint ring at the feet |
| S17 | Shore Thing | Smoke | An inflatable beach ball, with its valve plug on a loop as the pin | Coral `#FF6B5A`, sky `#3FA9F5` and sand `#EBD8B0` panels, a lime `#7CFF3A` seam band | Throw: it bounces like the base grenade (the same physics). Burst: it pops into a cloud of sand and sea-foam puffs with flapping ball scraps, the same size, thickness and time as the base smoke, with lime at its edge. Equip: a squeaky bounce in the hand |

### Secret (2): Mythic's budget, hidden until unlocked
| Id | Name | Weapon | Becomes | Look | Effects | Unlock (example) |
|---|---|---|---|---|---|---|
| S19 | Upper Air | Knife | A sliver of sky as the blade, with clouds inside; a chunk of rooftop concrete with a safety band as the handle | Sky blue `#4A9BE8`, cloud white `#FFFFFF`, safety orange `#FF6B1A`, a dark grip `#1E2228` | Equip: clouds swirl into the blade. Slash: a cloud-wisp trail. Kill: a ring of cloud puffs and a rainbow glint at the feet | Three backstab kills in one match |
| S20 | Still Heron | Sniper | The default sniper reshaped as a white heron: the barrel is the neck and bill, with the bore at the bill tip; folded wings form the stock and folded legs the bipod. The scope stays where the base scope is | Heron white `#F1F2EE`, a black crest and grip `#17181B`, a gold bill `#F2B33D`, water teal `#2BB3A3` | Equip: the crest flicks and one water ripple spreads. Kill: a ripple ring at the feet | A scoped headshot kill from more than 150 studs |

**Per weapon:**
- Knife: 5
- Sniper: 2
- Smoke: 2
- One each for every other gun and gadget

The knife gets the most because it's out every round.

## 4. Build these 10 first
Together these put something in every wrap tier, and give the skin crate an Epic, a Legendary and a Mythic.

| # | Item | Tier | Why first |
|---|---|---|---|
| 1 | W1 Formwork | Common wrap, U | In progress on the assault rifle (`jake/first-wraps`); then bake it on the other 9 |
| 2 | W16 Magma Core | Epic wrap, Sniper | In progress; proves glow, an aura and the clear-when-scoped rule |
| 3 | W3 Stuck Pixel | Common wrap, U | The simplest object-space pattern; proves one node group fits all 10 weapons |
| 4 | W6 Thermal Readout | Rare wrap, U | Proves per-weapon placement inside a universal wrap (the chamber hot spot) |
| 5 | W11 Copper Spire | Legendary wrap, U | Fully specified already; a themed aura on every gun |
| 6 | W45 Polar Night | Mythic wrap, U | Proves the Beam ring, the equip flourish and the kill ring |
| 7 | W49 Hidden Ink | Secret wrap, U | Proves the "???" card and a hidden-challenge unlock |
| 8 | S3 Pomade Flick | Epic skin, Knife | The whole skin pipeline with no effects (guide Q5) |
| 9 | S2 Left Click | Legendary skin, Knife | Adds the slash trail and the equip burst |
| 10 | S17 Shore Thing | Mythic skin, Smoke | Jaketa12's own example; proves a new burst look can stay fair |

## 5. Open questions for Jaketa12
Only the ones that change this list:
1. ~~Are wraps sold for one weapon or for all weapons?~~ **Answered:** every wrap goes on every item. Claude's reading: you own it once and choose it for each item.
2. ~~What does Secret mean?~~ **Answered 2026-12-13: b), the rarest drop in a crate** (each crate holds its Secret items, [PR 129](https://github.com/Jaketa12/duel-game/pull/129)).
   - a) The top tier: hidden, and unlocked only by challenges (this list).
   - b) The rarest drop in a crate.
   - c) A hidden tag on any tier.
3. ~~Do wraps go on the 4 gadgets?~~ **Answered:** yes, every item.
4. **Crates.** Which skins go in the Robux crate: Epic and Legendary only, or Mythic too? Wraps now come from win drops; is a coin crate for wraps still wanted on top? Coins are sold for Robux, so a coin crate is still a paid random item, with odds shown and none for restricted players. **Answered 2026-12-13:**
   - The Robux crate holds Epic and every tier above, Secret included.
   - The coin wrap crate stays.
   - A daily shop sells wraps and skins for coins.
   - Both crates go on sale ([PR 129](https://github.com/Jaketa12/duel-game/pull/129)).
5. **Gun skins: everyday objects** (hair dryer, telephone) **or reshaped default guns with a themed design** (like the tiger's claw stock)? This list has both: S8 to S15 are objects; S18 and S20 are reshapes. **Answered 2026-12-13:** both kinds are good.
6. **Magma Core: Epic or Legendary?** Its ring of fire and orbiting shards are Legendary-sized on this ladder. **Answered 2026-12-13:** Legendary ([PR 129](https://github.com/Jaketa12/duel-game/pull/129)).

## Follow-ups (not done here)
- [[Decisions]]: entries for the crate change, the Secret tier and this ladder.
- [[Skin-Design-Guide]]: sections 2, 3 and 5, and rules 12 and 17.
- [[Economy]]: the tier table, the crate section, and coin prices for Legendary and Mythic wraps.
- Code:
  - `Shop/Catalog`: its `Tier` type, and the 10 stand-in wraps. Nothing is published, so the stand-ins can go, but never reuse their ids. Wraps become one item each that fits every weapon and gadget (today an id is `Wrap_<Weapon>_<Name>`), and each item gets its own equipped wrap.
  - Win drops: the server roll after a win (`Rounds/MatchRewards`), saved unopened drops, and the opening screen from Jaketa12's templates.
  - `Theme.luau` and the Figma tier frame: a Secret colour.

Tags: #wrap #skin #launch #rarity
Related: [[Skin-Design-Guide]], [[Aura-Wrap-Refs]], [[Economy]], [[Decisions]]
