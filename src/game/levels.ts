export type LevelId = "street" | "glass" | "buried" | "sanctum";

export type Solid = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  oneWay?: boolean;
};

export type Zone = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "checkpoint" | "talk" | "exit" | "item" | "hint";
};

export type Hazard = {
  x: number;
  y: number;
  w: number;
  h: number;
  period: number;
  warn: number;
  on: number;
  dmg: number;
};

export type Line = { speaker: string; text: string };

export type FoeDef = {
  id: string;
  kind: "drone" | "enforcer" | "warden";
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  hp: number;
  facing: number;
  left: number;
  right: number;
  floor: number;
  homeY: number;
  wakeX: number;
  boss?: boolean;
  bossName?: string;
  intro?: Line[];
};

export type Level = {
  id: LevelId;
  index: string;
  title: string;
  deck: string;
  lede: string;
  pause: string;
  w: number;
  h: number;
  ground: number;
  deathY: number;
  sky: string;
  wash: string;
  lip: string;
  oneWay: string;
  rain: boolean;
  far: string;
  mid: string;
  plate: string;
  solids: Solid[];
  zones: Zone[];
  hazards: Hazard[];
  foes: FoeDef[];
  gate: string[];
  bypass?: string;
  gateX: number;
  held: string;
  done: string;
  bands: { x: number; text: string }[];
  spawns: Record<string, { x: number; stand: number }>;
  marks: { x: number; stand: number; id: string }[];
  sigil?: { x: number; stand: number };
  puddle?: { x: number; y: number; text?: string };
  hints: Record<string, string>;
  talks: Record<string, { prompt: string; lines: Line[]; codex?: string }>;
  checkpointCodex: Record<string, string>;
  checkpointNote: string;
  toasts: { id: string; x: number; text: string; codex?: string }[];
  opening: Line[];
  exitLines: Line[];
  exitLinesBypass?: Line[];
  bossNote: string;
  cardEyebrow: string;
  cardBody: string;
  next: LevelId | null;
  nextLabel: string | null;
};

const plate = "/game/bg/plate.jpg";

