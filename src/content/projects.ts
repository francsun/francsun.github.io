export type ProjectShot = {
  id: string;
  index: string;
  title: string;
  body: string;
  craft: string;
  src: string;
  poster: string;
};

export type StackFact = {
  label: string;
  value: string;
};

export type PlayBeat = {
  index: string;
  title: string;
  body: string;
};

export type ResearchNote = {
  title: string;
  body: string;
};

export type ResearchFigure = {
  src: string;
  alt: string;
  caption: string;
  place: "compared" | "study" | "findings";
};

type ProjectBase = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  meta: string;
  image: string;
  imageAlt: string;
  imageRatio: number;
  year: string;
  tools: string;
  intro: string;
};

export type DesignProject = ProjectBase & {
  kind: "design";
  beatsLabel: string;
  beats: PlayBeat[];
  stack: StackFact[];
  shots: ProjectShot[];
  play?: PhonePlay;
  frames?: ProjectFrame[];
  heroStills: string[];
};

export type ProjectFrame = {
  src: string;
  alt: string;
};

export type PhonePlay = {
  index: string;
  title: string;
  body: string;
  craft: string;
  src: string;
};

export type ResearchProject = ProjectBase & {
  kind: "research";
  paperTitle: string;
  authors: string;
  venue: string;
  compared: ResearchNote[];
  study: StackFact[];
  findings: ResearchNote[];
  figures: ResearchFigure[];
  coverArt: string;
  changes: string;
  link?: {
    href: string;
    label: string;
  };
};

export type Project = DesignProject | ResearchProject;

export const projectKindLabel = {
  design: "Design & Development",
  research: "Research",
} as const;

const BASE = "/works/project-01";
const WARD = "/works/project-02";
const TOWN = "/works/project-03";
const CITY = "/works/project-04";
const BLOCK = "/works/project-05";

