# Credits

Codevember stands on a lot of other people's work. Thank you to all of them.

## Libraries

| Library | License |
| --- | --- |
| [three.js](https://threejs.org) | MIT |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | MIT |
| [@react-three/rapier](https://github.com/pmndrs/react-three-rapier) | MIT |
| [Rapier](https://rapier.rs) | Apache-2.0 |
| [Next.js](https://nextjs.org) | MIT |
| [React](https://react.dev) | MIT |
| [Framer Motion](https://motion.dev) | MIT |
| [MediaPipe](https://github.com/google-ai-edge/mediapipe) (`@mediapipe/tasks-vision` and the Hand Landmarker model, for Bolt's IRL Hands) | Apache-2.0 |

`npm run build` writes the full license text of everything in the built site to `public/THIRD_PARTY_NOTICES.txt`.

## Fonts

[Darker Grotesque](https://github.com/bettergui/DarkerGrotesque) and [Karla](https://github.com/googlefonts/karla), both under the SIL Open Font License 1.1. The license texts are in [`licenses/`](licenses).

The calendar's 3D title is built from Darker Grotesque's own outlines, converted to three.js's typeface format (`shared/hub/spaces/codevember-type.json`), under the same license.

## Scans

All CC0, so no credit is required, but it is due.

From [Poly Haven](https://polyhaven.com):

| Asset | By |
| --- | --- |
| [Cliff Side](https://polyhaven.com/a/cliff_side) | [Poly Haven](https://polyhaven.com) |
| [Rock Face 03](https://polyhaven.com/a/rock_face_03) | [Poly Haven](https://polyhaven.com) |
| [Mossy Rock](https://polyhaven.com/a/mossy_rock) | [Poly Haven](https://polyhaven.com) |
| [Fern 02](https://polyhaven.com/a/fern_02) | [Poly Haven](https://polyhaven.com) |
| [Weed Plant 02](https://polyhaven.com/a/weed_plant_02) | [Poly Haven](https://polyhaven.com) |
| [Shrub Sorrel 01](https://polyhaven.com/a/shrub_sorrel_01) | [Poly Haven](https://polyhaven.com) |
| [Shrub 03](https://polyhaven.com/a/shrub_03) | [Poly Haven](https://polyhaven.com) |
| [Rock Moss Set 01](https://polyhaven.com/a/rock_moss_set_01) | [Poly Haven](https://polyhaven.com) |
| [Bark Brown 02](https://polyhaven.com/a/bark_brown_02), on the twigs in Tension and Cocoon and the trees in Spore | [Poly Haven](https://polyhaven.com) |
| [Dry Decay Leaves](https://polyhaven.com/a/dry_decay_leaves), the forest floor in Spore | [Poly Haven](https://polyhaven.com) |
| [Forest Leaves 02](https://polyhaven.com/a/forest_leaves_02) | [Poly Haven](https://polyhaven.com) |
| [Jolcham Oak Bark 01](https://polyhaven.com/a/jolcham_oak_bark_01) | [Poly Haven](https://polyhaven.com) |
| [Dead Tree Trunk](https://polyhaven.com/a/dead_tree_trunk) | [Poly Haven](https://polyhaven.com) |
| [Dead Tree Trunk 02](https://polyhaven.com/a/dead_tree_trunk_02) | [Poly Haven](https://polyhaven.com) |
| [Dry Branches Medium 01](https://polyhaven.com/a/dry_branches_medium_01) | [Poly Haven](https://polyhaven.com) |

From [ambientCG](https://ambientcg.com): [Moss 003](https://ambientcg.com/view?id=Moss003).

The rusted post and the beach in Rust are my own: the post captured with [Polycam](https://poly.cam), the beach made from my own photograph.

## Splats

Rust is drawn as 3D Gaussian splats, after Kerbl, Kopanas, Leimkühler and Drettakis, *3D Gaussian Splatting for Real-Time Radiance Field Rendering* (SIGGRAPH 2023). They are stored as [SPZ](https://github.com/nianticlabs/spz), Niantic's compressed splat format (MIT), and loaded and drawn by three.js's own SPZLoader and GaussianSplat.

## Techniques

Where these appear, the code says so too.

- **Smooth minimum**, for blending Melt's metal and the deer's body: [Inigo Quilez](https://iquilez.org/articles/smin/)
- **Marching cubes tables**, for skinning the deer: [Paul Bourke](http://paulbourke.net/geometry/polygonise/), through three.js
- **R2 sequence**, for scattering moss fibres: [Martin Roberts](https://extremelearning.com.au/unreasonable-effectiveness-of-quasirandom-sequences/)
- **Position Based Dynamics**, for Tangle's cords: Müller, Heidelberger, Hennix and Ratcliff (2007)
- **Boids**, for the birds: [Craig Reynolds](https://www.red3d.com/cwr/boids/)
- **mulberry32** random numbers: Tommy Ettinger
- **Lehmer random numbers**, with constants from Park and Miller (1988)
- **The `fract(sin(...) * 43758.5453)` hash**, a long-standing shader one-liner whose author isn't known for certain
- **Vortex lattice and Biot–Savart induction**, for Feather's airflow: the standard method of aerodynamics texts such as Katz and Plotkin, *Low-Speed Aerodynamics* (2001)
- **Perlin–Worley noise, Beer–Lambert and the Henyey–Greenstein phase function**, for Feather's clouds: after Schneider and Vos, "The Real-Time Volumetric Cloudscapes of Horizon Zero Dawn" (SIGGRAPH 2015)
- **Hash without Sine**, for Labyrinth's noise: [Dave Hoskins](https://www.shadertoy.com/view/4djSRW)
- **Tileable water caustic**, for Kelp's caustics and its surface from below: [Dave Hoskins](https://www.shadertoy.com/view/MdlXz8) (MIT)
- **meshoptimizer**, which simplified Kelp's scanned rocks and Labyrinth's rabbit beforehand: [Arseny Kapoulkine](https://github.com/zeux/meshoptimizer) (MIT)
- **Bump mapping without tangents**, for the veins in Labyrinth's leaves: Morten Mikkelsen, "Bump Mapping Unparametrized Surfaces on the GPU" (2010)
- **Mathematical morphology** (erosion and dilation by a structuring element), for Erosion: Georges Matheron and Jean Serra, École des Mines de Paris (1964 onward)

## Bird wings

The research Feather is built on, cited in its technical overview.

- Wing bone proportions: Hayward et al., glaucous-winged gull wing bones (*Journal of Morphology*, 2009)
- Elbow and wrist linkage: Vazquez (*Zoomorphology*, 1994)
- Feather tracts: Proctor and Lynch, *Manual of Ornithology* (1993)
- The wingbeat: Tobalske and Dial (*Journal of Experimental Biology*, 1996)
- Gull wingtip patterns: [gull-research.org](https://www.gull-research.org/)

## Butterfly wings

The wings in Cocoon are cut from specimen photographs (background removed, fore and hind wings split, hidden parts filled) and shared under their sources' licences; see [public/assets/20-cocoon/CREDITS.txt](public/assets/20-cocoon/CREDITS.txt).

| Species | Photograph | Licence |
| --- | --- | --- |
| Blue Morpho (*Morpho peleides*), upper and under sides | [Bernard Dupont](https://commons.wikimedia.org/wiki/File:Blue_Morpho_(Morpho_peleides)_(8419468465).jpg), [underside](https://commons.wikimedia.org/wiki/File:Blue_Morpho_(Morpho_peleides)_underside_(8420566556).jpg) | CC BY-SA 2.0 |
| Monarch (*Danaus plexippus*), upper and under sides | [Didier Descouens / MHNT](https://commons.wikimedia.org/wiki/File:Danaus_plexippus_MHNT_dos.jpg), [underside](https://commons.wikimedia.org/wiki/File:Danaus_plexippus_MHNT_ventre.jpg) | CC BY-SA 4.0 |
| Glasswing (*Greta oto*) | Specimen CAM008460, Cambridge butterfly wing collection: Montejo-Kovacevich, Jiggins, Warren and Wiltshire ([Zenodo](https://zenodo.org/records/2684906)); earlier tile from [NSG group, Lund](https://commons.wikimedia.org/wiki/File:NW70-9_Greta_oto_(3429977042).jpg) (CC0) | CC BY 4.0 |
| Paper Kite (*Idea leuconoe*) | [Bernard Dupont](https://commons.wikimedia.org/wiki/File:Wood_Nymph_(Idea_leuconoe_obscura)_(8430453568).jpg) | CC BY-SA 2.0 |

The sounds and music in Cocoon are not in this repo.

## Caustics

The light in Caustic is drawn as a mesh, one ray per vertex, after [Evan Wallace](https://medium.com/@evanwallace/rendering-realtime-caustics-in-webgl-2a99a29a0b2c)'s WebGL Water. The glass Suzannes are traced through maps of their near and far sides drawn from the sun, in the spirit of Chris Wyman, *An Approximate Image-Space Approach for Interactive Refraction* (2005).

Suzanne, Blender's monkey, comes from the [three.js examples](https://github.com/mrdoob/three.js/tree/dev/examples/models/json) (MIT) and is the [Blender Foundation](https://www.blender.org)'s. Their resting poses were found by dropping her in [Rapier](https://rapier.rs).

## Star data

The constellation figures in Orrery come from [d3-celestial](https://github.com/ofrohn/d3-celestial) by Olaf Frohn, under the BSD 3-Clause license, included in full at [06-orrery/d3-celestial-LICENSE.txt](06-orrery/d3-celestial-LICENSE.txt).

## Ocean

The waves in Hollow, and the sea in Rust, are ported to WebGPU from [Ultra Water](https://github.com/Humpalumps/Ultra-Water) by [Humpalumps](https://github.com/Humpalumps), under the MIT license, included in full at [07-hollow/ultra-water-LICENSE.txt](07-hollow/ultra-water-LICENSE.txt). Thank you for sharing it.

The method behind it: Jerry Tessendorf, *Simulating Ocean Water* (2001), the JONSWAP wave spectrum, from Hasselmann et al. (1973), and the Stockham FFT. The peach's fine surface detail uses bump mapping after Morten Mikkelsen, *Bump Mapping Unparametrized Surfaces on the GPU* (2010).

## Sea floor

The rocks and sand under the water in Hollow are scans from [Poly Haven](https://polyhaven.com), all CC0, so no credit is required, but it is due.

| Asset | By |
| --- | --- |
| [Rock Moss Set 02](https://polyhaven.com/a/rock_moss_set_02) | [Poly Haven](https://polyhaven.com) |
| [Rock 09](https://polyhaven.com/a/rock_09) | [Poly Haven](https://polyhaven.com) |
| [Namaqualand Boulder 03](https://polyhaven.com/a/namaqualand_boulder_03) | [Poly Haven](https://polyhaven.com) |
| [Sand 01](https://polyhaven.com/a/sand_01) | [Poly Haven](https://polyhaven.com) |
| [Gravelly Sand](https://polyhaven.com/a/gravelly_sand) | [Poly Haven](https://polyhaven.com) |

The fish is the [Barramundi Fish](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/BarramundiFish) by Microsoft, also CC0, from the Khronos glTF Sample Assets.

## Kelp

The rocks, reef and sand on the floor of Kelp are scans from [Poly Haven](https://polyhaven.com), all CC0, so no credit is required, but it is due. With those listed under Sea floor above (Rock Moss Set 02, Rock 09, Namaqualand Boulder 03 and Sand 01):

| Asset | By |
| --- | --- |
| [Rock 07](https://polyhaven.com/a/rock_07) | [Poly Haven](https://polyhaven.com) |
| [Coast Sand Rocks 02](https://polyhaven.com/a/coast_sand_rocks_02) | [Poly Haven](https://polyhaven.com) |
| [Low Tide Rocks](https://polyhaven.com/a/low_tide_rocks) | [Poly Haven](https://polyhaven.com) |

## Pendulum

The worn concrete under the studio floor's paint in Pendulum is a scan from [Poly Haven](https://polyhaven.com), CC0, so no credit is required, but it is due.

| Asset | By |
| --- | --- |
| [Concrete Floor Worn 001](https://polyhaven.com/a/concrete_floor_worn_001) | [Poly Haven](https://polyhaven.com) |

## Meshy

The rabbits and the leaves among the vines in Labyrinth are [Meshy](https://www.meshy.ai) models made for it, cut right down for the scene.

## Bolt

The rooms round Bolt's plasma globe are HDRIs from [Poly Haven](https://polyhaven.com), all CC0, so no credit is required, but it is due. They ship as compact `.room` files packed from the 1k `.hdr` by `21-bolt/plasma/pack-room.mjs`.

| Asset | By |
| --- | --- |
| [Warm Bar](https://polyhaven.com/a/warm_bar) | [Poly Haven](https://polyhaven.com) |
| [Christmas Photo Studio 01](https://polyhaven.com/a/christmas_photo_studio_01) | [Poly Haven](https://polyhaven.com) |
| [Studio Small 03](https://polyhaven.com/a/studio_small_03) | [Poly Haven](https://polyhaven.com) |
| [Dresden Station (Night)](https://polyhaven.com/a/dresden_station_night) | [Poly Haven](https://polyhaven.com) |

IRL Hands runs Google's [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) on the visitor's own device (Apache-2.0); its model and WebAssembly files are in `public/assets/21-bolt/mediapipe/`.

## Echo

Echo's graphics cards, memory sticks, bubble and hall of mirrors are all made in code. The Dust study (`?v=dust`) samples a head scan into points:

| Asset | By | License |
| --- | --- | --- |
| "Infinite, 3D Head Scan" (`public/assets/22-echo/dust/head.glb`, `head-relief.jpg`), from the three.js examples; hidden inner parts removed and the displacement map scaled to 1024 px | Lee Perry-Smith, [Infinite-Realities](https://www.ir-ltd.net), based on a work at [triplegangers.com](https://www.triplegangers.com) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

## Magma

The counter's marble and the knife block's oak are CC0 textures, so no credit is required, but it is due. Everything else (the pocket and its sleeve, the pizza rolls, the plate, the microwave and the props) is modelled, printed and shaded in code, and its sounds are synthesised.

| Asset | By | License |
| --- | --- | --- |
| [Marble 012](https://ambientcg.com/view?id=Marble012) (`public/assets/23-magma/marble012_*`) | [ambientCG](https://ambientcg.com) | CC0 |
| [Oak Veneer 05](https://polyhaven.com/a/oak_veneer_05) (`public/assets/23-magma/oak_veneer_05_*`) | [Poly Haven](https://polyhaven.com) | CC0 |

## Nest

The tree's bark and the moss are CC0 textures, so no credit is required, but it is due. Everything else (the tree and its leaves, the nest, the chicks, the thermostat and the snow) is modelled and shaded in code, and its sounds are synthesised.

| Asset | By | License |
| --- | --- | --- |
| [Bark Brown 02](https://polyhaven.com/a/bark_brown_02) (`public/assets/24-nest/bark_brown_02_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Moss 003](https://ambientcg.com/view?id=Moss003) (`public/assets/24-nest/moss_*`) | [ambientCG](https://ambientcg.com) | CC0 |

## Veil

The veiled figure is reconstructed from a photograph, and its depth read by a model; the body under the cloth is CC0. Everything else (the statues' marble, glass and obsidian, the floor, the sky and its out-of-focus lights, and the breeze, simulated offline in code) is made in code.

| Asset | By | License |
| --- | --- | --- |
| Veiled abstract figure (the photograph `public/assets/25-veil/figure-*` is rebuilt from) | [StockCake](https://stockcake.com) | Free to use |
| [MoGe-3 ViT-G](https://github.com/microsoft/MoGe) (the depth and normals of that photograph) | Microsoft | MIT |
| [Human Base Meshes](https://studio.blender.org/projects/human-base-meshes/) (the seated body under the cloth) | Blender Studio | CC0 |
| [Low Tide Rocks](https://polyhaven.com/a/low_tide_rocks) (`public/assets/25-veil/low_tide_rocks_*`, development-only takes) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Coast Sand Rocks 02](https://polyhaven.com/a/coast_sand_rocks_02) (`public/assets/25-veil/coast_sand_rocks_02_*`, development-only takes) | [Poly Haven](https://polyhaven.com) | CC0 |

## Anamorph

The street, its trees and cars, the six paintings and everything in them (water, lava, fish, crystals, bats, the train) are made in code over these scans and models. The chalk and eraser sounds are this site's own and are not in this repo.

| Asset | By | License |
| --- | --- | --- |
| [Concrete Pavement](https://polyhaven.com/a/concrete_pavement) (`public/assets/26-anamorph/concrete_pavement_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Dirty Concrete](https://polyhaven.com/a/dirty_concrete) (`public/assets/26-anamorph/dirty_concrete_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Cracked Concrete](https://polyhaven.com/a/cracked_concrete) (`public/assets/26-anamorph/cracked_concrete_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Granular Concrete](https://polyhaven.com/a/granular_concrete) (`public/assets/26-anamorph/granular_concrete_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Asphalt 02](https://polyhaven.com/a/asphalt_02) (`public/assets/26-anamorph/asphalt_02_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Red Brick 03](https://polyhaven.com/a/red_brick_03) (`public/assets/26-anamorph/red_brick_03_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Granite Tile](https://polyhaven.com/a/granite_tile) (`public/assets/26-anamorph/granite_tile_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Bark Platanus](https://polyhaven.com/a/bark_platanus) (`public/assets/26-anamorph/bark_platanus_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Blue Floor Tiles 01](https://polyhaven.com/a/blue_floor_tiles_01) (`public/assets/26-anamorph/blue_floor_tiles_01_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Fire Hydrant](https://polyhaven.com/a/fire_hydrant) (`public/assets/26-anamorph/fire_hydrant/`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Wooden Ladder](https://polyhaven.com/a/wooden_ladder) (`public/assets/26-anamorph/wooden_ladder/`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Street Lamp 01](https://polyhaven.com/a/street_lamp_01) (`public/assets/26-anamorph/street_lamp_01/`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Dark Rock 02](https://polyhaven.com/a/dark_rock_02) (`public/assets/26-anamorph/lava/dark_rock_02_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Coral Ground 02](https://polyhaven.com/a/coral_ground_02) (`public/assets/26-anamorph/ocean/coral_ground_02_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Aerial Beach 01](https://polyhaven.com/a/aerial_beach_01) (`public/assets/26-anamorph/ocean/aerial_beach_01_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Rock Face 03](https://polyhaven.com/a/rock_face_03) (`public/assets/26-anamorph/crystal/rock_face_03_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Long White Tiles](https://polyhaven.com/a/long_white_tiles) (`public/assets/26-anamorph/subway/long_white_tiles_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Tarred Gravel](https://polyhaven.com/a/tarred_gravel) (`public/assets/26-anamorph/subway/tarred_gravel_*`) | [Poly Haven](https://polyhaven.com) | CC0 |

## Burrow

The cliff's rock, the tunnels, caverns, finds, torches, ladders, grass and trees are made in code over these scans and models. The music and sounds are this site's own and are not in this repo.

| Asset | By | License |
| --- | --- | --- |
| [Rock Face 03](https://polyhaven.com/a/rock_face_03) (`public/assets/27-burrow/rock_face_03_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Rock Face](https://polyhaven.com/a/rock_face) (`public/assets/27-burrow/rock_face_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Cliff Side](https://polyhaven.com/a/cliff_side) (`public/assets/27-burrow/cliff_side_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Rock Moss Set 02](https://polyhaven.com/a/rock_moss_set_02) (`public/assets/27-burrow/rock_moss_set_02/`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Bark Brown 02](https://polyhaven.com/a/bark_brown_02) (`public/assets/27-burrow/bark_brown_02_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Pine Bark](https://polyhaven.com/a/pine_bark) (`public/assets/27-burrow/pine_bark_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Dry Decay Leaves](https://polyhaven.com/a/dry_decay_leaves) (`public/assets/27-burrow/dry_decay_leaves_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Forest Leaves 02](https://polyhaven.com/a/forest_leaves_02) (`public/assets/27-burrow/forest_leaves_02_*`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Dead Tree Trunk](https://polyhaven.com/a/dead_tree_trunk) (`public/assets/27-burrow/dead_tree_trunk/`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Dead Tree Trunk 02](https://polyhaven.com/a/dead_tree_trunk_02) (`public/assets/27-burrow/dead_tree_trunk_02/`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Shrub 03](https://polyhaven.com/a/shrub_03) (`public/assets/27-burrow/shrub_03/`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Hatchet](https://polyhaven.com/a/hatchet) (`public/assets/27-burrow/hatchet/`) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Moss 003](https://ambientcg.com/view?id=Moss003) (`public/assets/27-burrow/moss_*`) | [ambientCG](https://ambientcg.com) | CC0 |

## Hive

The comb, the honey, the bees, the knife, the hives and meadow behind are made in code over these scans. The sounds are made in code too.

| Asset | By | License |
| --- | --- | --- |
| [Kitchen Wood](https://polyhaven.com/a/kitchen_wood) (`public/assets/28-hive/kitchen_wood_*`, the frame's pine) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Wood Table Worn](https://polyhaven.com/a/wood_table_worn) (`public/assets/28-hive/wood_table_worn_*`, the bench) | [Poly Haven](https://polyhaven.com) | CC0 |

## Portal

The rooms' shapes, the plants, pipes, puddles, portals and their edges are made in code over these scans. Without the site's recorded sounds, the day plays its synthesised ones.

| Asset | By | License |
| --- | --- | --- |
| [Dirty Concrete](https://polyhaven.com/a/dirty_concrete) (`public/assets/29-portal/dirty_concrete_*`, the hall's walls) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Concrete Pavement](https://polyhaven.com/a/concrete_pavement) (`public/assets/29-portal/concrete_pavement_*`, the hall's floor) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Oak Veneer 05](https://polyhaven.com/a/oak_veneer_05) (`public/assets/29-portal/oak_veneer_05_*`, the gallery's floor) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Red Brick 03](https://polyhaven.com/a/red_brick_03) (`public/assets/29-portal/red_brick_03_*`, the night atrium's walls) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Granite Tile](https://polyhaven.com/a/granite_tile) (`public/assets/29-portal/granite_tile_*`, the night atrium's floor) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Coast Sand Rocks 02](https://polyhaven.com/a/coast_sand_rocks_02) (`public/assets/29-portal/coast_sand_rocks_02_*`, the courtyard's stone) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Sand 01](https://polyhaven.com/a/sand_01) (`public/assets/29-portal/sand_*`, the courtyard's joints) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Bark Brown 02](https://polyhaven.com/a/bark_brown_02) (`public/assets/29-portal/bark_brown_02_*`, the trees' bark) | [Poly Haven](https://polyhaven.com) | CC0 |
| [Moss 003](https://ambientcg.com/view?id=Moss003) (`public/assets/29-portal/moss_diff_1k.jpg`) | [ambientCG](https://ambientcg.com) | CC0 |

## Music

The background music is free to use and sits in `public/codevember/music/`. Pixabay tracks are under the [Pixabay Content License](https://pixabay.com/service/license-summary/); Kevin MacLeod's tracks are under Creative Commons Attribution 4.0 and are credited here as the license asks; the rest are CC0.

| Day | Track | By | License |
| --- | --- | --- | --- |
| 01 Fold | [Discover (Emotional Piano and Orchestra)](https://pixabay.com/users/jeremusic70-25199461/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 02 Shatter | [Bollywood Punjabi Music - Bhangra Beat](https://pixabay.com/music/india-bollywood-punjabi-music-bhangra-beat-319889/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 03 Melt | [Moon Unit](https://freemusicarchive.org/music/holiznacc0/public-domain-lofi) | [Free Music Archive](https://freemusicarchive.org) | CC0 |
| 04 Tangle | [Inspiring Cinematic Music](https://pixabay.com/music/search/inspiring%20cinematic/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 05 Moss | [Orchestral Music](https://pixabay.com/users/apalonbeats-54803662/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 06 Orrery | [Crystal Cave (song18)](https://opengameart.org/content/crystal-cave-song18) | [OpenGameArt](https://opengameart.org) | CC0 |
| 07 Hollow | [Inspirational Music](https://pixabay.com/music/search/cinematic%20inspirational/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 08 Tesseract | [Cinematic Space Drone](https://pixabay.com/music/ambient-cinematic-space-drone-10623/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 09 Membrane | [Angelic Sky (Healing Relaxation Music)](https://pixabay.com/music/search/angelic%20sky/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 10 Caustic | [Inspirational](https://pixabay.com/music/search/inspirational/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 11 Rust | [Calm Currents](https://freemusicarchive.org/music/holiznacc0/public-domain-lofi) | [Free Music Archive](https://freemusicarchive.org) | CC0 |
| 12 Feather | [Rise Again](https://pixabay.com/music/main-title-rise-again-no-copyright-music-165314/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 13 Labyrinth | [Ancient Power Of Serpents](https://opengameart.org/content/cc0-cinematic-music) | [OpenGameArt](https://opengameart.org) | CC0 |
| 14 Tension | [Investigations](https://incompetech.com/music/royalty-free/music.html) | Kevin MacLeod (incompetech.com) | CC BY 4.0 |
| 15 Mirage | [Spaghetti Western](https://opengameart.org/content/spaghetti-western) | [OpenGameArt](https://opengameart.org) | CC0 |
| 16 Spore | [Fantasy Choir 1](https://opengameart.org/content/fantasy-choir-3-orchestral-pieces) | [OpenGameArt](https://opengameart.org) | CC0 |
| 17 Kelp | [Aquaria](https://opengameart.org/content/aquaria) | [OpenGameArt](https://opengameart.org) | CC0 |
| 18 Pendulum | [Unexplored (short ver.)](https://opengameart.org/content/cc0-cinematic-music) | [OpenGameArt](https://opengameart.org) | CC0 |
| 19 Erosion | [Half Mystery](https://incompetech.com/music/royalty-free/music.html) | Kevin MacLeod (incompetech.com) | CC BY 4.0 |
| 20 Cocoon | [Light Happy Fun Ukulele](https://pixabay.com/music/upbeat-light-happy-fun-ukulele-21915/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 21 Bolt | [Melodic Type Beat (Trap Type Beat)](https://pixabay.com/users/apalonbeats-54803662/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 22 Echo | [Documentary Sad](https://pixabay.com/music/solo-piano-documentary-sad-254541/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 23 Magma | [Ashtrays and Echoes](https://pixabay.com/music/search/trip%20hop/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 24 Nest | [Good Morning Music](https://pixabay.com/music/search/good%20morning%20music/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 25 Veil | [Sahara Sunset (Oriental Relax Ambiance)](https://pixabay.com/music/search/oud%20relaxing/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 25 Veil | [Drill Beat](https://pixabay.com/music/search/drill%20beat/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 26 Anamorph | [Free Sad Drill Beat](https://pixabay.com/music/search/dark%20drill%20beat/) | [Pixabay](https://pixabay.com) | Pixabay Content License |
| 27 Burrow | [Chest of Adventure](https://opengameart.org/content/chest-of-adventure) | [OpenGameArt](https://opengameart.org) | CC0 |
| 28 Hive | [Meadow Thoughts](https://opengameart.org/content/meadow-thoughts) | [OpenGameArt](https://opengameart.org) | CC0 |
| 28 Hive | [Experimenting with Greek instrument samples](https://opengameart.org/content/experimenting-with-greek-instrument-samples) | [OpenGameArt](https://opengameart.org) | CC0 |
| 29 Portal | [Life in corrupted binary](https://opengameart.org/content/life-corrupted-binary) | [OpenGameArt](https://opengameart.org) | CC0 |

"Investigations" and "Half Mystery" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0, https://creativecommons.org/licenses/by/4.0/

## Sound effects

All CC0, from [OpenGameArt](https://opengameart.org), shaped (trimmed, sped up, pitched, looped or mixed) by Juan Fernando Agudelo Colorado to fit each day.

| Day | File | Made from |
| --- | --- |
| 13 Labyrinth | world-change.mp3 | [rumble fx](https://opengameart.org/content/rumble-fx) |
| 20 Cocoon | flutter.mp3 | [Large Wings Flap](https://opengameart.org/content/large-wings-flap) |
| 20 Cocoon | scurry.mp3 | [20 Rustles of dry leaves](https://opengameart.org/content/20-rustles-dry-leaves) |
| 21 Bolt | touch-buzz.mp3 | [Electric Buzz](https://opengameart.org/content/electric-buzz) |
| 23 Magma | bite.mp3 | [Apple Bite](https://opengameart.org/content/apple-bite) |
| 24 Nest | chatter.mp3 | [Bones rattle](https://opengameart.org/content/bones-rattle) |
| 25 Veil | glass-tap.mp3 | [Menu select tick](https://opengameart.org/content/menu-select-tick) |
| 26 Anamorph | chalk.mp3 | [drawing with chalk](https://opengameart.org/content/drawing-with-chalk) |
| 26 Anamorph | eraser.mp3 | [Fabric Rustling](https://opengameart.org/content/fabric-rustling) |
| 26 Anamorph | city-street.mp3 | [High traffic road sounds](https://opengameart.org/content/high-traffic-road-sounds) |
| 26 Anamorph | city-busy.mp3 | [High traffic road sounds](https://opengameart.org/content/high-traffic-road-sounds) and [Crowd Shouting/Speaking Ambience](https://opengameart.org/content/crowd-shoutingspeaking-ambience) |
| 27 Burrow | dig.mp3 | [Shovel Sound](https://opengameart.org/content/shovel-sound) |
| 29 Portal | sfx/cinematic-whoosh.mp3 | [Air whoosh](https://opengameart.org/content/air-whoosh) |
| 29 Portal | sfx/portal-hum.mp3 | [Generator (loop)](https://opengameart.org/content/generator-loop) |