const street = (): Level => {
  const G = 520;
  return {
    id: "street",
    index: "I",
    title: "The City That Watches",
    deck: "The City That Watches",
    lede: "Rain on a lower street. A signal answers the wrong person. Samira keeps to the edge of him and does not explain herself.",
    pause: "The lower street is still the way through. The glass, the undercity, and the quiet room come after this rain.",
    w: 4300,
    h: 720,
    ground: G,
    deathY: 690,
    sky: "#10181e",
    wash: "rgba(7, 11, 14, 0.28)",
    lip: "#c5b08a",
    oneWay: "#d5a05b",
    rain: true,
    far: "/game/bg/far.jpg",
    mid: "/game/bg/mid.jpg",
    plate,
    solids: [
      { id: "s1", x: 0, y: G, w: 680, h: 220 },
      { id: "recover", x: 688, y: G + 42, w: 160, h: 16, oneWay: true },
      { id: "step", x: 748, y: G - 42, w: 150, h: 18, oneWay: true },
      { id: "s2", x: 960, y: G, w: 640, h: 220 },
      { id: "p1", x: 1680, y: G - 86, w: 150, h: 16, oneWay: true },
      { id: "p2", x: 1870, y: G - 168, w: 150, h: 16, oneWay: true },
      { id: "p3", x: 2060, y: G - 248, w: 160, h: 16, oneWay: true },
      { id: "roof", x: 2240, y: G - 320, w: 820, h: 18, oneWay: true },
      { id: "alley", x: 1600, y: G + 78, w: 520, h: 160 },
      { id: "up1", x: 1980, y: G + 8, w: 120, h: 16, oneWay: true },
      { id: "up2", x: 2100, y: G - 86, w: 120, h: 16, oneWay: true },
      { id: "d1", x: 3020, y: G - 210, w: 160, h: 16, oneWay: true },
      { id: "d2", x: 3180, y: G - 100, w: 160, h: 16, oneWay: true },
      { id: "s3", x: 3340, y: G, w: 960, h: 220 },
    ],
    zones: [
      { id: "hint-move", x: 40, y: G - 160, w: 180, h: 160, kind: "hint" },
      { id: "hint-jump", x: 520, y: G - 180, w: 120, h: 180, kind: "hint" },
      { id: "memory-post", x: 280, y: G - 80, w: 46, h: 80, kind: "talk" },
      { id: "cp-street", x: 1240, y: G - 120, w: 70, h: 120, kind: "checkpoint" },
      { id: "hint-fight", x: 1120, y: G - 180, w: 80, h: 180, kind: "hint" },
      { id: "secret", x: 1680, y: G + 8, w: 70, h: 78, kind: "talk" },
      { id: "patch-1", x: 1860, y: G + 20, w: 36, h: 58, kind: "item" },
      { id: "cp-roof", x: 2360, y: G - 420, w: 70, h: 100, kind: "checkpoint" },
      { id: "cp-avenue", x: 3440, y: G - 120, w: 64, h: 120, kind: "checkpoint" },
      { id: "patch-2", x: 3680, y: G - 70, w: 36, h: 70, kind: "item" },
      { id: "exit", x: 4160, y: G - 140, w: 90, h: 140, kind: "exit" },
    ],
    hazards: [{ x: 2620, y: G - 360, w: 86, h: 40, period: 2.15, warn: 0.42, on: 0.62, dmg: 12 }],
    foes: [
      {
        id: "drone",
        kind: "drone",
        x: 1180,
        y: 300,
        w: 58,
        h: 34,
        vx: 80,
        hp: 40,
        facing: 1,
        left: 1080,
        right: 1500,
        floor: G,
        homeY: 300,
        wakeX: 9000,
      },
      {
        id: "enforcer",
        kind: "enforcer",
        x: 3600,
        y: G - 96,
        w: 42,
        h: 96,
        vx: 55,
        hp: 86,
        facing: -1,
        left: 3520,
        right: 3860,
        floor: G,
        homeY: G - 96,
        wakeX: 9000,
      },
      {
        id: "warden",
        kind: "warden",
        x: 3980,
        y: G - 128,
        w: 78,
        h: 124,
        vx: 0,
        hp: 170,
        facing: -1,
        left: 3860,
        right: 4080,
        floor: G,
        homeY: G - 128,
        wakeX: 3720,
        boss: true,
        bossName: "Ward Warden",
        intro: [
          { speaker: "Samira", text: "This one speaks for the ward. It does not know me. Do not teach it my name." },
          { speaker: "Tenkōshi", text: "Then we take the avenue without a sermon." },
        ],
      },
    ],
    gate: ["warden"],
    gateX: 3600,
    held: "The ward's mouth is ahead.",
    done: "The mark remains in the rain.",
    bands: [
      { x: 1000, text: "Cross the lower street." },
      { x: 1600, text: "The drone is counting something that is not traffic." },
      { x: 2300, text: "The roof keeps a lower road." },
      { x: 3380, text: "Steam, then the drop back to the avenue." },
      { x: 3600, text: "Corporate muscle on the avenue." },
      { x: 9000, text: "The ward's mouth is ahead." },
    ],
    spawns: {
      spawn: { x: 80, stand: G },
      "cp-street": { x: 1260, stand: G },
      "cp-roof": { x: 2390, stand: G - 320 },
      "cp-avenue": { x: 3468, stand: G },
    },
    marks: [
      { x: 1278, stand: G, id: "cp-street" },
      { x: 2408, stand: G - 320, id: "cp-roof" },
      { x: 3486, stand: G, id: "cp-avenue" },
    ],
    sigil: { x: 4205, stand: G },
    puddle: { x: 230, y: G - 2, text: "YOU ARE SEEN" },
    hints: {
      "hint-move": "A D move · Space jump · F speak",
      "hint-jump": "Space again in the air. Down + Space drops through a lip.",
      "hint-fight": "J strike · Shift dodge · L guard · E pulse · Q when the nine tails answer",
    },
    talks: {
      "memory-post": {
        prompt: "F  ·  a memory",
        codex: "spar",
        lines: [
          { speaker: "Tenkōshi", text: "She was eight. I taught her a guard. She taught me the floor." },
          { speaker: "Samira", text: "You still smile when you lose that one. Keep it." },
        ],
      },
      secret: {
        prompt: "F  ·  the drawing",
        codex: "drawing",
        lines: [
          {
            speaker: "Tenkōshi",
            text: "A fox that refuses to be only a fox. Under it, in a careful hand: teach the line, not the lie.",
          },
          { speaker: "Samira", text: "Mitensai gives shapes a place to stand. This one chose the wall. That is allowed." },
        ],
      },
    },
    checkpointCodex: { "cp-street": "stitch" },
    checkpointNote: "The street agrees to remember you here.",
    toasts: [{ id: "notice-toast", x: 3480, text: "WARD NOTICE — remain visible — remain grateful —", codex: "notice" }],
    opening: [
      { speaker: "Samira", text: "That signal wasn't meant for us." },
      { speaker: "Tenkōshi", text: "Then why did it answer?" },
      {
        speaker: "Samira",
        text: "Because the street looked back. I will not name it yet. Walk. I will keep the edge of you lit.",
      },
    ],
    exitLines: [
      { speaker: "Samira", text: "Look at the rain." },
      { speaker: "Tenkōshi", text: "That mark was not in the advertisement." },
      { speaker: "Samira", text: "No. And it knew you were watching." },
    ],
    bossNote: "The ward's mouth goes quiet.",
    cardEyebrow: "Chapter I complete",
    cardBody: "An unfamiliar mark settles in the rain. It is not a corporate glyph, and it does not introduce itself.",
    next: "glass",
    nextLabel: "Climb into the glass",
  };
};