export const projects: Project[] = [
  {
    slug: "project-05",
    kind: "design",
    title: "The Corner Block",
    summary:
      "A cartoon street corner in Unreal Engine 5.8. The shops, the curb, and the wires are grown by rules.",
    description:
      "Four views of one block: a convenience store, a coffee shop, and the street between them.",
    meta: "Design & Development · 2026 · Unreal Engine 5.8",
    image: `${BLOCK}/cover.png`,
    imageAlt:
      "A cartoon street corner with a convenience store, a coffee shop, and a wet road in late light",
    imageRatio: 2599 / 1613,
    year: "2026",
    tools: "Unreal Engine 5.8",
    intro:
      "This is one street corner, and it was not placed piece by piece. In Unreal Engine 5.8 a grammar grows the building: floors, segments, and a roof. A Blueprint fits the shop on the ground floor, and points inside scatter the shelves. The street is a count along the curb. Rails, poles, cables, a pipe on the wall, and posters come from that count. Wall materials and a post-process come last, and that is what turns the block into flat color and a hard shadow.",
    heroStills: [
      `${BLOCK}/01.png`,
      `${BLOCK}/02.png`,
      `${BLOCK}/03.png`,
      `${BLOCK}/04.png`,
    ],
    beatsLabel: "Three passes",
    beats: [
      {
        index: "01",
        title: "The grammar",
        body: "A wall splits into floors, then segments, then a roof.",
      },
      {
        index: "02",
        title: "The street",
        body: "The shop, the rails, the poles, and the cables follow the curb.",
      },
      {
        index: "03",
        title: "The picture",
        body: "Materials and a post-process make the cartoon.",
      },
    ],
    stack: [
      { label: "Engine", value: "Unreal Engine 5.8" },
      {
        label: "Buildings",
        value: "A PCG grammar for floors, segments, and the roof",
      },
      {
        label: "Shops",
        value: "A child graph and a Blueprint for the storefront, then a scatter for the interior",
      },
      {
        label: "Picture",
        value: "Wall materials, a procedural material, and a post-process",
      },
    ],
    shots: [],
    frames: [
      {
        src: `${BLOCK}/01.png`,
        alt: "The whole corner: the convenience store, the coffee sign, the pole, and the turning road",
      },
      {
        src: `${BLOCK}/02.png`,
        alt: "The store seen from the road, with apartments and a closed garage across the street",
      },
      {
        src: `${BLOCK}/03.png`,
        alt: "A coffee shop beside a green lane, with a white scooter and flowering trees",
      },
      {
        src: `${BLOCK}/04.png`,
        alt: "A one-way sign and a convex mirror in front of the store, looking down the block",
      },
    ],
  },
  {
    slug: "project-02",
    kind: "design",
    title: "The Color Link",
    summary:
      "A first-person horror puzzle in a hospital ward. Red, blue, and green move from the objects that hold them onto the lock, the ventilator, and the exit.",
    description:
      "One walk through the ward: a red alarm, a ventilator dialogue, and a green exit.",
    meta: "Design & Development · 2026 · Unreal Engine 5.8",
    image: `${WARD}/01.jpg`,
    imageAlt:
      "A green exit figure on a monitor in a dark hospital ward, with double doors and a keypad beyond",
    imageRatio: 16 / 9,
    year: "2026",
    tools: "Unreal Engine 5.8",
    intro:
      "Theo is in a hospital ward after an earthquake. The mother is on a bed, cabled to a ventilator, and the doors out of the room stay shut until a color is linked to the lock. The alarm and the CCTV hold red. The clock holds blue. The exit sign holds green. Linking one of those sources to a lock, a monitor, or a pane of glass changes the speed, the light, and whether the way out stays open.",
    heroStills: [`${WARD}/hero-1.png`, `${WARD}/hero-2.png`, `${WARD}/hero-3.png`],
    beatsLabel: "Three colors",
    beats: [
      {
        index: "01",
        title: "Take a color",
        body: "The alarm is red, the clock is blue, and the exit sign is green.",
      },
      {
        index: "02",
        title: "Link it",
        body: "Click a source, then the lock or the ventilator, and confirm.",
      },
      {
        index: "03",
        title: "The room answers",
        body: "The doors slide, the screen changes color, and she speaks.",
      },
    ],
    stack: [
      { label: "Engine", value: "Unreal Engine 5.8" },
      {
        label: "Rendering",
        value: "Lumen lighting and reflections, hardware ray tracing, virtual shadow maps",
      },
      { label: "Level", value: "Blueprint actors for the ward, the doors, and the devices" },
      { label: "Systems", value: "A C++ plugin that finds those actors and runs the color links" },
    ],
    shots: [
      {
        id: "ward",
        index: "01",
        title: "Through the Ward",
        body: "The walk starts under a red alarm. The keypad by the inner door is dark, then blue. At the ventilator the mother asks what happened, and both answers name the earthquake. Later the exit sign and the screen by the bed are green, and she is on a gurney in front of the double doors. The line \"It's earthquaking...\" stays on screen while the view shakes.",
        craft:
          "The ward is a set of Blueprint actors. A C++ world subsystem finds them at runtime: the alarm and the CCTV are red sources, the clock is blue, and the exit sign is green. The monitor, the door lock, the speaker, and the glass each receive a color component. Click selects a source, E confirms the link, and R breaks it. Each color is a data asset. Red flashes fastest and runs at 1.5 time, blue holds at 1.0, and green slows to 0.6. On a lock, green slides the doors 60 cm and blue slides them 120 cm. Red shakes the lock and drops the link. The outline is custom depth, stencil 50, 100, and 150, through two post-process components on the pawn. Linking the clock to the monitor opens the earthquake dialogue. Linking the CCTV opens the line where she starts to pass out. Both sit in a UMG widget built in C++. A cable keeps the ventilator on her while she is carried. An earthquake offsets the camera and plays Geometry Cache debris. The walking figure plays from a flipbook: green at 4 frames a second, blue at 8, red at 12. The exit trigger fades to white over three seconds, then quits.",
        src: `${WARD}/01.mp4`,
        poster: `${WARD}/01.jpg`,
      },
    ],
  },
  {
    slug: "project-03",
    kind: "design",
    title: "Twelve Signs",
    summary:
      "A pixel town where twelve zodiac signs live the week. Nobody steers them.",
    description:
      "Twelve signs, a workday, and the hour after. You only watch.",
    meta: "Design & Development · 2026 · Unity 2022.3",
    image: `${TOWN}/hero.png`,
    imageAlt:
      "A top-down pixel map of a village beside the water, with timber houses, fields, and market stalls",
    imageRatio: 16 / 9,
    year: "2026",
    tools: "Unity 2022.3",
    intro:
      "Twelve zodiac signs live in a pixel village, and the player does not walk them. Monday to Friday, from 10:00 to 16:00, everyone is at work. Every other waking hour is chosen by DeepSeek: eat, study, stay home, or go out. After the hour, mood, stress, company, and money nudge what that sign prefers, and the next choice is made with that preference already in hand. Over the week, the twelve start to keep their own pattern. Money comes from the shift. Food and company spend it. A bubble over each person shows the hour's task, or a thought. Click one and the file opens: the hour, the place, and what they have left.",
    heroStills: [`${TOWN}/hero.png`],
    beatsLabel: "On their own",
    beats: [
      {
        index: "01",
        title: "The shift",
        body: "Monday to Friday, from 10 to 16, all twelve are at work.",
      },
      {
        index: "02",
        title: "The hour",
        body: "After the shift, DeepSeek picks the hour, and the sign keeps what suited them.",
      },
      {
        index: "03",
        title: "The file",
        body: "A bubble shows the task or a thought. Click someone to open the file.",
      },
    ],
    stack: [
      { label: "Engine", value: "Unity 2022.3" },
      { label: "Rendering", value: "URP, with a volume that grades the day" },
      { label: "World", value: "A pixel top-down village, walked on a NavMesh" },
      {
        label: "People",
        value: "DeepSeek decides every free hour. Each sign learns a preference and carries it into the next choice",
      },
    ],
    shots: [
      {
        id: "village",
        index: "01",
        title: "Monday to Thursday",
        body: "The camera looks down on the houses, the company, and the market, with the river along one side. Monday morning Capricorn is at the company, and says work comes first. Virgo will not relax until the hour is perfect. Sagittarius stays home, then goes to the restaurant once the shift ends, and sleeps by midnight. Thursday morning Capricorn is back at the company. The panel on the left keeps the hour, the place, and the money.",
        craft:
          "Each sign is a JSON persona: a voice, six traits, and a starting relation to the other eleven. A rules file locks Monday to Friday, 10:00 to 16:00, as one work block. Every other waking hour is a choice, and DeepSeek makes it. The prompt includes the traits, the needs, the last few days, and the preferences already learned. After the hour, mood, stress, belonging, and money nudge that preference up or down, so the same sign starts to repeat what suited them. The lines in the bubble are written by DeepSeek too. NavMesh walks them to the place inside the same hour. A URP volume grades the day from a cool dawn to a warm dusk. Clicking a character opens the dossier.",
        src: `${TOWN}/01.mp4`,
        poster: `${TOWN}/01.jpg`,
      },
    ],
  },
  {
    slug: "project-04",
    kind: "design",
    title: "Summer Capital",
    summary:
      "A hand-drawn map of Xining, made for a phone. Drag it, open a place, and keep the ones you visited.",
    description:
      "Seventeen places on one map. Stamp them, and the page draws a poster.",
    meta: "Design & Development · 2025 · HTML",
    image: `${CITY}/cover.jpg`,
    imageAlt:
      "A hand-drawn map of Xining with a blue river, a snow leopard, temples, and a night market",
    imageRatio: 16 / 9,
    year: "2025",
    tools: "HTML",
    intro:
      "This page is made for a phone. A hand-drawn map of Xining fills the screen, and the mouse is the hand. Drag, and the city slides. Click a mark and a sheet rises with the place, the hours, and a reason to go. Stamp it and the mark turns green. Seventeen stamps change the name you carry, from a first look to someone who has been around the city. The last step draws a poster of the places you kept.",
    heroStills: [`${CITY}/hero.png`],
    beatsLabel: "Three moves",
    beats: [
      {
        index: "01",
        title: "The map",
        body: "The drawing is larger than the screen. Drag, and the city moves.",
      },
      {
        index: "02",
        title: "The sheet",
        body: "Click a mark. It opens the place, the hours, and how to visit.",
      },
      {
        index: "03",
        title: "The stamp",
        body: "Keep it. The count becomes a title, then a poster.",
      },
    ],
    stack: [
      { label: "Page", value: "One HTML file, written for a phone screen" },
      { label: "Map", value: "A single illustration, dragged inside the frame" },
      { label: "Places", value: "Seventeen marks, each with a short file" },
      {
        label: "Keepsake",
        value: "Stamps stored on the phone, and a poster drawn from them",
      },
    ],
    shots: [],
    play: {
      index: "01",
      title: "The Map",
      body: "The river runs through the drawing, with the zoo and the tower to the west and the mosque, the station, and the night market to the east. Drag to look around. Click a mark to open the place, then stamp it. The button in the corner keeps the count.",
      craft:
        "The page is one HTML file. The map is a single image, larger than the screen, moved by the pointer. Seventeen marks sit on it by percentage. A sheet opens from the bottom with the place, the hours, and a stamp. Stamps stay in local storage on the phone, and a kept mark turns green. The poster is drawn on a canvas from the map and the names you stamped.",
      src: `${CITY}/app/index.html`,
    },
  },
  {
    slug: "project-01",
    kind: "design",
    title: "Crimson and Frost",
    summary:
      "A set of melee skill effects in Unity. The slash, particles, and ground read follow the swing.",
    description:
      "Three shots: a crimson arc, a frost break, and a charge that bursts on the strike.",
    meta: "Design & Development · 2024 · Unity 2022.3",
    image: `${BASE}/02.jpg`,
    imageAlt: "A character swings a blue blade as a frost rift opens in the floor",
    imageRatio: 16 / 9,
    year: "2024",
    tools: "Unity 2022.3",
    intro:
      "These are melee skill effects. The character strikes on a dark tiled floor, and the blade light, sparks, and ground cracks stay locked to the motion. Each clip looks at one read: the shape of a crimson arc, the rift after a frost hit, and the beat between a charge and its release.",
    heroStills: [`${BASE}/hero-1.png`, `${BASE}/hero-2.png`, `${BASE}/hero-3.png`],
    beatsLabel: "Three strikes",
    beats: [
      {
        index: "01",
        title: "Crimson",
        body: "The blade lights red and the swing pulls a long arc.",
      },
      {
        index: "02",
        title: "Frost",
        body: "The hit turns cold and a seam opens in the floor.",
      },
      {
        index: "03",
        title: "Burst",
        body: "Sparks gather on the arm, then leave with the strike.",
      },
    ],
    stack: [
      { label: "Engine", value: "Unity 2022.3" },
      { label: "Pipeline", value: "URP, with post-processing" },
      { label: "Authoring", value: "Particle System" },
      { label: "Playback", value: "Timeline keys, for staging and recording" },
    ],
    shots: [
      {
        id: "crimson",
        index: "01",
        title: "Crimson Arc",
        body: "The blade lights red, then the swing pulls a long arc and throws sparks outward. The camera moves from the side to overhead so the thickness of the trail and the spread of the particles stay readable.",
        craft:
          "The arc, the sparks, and the embers are separate Particle System emitters. The arc is a stretched ribbon parented to the swing, and the sparks burst outward on the strike. URP post-processing adds the bloom, so the red reads as light.",
        src: `${BASE}/01.mp4`,
        poster: `${BASE}/01.jpg`,
      },
      {
        id: "frost",
        index: "02",
        title: "Frost Break",
        body: "The edge turns cold. The swing leaves a dotted trail, the impact throws ice crystals, and a bright seam opens in the floor. The cold color stays on the weapon and the hit, while the character remains in shadow.",
        craft:
          "The dotted trail, the crystals, and the ground crack are three particle layers. The trail follows the blade, crystals burst at the impact, and a third emitter sits on the floor to open the seam. Post-processing lifts the cold glow.",
        src: `${BASE}/02.mp4`,
        poster: `${BASE}/02.jpg`,
      },
      {
        id: "burst",
        index: "03",
        title: "Charged Burst",
        body: "Sparks gather along the arm before the strike. The slash stretches, and a red flame wraps the body. This shot is about the beat between the charge and the release.",
        craft:
          "One emitter runs along the arm and gathers before the hit. A second emitter stretches into the slash, and a third is attached to the body as the flame. Those beats are keyed on the Timeline so the charge finishes before the release, and that sequence is what was recorded.",
        src: `${BASE}/03.mp4`,
        poster: `${BASE}/03.jpg`,
      },
    ],
  },
  {
    slug: "handheld-ar-rehabilitation",
    kind: "research",
    title: "Handheld AR Rehabilitation",
    paperTitle:
      "Tangible and Mid-Air Interactions in Hand-Held Augmented Reality for Upper Limb Rehabilitation",
    authors: "Wenxin Sun",
    venue: "International Journal of Human–Computer Interaction, 2024",
    summary:
      "Tangible and mid-air hand interactions for upper-limb rehabilitation on a phone or tablet.",
    description:
      "A comparison of a tangible cube, a tangible controller, and bare-hand motion in handheld AR.",
    meta: "Research · 2024 · IJHCI",
    image: "/works/research-02/cover.jpg",
    coverArt: "rehab-interactions",
    imageAlt: "A matched cube, a controller, and a bare hand",
    imageRatio: 16 / 9,
    year: "2024",
    tools: "IJHCI",
    intro:
      "Handheld AR can host upper-limb exercises, but it was unclear whether the moving hand should hold a matched object, a single controller, or nothing. Thirty-two participants completed manipulation tasks with a tangible cube, a tangible controller, and mid-air hand motion. Experience scores and motor measures favored the cube, then the controller, then the bare hand.",
    compared: [
      {
        title: "Tangible cube",
        body: "A physical cube stands in for the virtual object. The hand gets the shape, the touch, and the weight while the object on screen moves with it.",
      },
      {
        title: "Tangible controller",
        body: "One physical controller drives different virtual objects over time. The hand always holds the same prop.",
      },
      {
        title: "Hand motion",
        body: "The bare hand moves in mid-air. Nothing is held. The camera tracks the hand and the virtual object follows.",
      },
    ],
    study: [
      { label: "People", value: "32 healthy participants. The phone stayed in one hand. The other hand did the task." },
      { label: "Task", value: "Object manipulation in the style of upper-limb exercise, horizontal and vertical, with a path to stay inside." },
      { label: "Experience", value: "A self-report after each interaction, plus EEG during the movement." },
      { label: "Movement", value: "Manipulation time, deviation from the path, collisions, completion, and peak velocity." },
    ],
    findings: [
      {
        title: "The cube is the easiest to stay with",
        body: "Experience scores were highest for the cube, then the controller, then the bare hand. The matched object made the exercise feel more acceptable, not only more accurate.",
      },
      {
        title: "The bare hand costs control",
        body: "Mid-air motion took longer, wandered farther off the path, and produced many more collisions. Peak speed was not the problem. Staying on the movement was.",
      },
      {
        title: "The controller sits in between",
        body: "One prop for many objects was better than the empty hand and short of the matched cube. It is a real option when a single object has to stand in for a set of tools.",
      },
    ],
    figures: [
      {
        src: "rehab-interactions",
        alt: "A table with a cube, a controller, and a tracked bare hand in handheld AR",
        caption: "The three hand interactions: a matched cube, a controller with a ball, and the bare hand.",
        place: "compared",
      },
      {
        src: "rehab-tasks",
        alt: "Horizontal and vertical paths with a guiding edge on a blue table",
        caption: "Horizontal and vertical placements. A guiding edge marks the path the object should stay inside.",
        place: "study",
      },
      {
        src: "rehab-sessions",
        alt: "One EEG recording across a cube, a controller, and a bare hand",
        caption: "Each person completed the tasks once with each interaction, with EEG on throughout.",
        place: "study",
      },
      {
        src: "rehab-results",
        alt: "Relative bars for experience, time, and collisions across three interactions",
        caption: "Directions only. Experience favors the cube. Time and collisions climb toward the bare hand.",
        place: "findings",
      },
      {
        src: "rehab-bands",
        alt: "Schematic band power with beta taller than theta, alpha, and gamma",
        caption: "Band power, drawn as a schematic. Beta is the busiest band while the hand is moving.",
        place: "findings",
      },
    ],
    changes:
      "Start handheld AR rehabilitation with a physical object that matches the virtual one when the goal is control and a session people will repeat. Use a single controller when the exercise has to cover many objects and only one prop is practical. Leave bare-hand motion for cases where convenience matters more than precision.",
    link: {
      href: "https://doi.org/10.1080/10447318.2024.2342089",
      label: "Paper Link",
    },
  },
  {
    slug: "vr-table-exergames",
    kind: "research",
    title: "VR Table Exergames",
    paperTitle:
      "Controlling Experience for Interaction Techniques in Virtual Reality Exergames",
    authors: "Wenxin Sun",
    venue: "IEEE VRW, 2024",
    summary:
      "How a hand grasp, a controller, and a tangible tool change the feeling of control on a rehabilitation table in VR.",
    description:
      "A VR study of hand gestures, controllers, and tangible tools for upper-limb exercise on a table.",
    meta: "Research · 2024 · IEEE VRW",
    image: "/works/research-overview/vr-1.jpg",
    coverArt: "vr-techniques",
    imageAlt: "A hand grasp, a controller, and a tangible tool moving a vehicle in VR",
    imageRatio: 16 / 9,
    year: "2024",
    tools: "IEEE VRW",
    intro:
      "Upper-limb exercise in VR still has to work with the rehabilitation tables already used in clinics and at home. Twelve participants wore an Oculus Rift and moved a small vehicle through a virtual town, with the arm supported by a real table. The same routes were done with a hand grasp, a controller, and a tangible tool. The tool and the controller produced a stronger feeling of control than the bare hand, in the ratings and in frontal alpha.",
    compared: [
      {
        title: "Hand gestures",
        body: "A grasp closes on the virtual vehicle. Nothing is held. The hand on the table moves the vehicle along the route.",
      },
      {
        title: "Controllers",
        body: "An Oculus Rift controller stays in the hand. A trigger press grabs the vehicle, and the controller carries it.",
      },
      {
        title: "Tangible tools",
        body: "A tool built from Lego bricks, a 3D-printed holder, and a tracked controller. The hand holds it on the table, the way a clinic exercise would.",
      },
    ],
    study: [
      { label: "People", value: "12 participants, 6 women and 6 men, average age 21 ± 3. They signed consent. The university ethics committee approved the study." },
      { label: "Task", value: "Move a small vehicle through a virtual town, on a real rehabilitation table. Four routes: shoulder and elbow flexion-extension, left and right, and shoulder rotation with elbow flexion-extension, left and right. The three techniques ran in a random order." },
      { label: "Feeling", value: "A four-item questionnaire of controlling experience, plus completion time logged by the exergame." },
      { label: "Brain", value: "EEG from a Neuracle NeuSen W cap with saline sensors, read as frontal alpha power." },
    ],
    findings: [
      {
        title: "The tool feels most controlled",
        body: "Mean control scores were 6.71 for the tangible tool, 6.44 for the controller, and 5.83 for hand gestures. The hand sat significantly below the controller (chi-square 5.14, p = 0.04) and below the tool (chi-square 6.24, p = 0.01).",
      },
      {
        title: "The controller is the faster average",
        body: "Mean completion time was 35.31 for the controller, 39.40 for the tool, and 42.23 for the hand. A Kruskal-Wallis test found no significant difference. The controller was the quickest of the three.",
      },
      {
        title: "Frontal alpha agrees",
        body: "Hand gestures produced the highest frontal alpha. The controller and the tool were lower, and close to each other. A Wilcoxon signed-rank test found a significant difference at the frontal regions. In this line of work, lower frontal alpha goes with a stronger feeling of control.",
      },
    ],
    figures: [
      {
        src: "vr-techniques",
        alt: "A hand grasp, a controller, and a tangible tool on a rehabilitation table, with the matching VR view",
        caption: "The same vehicle, moved by a hand grasp, a controller, and a tangible tool.",
        place: "compared",
      },
    ],
    changes:
      "Use a tangible tool when the exergame sits on a rehabilitation table and the exercise may need more than one prop. It was the highest-rated option, and Lego on a printed holder can be extended. Use a controller when one prop is enough and a shorter time matters. Leave the bare hand when nothing can be held, and expect the weakest sense of control.",
    link: {
      href: "https://doi.org/10.1109/VRW62533.2024.00255",
      label: "Paper Link",
    },
  },
  {
    slug: "feeling-of-control",
    kind: "research",
    title: "Feeling of Control",
    paperTitle:
      "Evaluating the Feeling of Control in Virtual Object Translation on 2D Interfaces",
    authors: "Wenxin Sun",
    venue: "AI EDAM, 2023",
    summary:
      "How 1DoF and 3DoF translation change the feeling of control on mouse, touch, and handheld AR screens.",
    description:
      "A CAD study of sense of agency across translation modes and three 2D interfaces.",
    meta: "Research · 2023 · AI EDAM",
    image: "/works/research-01/cover.jpg",
    coverArt: "control-interfaces",
    imageAlt: "A placement task on a mouse, a touchscreen, and handheld AR",
    imageRatio: 16 / 9,
    year: "2023",
    tools: "AI EDAM",
    intro:
      "Moving a virtual object on a flat screen is a basic CAD action, and the feeling of control during that action had not been compared across translation modes or interface types. Thirty-two participants translated an object in 1DoF and 3DoF modes on a mouse, a touchscreen, and handheld AR. Self-reports, task performance, and EEG from twenty people showed a stronger sense of agency in 1DoF, and a weaker one on handheld AR than on the mouse or the touchscreen.",
    compared: [
      {
        title: "1DoF",
        body: "The object moves on one axis. The person finishes that axis, then switches to the next.",
      },
      {
        title: "3DoF",
        body: "The object moves on x, y, and z together, in a single gesture.",
      },
      {
        title: "Three screens",
        body: "The same modes run on a mouse, a touch tablet, and a handheld AR phone that keeps the room in view.",
      },
    ],
    study: [
      { label: "People", value: "32 participants, 16 women and 16 men, average age about 23." },
      { label: "Task", value: "Move a virtual object onto a target. Three tasks for each mode, on each interface." },
      { label: "Feeling", value: "A self-report of sense of agency after every session." },
      { label: "Brain", value: "EEG from 20 volunteers. Alpha power, plus microstates clustered with K-means, PCA, and ICA." },
    ],
    findings: [
      {
        title: "One axis feels more controlled",
        body: "On every screen, people rated 1DoF higher for sense of agency than 3DoF. Moving one axis at a time gave a clearer sense that the object was doing what they intended.",
      },
      {
        title: "Handheld AR feels less controlled",
        body: "The mouse and the touchscreen were close to each other. Handheld AR sat below both. Keeping the room in view did not make the translation feel more owned.",
      },
      {
        title: "Frontal alpha tracks that feeling",
        body: "Alpha power in the frontal region lined up with sense of agency. Reading the self-reports next to the EEG made the same pattern visible from two sides, instead of from the questionnaire alone.",
      },
    ],
    figures: [
      {
        src: "control-interfaces",
        alt: "Yellow cube moving toward a purple target on mouse, touch, and handheld AR",
        caption: "The same placement task on a mouse, a touchscreen, and handheld AR.",
        place: "compared",
      },
      {
        src: "control-setup",
        alt: "A participant wearing an EEG cap at a desktop, a tablet, and a handheld AR phone",
        caption: "Sessions on the three screens. EEG was recorded from the volunteers who agreed to wear the cap.",
        place: "study",
      },
      {
        src: "control-pipeline",
        alt: "Diagram from EEG traces through clustering to a microstate timeline",
        caption: "EEG traces were clustered into microstates, then read for how stable those states were.",
        place: "findings",
      },
      {
        src: "control-maps",
        alt: "Schematic scalps comparing frontal alpha for 1DoF and 3DoF",
        caption: "Frontal alpha, drawn as a schematic. The stronger wash is 1DoF, the mode people also rated as more controlled.",
        place: "findings",
      },
      {
        src: "control-links",
        alt: "Schematic phase links across a scalp, labeled by screen and frequency band",
        caption: "Phase links across the scalp, drawn as a schematic. The paper groups them by screen and by frequency band.",
        place: "findings",
      },
    ],
    changes:
      "When a CAD move should feel owned, 1DoF is the better default. Handheld AR needs extra support if it is used for a precise placement, because it is the interface that gives up the most control feel. The practical test is to read the rating and the frontal alpha together, not the rating alone.",
    link: {
      href: "https://doi.org/10.1017/S0890060423000033",
      label: "Paper Link",
    },
  },
  {
    slug: "head-mounted-ar-rehabilitation",
    kind: "research",
    title: "Head-Mounted AR Rehabilitation",
    paperTitle:
      "Exploring Virtual Object Translation in Head-Mounted Augmented Reality for Upper Limb Motor Rehabilitation",
    authors: "Wenxin Sun",
    venue: "UIST 2022 Adjunct",
    summary:
      "1DoF and 3DoF translation for upper-limb training in a headset, read through performance and gaze.",
    description:
      "A HoloLens 2 study of how translation mode changes speed, precision, and where people look.",
    meta: "Research · 2022 · UIST",
    image: "/works/research-03/cover.jpg",
    coverArt: "headset-setup",
    imageAlt: "A HoloLens 2, 1DoF and 3DoF translation, and a placement",
    imageRatio: 16 / 9,
    year: "2022",
    tools: "UIST",
    intro:
      "Head-mounted AR rehabilitation still has to choose how a virtual object moves. Ten participants placed an object with 1DoF and 3DoF mid-air gestures on a HoloLens 2, while the headset logged time, error, and gaze. 3DoF was faster on average and held attention on the object longer. 1DoF was slightly more precise.",
    compared: [
      {
        title: "1DoF",
        body: "A mid-air pinch grabs one axis arrow. The object then moves on x, y, or z alone.",
      },
      {
        title: "3DoF",
        body: "A mid-air pinch grabs the object itself. The hand carries it freely through the room.",
      },
    ],
    study: [
      { label: "People", value: "10 participants, ages 20 to 28." },
      { label: "Device", value: "HoloLens 2, in a 2.5 m square. People could walk while wearing it." },
      { label: "Task", value: "Three placements onto a target for each mode, with no time limit." },
      { label: "Measures", value: "Completion time, error, how long gaze stayed on the object, and how soon the first look arrived. Eye tracking at 30 Hz." },
    ],
    findings: [
      {
        title: "3DoF is the faster average",
        body: "Mean completion time was 38.4 s in 3DoF and 50.6 s in 1DoF. The difference was not statistically significant, and the direction was consistent.",
      },
      {
        title: "1DoF is the more precise average",
        body: "Mean error was 6.6 in 1DoF and 8.6 in 3DoF. Again the difference was small, and it favored the single-axis move.",
      },
      {
        title: "Gaze follows the same split",
        body: "People kept their eyes on the object longer in 3DoF, fixation length ratio 0.75 against 0.69. The first look arrived slightly sooner in 1DoF. Attention and the motor result pointed the same way.",
      },
    ],
    figures: [
      {
        src: "headset-setup",
        alt: "A headset, one-axis and three-axis translation, and a place-the-object task",
        caption: "HoloLens 2, the two translation modes, and the place-the-object task.",
        place: "compared",
      },
      {
        src: "headset-performance",
        alt: "Mean completion time and error for 1DoF and 3DoF",
        caption: "Completion time and error. 3DoF is faster on average. 1DoF is slightly more precise.",
        place: "findings",
      },
      {
        src: "headset-gaze",
        alt: "Mean fixation length and first look for 1DoF and 3DoF",
        caption: "Gaze. People watched the object longer in 3DoF, and looked at it slightly sooner in 1DoF.",
        place: "findings",
      },
    ],
    changes:
      "Use 3DoF when the person cannot isolate one axis, or when finishing more repetitions in less time is the point of the session. Use 1DoF when the placement itself has to be precise. Later tasks can combine them: free movement to reach the area, then one axis to settle the object.",
    link: {
      href: "https://doi.org/10.1145/3526114.3558734",
      label: "Paper Link",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
