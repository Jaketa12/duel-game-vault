# Sound plan

**Status:** draft by Claude on 2026-12-02. Every id below is a free Creator Store sound found by search, and none has been auditioned, so listen before using one: open `create.roblox.com/store/asset/<id>`, or put the id in a Sound in Studio. Task: [[Tasks]] → Sound plan (@Jaketa12, Claude).

**Marks:** **Decided** means it's in [[Decisions]] or a plan's decided questions. **Recommended** means Claude's pick, pending Jaketa12's OK. **Top pick** is the option to try first.

**How to read the tables:** each note guesses how the sound probably sounds from its title, description, creator and length, nothing more. Length is exact where the library's description gives it (Pro Sound Effects). Otherwise it's the store's whole-second figure: "~1 s" means roughly 0.6 to 1.5 s, and "<0.5 s" means the store listed 0 s. Titles are the store's, exactly; where the store cuts a Pro Sound Effects title short, the note gives the full name from its description. "Player upload" means it's not from a licensed library.

## Rules

- **Licensing first.** Use audio Roblox licensed for everyone or owns: ProSoundEffects (verified; every description ends "Courtesy of Pro Sound Effects"), APMOfficial, Roblox and Roblox Resources. Never use ripped audio: anything whose title or description names another game or film, or says it's not the uploader's own. Ripped audio can be taken down for copyright at any time, which silences it in the game, and it isn't ours to use. A player upload with no stated origin is a marked fallback only.
- **Where sounds play.** Your own sounds (shots, swings, equips, hit and kill confirms, UI) play through `SoundService:PlayLocalSound`: full volume and centred. Other players' sounds are positional Sounds at the source, as the [[Knife-Plan]] and [[Sniper-Plan]] say: the shooter's muzzle, the swinging knife, the kill burst at the victim. The sniper shot uses `RollOffMode = InverseTapered` and `RollOffMaxDistance` 1000 (Decided, sniper Q26). Scope in and out are local only; the opponent hears nothing and the glint is the warning (Decided, sniper Q27).
- **SoundGroups match the sliders.** PR #6 (`jake/menus`) has an Audio tab with three sliders: Master volume, Music and Effects. They're saved as LocalPlayer attributes `SettingMasterVolume` (default 80), `SettingMusicVolume` (default 60) and `SettingEffectsVolume` (default 100), each 0 to 100. The defaults are placeholders, and nothing reads them yet. So SoundService gets two SoundGroups, `Music` and `Effects`. Each group's Volume is `SettingMasterVolume / 100 × its own slider / 100`, set on start and on every attribute change. Every Sound sets its `SoundGroup`:
  - `Effects`: weapons, movement, UI and round cues (beeps, ticks, impacts, warnings). There's no UI slider, so UI goes here.
  - `Music`: lobby and menu loops, and the APM stings for round and match results.
- **Ids live in config.** Weapon sound ids go in that weapon's config module in `src/shared/Weapons` (CLAUDE.md); the Knife and Sniper plans' config tables already have a Sounds row. Other ids (movement, UI, rounds, music): Recommended, one shared config module in `src/shared`. Keep a trim next to its id: `PlaybackRegion` with `PlaybackRegionsEnabled` on, so the sound stays the licensed store asset instead of an edited re-upload.
- **Skins keep the base sound's timing and loudness.** [[Skin-Design-Guide]] rule 16 (pending designer OK): a skin may layer or swap a sound only if the weapon still sounds like its type, every key cue stays, and nothing goes silent. Recommended: hit, kill, headshot and hurt cues are game feedback and never change with a skin.

## Knife