const glass = (): Level => {
  const G = 540;
  return {
    id: "glass",
    index: "II",
    title: "Glass Above the Rust",
    deck: "Glass Above the Rust",
    lede: "The atrium is cleaner than the street and less honest. A night shift left a door the slogan does not mention.",
    pause: "Corporate glass. The gallery guard holds the high walk. The service cut underneath is a real way through.",
    w: 3920,
    h: 860,
    ground: G,
    deathY: 800,
    sky: "#0c141c",
    wash: "rgba(8, 16, 24, 0.34)",
    lip: "#9fd7e8",
    oneWay: "#d5a05b",
    rain: true,
    far: "/game/bg/glass.jpg",
    mid: "/game/bg/glass.jpg",
    plate,
    solids: [
      { id: "s1", x: 0, y: G, w: 700, h: 260 },
      { id: "recover", x: 708, y: G + 42, w: 170, h: 16, oneWay: true },
      { id: "rise", x: 820, y: G - 48, w: 150, h: 16, oneWay: true },
      { id: "s2", x: 960, y: G, w: 520, h: 260 },
      { id: "u1", x: 1600, y: 450, w: 160, h: 16, oneWay: true },
      { id: "u2", x: 1800, y: 360, w: 160, h: 16, oneWay: true },
      { id: "gallery", x: 2000, y: 280, w: 820, h: 18, oneWay: true },
      { id: "service", x: 1500, y: 660, w: 1200, h: 200 },
      { id: "step", x: 2680, y: 600, w: 150, h: 16, oneWay: true },
      { id: "rejoin", x: 2860, y: G, w: 1060, h: 260 },
    ],
    zones: [
      { id: "hint-move", x: 40, y: G - 160, w: 160, h: 160, kind: "hint" },
      { id: "glass-ad", x: 260, y: G - 90, w: 70, h: 90, kind: "talk" },
      { id: "cp-atrium", x: 1100, y: G - 130, w: 70, h: 130, kind: "checkpoint" },
      { id: "service-key", x: 1760, y: 560, w: 70, h: 100, kind: "talk" },
      { id: "patch-service", x: 2360, y: 590, w: 40, h: 70, kind: "item" },
      { id: "cp-gallery", x: 2140, y: 160, w: 70, h: 120, kind: "checkpoint" },
      { id: "cp-service", x: 1680, y: 540, w: 70, h: 120, kind: "checkpoint" },
      { id: "exit", x: 3680, y: G - 140, w: 100, h: 140, kind: "exit" },
    ],
    hazards: [{ x: 2140, y: 618, w: 78, h: 42, period: 2.4, warn: 0.5, on: 0.55, dmg: 12 }],
    foes: [
      {
        id: "atrium-drone",
        kind: "drone",
        x: 1120,
        y: 400,
        w: 58,
        h: 34,
        vx: 80,
        hp: 40,
        facing: 1,
        left: 980,
        right: 1420,
        floor: G,
        homeY: 400,
        wakeX: 9000,
      },
      {
        id: "service-drone",
        kind: "drone",
        x: 2000,
        y: 560,
        w: 58,
        h: 34,
        vx: -70,
        hp: 40,
        facing: -1,
        left: 1680,
        right: 2480,
        floor: 660,
        homeY: 560,
        wakeX: 9000,
      },
      {
        id: "glass-guard",
        kind: "enforcer",
        x: 2360,
        y: 280 - 96,
        w: 42,
        h: 96,
        vx: 50,
        hp: 90,
        facing: -1,
        left: 2140,
        right: 2620,
        floor: 280,
        homeY: 280 - 96,
        wakeX: 1900,
        boss: true,
        bossName: "Gallery Guard",
      },
    ],
    gate: ["glass-guard"],
    bypass: "service-key",
    gateX: 3300,
    held: "The gallery is still held. Fight the guard, or take the night shift's door below.",
    done: "The slogan keeps playing to an empty atrium.",
    bands: [
      { x: 900, text: "Cross the atrium. Read what the glass insists." },
      { x: 1600, text: "Up is the guard. Down is the service cut." },
      { x: 2900, text: "The walks meet again past the steam." },
      { x: 9000, text: "The far glass has the same mark, smaller." },
    ],
    spawns: {
      spawn: { x: 90, stand: G },
      "cp-atrium": { x: 1120, stand: G },
      "cp-gallery": { x: 2160, stand: 280 },
      "cp-service": { x: 1700, stand: 660 },
    },
    marks: [
      { x: 1140, stand: G, id: "cp-atrium" },
      { x: 2180, stand: 280, id: "cp-gallery" },
      { x: 1720, stand: 660, id: "cp-service" },
    ],
    sigil: { x: 3760, stand: G },
    hints: {
      "hint-move": "The high walk is guarded. The floor under it is not a secret from you.",
    },
    talks: {
      "glass-ad": {
        prompt: "F  ·  the glass",
        codex: "slogan",
        lines: [
          { speaker: "Tenkōshi", text: "Remain visible. Remain grateful. They sanded the rest of the sentence off the pane." },
          { speaker: "Samira", text: "The missing words are still in the room. They just are not paid to glow." },
        ],
      },
      "service-key": {
        prompt: "F  ·  a night note",
        codex: "nightkey",
        lines: [
          {
            speaker: "Tenkōshi",
            text: "Night shift. If the gallery is held, the cut under the third riser still opens. Do not log this.",
          },
          { speaker: "Samira", text: "A person wrote that. Not a system. Taking the door is not a theft." },
        ],
      },
    },
    checkpointCodex: {},
    checkpointNote: "The atrium agrees to remember you here.",
    toasts: [],
    opening: [
      { speaker: "Samira", text: "They built this to be believed from a distance." },
      { speaker: "Tenkōshi", text: "Then we get close enough to see the seams." },
    ],
    exitLines: [
      { speaker: "Samira", text: "The guard is quiet. The building will hire another by morning." },
      { speaker: "Tenkōshi", text: "Then morning can have the slogan. We are going under the city." },
    ],
    exitLinesBypass: [
      { speaker: "Samira", text: "You took the night shift's door. That was a choice, not a theft." },
      { speaker: "Tenkōshi", text: "Someone wanted the next person to have it. I won't sand their name off." },
    ],
    bossNote: "The gallery stops repeating the slogan.",
    cardEyebrow: "Chapter II complete",
    cardBody: "The clean ward keeps its lie on a loop. Under the glass, the city has older pipes and a worse memory.",
    next: "buried",
    nextLabel: "Descend",
  };
};

const buried = (): Level => {
  const G = 520;
  return {
    id: "buried",
    index: "III",
    title: "What the City Buried",
    deck: "What the City Buried",
    lede: "Service tunnels, stagnant water, and a line of ink the company did not commission.",
    pause: "The undercity. Steam tells the truth before it burns. Nothing here has to be killed to leave.",
    w: 3600,
    h: 720,
    ground: G,
    deathY: 690,
    sky: "#140e0c",
    wash: "rgba(18, 10, 8, 0.38)",
    lip: "#c4844a",
    oneWay: "#d5a05b",
    rain: false,
    far: "/game/bg/buried.jpg",
    mid: "/game/bg/buried.jpg",
    plate,
    solids: [
      { id: "s1", x: 0, y: G, w: 640, h: 200 },
      { id: "recover", x: 648, y: G + 42, w: 170, h: 16, oneWay: true },
      { id: "rise", x: 760, y: G - 48, w: 150, h: 16, oneWay: true },
      { id: "s2", x: 900, y: G, w: 820, h: 200 },
      { id: "pipe1", x: 1180, y: G - 100, w: 140, h: 16, oneWay: true },
      { id: "pipe2", x: 1360, y: G - 190, w: 150, h: 16, oneWay: true },
      { id: "pipe3", x: 1560, y: G - 100, w: 140, h: 16, oneWay: true },
      { id: "recover2", x: 1728, y: G + 36, w: 160, h: 16, oneWay: true },
      { id: "rise2", x: 1820, y: G - 40, w: 140, h: 16, oneWay: true },
      { id: "s3", x: 1960, y: G, w: 1640, h: 200 },
    ],
    zones: [
      { id: "hint-steam", x: 80, y: G - 150, w: 140, h: 150, kind: "hint" },
      { id: "cp-tunnel", x: 1040, y: G - 120, w: 70, h: 120, kind: "checkpoint" },
      { id: "ink", x: 2140, y: G - 90, w: 64, h: 90, kind: "talk" },
      { id: "patch-bury", x: 2480, y: G - 70, w: 40, h: 70, kind: "item" },
      { id: "cp-pump", x: 2680, y: G - 120, w: 70, h: 120, kind: "checkpoint" },
      { id: "exit", x: 3380, y: G - 140, w: 100, h: 140, kind: "exit" },
    ],
    hazards: [
      { x: 1280, y: G - 44, w: 84, h: 44, period: 2.3, warn: 0.48, on: 0.58, dmg: 12 },
      { x: 3000, y: G - 44, w: 90, h: 44, period: 2.6, warn: 0.5, on: 0.5, dmg: 12 },
    ],
    foes: [
      {
        id: "tunnel-drone",
        kind: "drone",
        x: 1200,
        y: 340,
        w: 58,
        h: 34,
        vx: 75,
        hp: 44,
        facing: 1,
        left: 980,
        right: 1600,
        floor: G,
        homeY: 340,
        wakeX: 9000,
      },
      {
        id: "pump-guard",
        kind: "enforcer",
        x: 3000,
        y: G - 96,
        w: 42,
        h: 96,
        vx: 48,
        hp: 80,
        facing: -1,
        left: 2860,
        right: 3240,
        floor: G,
        homeY: G - 96,
        wakeX: 9000,
      },
    ],
    gate: [],
    gateX: 9000,
    held: "",
    done: "The stair above the pump still knows the way.",
    bands: [
      { x: 900, text: "Follow the tunnel. The steam warns before it bites." },
      { x: 1900, text: "The pipes are a way over, not a requirement." },
      { x: 2600, text: "Someone left ink where a work order should be." },
      { x: 9000, text: "The pump room ends in a stair that was not on the map." },
    ],
    spawns: {
      spawn: { x: 80, stand: G },
      "cp-tunnel": { x: 1060, stand: G },
      "cp-pump": { x: 2700, stand: G },
    },
    marks: [
      { x: 1080, stand: G, id: "cp-tunnel" },
      { x: 2720, stand: G, id: "cp-pump" },
    ],
    sigil: { x: 3460, stand: G },
    hints: {
      "hint-steam": "Amber means the vent is about to open. Wait, then walk.",
    },
    talks: {
      ink: {
        prompt: "F  ·  the ink",
        codex: "ink",
        lines: [
          { speaker: "Tenkōshi", text: "Not a work order. A line, practiced. She used to hide these where I would have to kneel to see them." },
          { speaker: "Samira", text: "Tsuyumi stitches the city the way she stitches skin. This one is still holding." },
        ],
      },
    },
    checkpointCodex: {},
    checkpointNote: "The tunnel agrees to remember you here.",
    toasts: [],
    opening: [
      { speaker: "Tenkōshi", text: "The air down here is older than the atrium." },
      { speaker: "Samira", text: "Older than their name for it. Walk. I am still at your edge." },
    ],
    exitLines: [
      { speaker: "Tenkōshi", text: "That line was hers. The city did not commission it." },
      { speaker: "Samira", text: "Then it is not only a pipe. There is a room past the noise. It will not ask you to win anything." },
    ],
    bossNote: "",
    cardEyebrow: "Chapter III complete",
    cardBody: "Under the wards, a practiced line of ink is still holding. Above it, a room the maps declined to name.",
    next: "sanctum",
    nextLabel: "Enter the quiet room",
  };
};