The [[Knife-Plan]] asks for equip (on every switch), swing whoosh, body hit, kill (a heavier one for a headshot kill) and hurt. The engine has no blade sounds, so all of these come from the store. The best licensed blade-on-body hits are tagged wet or fleshy; see open question 2.

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Equip (draw) | Every switch to the knife and every spawn, with the equip animation, inside `EquipTime` | 9116190478 | Knife Fast Scraping Draws Pull Out 8 (SFX) (ProSoundEffects) | 0.5 s | Quick knife pull-out with a scrape and a little metallic ring. | **Top pick.** The shortest real knife draw in a licensed library, so it fits a short equip delay. |
| | | 9116190246 | Knife Fast Scraping Draws Pull Out 6 (SFX) (ProSoundEffects) | 0.6 s | Another take from the same set: a scraping draw with a slight ring. | |
| | | 12222225 | unsheath.wav (Roblox) | ~1 s | Old Roblox sword unsheathe from 2009. Probably sounds more like a sword than a knife. | |
| Swing (whoosh) | Each swing: locally at once for you, positional at the attacker for everyone else | 9119696491 | Swishes Thin Fast Singles Knife 1 (SFX) (ProSoundEffects) | 0.5 s | One thin, fast knife swish. | **Top pick.** Labelled as a single fast knife swish, and short enough to spam. |
| | | 9119696669 | Swishes Thin Fast Singles Knife 3 (SFX) (ProSoundEffects) | 0.6 s | Same set: a thin, fast single swish, a little longer. | |
| | | 12222200 | swoosh.wav (Roblox) | <0.5 s | Generic air swoosh. | |
| Hit (blade on body) | The attacker, with the hit marker, once the server confirms a hit | 9114487361 | Flesh Stab 10 (SFX) (ProSoundEffects) | 0.4 s | Short, wet knife stab into flesh. | **Top pick.** The shortest, crispest licensed knife-into-body sound, so it lands on the hit marker. If it's too gory, use 9113520613. |
| | | 9116197520 | Knife Stab 1 (SFX) (ProSoundEffects) | 0.6 s | Tagged gushy, wet and fleshy. Probably gorier than the top pick. | |
| | | 9113520613 | Body Hit With Rubber Glove 1 (SFX) (ProSoundEffects) | 0.8 s | Tagged body hit, chin hit, rubber glove. Probably a punchy thud on a body, with no blade and no gore words in its tags. Could be layered under the swish. | |
| Kill (kill confirm) | A knife kill: the confirm for the attacker, plus the kill sound at the victim for everyone nearby | 9113867159 | Computer Beeps And Tones Synth Hits Bright 1 (SFX) (ProSoundEffects) | 0.6 s | Short, bright synth hit. Probably a clean, techie confirm. | **Top pick.** Short and bright, so it reads clearly and won't pile up during fast free-for-all kills. |
| | | 9113867372 | Computer Beeps And Tones Synth Hits Bright 5 (SFX) (ProSoundEffects) | 0.6 s | Another short, bright synth hit from the same set. | |
| | | 9116385079 | Magic Burst 4 (SFX) (ProSoundEffects) | 1.7 s | Big, thudding impact with a glowing tonal tail. Fits the bigger burst at the victim that everyone hears, layered over the confirm. | |
| Headshot (headshot kill) | A headshot kill, played over the kill sound (the plan's "heavier one") | 9126073953 | Synth Sparkle Tone High Pitch Tone Burst Din (SFX) (ProSoundEffects) | 0.7 s | Full name "…Tone Burst Ding 6". High, glassy synth ding with an echoey ring. | **Top pick.** The shortest licensed headshot-style ding, and it stays distinct over the kill sound. |
| | | 9126073001 | Synth Sparkle Tone High Pitch Bell Tone Ding (SFX) (ProSoundEffects) | 1.2 s | Full name "…Bell Tone Ding 4". High synth bell ding that rings out longer. | |
| | | 9126076030 | Synth Sparkle Tone High Pitch Tone Burst Pin (SFX) (ProSoundEffects) | 0.9 s | Full name "…Tone Burst Ping 4". High synth ping with an echoey ring. | |

### Also needed

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Hurt (every weapon) | The victim, with the red edge flash, on damage from any weapon. The sniper plan reuses the knife's | 9119879867 | Synth Whomps 9 (SFX) (ProSoundEffects) | 1.1 s | Low synth whomp with a thud. No voice. | **Top pick.** No voice, so it fits every avatar, and it's clearly different from the attacker's hit sound. |
| | | 9120417141 | Video Game Effects 21 (SFX) (ProSoundEffects) | 0.4 s | Short game-style fight vocal from a set of grunts labelled "getting hit". A voice may not suit every avatar. | |
| | | 12222046 | hit.wav (Roblox) | ~1 s | Old Roblox engine hit sound. The listing gives no detail, so the exact sound is unknown. | |

## Sniper

The [[Sniper-Plan]] lists fire (first and third person), bolt, reload, dry fire, scope in and out, body hit, headshot, kill and hurt. Kill and hurt are shared: the kill confirm is under [[#Knife]] (see open question 1) and hurt is under its "Also needed". The licensed library has no bolt-action rifle shot, no rifle bolt and no scope sound, so the licensed picks are stand-ins (see [[#Gaps]]). Several picks are long and need a trim.

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Fire (first person) | Your own shot, the moment you fire, scoped or not: `PlayLocalSound`, full volume, centred | 9118173739 | Rifle Single Shots 1 (SFX) (ProSoundEffects) | 3.8 s | Barrett M82 .50 cal single shot with metal clinks. Probably a deep, heavy boom with a long tail. A semi-auto, not a bolt-action, but the bolt is its own sound. Check it holds one shot and trim the tail. Takes 2 to 8 are alternates. | **Top pick.** Licensed and the heaviest rifle shot in that library, which suits a shot that's heard across the map. |
| | | 9114550557 | Galil Assault Rifle 1 (SFX) (ProSoundEffects) | 4.2 s | Tagged .223, single shots, exterior, close-up, "bolt action", echo, shells hitting the ground. Probably a sharper, lighter crack with an outdoor echo. May hold more than one shot, so trim. Galil 3, 5, 7 and 9 (9114550686, 9114550688, 9114550847, 9114551018) are the same set. | |
| | | 128650101411844 | AS_rifle_shot-01 (Audioscape, verified group) | <0.5 s | Probably a short rifle-shot transient; the pack's names suggest layers to stack: pair it with AS_rifle_punch (106866377421595) for low end and AS_gun_tail-01 to 04 for the tail. A verified audio-tools studio, but no licence or origin is stated. WINCHESTER_SHOT-01 (123351267755730, ~1 s) is another rifle option. | |
| Fire (third person, distant) | Everyone else's shot, positional at the shooter's muzzle. Roll-off only lowers the volume, so a distant take helps far shots sound far away | 9114725082 | Gun Retort 1 (SFX) (ProSoundEffects) | 8.8 s | Tagged "Gun Retort, Distant, Present Decay". Probably a far-off shot with a long rolling decay. Trim it to about 2 to 3 s. Gun Retort 2 (9114725318, 8.3 s) is another take. | **Top pick.** The only licensed shot described as distant, so far shots sound different, not just quieter. |
| | | 90852446208160 | AS_gun_tail-01 (Audioscape, verified group) | ~2 s | A gun reverb tail layer that could go under the 3D shot so it carries at range (tail-02 to 04 exist). No licence or origin is stated. | |
| | | 81082309567291 | Bolt Rifle Far Shot (ChipTheTrainer2) | ~1 s | Probably a thinner, quieter far crack. Part of one uploader's bolt-rifle set: "Bolt Action Long Rifle 0m" 134529004435835, "Bolt Rifle Mid Shot" 123803546420299, "Bolt Rifle Tail" 119207394803099. Player upload, no origin stated. | |
| Bolt | After each shot, with the SniperBolt clip and the 1.25 s cycle; also at the end of a reload | 9116357348 | Machine Gun Bolt 1 (SFX) (ProSoundEffects) | 2.4 s (store: ~1 s) | An M85 machine-gun bolt opening and closing. Probably a heavy metal clack-clack, chunkier than a rifle bolt. Trim it to fit 1.25 s. Takes 2 to 4 (9116357355, 9116357383, 9116357621) are alternates. | **Top pick.** The only licensed bolt open-and-close. If it's too heavy, Zelgraz's hunting-rifle bolt is the closest match but is a player upload. |
| | | 87783544935865 | AS_rifle_foley-01 (Audioscape, verified group) | <0.5 s | Rifle handling foley; the title doesn't say which action, probably a bolt or handling click (foley-02 to 04: 87804900931100, 91536287317404, 107500628544079). No licence or origin is stated. | |
| | | 75904118400936 | Hunting Rifle Bolt Reload Sound Made By Zelgraz (Zelgraz) | ~4 s | A hunting-rifle bolt reload; the title and description say the uploader made it. Probably a whole reload, not one bolt cycle, so trim it to the bolt movement for the 1.25 s cycle. Player upload, no licence stated. (Condecadence's "SNIPER RIFLE BOLT", 6755647594, was dropped: its description credits the audio to someone else.) | |
| Scope in | Local only, as the rifle rises over the 0.3 s `ScopeInTime` | 9120708588 | Whoosh Fast Short Dull Several Versions 1 (SFX) (ProSoundEffects) | 0.7 s | A short, fast, dull whoosh. Probably a soft air movement for the rifle rising. Fade it out around 0.3 to 0.4 s. | **Top pick.** Licensed, short and neutral, so it won't be mistaken for a UI or hit sound, and it's easy to fit to the rise. |
| | | 9125648149 | Magic Zoom Up Sharp Tubular Whoosh Fast Hiss (SFX) (ProSoundEffects) | 0.7 s | A sharp tubular "zoom up" whoosh with hiss. Probably brighter and more techie. "Magic" is in the title, so it may sound fantasy. | |
| | | 18772934574 | Sniper scope zoom in (Gonee_e) | ~1 s | Made for a sniper scope. Roblox's auto-tags say ratchet, tick and gears, so probably a mechanical ticking zoom. Player upload, no origin stated. | |
| Scope out | Local only, on any unscope: release, a shot, a reload, a switch, a vault | 9119717523 | Switch Click On Or Off Toggle Button 2 (SFX) (ProSoundEffects) | 0.4 s | One short toggle-button click. Probably small and dry. Take 1 (9119717529, 0.5 s) is an alternate. | **Top pick.** Licensed and under half a second, so it matches the instant unscope with no trim. |
| | | 9113668642 | Camera Film Door 3 (SFX) (ProSoundEffects) | 1 s | A camera film door opening and closing, with a soft spring ring. Probably a small mechanical clack. Trim to the first click. | |
| | | 18772937939 | Snipers scope zoom out (Gonee_e) | ~2 s | The pair to Gonee_e's zoom in. Long for an instant unscope. Player upload, no origin stated. | |
| Body hit | The attacker, with the white hit marker, when the server confirms a body hit. A body hit never kills | 9114482141 | Flesh Hits 2 (SFX) (ProSoundEffects) | 0.9 s | Tagged flesh hits, glove gut hits, low thuds, some reverb. Probably one low, soft body thud. Takes 1, 3, 4, 6 and 9 are alternates. | **Top pick.** Licensed, short and a single low thud, so it reads clearly and leaves room for a crunchier headshot. |
| | | 9113570867 | Boxing Hits 11 (SFX) (ProSoundEffects) | 0.8 s | A quick pop and smack with a heavy glove squish. Probably punchier and brighter. May carry a little glove scuff. | |
| | | 92395202394440 | firearm_bullet_impact_body_01 (TheDiamondTraveler) | ~1 s | Named as a bullet-into-body impact (_02 to _04 also exist). The file name looks like it came from a sound library. Player upload, no origin stated. | |
| Headshot | The attacker, with the bigger hit marker. Every headshot kills, so this plays beside the shared kill confirm | 9113509723 | Body Hits Bone Impact 1 (SFX) (ProSoundEffects) | 0.7 s | Tagged hammer hits on a skull, bone impact. Probably a crisp, bony crack, harder than the body thud, with no gore words in its tags. | **Top pick.** Licensed, short and clearly harder than the body thud, without gore. Layer the anvil ding over it if play-tests want a more arcade cue. |
| | | 9113133643 | Anvil Hits Ringing Metal Clinks Blacksmith 8 (SFX) (ProSoundEffects) | 0.9 s | A sharp metallic ding with a ringing clink. Could be an arcade "dink" layer that cuts through the shot. May sound like a blacksmith; fade the ring. | |
| | | 9114788263 | Head Explode 2 (SFX) (ProSoundEffects) | 1.6 s | Tagged wet squish, gushy impact, blood drip, splatter. The most literal match, but gory, likely too graphic for the game. | |

### Also needed

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Reload (magazine) | The 2.5 s reload, with the SniperReload clip. It starts by itself when the magazine is empty; a switch cancels it | 9116347432 | Machine Gun 10 (SFX) (ProSoundEffects) | 1.3 s | Tagged AK-47, clip handling, loading rifle. Probably a rifle magazine clacking in or out. Only one piece: chain it with the bolt to fill 2.5 s. Machine Gun 12 (9116347641, 2.4 s) is a longer take. | **Top pick.** Licensed and actually a rifle magazine; with the bolt pick it makes a full reload. |
| | | 9113104509 | Ammo Magazine 3 (SFX) (ProSoundEffects) | 1.8 s | A pistol magazine: remove, insert, eject, slide, click. Probably lighter and smaller than a rifle magazine. | |
| | | 7495307845 | R700 Hunting Rifle - Reload (Vektenberg) | ~3 s | A full reload for a Remington 700-style bolt rifle, probably magazine plus bolt. A little longer than 2.5 s. Player upload, no origin stated. | |
| Dry fire | Pressing fire with an empty magazine | 9120102194 | Toggle Switch Metal Industrial Equipment 10 (SFX) (ProSoundEffects) | 0.5 s | Tagged sharp single clicks, metal. Probably one hard metallic click, close to an empty trigger. | **Top pick.** Licensed and a single short metal click, so it reads as an empty trigger with no trim. |
| | | 9114002544 | Crossbow Fire 1 (SFX) (ProSoundEffects) | 1.4 s | Metal and plastic clicks; the library suggests a toy gun trigger. May be plasticky and hold several clicks, so trim to one. | |
| | | 117629133235583 | Dry Fire (ChipTheTrainer2) | <0.5 s | Made as a gun dry fire. Player upload, no origin stated. "Dry Fire Gun-Sound" by TheNikolas24 (484110242, ~1 s, labelled free audio) is another player option. | |

## Movement

[[Movement]] has sprint, slide, jump, vault and mantle, and no crouch. Recommended: everyone's movement sounds are positional at their feet, so you can hear someone coming (open question 6). The licensed library has no human footsteps on concrete and no slide on concrete; see [[#Gaps]].

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Footsteps (hard floor) | Each single step walking or sprinting on the grey arena floor and crates; alternate two or more variants with small pitch changes | 113739089485601 | Concrete1 (Roblox Resources) | <0.5 s | Roblox-made concrete impact, variant 1. Probably a dry tap on concrete. It may be meant for object impacts, so check it reads as a step. Concrete2 (118698346419285) is the second foot. | **Top pick.** Roblox-made, so licensing is clear; short enough for single steps; comes as a pair for alternating feet. |
| | | 107199811484184 | Venture Footstep Concrete (VentureProject) | ~1 s | Published for a public footstep system. Probably one clean shoe step on concrete. A Tile version exists (73271661447977). Player upload. | |
| | | 76716190431473 | StoneTile1 (Roblox Resources) | <0.5 s | Roblox-made stone and tile impact, variant 1. Probably a brighter, harder tap than Concrete1. Could be the crate step or a third variant. | |
| Slide | When a slide starts (the slide key while sprinting); let it play out, or fade it when the slide ends | 9113312788 | Baseball Lots Of Variations 1 (SFX) (ProSoundEffects) | 2.0 s | Described as a body slide on dirt. Probably a rough, gritty body-and-cloth scrape, softer and grainier than concrete. Same series: 9113313189 (2.0 s), 9113313175 (2.3 s). | **Top pick.** A licensed recording of a real body slide, and the shortest found; the concrete ones were player uploads or ripped. |
| | | 9125380607 | Baseball Runner Slide On Dirt Into Home Plat (SFX) (ProSoundEffects) | 2.5 s | Full name "…Into Home Plate 5". A runner's slide on dirt, so probably as soft and gritty as the top pick, a little longer. Trim to fit the slide. | |
| | | 130241544202384 | Ground Slide (GleonoffG) | ~2 s | No description. The title suggests a slide along the ground; material and style unknown. Player upload. | |
| Land | Touching the ground after a jump or drop; scale the volume with fall height | 9113469478 | Body Fall Concrete 1 (SFX) (ProSoundEffects) | 3.7 s | A scuffly landing on concrete with a slight skid. "Body fall" usually means a whole body hitting the floor, so it may be heavier than feet landing; fine for big drops, scale it down for small ones. Trim to the first impact. Body Fall Concrete 3 (9113469641, 3.4 s) is another take. | **Top pick.** Licensed, and literally a landing on concrete. It only needs a trim. |
| | | 138692681617592 | Hard1 (Roblox Resources) | <0.5 s | Roblox-made, from the same impact set as Concrete1, no description. Probably a tight hard knock; could be the light landing for small hops. | |
| | | 107674019694824 | heavy landing (Variable_Ast) | ~1 s | No description. Probably a weighty thud for big drops. Player upload. | |
| Vault (and mantle) | When the hands plant on the crate or ledge at the start of a vault or mantle | 9114773735 | Hands Table 1 (SFX) (ProSoundEffects) | 1.5 s | Hands on a wooden table: placed on and off, with a drag. Probably palms landing on wood and a short drag, which fits pushing over a crate. | **Top pick.** Licensed, with both the hand plant and the push over in one short clip. |
| | | 9114772784 | Hand Slap Single Hits 9 (SFX) (ProSoundEffects) | 1.0 s | Single hand slaps on tile, sharp with a deep thud. Probably one firm palm smack, good for concrete or tile. | |
| | | 98683346736585 | vaultclimb (wate_rboy) | ~1 s | No description. The title suggests a vault or climb move; content unknown. Player upload. | |

### Also needed

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Jump | On takeoff; keep it quiet so it doesn't fight footsteps | 9114884726 | Jacket Movement 3 (SFX) (ProSoundEffects) | 2.3 s (store: ~1 s) | A jacket cloth flap. Probably a quick fabric flap or rustle. Trim to one flap. | **Top pick.** Licensed and a real cloth sound, which is what a light jump needs. Needs a short trim. |
| | | 9120704522 | Whooshes Fast Wipes Quick Airy Slices 3 (SFX) (ProSoundEffects) | 0.4 s | A very short airy swish, not cloth. Use it quietly as a takeoff accent. | |
| | | 102951401718851 | jump_cloth1 (LB's stu) | <0.5 s | No description. Probably a short cloth sound made for jumping; jump_cloth2 to 4 exist. Player upload. | |

## UI

The menus in [[UI-Plan]]: shop, settings, loadout and the Play panel. All UI sounds go in `Effects`. Hover only plays on PC. Most picks come from Roblox's 2024 "Roblox GUI" set, so the menus sound like one family. That set's tags nearly match the 2022 "RBLX UI" set, so some options may be the same sound uploaded twice.

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Click | Pressing any menu button: Play, shop tabs, settings rows, loadout slots | 15675059323 | Roblox_UI_Bright_Click (Roblox) | <0.5 s | Official UI click. The name and auto-tags suggest a bright, clean pop-click. | **Top pick.** Official, short and named as a bright click, which suits a fast, flashy menu. |
| | | 10066968815 | RBLX UI Select 02 (SFX) (Roblox) | <0.5 s | Official select sound. Its tags suggest a soft tap, probably duller than Bright Click. | |
| | | 17208396156 | Roblox GUI - Select (Roblox) | ~1 s | Official, from the 2024 set our hover, error and purchase picks come from. May ring out longer than a plain click. Its tags nearly match RBLX UI Select 02 above, so the two may be the same sound. | |
| Hover | The pointer moves onto a button (PC only) | 17208339919 | Roblox GUI - Hover 01 (Roblox) | <0.5 s | Official hover sound. Its tags read almost as silence, so probably a very quiet, subtle tick. | **Top pick.** Official, tiny and soft, and from the same set as the error and purchase picks. |
| | | 10066936758 | RBLX UI Hover 02 (SFX) (Roblox) | <0.5 s | Official 2022 hover sound, probably very soft. A backup if Hover 01 is too faint or too close to the click. | |
| | | 15675032796 | Roblox_UI_Small_Click (Roblox) | <0.5 s | Official small click. Its tags read near-silent too, so probably a tiny tick that could work as a hover. | |
| Purchase | A shop purchase (skin, crate, bundle) succeeds | 17208380755 | Roblox GUI - Purchase (Roblox) | ~1 s | Official purchase sound. Its tags (coin dropping, clink, ding) suggest a coin clink with a ding: a short success, not a long jingle. | **Top pick.** Official and made for exactly this; a coin-and-ding fits buying with coins. |
| | | 10066947742 | RBLX UI Purchase (SFX) (Roblox) | ~1 s | Official 2022 purchase sound. Its tags nearly match the top pick (plus "jingle"), so it may be the same sound or a close variant. | |
| | | 9126073001 | Synth Sparkle Tone High Pitch Bell Tone Ding (SFX) (ProSoundEffects) | 1.2 s | A high synth bell ding (variant 4 in its description). A clean success ding with no coin sound. | |
| Error (denied) | Can't afford it, item locked, action not allowed | 17208353912 | Roblox GUI - Negative (Roblox) | <0.5 s | Official "negative" UI sound. Its tags are close to Bright Click's, so probably a short, soft downward blip, not a harsh buzz. Check it's easy to tell from the click. | **Top pick.** Official, short and named for exactly this, and probably soft enough not to annoy on repeated taps. |
| | | 9120175577 | Tone Clusters Nasally Tones And Beeps 3 (SFX) (ProSoundEffects) | 0.5 s | Nasal tones and beeps, tagged "busy signal". Probably a buzzy little "nope". | |
| | | 87519554692663 | ui-simple-negative-error (AmbientSorcery) | <0.5 s | Described as a simple negative alert. From a verified creator, but a player upload whose licensing can't be checked. | |

### Also needed

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Panel open and close | Opening and closing the shop, settings, loadout and Play panels | 17208405682 | Roblox GUI - Swipe (Roblox) | ~1 s | Official. Its tags (whoosh, whip, whir) suggest a quick swipe whoosh for opening. | **Top pick.** Official, made for UI navigation, same set as the other picks. Use Swipe to open and Roblox GUI - Back (17208186900) to close. |
| | | 17208186900 | Roblox GUI - Back (Roblox) | ~1 s | Official. Its tags (zipper, whoosh, whip) are close to Swipe's; probably a soft whoosh that fits close and back. | |
| | | 15675012262 | Roblox_UI_Whoosh_04 (Roblox) | <0.5 s | Official, and the shortest UI whoosh found. Its tags also list slap, so it may end on a small thump. | |
| Toggle | Flipping a settings toggle (damage numbers, kill feed, reduced motion and so on) | 9119717523 | Switch Click On Or Off Toggle Button 2 (SFX) (ProSoundEffects) | 0.4 s | A real toggle button. Probably a crisp mechanical click. Also the sniper's scope-out pick; they never play together. | **Top pick.** Licensed, short and an actual toggle. Pair it with Button 1 for on and off. |
| | | 9119717529 | Switch Click On Or Off Toggle Button 1 (SFX) (ProSoundEffects) | 0.5 s | Same recording as Button 2, so the pair can be on and off. | |
| | | 9120131970 | Tone Clusters Classic Synth Switch Tones 18 (SFX) (ProSoundEffects) | 0.5 s | Classic synth switch tones going up and down: an electronic toggle instead of a physical click. | |
| Coin reward | Coins granted after a match, a kill payout or a daily task ([[Economy]]) | 17208319162 | Roblox GUI - Pickup (Roblox) | ~1 s | Official. Its tags (coin dropping, cash register, clink, ding) suggest a coin pickup with a register-like ring. | **Top pick.** Official and short; reads as a reward and stays different from the purchase sound. |
| | | 127645268874265 | CoinTransfer_01 (Roblox) | ~2 s | Official (2024), no description or tags. The name suggests coins changing hands, maybe a short run of clinks for a coin tally. | |
| | | 9113704038 | Candy Machine Coin Drops Insert Vending 4 (SFX) (ProSoundEffects) | 1.6 s | Real coins dropping into a vending machine: a realistic metal clatter, not a game-style ding. | |
| Level up | The player reaches a new account level ([[Economy]]) | 9116394545 | Magic Glows Soft Clusters Of Chiming Hits 1 (SFX) (ProSoundEffects) | 2.1 s | A soft cluster of shimmering, twinkling chimes: a sparkle with no music style. | **Top pick.** Licensed and about 2 s; says "you gained something" without clashing with the lobby music. |
| | | 17208327798 | Roblox GUI - Aura (Roblox) | ~2 s | Official. Its tags (ambient, new-age, ding-dong) suggest a soft, airy chime swell. | |
| | | 1844692556 | Game Show (APMOfficial) | ~2 s | No description. Its tags suggest a short upbeat jingle, which may sound too much like a game show for our style. | |
| Rank up | Promotion to a new ranked rank, a bigger moment than a level up ([[Economy]]) | 1839901345 | Powered Up Chimes (APMOfficial) | ~5 s | Described as outer-space effects and chimes, from a "Game Play" album: a bigger power-up swell. | **Top pick.** Bigger than the level-up sound, and built from effects rather than a jingle, so it suits a flashy, techie game. |
| | | 1844584698 | Winner (APMOfficial) | ~5 s | No description. Its tags suggest a short, happy victory jingle. | |
| | | 1845411858 | Top Prize (APMOfficial) | ~5 s | No description. Its tags (trumpet, swing, jingle) suggest a brassy fanfare that may feel old-fashioned. | |
| Notification | Daily task done, an invite, the shop refreshing, other lobby alerts | 17208361335 | Roblox GUI - Notification High (Roblox) | ~2 s | Official. Its tags (sonar, sidetone) suggest a clean high ping that rings out. Roblox GUI - Notification Low (17208372272, ~3 s) is a softer partner. | **Top pick.** Official, made for exactly this, same set as the other menu picks. |
| | | 15675043410 | Roblox_UI_Tonal_Stinger (Roblox) | ~1 s | Official. Its tags (ding-dong, ping, chirp) suggest a short ding, tighter than Notification High. | |
| | | 9126076030 | Synth Sparkle Tone High Pitch Tone Burst Pin (SFX) (ProSoundEffects) | 0.9 s | Full name "…Tone Burst Ping 4". A high synth ping with an echoey ring. Also the knife's third headshot option. | |

## Rounds

[[Rounds]]: a 3 s intro, a 3-2-1 countdown, a fight of up to 2 minutes, a 4 s round-end banner, first to 5 round wins, then the match end screen. The win and lose stings are APM music and go in `Music`; the beeps, ticks, impacts and warnings go in `Effects`. Many APM stings have no description, so their mood is guessed from the title. The round-win and match-win picks come from the same APM library, and Game Over Sting 1 and 2 are a matched pair (match lose and draw).

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Countdown tick (3-2-1) | Once a second in the countdown, on 3, 2 and 1 | 9119142417 | Single Tone Single High Pitch Beep Tones 1 (SFX) (ProSoundEffects) | 0.5 s | One clean, high UI-style beep. Can be pitched up for the last beat. | **Top pick.** A single 0.5 s beep, so the code fires one a second and stays in sync with `CountdownTime`. |
| | | 9117060347 | Nasa Transmission Beep 1 (SFX) (ProSoundEffects) | 1 s | A short clean tone with a light click, radio-style. A bit long, but fits a 1 s gap. | |
| | | 136924498052589 | Countdown Beeps - Daily Sounds (DailySoundsFX) | 3.7 s | A whole countdown sequence in one file, made for race and round starts. Says it was synthesized from scratch. Only works if its spacing matches the 3 s countdown. Player upload. | |
| Round start (go) | The moment the countdown ends and the fight begins | 9120729973 | Whoosh Impact 1 (SFX) (ProSoundEffects) | 2.2 s | A thick swish into a hard, reverberant impact. Should read as a punchy "go". | **Top pick.** A short impact that fits the flashy, fast vision better than a sports horn. |
| | | 9120704057 | Whoosh Combo Of Impacts Bys 4 (SFX) (ProSoundEffects) | 1.3 s | A big whoosh mixed with impacts. Shorter and probably busier than the top pick. | |
| | | 9119561249 | Stadium Buzzer 2 (SFX) (ProSoundEffects) | 4.2 s | A long stadium honk with a reverb tail. A literal "go horn"; needs a trim. | |
| Round win | The round-end banner when you win the round | 9044605335 | Let Me Help You Survive A Win Sting (APMOfficial) | ~3 s | An energetic, hard-driving rock sting with guitars and drums. | **Top pick.** The only option whose length and upbeat mood the description confirms, and it shares a library with the match-win pick. |
| | | 1836486937 | New Techno Rock Sting (APMOfficial) | ~3 s | No description. Techno rock may suit the techie style better if it's upbeat. | |
| | | 1842141543 | Victory Lap (sting) (APMOfficial) | ~4 s | No description. The title suggests a short celebratory sting. | |
| Round lose | The round-end banner when you lose the round | 9045918379 | Seconds Til Defeat (sting) (APMOfficial) | ~3 to 4 s | A menacing, wired synth sting. Dark electronic, not comic. Its description says 3 s, the store 4. | **Top pick.** Short, and negative without being silly, which fits the techie style. |
| | | 9119903025 | Synth Zap Tones Descending Throbby 1 (SFX) (ProSoundEffects) | 2.9 s | A descending, throbbing synth zap with a metallic edge. Falling pitch should read as a loss, but it's an effect, not music. | |
| | | 9042325389 | Losing Your Way - Sting 2 (APMOfficial) | ~4 s | No description. The title hints at a downbeat sting; style unknown. | |
| Match win | The match end screen when you reach 5 round wins | 9042706259 | Win it All sting (APMOfficial) | ~8 s | A spirited sting: bright synth, drum kit and electric guitar. Big and triumphant. | **Top pick.** Bigger than the round-win sting, its synth suits the vision, and it shares a library with the round-win pick. |
| | | 133000497392138 | Kinetic Victory (Sting) (APMOfficial) | ~5 s | No description. The title suggests an energetic victory sting. | |
| | | 1837950987 | Future Arena Sting (APMOfficial) | ~8 s | No description. The title fits an arena game; mood unknown. | |
| Match lose | The match end screen when the opponent reaches 5 round wins | 9040342373 | Game Over Sting 1 (APMOfficial) | ~7 s | A full electronic sting from an electronica album with an 80s, dystopian flavour. | **Top pick.** The right length for an end screen, and its electronic, futuristic style matches the vision. |
| | | 9043552887 | Dark Building Tension (sting a) (APMOfficial) | ~6 s | An ominous sting: layered synths, strings, filtered electronic drums, a cello pulse. Darker and more cinematic. | |
| | | 1846942471 | Loser Sting Four A (APMOfficial) | ~7 s | No description. The title says defeat, but it could be comic. | |

### Also needed

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Draw | A round that scores nobody (time-out on equal health, double knockout), or a match ended by 3 time-out draws | 9114302015 | Elevator Bell Synth Chimes 9 (SFX) (ProSoundEffects) | 2.4 s | A group of synth chimes going up and down. Neutral, but may sound like an elevator. | **Top pick.** Short enough for a round, and up-and-down tones read as neither win nor loss. |
| | | 9040342360 | Game Over Sting 2 (APMOfficial) | ~7 to 8 s | The underscore version of Game Over Sting 1. Probably lighter; better for a match draw than a round draw. | |
| | | 1840093663 | Win, Lose or Draw (sting) (APMOfficial) | ~9 s | A hopeful sting with glowing guitar and piano. Gentle and long. | |
| Last 10 seconds tick | Once a second in the last 10 s of the fight | 9114212934 | Dvd Player Button 14 (SFX) (ProSoundEffects) | 0.5 s | A dry, close-up button click. Should read like a clock tick and stay out of the way. | **Top pick.** A click sounds different from the countdown beep, so the two cues don't get mixed up. No licensed clock tick turned up. |
| | | 9113867159 | Computer Beeps And Tones Synth Hits Bright 1 (SFX) (ProSoundEffects) | 0.6 s | A short, bright synth beep. More techie, but it's the knife's kill-confirm pick and may be confused with the countdown beep. | |
| | | 7531666727 | timer (xmopxop) | <0.5 s | No detail beyond the title; probably a very short timer tick. Its description says "creative commons 0". Player upload. | |
| Out-of-arena warning | Repeats while a fighter is outside the arena bounds | 9113085623 | Alarm Buzzer 2 (SFX) (ProSoundEffects) | 1.6 s | An airy, fuzzy alarm buzz with short bursts at the end. Urgent and a bit harsh; fine looped quietly. | **Top pick.** Licensed and short enough to loop. The Daily Sounds beep fits better but is a player upload. |
| | | 9120491370 | Warning Beeps And Buzzes Synthy 1 (SFX) (ProSoundEffects) | 7.3 s | Synthy warning beeps and short horn blasts, like a malfunction alert. Too long as it is; needs a slice. | |
| | | 80890994815283 | Warning Beeps - Daily Sounds (DailySoundsFX) | ~1 s | Warning beeps made for alarms. Says it was synthesized from scratch. Best length, weaker licensing. Player upload. | |
| Match found (queue pop) | Two queued players are picked and the 3 s intro starts | 9125529350 | Electro Bubbles Synthy Spins Ascending Tones (SFX) (ProSoundEffects) | 1.4 s | Quick rising synth chirps. Positive and attention-grabbing; may sound a little cartoony. | **Top pick.** Short, and rising tones say "something good happened" even to a player looking away. |
| | | 9113867372 | Computer Beeps And Tones Synth Hits Bright 5 (SFX) (ProSoundEffects) | 0.6 s | A short, bright synth hit. Clean and techie, maybe too small for a queue pop. | |
| | | 1846131171 | Game Cue A (APMOfficial) | ~2 s | No description. The title says a short game music cue; style unknown. | |

### Spare stings

The music search found more win and lose stings. Try these if the picks above don't fit.

| For | Id | Title (creator) | Length | Note |
|---|---|---|---|---|
| Win | 9038655339 | Electro Triumph - Sting 1 (APMOfficial) | ~9 s | No description; the title suggests a triumphant electronic sting. The music search's own victory pick. Sting 2 (9038655415) is a sibling. May need a trim for a round win. |
| Win | 9044579279 | Shake the Dancefloor (sting) (APMOfficial) | ~6 to 7 s | Described as a heavyweight synth and drum sting. Probably punchy and electronic. |
| Win | 9041812129 | Born A Winner (APMOfficial) | ~5 s | From a victory album. Probably an epic hit, maybe more orchestral than electronic. |
| Lose | 9038130412 | Ghosting The Machine Tonal Stab (APMOfficial) | ~7 s | A tonal stab from a tension album. Probably a dark single hit with a tail. |
| Lose | 1839456545 | Cold Sweat (APMOfficial) | ~9 s | Probably a dark, bass-heavy swell. Long for a round loss. |

## Lobby music

Loops for the lobby and menus, in `Music`. The vision wants the game "flashy, smooth, fast and techie" ([[vision|Vision]]). These lengths match the details API, so they look like full tracks, not previews. Loop seams are unknown: APM tracks probably have an intro and an outro, so a loop may need a crossfade or a trimmed loop point. Win and lose stings are under [[#Rounds]].

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Lobby music (main loop) | On loop in the lobby and main menu between matches; fades when a match starts (open question 4) | 80257380636383 | Game Lobby (APMOfficial) | 3:02 | Drum and bass from APM's "Gaming Drum & Bass" album. Probably fast and techy, made for game menus. | **Top pick.** From an album made for games, named for a lobby, long enough to loop; the closest fit for a fast, techy shooter lobby. |
| | | 9044545570 | Night Run (APMOfficial) | 3:03 | Drum and bass described as driving, nocturnal and airy, with synth and sub-bass. "Airy" suggests it sits further back than a club track. | |
| | | 140228184971194 | Game Lobby Alternate (APMOfficial) | 3:23 | An alternate mix of Game Lobby from the same album; what changed isn't stated. Alternating the two would make the loop repeat less often. | |

### Also needed

| Sound | When it plays | Id | Title (creator) | Length | Note | Pick |
|---|---|---|---|---|---|---|
| Shop and menu loop | Optional quieter loop while the shop, loadout or settings screen is open (open question 5) | 15675069601 | Roblox_UI_Loop_Calm_Music (Roblox) | 1:35 | Roblox's own menu music loop. The title says calm, so it may be too sleepy next to drum and bass. | **Top pick.** Roblox made it as a UI loop, so it's the safest licence and the most likely to loop cleanly. If it's too calm, use Cheat Code. |
| | | 1837351012 | Cheat Code (APMOfficial) | 1:56 | From a retro gaming album (8-bit electro and chiptune), described as playful and animated. Probably light and bouncy. | |
| | | 9042294497 | Round About Now (No Percussion Version) (APMOfficial) | 3:02 | Chill electronic with no drums: sparkling synths over a driving bassline, with a twangy guitar coming in at 2:17. | |

## Gaps

- **Sniper shot, bolt and scope.** Pro Sound Effects has no bolt-action rifle shot, no rifle bolt and no scope sound. The picks are stand-ins: a Barrett .50 semi-auto shot, a machine-gun bolt, and a whoosh and a click for the scope. The closest bolt-rifle matches are player uploads (Zelgraz's bolt, ChipTheTrainer2's set, Gonee_e's scope). Most other bolt sounds on the store say they were taken from other games, so they were skipped. What to do: audition the stand-ins first. If they don't read as a bolt rifle, make or buy our own and upload it, rather than use a player upload with no stated origin (open question 7).
- **Distant sniper shot.** Only one licensed option, Gun Retort 1 (9114725082), and it needs a trim from 8.8 s to about 2 to 3 s. The others are Audioscape (no licence stated) and a player upload. What to do: try the trimmed Gun Retort; if it doesn't work, use the close shot with roll-off only.
- **Footsteps.** No licensed human footsteps on concrete (the library's "footsteps on concrete" are robot steps). The pick is a Roblox concrete impact that may be meant for objects. What to do: if Concrete1 doesn't sound like a step, use Venture Footstep Concrete (a player upload) or Roblox's built-in character running sound, which the engine already has.
- **Slide.** No licensed slide on concrete, only on dirt (softer and grainier). The second option is another dirt slide and the third is a player upload. What to do: audition the dirt slide; if it's wrong, layer a short cloth sound (Jacket Movement 3) over a scrape, or make our own.
- **Duplicate UI sounds.** The 2024 "Roblox GUI" and 2022 "RBLX UI" sets may hold the same sounds, so click, hover and purchase may really have fewer distinct options than listed. Each still has at least one option from a different set or library.
- **Error buzz and clock tick.** No licensed short buzz for errors (APM's run 2 to 5 s) and no licensed clock tick. The picks are a soft blip and a button click, which should be fine.
- **Lobby loop seams.** Unknown until someone listens; may need a crossfade.

## Decisions

- **Licensed first.** Every top pick is from Pro Sound Effects, APM, Roblox or Roblox Resources, because those are cleared for every Roblox game and won't be taken down. Player uploads appear only as marked fallbacks, and anything ripped from another game or film was skipped.
- **Nothing was auditioned.** The notes are guesses from the title, description, creator and length, so every pick needs a listen before it goes into config.
- **Two SoundGroups, `Music` and `Effects`,** because PR #6 has exactly those two sliders plus Master, and Master multiplies both. UI sounds go in `Effects`, since there's no UI slider.
- **The APM win and lose stings go in `Music`,** because they're music. Muting music hides them, but the round banner and end screen still show the result.
- **The requested sounds come first, plus extras the existing plans and screens need:** hurt, reload and dry fire (the weapon plans list them), jump, panel open and close, toggle, coin, level up, rank up and notifications (menus and [[Economy]]), draw, last-10-seconds tick, out-of-arena warning and match found ([[Rounds]]), and an optional menu loop.
- **Hurt is listed once, under Knife,** because the sniper plan reuses the knife's hurt sound.
- **The music search's win and lose stings are spares under Rounds,** because Rounds already covers round and match results.
- **Ids are copied exactly as found.** Pro Sound Effects reuses titles across different ids and lengths, so the id is the key, not the title.
- **Long clips are trimmed with `PlaybackRegion`,** not edited and re-uploaded, so each sound stays the licensed store asset.
- **One id in two places is fine when they never play together:** 9119717523 is both the scope-out click and the settings toggle.

## Open questions

1. **One shared kill and headshot confirm for every weapon, or one per weapon?** Recommended: shared. The kill confirm (9113867159) and the headshot ding (9126073953) play for every weapon, and only the impact layer changes (the knife's stab, the sniper's thud and bone crack). With random loadouts, a kill should sound the same whatever you rolled.
2. **How gory may hits sound?** The vault has no gore policy. Recommended: dry, no blood. Keep Flesh Stab 10 only if it isn't wet when you listen, otherwise use the dry body thud (9113520613), and never use Knife Stab 1 or Head Explode 2. It keeps the game's tone light and its content rating answers simple.
3. **Music volume default?** The settings placeholders are Master 80, Music 60 and Effects 100. Recommended: keep them, so music sits under effects (footsteps and shots must stay clear), and tune after a listen.
4. **Does the lobby have music during queue?** Recommended: yes. The lobby track keeps playing while you queue, the match-found sound plays over it, and it fades out over the 3 s intro. No music during fights, so footsteps and shots can be heard; only the round stings play there.
5. **A separate shop and menu loop?** Recommended: not yet. One lobby track is enough; add the calm menu loop only if play-tests say the lobby track gets tiring during long shop visits.
6. **Do other players hear your movement?** Recommended: yes, positional footsteps, slide, land and vault, with sprint louder than walking. Hearing someone coming is counterplay, like the sniper shot heard across the map (sniper Q26).
7. **What if the sniper stand-ins don't sound like a bolt rifle?** Recommended: make or buy our own shot, bolt and scope sounds and upload them, instead of using player uploads with no stated origin.
8. **Knife headshot: ding only, or also a burst at the victim?** Recommended: play the headshot ding over the kill confirm. Add Magic Burst 4 (9116385079) as the 3D burst at the victim only if play-tests want a bigger moment.