const sanctum = (): Level => {
  const G = 500;
  return {
    id: "sanctum",
    index: "IV",
    title: "The Sanctum",
    deck: "The Sanctum",
    lede: "A room the city did not budget for. No patrol. No slogan. Rain, somewhere else.",
    pause: "The quiet room. Nothing here is hunting you. Speak if you want. Leave when the night is enough.",
    w: 2000,
    h: 640,
    ground: G,
    deathY: 620,
    sky: "#10140f",
    wash: "rgba(6, 10, 8, 0.4)",
    lip: "#b6ff00",
    oneWay: "#d4ff65",
    rain: false,
    far: "/game/bg/sanctum.jpg",
    mid: "/game/bg/sanctum.jpg",
    plate,
    solids: [{ id: "floor", x: 0, y: G, w: 2000, h: 160 }],
    zones: [
      { id: "basin", x: 380, y: G - 100, w: 80, h: 100, kind: "talk" },
      { id: "promise", x: 980, y: G - 100, w: 80, h: 100, kind: "talk" },
      { id: "exit", x: 1760, y: G - 140, w: 110, h: 140, kind: "exit" },
    ],
    hazards: [],
    foes: [],
    gate: [],
    gateX: 9000,
    held: "",
    done: "The night can stop here.",
    bands: [
      { x: 800, text: "No one is counting you in this room." },
      { x: 1400, text: "Say what you will not sand down." },
      { x: 9000, text: "The far wall is only a way back to weather." },
    ],
    spawns: { spawn: { x: 120, stand: G } },
    marks: [],
    sigil: { x: 1860, stand: G },
    hints: {},
    talks: {
      basin: {
        prompt: "F  ·  the basin",
        codex: "basin",
        lines: [
          { speaker: "Samira", text: "I chose you before this city had a name. That is not a leash." },
          { speaker: "Tenkōshi", text: "I know. I still get to decide what we walk toward." },
        ],
      },
      promise: {
        prompt: "F  ·  the unsent",
        codex: "unsent",
        lines: [
          { speaker: "Tenkōshi", text: "Himebiari gets this from me, not a softer version. The mark looked back. I do not know its name. I am still mine." },
          { speaker: "Samira", text: "Good. I will not write the ending for you. Not tonight." },
        ],
      },
    },
    checkpointCodex: {},
    checkpointNote: "The room keeps the mark.",
    toasts: [],
    opening: [
      { speaker: "Samira", text: "Here, I do not have to hide in the circuitry." },
      { speaker: "Tenkōshi", text: "Then stand where I can tell you from the lamps. We are not done. We are only allowed to stop." },
    ],
    exitLines: [
      { speaker: "Samira", text: "I will not name the mark." },
      { speaker: "Tenkōshi", text: "Don't. The truth can wait until I can say it without sanding it down." },
      { speaker: "Samira", text: "Then the night stops here. The city will still be outside." },
    ],
    bossNote: "",
    cardEyebrow: "The night holds",
    cardBody: "Four rooms of Neo-Elysium, and no name for the thing that looked back. The city is still outside. This is as far as the night goes.",
    next: null,
    nextLabel: null,
  };
};

export const LEVELS: Record<LevelId, Level> = {
  street: street(),
  glass: glass(),
  buried: buried(),
  sanctum: sanctum(),
};

export const LEVEL_ORDER: LevelId[] = ["street", "glass", "buried", "sanctum"];

export function isLevelId(value: string): value is LevelId {
  return value === "street" || value === "glass" || value === "buried" || value === "sanctum";
}
