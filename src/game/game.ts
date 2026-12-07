import { AudioBus } from "@/game/audio";
import { isLevelId, LEVELS, type Level, type LevelId, type Line } from "@/game/levels";

declare global {
  interface Window {
    __controlsTest?: {
      getX: () => number;
      getY: () => number;
      getFacing: () => number;
      getSpeed: () => number;
      getYaw: () => number;
      setKeys: (codes: string[]) => void;
    };
  }
}

export type Mode = "title" | "play" | "pause" | "settings" | "dialogue" | "defeat" | "chapter" | "confirm";

export type Settings = {
  music: number;
  sfx: number;
  reduced: boolean;
  assist: boolean;
  shake: boolean;
  touch: "auto" | "on" | "off";
  handed: "right" | "left";
  touchScale: number;
  touchOpacity: number;
};

export type Hud = {
  mode: Mode;
  hp: number;
  hpMax: number;
  resonance: number;
  objective: string;
  prompt: string | null;
  hint: string | null;
  toast: string | null;
  bossName: string | null;
  bossHp: number;
  bossMax: number;
  manifestReady: boolean;
  hasItem: boolean;
  lowHp: boolean;
  hasSave: boolean;
  chapterComplete: boolean;
  levelIndex: string;
  levelTitle: string;
  continueAt: string | null;
  pauseLine: string;
  wards: { index: string; title: string; state: "here" | "open" | "ahead" }[];
  card: { eyebrow: string; title: string; body: string; nextLabel: string | null } | null;
  assetsReady: boolean;
  dialogue: { speaker: string; text: string; index: number; total: number } | null;
  codex: { title: string; body: string }[];
  settings: Settings;
  confirm: string | null;
};

type FoeKind = "drone" | "enforcer" | "warden";
type Foe = {
  id: string;
  kind: FoeKind;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  hp: number;
  max: number;
  facing: number;
  state: string;
  timer: number;
  cd: number;
  hurt: number;
  alive: boolean;
  left: number;
  right: number;
  hit: boolean;
  pattern: number;
  floor: number;
  homeY: number;
  wakeX: number;
  boss: boolean;
  bossName: string;
  intro: Line[] | null;
};
type Shot = {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  friendly: boolean;
  life: number;
  dmg: number;
  hit: boolean;
};
type Mote = { a: number; r: number; s: number };
type Ghost = { x: number; y: number; life: number; frame: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; size: number };

const SAVE_KEY = "tenkoshi-rz-save-v1";
const SET_KEY = "tenkoshi-rz-settings-v1";
const VIEW_W = 800;
const VIEW_H = 450;
const PH = 118;
const PW = 36;
const SPEED = 250;
const ACCEL = 2400;
const FRICTION = 2800;
const AIR = 1500;

const SHEETS = [
  "idle",
  "run",
  "jump",
  "attack",
  "dodge",
  "guard",
  "hurt",
  "drone",
  "enforcer",
  "warden",
  "pulse",
  "slash",
  "impact",
  "tails",
  "echo",
] as const;

type SheetName = (typeof SHEETS)[number];

const CODEX: Record<string, { title: string; body: string }> = {
  stitch: {
    title: "A stitch",
    body: "Black thread in a rail. Himebiari's hand. He will not rename it into something safer.",
  },
  spar: {
    title: "Eight, and winning",
    body: "Tsuyumi was eight. He sparred her and lost. The city does not get to edit that.",
  },
  drawing: {
    title: "The line",
    body: "Mitensai draws until a thing has somewhere to stand. This fox stayed on the wall. Teach the line, not the lie.",
  },
  notice: {
    title: "Ward notice",
    body: "Remain visible. Remain grateful. The rest of the sentence was cut out and sold back as safety.",
  },
  slogan: {
    title: "The sanded sentence",
    body: "Remain visible. Remain grateful. The rest was ground off the glass and still sits in the room.",
  },
  nightkey: {
    title: "Night shift",
    body: "If the gallery is held, the cut under the third riser still opens. A person wrote it. Do not log this.",
  },
  ink: {
    title: "A practiced line",
    body: "Tsuyumi left ink where a work order should be. The city did not commission it. It is still holding.",
  },
  basin: {
    title: "Not a leash",
    body: "Samira chose him before the city had a name. He still decides what they walk toward.",
  },
  unsent: {
    title: "Unsent",
    body: "Himebiari gets the truth unsanded. The mark looked back. He does not know its name. He is still his.",
  },
};

const DEFAULT_SETTINGS: Settings = {
  music: 0.55,
  sfx: 0.7,
  reduced: false,
  assist: false,
  shake: true,
  touch: "auto",
  handed: "right",
  touchScale: 1,
  touchOpacity: 0.92,
};

type SaveData = {
  v: 2;
  level: LevelId;
  checkpoint: string;
  taken: string[];
  codex: string[];
  downed: string[];
  cleared: LevelId[];
  seen: LevelId[];
  slot: boolean;
};

function asIdList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}

function asLevelList(value: unknown): LevelId[] {
  return asIdList(value).filter(isLevelId);
}

function readSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (data.v === 2 && typeof data.level === "string" && isLevelId(data.level)) {
      const checkpoint = typeof data.checkpoint === "string" ? data.checkpoint : "spawn";
      return {
        v: 2,
        level: data.level,
        checkpoint,
        taken: asIdList(data.taken),
        codex: asIdList(data.codex),
        downed: asIdList(data.downed),
        cleared: asLevelList(data.cleared),
        seen: asLevelList(data.seen),
        slot: Boolean(data.slot),
      };
    }
    if (data.v === 1 && typeof data.checkpoint === "string" && Array.isArray(data.codex)) {
      const finished = Boolean(data.chapter);
      const taken = asIdList(data.taken).map((id) => (id.includes(":") ? id : `street:${id}`));
      return {
        v: 2,
        level: finished ? "glass" : "street",
        checkpoint: finished ? "spawn" : data.checkpoint,
        taken,
        codex: asIdList(data.codex),
        downed: data.wardenDown ? ["street:warden"] : [],
        cleared: finished ? ["street"] : [],
        seen: ["street"],
        slot: Boolean(data.slot),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function overlap(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

function approach(v: number, to: number, max: number) {
  if (v < to) return Math.min(to, v + max);
  return Math.max(to, v - max);
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(img);
    img.src = src;
  });
}

function readSettings(): Settings {
  try {
    const raw = localStorage.getItem(SET_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const data = JSON.parse(raw) as Partial<Settings>;
    return { ...DEFAULT_SETTINGS, ...data };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export type GameHandle = {
  api: GameApi;
  destroy: () => void;
};

export type GameApi = {
  start: () => void;
  continueGame: () => void;
  pause: () => void;
  resume: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  setMusic: (n: number) => void;
  setSfx: (n: number) => void;
  toggle: (key: "reduced" | "assist" | "shake") => void;
  setTouch: (mode: Settings["touch"]) => void;
  setHanded: (handed: Settings["handed"]) => void;
  setTouchScale: (n: number) => void;
  setTouchOpacity: (n: number) => void;
  advance: () => void;
  skip: () => void;
  advanceWard: () => void;
  respawn: () => void;
  title: () => void;
  askNew: () => void;
  askReset: () => void;
  confirmYes: () => void;
  confirmNo: () => void;
  touch: (action: string, down: boolean) => void;
};

const KEY_ACTIONS: Record<string, string> = {
  KeyA: "left",
  ArrowLeft: "left",
  KeyD: "right",
  ArrowRight: "right",
  Space: "jump",
  KeyW: "jump",
  KeyJ: "attack",
  KeyX: "attack",
  ShiftLeft: "dodge",
  ShiftRight: "dodge",
  KeyK: "dodge",
  KeyL: "guard",
  KeyC: "guard",
  KeyE: "pulse",
  KeyV: "pulse",
  KeyF: "interact",
  ArrowUp: "interact",
  KeyQ: "manifest",
  KeyR: "item",
  KeyS: "down",
  ArrowDown: "down",
};

export function createGame(canvas: HTMLCanvasElement, onHud: (hud: Hud) => void): GameHandle {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  const audio = new AudioBus();
  const settings = readSettings();
  const sheets: Partial<Record<SheetName, HTMLImageElement[]>> = {};
  let far: HTMLImageElement | null = null;
  let mid: HTMLImageElement | null = null;
  let plate: HTMLImageElement | null = null;
  let pattern: CanvasPattern | null = null;
  let assetsReady = false;

  const keys = new Set<string>();
  let injected: string[] | null = null;
  const touch: Record<string, boolean> = {};
  let mode: Mode = "title";
  let settingsReturn: Mode = "title";
  let confirmText = "";
  let confirmAction: (() => void) | null = null;
  let ward: Level = LEVELS.street;
  const pictures: Record<string, HTMLImageElement> = {};

  const player = {
    x: ward.spawns.spawn.x,
    y: ward.spawns.spawn.stand - PH,
    w: PW,
    h: PH,
    vx: 0,
    vy: 0,
    facing: 1,
    hp: 100,
    hpMax: 100,
    grounded: false,
    groundOne: false,
    coyote: 0,
    buffer: 0,
    air: 1,
    drop: 0,
    iframe: 0,
    attackT: 0,
    attackAge: 0,
    attackPhase: 0,
    queued: false,
    swingHit: false,
    dodgeT: 0,
    dodgeCd: 0,
    hurtT: 0,
    landT: 0,
    guard: false,
    resonance: 0,
    manifestT: 0,
    manifestHit: false,
    slot: false,
    dead: false,
    anim: 0,
  };

  let foes: Foe[] = [];
  let shots: Shot[] = [];
  let sparks: Spark[] = [];
  let ghosts: Ghost[] = [];
  const motes: Mote[] = Array.from({ length: 7 }, (_, i) => ({ a: i * 0.9, r: 18 + (i % 3) * 6, s: 1.2 + (i % 4) * 0.25 }));
  let echo: { x: number; y: number; life: number; frame: number } | null = null;
  let echoCd = 2.5;

  let checkpoint = "spawn";
  let taken = new Set<string>();
  let codex = new Set<string>();
  let downed = new Set<string>();
  let cleared = new Set<LevelId>();
  let seen = new Set<LevelId>();
  let camX = 0;
  let camY = 40;
  let shake = 0;
  let hitstop = 0;
  let toast = "";
  let toastT = 0;
  let hint = "";
  let hintT = 0;
  let objective = "Cross the lower street.";
  let prompt: string | null = null;
  let dialogue: Line[] = [];
  let dialogueI = 0;
  let afterDialogue: "play" | "chapter" = "play";
  let seenNote = false;
  let puddleStill = 0;
  let steamClock = 0;
  let hurtTick = 0;
  let acc = 0;
  let last = performance.now();
  let raf = 0;
  let prevJump = false;
  let running = true;

  const flag = (id: string) => `${ward.id}:${id}`;

  const spawnFor = (id: string) => {
    const spot = ward.spawns[id] ?? ward.spawns.spawn;
    return { x: spot.x, y: spot.stand - PH };
  };

  const persistSettings = () => {
    try {
      localStorage.setItem(SET_KEY, JSON.stringify(settings));
    } catch {
      /* save must not block play */
    }
  };

  const persist = () => {
    const data: SaveData = {
      v: 2,
      level: ward.id,
      checkpoint,
      taken: [...taken],
      codex: [...codex],
      downed: [...downed],
      cleared: [...cleared],
      seen: [...seen],
      slot: player.slot,
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
      /* ignore quota / private mode */
    }
  };

  const makeFoes = () =>
    ward.foes
      .filter((def) => !(def.boss && downed.has(flag(def.id))))
      .map((def) => ({
        id: def.id,
        kind: def.kind,
        x: def.x,
        y: def.y,
        w: def.w,
        h: def.h,
        vx: def.vx,
        hp: def.hp,
        max: def.hp,
        facing: def.facing,
        state: def.kind === "warden" ? "wait" : "patrol",
        timer: def.kind === "warden" ? 0.4 : 0,
        cd: def.kind === "drone" ? 0.4 : 0.3,
        hurt: 0,
        alive: true,
        left: def.left,
        right: def.right,
        hit: false,
        pattern: 0,
        floor: def.floor,
        homeY: def.homeY,
        wakeX: def.wakeX,
        boss: Boolean(def.boss),
        bossName: def.bossName ?? "Ward Warden",
        intro: def.intro ?? null,
      }));

  const say = (lines: Line[], then: "play" | "chapter" = "play") => {
    dialogue = lines;
    dialogueI = 0;
    afterDialogue = then;
    mode = "dialogue";
    publish();
  };

  const note = (text: string) => {
    toast = text;
    toastT = 3.4;
  };

  const addCodex = (id: string) => {
    if (codex.has(id)) return;
    codex.add(id);
    persist();
  };

  const gainResonance = (n: number) => {
    player.resonance = clamp(player.resonance + n, 0, 100);
  };

  const bump = (n: number) => {
    if (!settings.shake || settings.reduced) return;
    shake = Math.min(10, shake + n);
  };

  const stop = (ms: number) => {
    if (settings.reduced) return;
    hitstop = Math.max(hitstop, ms);
  };

  const burst = (x: number, y: number, color: string, n = 8) => {
    if (settings.reduced) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 30 + Math.random() * 140;
      sparks.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 20,
        life: 0.25 + Math.random() * 0.3,
        max: 0.5,
        color,
        size: 2 + Math.random() * 3,
      });
    }
  };

  const hurtPlayer = (dmg: number, fromX: number, blockedOk = true) => {
    if (player.dead || player.iframe > 0 || player.manifestT > 0) return;
    const guarding = player.guard && blockedOk && player.dodgeT <= 0;
    const scale = settings.assist ? 0.55 : 1;
    const dealt = Math.max(1, Math.round((guarding ? dmg * 0.22 : dmg) * scale));
    player.hp = Math.max(0, player.hp - dealt);
    player.iframe = guarding ? 0.35 : 0.7;
    if (!guarding) {
      player.hurtT = 0.28;
      player.attackT = 0;
      player.vx = Math.sign(player.x - fromX) * 180 || player.facing * -160;
      player.vy = -160;
      audio.hurt();
      bump(6);
    } else {
      audio.guard();
      gainResonance(12);
      bump(2);
    }
    stop(guarding ? 0.03 : 0.045);
    burst(player.x + player.w / 2, player.y + 40, guarding ? "#d4ff65" : "#e25b4a", guarding ? 5 : 8);
    if (player.hp <= 0) {
      player.dead = true;
      player.vy = -120;
      mode = "defeat";
    }
    publish();
  };

  const hurtFoe = (foe: Foe, dmg: number, fromFacing: number) => {
    if (!foe.alive || foe.hurt > 0.05 && foe.kind !== "warden") return;
    foe.hp -= dmg;
    foe.hurt = 0.18;
    foe.vx = fromFacing * 40;
    burst(foe.x + foe.w / 2, foe.y + foe.h * 0.4, "#d4ff65", 7);
    audio.hit();
    stop(0.03);
    bump(3);
    gainResonance(7);
    if (foe.hp <= 0) {
      foe.alive = false;
      foe.hp = 0;
      gainResonance(8);
      burst(foe.x + foe.w / 2, foe.y + foe.h / 2, "#dc46ed", 14);
      if (foe.boss) {
        downed.add(flag(foe.id));
        if (ward.bossNote) note(ward.bossNote);
        persist();
      }
    }
  };

  const placePlayer = (id: string, fullHeal: boolean) => {
    const p = spawnFor(id);
    player.x = p.x;
    player.y = p.y;
    player.vx = 0;
    player.vy = 0;
    player.dead = false;
    player.hurtT = 0;
    player.attackT = 0;
    player.dodgeT = 0;
    player.manifestT = 0;
    player.iframe = 0.6;
    if (fullHeal) player.hp = player.hpMax;
    camX = clamp(player.x - VIEW_W * 0.35, 0, Math.max(0, ward.w - VIEW_W));
    camY = clamp(player.y - VIEW_H * 0.55, 0, Math.max(0, ward.h - VIEW_H));
  };

  const resetThreats = () => {
    foes = makeFoes();
    shots = [];
  };

  const applySave = (data: SaveData) => {
    ward = LEVELS[data.level];
    checkpoint = ward.spawns[data.checkpoint] ? data.checkpoint : "spawn";
    taken = new Set(data.taken);
    codex = new Set(data.codex);
    downed = new Set(data.downed);
    cleared = new Set(data.cleared);
    seen = new Set(data.seen);
    player.slot = data.slot;
    player.resonance = downed.size > 0 ? 36 : 12;
  };

  const fresh = () => {
    ward = LEVELS.street;
    checkpoint = "spawn";
    taken = new Set();
    codex = new Set();
    downed = new Set();
    cleared = new Set();
    seen = new Set();
    player.slot = false;
    player.hp = player.hpMax;
    player.resonance = 0;
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch {
      /* ignore */
    }
  };

  const applyVisuals = () => {
    const nextFar = pictures[ward.far];
    const nextMid = pictures[ward.mid];
    const nextPlate = pictures[ward.plate];
    if (nextFar?.complete && nextFar.naturalWidth) far = nextFar;
    mid = ward.mid !== ward.far && nextMid?.complete && nextMid.naturalWidth ? nextMid : null;
    if (nextPlate?.complete && nextPlate.naturalWidth) plate = nextPlate;
    pattern = null;
  };

  const gateOpen = () => {
    if (ward.bypass && taken.has(flag(ward.bypass))) return true;
    return ward.gate.every((id) => downed.has(flag(id)) || !foes.some((foe) => foe.id === id && foe.alive));
  };

  const beginPlay = (fromSave: boolean) => {
    audio.unlock();
    audio.setVolumes(settings.music, settings.sfx);
    if (fromSave) {
      const data = readSave();
      if (!data) {
        note("No intact record. The street starts over.");
        fresh();
      } else applySave(data);
    } else fresh();
    applyVisuals();
    placePlayer(checkpoint, true);
    resetThreats();
    seenNote = false;
    puddleStill = 0;
    if (fromSave && cleared.has(ward.id) && ward.next) {
      mode = "chapter";
    } else if (!seen.has(ward.id)) {
      seen.add(ward.id);
      persist();
      mode = "play";
      say(ward.opening);
    } else {
      mode = "play";
    }
    publish();
  };

  const enterWard = (id: LevelId) => {
    ward = LEVELS[id];
    checkpoint = "spawn";
    applyVisuals();
    placePlayer("spawn", true);
    resetThreats();
    seenNote = false;
    puddleStill = 0;
    mode = "play";
    if (!seen.has(id)) {
      seen.add(id);
      persist();
      say(ward.opening);
      return;
    }
    persist();
    publish();
  };

  const actionDown = (action: string) => {
    if (touch[action]) return true;
    const source = injected ?? [...keys];
    return source.some((code) => KEY_ACTIONS[code] === action);
  };

  const publish = () => {
    const boss = foes.find((f) => f.boss && f.alive && (f.kind !== "warden" || f.state !== "wait") && player.x > f.wakeX - 120);
    const lines = dialogue.length
      ? { speaker: dialogue[dialogueI]?.speaker ?? "", text: dialogue[dialogueI]?.text ?? "", index: dialogueI + 1, total: dialogue.length }
      : null;
    const saved = mode === "title" || mode === "settings" ? readSave() : null;
    const shown = saved ? LEVELS[saved.level] : ward;
    const reached = new Set<LevelId>(saved ? saved.cleared : [...cleared]);
    if (saved) reached.add(saved.level);
    else reached.add(ward.id);
    const cardLevel = ward;
    onHud({
      mode,
      hp: player.hp,
      hpMax: player.hpMax,
      resonance: player.resonance,
      objective,
      prompt: mode === "play" ? prompt : null,
      hint: hintT > 0 ? hint : null,
      toast: toastT > 0 ? toast : null,
      bossName: boss ? boss.bossName : null,
      bossHp: boss?.hp ?? 0,
      bossMax: boss?.max ?? 1,
      manifestReady: player.resonance >= 100 && player.manifestT <= 0,
      hasItem: player.slot,
      lowHp: player.hp > 0 && player.hp <= 30,
      hasSave: readSave() !== null,
      chapterComplete: cleared.size > 0 || Boolean(saved && saved.cleared.length > 0),
      levelIndex: shown.index,
      levelTitle: shown.title,
      continueAt: saved ? `${LEVELS[saved.level].index} · ${LEVELS[saved.level].title}` : null,
      pauseLine: shown.pause,
      wards: (["street", "glass", "buried", "sanctum"] as LevelId[]).map((id) => ({
        index: LEVELS[id].index,
        title: LEVELS[id].title,
        state: !reached.has(id) ? "ahead" : (saved ? saved.level : ward.id) === id ? "here" : "open",
      })),
      card:
        mode === "chapter"
          ? {
              eyebrow: cardLevel.cardEyebrow,
              title: cardLevel.title,
              body: cardLevel.cardBody,
              nextLabel: cardLevel.nextLabel,
            }
          : null,
      assetsReady,
      dialogue: mode === "dialogue" ? lines : null,
      codex: [...codex].map((id) => CODEX[id]).filter(Boolean),
      settings: { ...settings },
      confirm: mode === "confirm" ? confirmText : null,
    });
  };

  const resolveY = (body: { x: number; y: number; w: number; h: number; vy: number }, prevBottom: number) => {
    let grounded = false;
    let groundOne = false;
    for (const s of ward.solids) {
      if (!overlap(body, s)) continue;
      if (s.oneWay) {
        if (player.drop > 0) continue;
        if (body.vy >= 0 && prevBottom <= s.y + 1.5) {
          body.y = s.y - body.h;
          body.vy = 0;
          grounded = true;
          groundOne = true;
        }
      } else if (body.vy > 0) {
        body.y = s.y - body.h;
        body.vy = 0;
        grounded = true;
      } else if (body.vy < 0) {
        body.y = s.y + s.h;
        body.vy = 0;
      } else if (body.y + body.h / 2 < s.y + s.h / 2) {
        body.y = s.y - body.h;
        grounded = true;
      }
    }
    return { grounded, groundOne };
  };

  const moveActor = (body: { x: number; y: number; w: number; h: number; vx: number; vy: number }, dt: number, doY: boolean) => {
    const xSteps = Math.max(1, Math.ceil(Math.abs(body.vx * dt) / 6));
    const sx = (body.vx * dt) / xSteps;
    for (let i = 0; i < xSteps; i++) {
      body.x += sx;
      for (const s of ward.solids) {
        if (s.oneWay || !overlap(body, s)) continue;
        if (sx > 0) body.x = s.x - body.w;
        else if (sx < 0) body.x = s.x + s.w;
        body.vx = 0;
        break;
      }
    }
    body.x = clamp(body.x, 0, ward.w - body.w);
    if (!doY) return { grounded: false, groundOne: false };
    const ySteps = Math.max(1, Math.ceil(Math.abs(body.vy * dt) / 6));
    const sy = (body.vy * dt) / ySteps;
    let grounded = false;
    let groundOne = false;
    for (let i = 0; i < ySteps; i++) {
      const prevBottom = body.y + body.h;
      body.y += sy;
      const hit = resolveY(body, prevBottom);
      grounded = grounded || hit.grounded;
      groundOne = groundOne || hit.groundOne;
      if (hit.grounded && sy > 0) break;
    }
    return { grounded, groundOne };
  };

  const updatePlayer = (dt: number) => {
    const left = actionDown("left");
    const right = actionDown("right");
    const jumpHeld = actionDown("jump");
    const jumpPressed = jumpHeld && !prevJump;
    const jumpReleased = !jumpHeld && prevJump;
    prevJump = jumpHeld;
    const attackPressed = edgePress.attack;
    const dodgePressed = edgePress.dodge;
    const pulsePressed = edgePress.pulse;
    const manifestPressed = edgePress.manifest;
    const itemPressed = edgePress.item;
    const down = actionDown("down");
    player.guard = actionDown("guard") && player.dodgeT <= 0 && player.hurtT <= 0 && player.attackT <= 0 && !player.dead && player.manifestT <= 0;

    if (player.dead) {
      player.vy = Math.min(860, player.vy + 2200 * dt);
      player.y += player.vy * dt;
      return;
    }

    let wish = 0;
    if (left) wish -= 1;
    if (right) wish += 1;
    if (wish !== 0 && player.dodgeT <= 0 && player.hurtT <= 0) player.facing = wish > 0 ? 1 : -1;

    const grav = Math.abs(player.vy) < 80 && player.vy < 0 ? 980 : player.vy < 0 ? 1680 : 2500;
    player.vy = Math.min(860, player.vy + grav * dt);
    if (jumpReleased && player.vy < 0) player.vy *= 0.64;

    if (player.dodgeT > 0) {
      player.dodgeT -= dt;
      player.vx = player.facing * 420;
      player.vy *= 0.92;
      if (!settings.reduced) ghosts.push({ x: player.x, y: player.y, life: 0.18, frame: 0 });
    } else if (player.hurtT > 0) {
      player.hurtT -= dt;
      player.vx = approach(player.vx, 0, 400 * dt);
    } else if (player.manifestT > 0) {
      player.vx = approach(player.vx, wish * 80, 800 * dt);
    } else {
      const speed = SPEED * (player.guard ? 0.46 : 1) * (settings.assist ? 1.04 : 1);
      const accel = (player.grounded ? ACCEL : AIR) * (player.attackT > 0 ? 0.4 : 1);
      player.vx = wish !== 0 ? approach(player.vx, wish * speed, accel * dt) : approach(player.vx, 0, (player.grounded ? FRICTION : 900) * dt);
    }

    if (jumpPressed) player.buffer = 0.13;
    player.buffer = Math.max(0, player.buffer - dt);
    player.coyote = player.grounded ? 0.11 : Math.max(0, player.coyote - dt);
    if (player.grounded) player.air = 1;
    player.drop = Math.max(0, player.drop - dt);
    player.dodgeCd = Math.max(0, player.dodgeCd - dt);
    player.iframe = Math.max(0, player.iframe - dt);

    if (player.buffer > 0 && player.dodgeT <= 0 && player.hurtT <= 0 && player.manifestT <= 0) {
      const jumpV = settings.assist ? -690 : -648;
      const djump = settings.assist ? -620 : -575;
      if (down && player.grounded && player.groundOne) {
        player.drop = 0.22;
        player.grounded = false;
        player.buffer = 0;
        player.vy = 40;
      } else if (player.grounded || player.coyote > 0) {
        player.vy = jumpV;
        player.grounded = false;
        player.coyote = 0;
        player.buffer = 0;
        player.landT = 0;
      } else if (player.air > 0) {
        player.vy = djump;
        player.air -= 1;
        player.buffer = 0;
        burst(player.x + player.w / 2, player.y + player.h, "#b6ff00", 5);
      }
    }

    if (dodgePressed && player.dodgeCd <= 0 && player.hurtT <= 0 && player.manifestT <= 0) {
      player.dodgeT = 0.26;
      player.dodgeCd = 0.58;
      player.iframe = Math.max(player.iframe, 0.2);
      player.attackT = 0;
      player.guard = false;
      audio.dodge();
    }

    if (attackPressed && player.attackT <= 0 && player.dodgeT <= 0 && player.hurtT <= 0 && !player.guard && player.manifestT <= 0) {
      player.attackT = 0.36;
      player.attackAge = 0;
      player.attackPhase = 0;
      player.queued = false;
      player.swingHit = false;
      audio.attack();
    } else if (attackPressed && player.attackT > 0 && player.attackPhase === 0 && player.attackAge > 0.16) {
      player.queued = true;
    }

    if (player.attackT > 0) {
      player.attackT -= dt;
      player.attackAge += dt;
      const active = player.attackAge > 0.08 && player.attackAge < 0.2;
      if (active && !player.swingHit) {
        const box = {
          x: player.facing > 0 ? player.x + player.w - 8 : player.x - 46,
          y: player.y + 36,
          w: 52,
          h: 42,
        };
        for (const foe of foes) {
          if (!foe.alive) continue;
          if (overlap(box, foe)) {
            player.swingHit = true;
            hurtFoe(foe, player.attackPhase === 0 ? 20 : 28, player.facing);
          }
        }
      }
      if (player.attackT <= 0 && player.queued) {
        player.attackT = 0.34;
        player.attackAge = 0;
        player.attackPhase = 1;
        player.queued = false;
        player.swingHit = false;
        audio.attack();
      }
    }

    if (pulsePressed && player.dodgeT <= 0 && player.hurtT <= 0 && pulseCd <= 0 && player.manifestT <= 0) {
      pulseCd = 0.48;
      shots.push({
        x: player.facing > 0 ? player.x + player.w : player.x - 18,
        y: player.y + 48,
        w: 22,
        h: 12,
        vx: player.facing * 460,
        friendly: true,
        life: 0.75,
        dmg: 16,
        hit: false,
      });
      audio.pulse();
      burst(player.x + player.w / 2 + player.facing * 20, player.y + 52, "#b6ff00", 4);
    }

    if (manifestPressed && player.resonance >= 100 && player.manifestT <= 0 && player.hurtT <= 0) {
      player.manifestT = 0.02;
      player.manifestHit = false;
      player.resonance = 0;
      player.iframe = Math.max(player.iframe, 0.5);
      audio.manifest();
      bump(5);
    }
    if (player.manifestT > 0) {
      player.manifestT += dt;
      if (!player.manifestHit && player.manifestT > 0.22) {
        player.manifestHit = true;
        const area = { x: player.x - 90, y: player.y - 20, w: player.w + 180, h: player.h + 30 };
        for (const foe of foes) {
          if (foe.alive && overlap(area, foe)) hurtFoe(foe, 46, player.facing);
        }
        player.resonance = 0;
      }
      if (player.manifestT > 0.85) player.manifestT = 0;
    }

    if (itemPressed && player.slot && player.hp < player.hpMax) {
      player.slot = false;
      player.hp = Math.min(player.hpMax, player.hp + 36);
      audio.chime();
      note("Patch holds. Breathing steadies.");
      persist();
    }

    const wasGround = player.grounded;
    const moved = moveActor(player, dt, true);
    if (moved.grounded && !wasGround && player.vy === 0) player.landT = 0.12;
    player.grounded = moved.grounded;
    player.groundOne = moved.groundOne;
    player.landT = Math.max(0, player.landT - dt);

    if (ward.puddle && Math.abs(player.vx) < 30 && Math.abs(player.x - ward.puddle.x) < 90) puddleStill += dt;
    else puddleStill = 0;

    if (player.y > ward.deathY) {
      player.hp = 0;
      player.dead = true;
      mode = "defeat";
      publish();
    }
  };

  let pulseCd = 0;

  const edgePress = {
    attack: false,
    dodge: false,
    pulse: false,
    manifest: false,
    item: false,
    interact: false,
  };
  const prevEdge = { ...edgePress };

  const updateFoes = (dt: number) => {
    const tell = settings.assist ? 1.4 : 1;
    for (const foe of foes) {
      if (!foe.alive) continue;
      foe.hurt = Math.max(0, foe.hurt - dt);
      foe.cd = Math.max(0, foe.cd - dt);
      const dx = player.x + player.w / 2 - (foe.x + foe.w / 2);
      const dy = player.y + player.h / 2 - (foe.y + foe.h / 2);
      if (foe.kind === "drone") {
        const baseY = foe.homeY + Math.sin(performance.now() / 420 + foe.x) * 16;
        if (foe.state === "patrol") {
          foe.facing = foe.vx >= 0 ? 1 : -1;
          foe.x += foe.vx * dt;
          if (foe.x < foe.left || foe.x > foe.right) foe.vx *= -1;
          foe.y = baseY;
          if (foe.cd <= 0 && Math.abs(dx) < 250 && Math.abs(dy) < 160 && !player.dead) {
            foe.state = "tell";
            foe.timer = 0.62 * tell;
            foe.facing = dx >= 0 ? 1 : -1;
            foe.hit = false;
          }
        } else if (foe.state === "tell") {
          foe.timer -= dt;
          foe.y = baseY;
          if (foe.timer <= 0) {
            foe.state = "dash";
            foe.timer = 0.34;
            foe.vx = foe.facing * 300;
          }
        } else if (foe.state === "dash") {
          foe.timer -= dt;
          foe.x += foe.vx * dt;
          if (!foe.hit && overlap(foe, player)) {
            foe.hit = true;
            hurtPlayer(14, foe.x);
          }
          if (foe.timer <= 0) {
            foe.state = "recover";
            foe.timer = 0.4;
            foe.vx = 70 * foe.facing;
          }
        } else {
          foe.timer -= dt;
          foe.x += foe.vx * 0.4 * dt;
          if (foe.timer <= 0) {
            foe.state = "patrol";
            foe.cd = 1.1;
            foe.vx = 80 * (dx >= 0 ? 1 : -1);
          }
        }
      } else if (foe.kind === "enforcer") {
        foe.y = foe.floor - foe.h;
        if (foe.state === "patrol") {
          foe.facing = foe.vx >= 0 ? 1 : -1;
          foe.x += foe.vx * dt;
          if (foe.x < foe.left || foe.x > foe.right) foe.vx *= -1;
          if (foe.cd <= 0 && Math.abs(dx) < 168 && Math.abs(dy) < 90 && !player.dead) {
            foe.state = "tell";
            foe.timer = 0.5 * tell;
            foe.facing = dx >= 0 ? 1 : -1;
            foe.vx = 0;
            foe.hit = false;
          }
        } else if (foe.state === "tell") {
          foe.timer -= dt;
          if (foe.timer <= 0) {
            foe.state = "strike";
            foe.timer = 0.18;
          }
        } else if (foe.state === "strike") {
          foe.timer -= dt;
          foe.x += foe.facing * 90 * dt;
          const box = {
            x: foe.facing > 0 ? foe.x + foe.w - 6 : foe.x - 36,
            y: foe.y + 20,
            w: 44,
            h: 48,
          };
          if (!foe.hit && overlap(box, player)) {
            foe.hit = true;
            hurtPlayer(16, foe.x);
          }
          if (foe.timer <= 0) {
            foe.state = "recover";
            foe.timer = 0.42;
          }
        } else {
          foe.timer -= dt;
          if (foe.timer <= 0) {
            foe.state = "patrol";
            foe.cd = 0.85;
            foe.vx = 55 * (player.x > foe.x ? 1 : -1);
          }
        }
      } else {
        foe.y = foe.floor - foe.h;
        foe.facing = player.x + player.w / 2 >= foe.x ? 1 : -1;
        const pace = foe.hp < foe.max * 0.5 ? 0.78 : 1;
        if (foe.state === "wait") {
          if (player.x > foe.wakeX && !player.dead) {
            foe.state = "intro";
            if (foe.intro) say(foe.intro);
          }
        } else if (foe.state === "intro") {
          foe.state = "idle";
          foe.timer = 0.45;
        } else if (foe.state === "idle") {
          foe.timer -= dt;
          if (foe.timer <= 0 && mode === "play") {
            foe.pattern = (foe.pattern + 1) % 2;
            foe.hit = false;
            if (foe.pattern === 0) {
              foe.state = "slamTell";
              foe.timer = 0.78 * tell * pace;
            } else {
              foe.state = "beamTell";
              foe.timer = 0.62 * tell * pace;
            }
          }
        } else if (foe.state === "slamTell") {
          foe.timer -= dt;
          if (foe.timer <= 0) {
            foe.state = "slam";
            foe.timer = 0.2;
          }
        } else if (foe.state === "slam") {
          foe.timer -= dt;
          const zone = {
            x: foe.facing > 0 ? foe.x + foe.w * 0.3 : foe.x - 130,
            y: foe.floor - 30,
            w: 168,
            h: 36,
          };
          if (!foe.hit && overlap(zone, player) && player.y + player.h > foe.floor - 26) {
            foe.hit = true;
            hurtPlayer(18, foe.x, true);
          }
          if (foe.timer <= 0) {
            foe.state = "idle";
            foe.timer = 0.55 * pace;
          }
        } else if (foe.state === "beamTell") {
          foe.timer -= dt;
          if (foe.timer <= 0) {
            shots.push({
              x: foe.facing > 0 ? foe.x + foe.w : foe.x - 16,
              y: foe.y + 48,
              w: 18,
              h: 10,
              vx: foe.facing * 340,
              friendly: false,
              life: 1.3,
              dmg: 15,
              hit: false,
            });
            foe.state = "idle";
            foe.timer = 0.62 * pace;
          }
        }
        foe.x = clamp(foe.x, foe.left, foe.right);
      }
    }
  };

  const updateShots = (dt: number) => {
    pulseCd = Math.max(0, pulseCd - dt);
    shots = shots.filter((shot) => {
      shot.life -= dt;
      shot.x += shot.vx * dt;
      if (shot.life <= 0) return false;
      for (const s of ward.solids) {
        if (!s.oneWay && overlap(shot, s)) return false;
      }
      if (shot.friendly) {
        for (const foe of foes) {
          if (!foe.alive || !overlap(shot, foe)) continue;
          hurtFoe(foe, shot.dmg, Math.sign(shot.vx) || 1);
          burst(shot.x, shot.y, "#d4ff65", 6);
          return false;
        }
      } else if (!shot.hit && overlap(shot, player)) {
        shot.hit = true;
        hurtPlayer(shot.dmg, shot.x, true);
        return false;
      }
      return shot.x > -40 && shot.x < ward.w + 40;
    });
  };

  const updateSteam = (dt: number) => {
    hurtTick = Math.max(0, hurtTick - dt);
    if (ward.hazards.length === 0) return;
    steamClock += dt;
    for (const steam of ward.hazards) {
      const cycle = steamClock % steam.period;
      const warnAt = steam.period - steam.on - steam.warn;
      const on = cycle > steam.period - steam.on;
      const warning = cycle > warnAt && !on;
      if (warning && !settings.reduced && Math.random() < 0.4) {
        sparks.push({
          x: steam.x + Math.random() * steam.w,
          y: steam.y + steam.h,
          vx: (Math.random() - 0.5) * 20,
          vy: -40 - Math.random() * 30,
          life: 0.35,
          max: 0.35,
          color: "#d5a05b",
          size: 3,
        });
      }
      if (on && !player.dead) {
        const zone = { x: steam.x, y: steam.y, w: steam.w, h: steam.h + 8 };
        if (overlap(player, zone) && player.y + player.h > steam.y + 6 && hurtTick <= 0) {
          hurtTick = 0.45;
          hurtPlayer(steam.dmg, steam.x + steam.w / 2, true);
        }
        if (!settings.reduced) {
          sparks.push({
            x: steam.x + Math.random() * steam.w,
            y: steam.y + 8,
            vx: (Math.random() - 0.5) * 16,
            vy: -70,
            life: 0.45,
            max: 0.45,
            color: "#e7efe4",
            size: 4,
          });
        }
      }
    }
  };

  const updateZones = () => {
    prompt = null;
    const open = gateOpen();
    if (cleared.has(ward.id)) objective = ward.done;
    else if (!open && player.x >= ward.gateX) objective = ward.held;
    else objective = ward.bands.find((band) => player.x < band.x)?.text ?? ward.done;

    for (const zone of ward.zones) {
      if (!overlap(player, zone)) continue;
      const key = flag(zone.id);
      if (zone.kind === "hint" && !taken.has(key)) {
        taken.add(key);
        hint = ward.hints[zone.id] ?? "Keep moving.";
        hintT = 4.2;
      } else if (zone.kind === "checkpoint" && checkpoint !== zone.id) {
        checkpoint = zone.id;
        player.hp = player.hpMax;
        placePlayer(zone.id, true);
        audio.chime();
        note(ward.checkpointNote);
        const codexId = ward.checkpointCodex[zone.id];
        if (codexId) addCodex(codexId);
        persist();
        publish();
      } else if (zone.kind === "talk" && !taken.has(key)) {
        const talk = ward.talks[zone.id];
        prompt = talk?.prompt ?? "F  ·  look";
        if (edgePress.interact && talk) {
          taken.add(key);
          prompt = null;
          if (talk.codex) addCodex(talk.codex);
          say(talk.lines);
        }
      } else if (zone.kind === "item" && !taken.has(key)) {
        if (!player.slot) {
          taken.add(key);
          player.slot = true;
          audio.chime();
          note("A field patch. R when the breath goes thin.");
          persist();
        } else prompt = "Hands full — use the patch first";
      } else if (zone.kind === "exit") {
        if (!open) {
          if (!seenNote) {
            seenNote = true;
            note(ward.held || "Not yet.");
          }
        } else if (!cleared.has(ward.id)) {
          cleared.add(ward.id);
          if (ward.id === "street") addCodex("notice");
          persist();
          const lines = ward.exitLinesBypass && ward.bypass && taken.has(flag(ward.bypass)) ? ward.exitLinesBypass : ward.exitLines;
          say(lines, "chapter");
        }
      }
    }

    for (const beat of ward.toasts) {
      const key = flag(beat.id);
      if (player.x > beat.x && !taken.has(key)) {
        taken.add(key);
        if (beat.codex) addCodex(beat.codex);
        note(beat.text);
      }
    }
  };

  const sim = (dt: number) => {
    if (mode !== "play") return;
    const nowEdges = {
      attack: actionDown("attack"),
      dodge: actionDown("dodge"),
      pulse: actionDown("pulse"),
      manifest: actionDown("manifest"),
      item: actionDown("item"),
      interact: actionDown("interact"),
    };
    edgePress.attack = nowEdges.attack && !prevEdge.attack;
    edgePress.dodge = nowEdges.dodge && !prevEdge.dodge;
    edgePress.pulse = nowEdges.pulse && !prevEdge.pulse;
    edgePress.manifest = nowEdges.manifest && !prevEdge.manifest;
    edgePress.item = nowEdges.item && !prevEdge.item;
    edgePress.interact = nowEdges.interact && !prevEdge.interact;
    prevEdge.attack = nowEdges.attack;
    prevEdge.dodge = nowEdges.dodge;
    prevEdge.pulse = nowEdges.pulse;
    prevEdge.manifest = nowEdges.manifest;
    prevEdge.item = nowEdges.item;
    prevEdge.interact = nowEdges.interact;

    updatePlayer(dt);
    if (mode !== "play") return;
    updateFoes(dt);
    updateShots(dt);
    updateSteam(dt);
    updateZones();
    hintT = Math.max(0, hintT - dt);
    toastT = Math.max(0, toastT - dt);
    echoCd -= dt;
    if (echoCd <= 0 && player.manifestT <= 0) {
      echoCd = 7.5;
      echo = { x: player.x - player.facing * 36, y: player.y + 20, life: 1.15, frame: 0 };
    }
    if (echo) {
      echo.life -= dt;
      echo.frame += dt * 8;
      echo.x -= player.facing * 18 * dt;
      if (echo.life <= 0) echo = null;
    }
    for (const mote of motes) mote.a += dt * mote.s;
    ghosts = ghosts.filter((g) => {
      g.life -= dt;
      return g.life > 0;
    });
    sparks = sparks.filter((s) => {
      s.life -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      return s.life > 0;
    });
    if (sparks.length > 80) sparks.splice(0, sparks.length - 80);
  };

  const drawImageCover = (img: HTMLImageElement, parallax: number, yShift: number, alpha: number) => {
    if (!img.complete || img.naturalWidth === 0) return;
    const scale = VIEW_H / img.naturalHeight;
    const w = img.naturalWidth * scale;
    const shift = ((camX * parallax) % w) + w;
    ctx.save();
    ctx.globalAlpha = alpha;
    for (let x = -shift; x < VIEW_W + w; x += w) ctx.drawImage(img, x, yShift, w, VIEW_H);
    ctx.restore();
  };

  const drawSprite = (name: SheetName, frame: number, feetX: number, feetY: number, cell: number, facing: number) => {
    const frames = sheets[name];
    const img = frames?.[Math.abs(frame) % (frames.length || 1)];
    if (!img || !img.complete || !img.naturalWidth) return false;
    const inset = cell * 0.075;
    ctx.save();
    ctx.translate(feetX - camX, feetY - camY);
    ctx.scale(facing || 1, 1);
    ctx.drawImage(img, -cell / 2, -cell + inset, cell, cell);
    ctx.restore();
    return true;
  };

  const playerFrame = () => {
    player.anim += 1;
    if (player.dead || player.hurtT > 0) return { name: "hurt" as const, frame: player.hurtT > 0.14 ? 0 : 2 };
    if (player.manifestT > 0) return { name: "guard" as const, frame: 2 };
    if (player.dodgeT > 0) return { name: "dodge" as const, frame: Math.min(3, Math.floor((0.26 - player.dodgeT) / 0.26 * 4)) };
    if (player.guard) return { name: "guard" as const, frame: 2 };
    if (player.attackT > 0) return { name: "attack" as const, frame: Math.min(3, Math.floor(player.attackAge / 0.09)) };
    if (!player.grounded) {
      if (player.vy < -80) return { name: "jump" as const, frame: 0 };
      if (player.vy < 80) return { name: "jump" as const, frame: 1 };
      return { name: "jump" as const, frame: 2 };
    }
    if (player.landT > 0) return { name: "jump" as const, frame: 3 };
    if (Math.abs(player.vx) > 30) return { name: "run" as const, frame: Math.floor(player.anim / 7) % 4 };
    return { name: "idle" as const, frame: Math.floor(player.anim / 10) % 4 };
  };

  const render = (dt: number) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const bw = Math.max(2, Math.floor(rect.width * dpr));
    const bh = Math.max(2, Math.floor(rect.height * dpr));
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
      pattern = null;
    }
    const scale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
    const ox = (canvas.width - VIEW_W * scale) / 2;
    const oy = (canvas.height - VIEW_H * scale) / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#070b0e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale, ox, oy);

    const look = player.facing * 78;
    const targetX = clamp(player.x + player.w / 2 - VIEW_W / 2 + look, 0, ward.w - VIEW_W);
    const targetY = clamp(player.y + player.h * 0.4 - VIEW_H * 0.58, 0, Math.max(0, ward.h - VIEW_H));
    const follow = 1 - Math.exp(-4 * dt);
    camX += (targetX - camX) * follow;
    camY += (targetY - camY) * follow;
    if (shake > 0) {
      shake = Math.max(0, shake - dt * 18);
    }
    const sx = settings.reduced ? 0 : (Math.random() - 0.5) * shake;
    const sy = settings.reduced ? 0 : (Math.random() - 0.5) * shake;
    ctx.translate(sx, sy);

    if (plate && plate.complete && plate.naturalWidth && !pattern) pattern = ctx.createPattern(plate, "repeat");

    ctx.fillStyle = ward.sky;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    if (far) drawImageCover(far, 0.18, 0, 1);
    if (mid) drawImageCover(mid, 0.42, 18, 0.55);
    ctx.fillStyle = ward.wash;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const worldX = (x: number) => x - camX;
    const worldY = (y: number) => y - camY;

    for (const s of ward.solids) {
      ctx.fillStyle = "rgba(10, 12, 14, 0.82)";
      ctx.fillRect(worldX(s.x), worldY(s.y), s.w, Math.min(s.h, 28));
      if (pattern) {
        ctx.save();
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = pattern;
        ctx.fillRect(worldX(s.x), worldY(s.y), s.w, Math.min(s.h, 22));
        ctx.restore();
      }
      ctx.fillStyle = s.oneWay ? ward.oneWay : ward.lip;
      ctx.fillRect(worldX(s.x), worldY(s.y), s.w, 4);
      if (s.oneWay) {
        ctx.fillStyle = "rgba(213, 160, 91, 0.35)";
        for (let x = s.x; x < s.x + s.w; x += 14) ctx.fillRect(worldX(x), worldY(s.y + 6), 7, 2);
      }
    }

    if (ward.puddle) {
      ctx.save();
      ctx.translate(worldX(ward.puddle.x), worldY(ward.puddle.y));
      ctx.scale(1, 0.28);
      ctx.fillStyle = "rgba(12, 24, 28, 0.85)";
      ctx.beginPath();
      ctx.ellipse(0, 0, 54, 54, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = puddleStill > 1.1 ? "rgba(220, 70, 237, 0.35)" : "rgba(182, 255, 0, 0.18)";
      ctx.beginPath();
      ctx.ellipse(-8, -6, 16, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (puddleStill > 1.1 && ward.puddle.text) {
        ctx.fillStyle = "rgba(231, 239, 228, 0.85)";
        ctx.font = "600 16px Rajdhani, sans-serif";
        ctx.fillText(ward.puddle.text, worldX(ward.puddle.x - 62), worldY(ward.puddle.y - 76));
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = "#d4ff65";
        ctx.fillRect(worldX(ward.puddle.x - 20), worldY(ward.puddle.y - 94), 10, 70);
        ctx.globalAlpha = 1;
      }
    }

    for (const steam of ward.hazards) {
      const cycle = steamClock % steam.period;
      const steaming = cycle > steam.period - steam.on;
      const warning = cycle > steam.period - steam.on - steam.warn;
      ctx.fillStyle = warning ? "#d5a05b" : "#3a4248";
      ctx.fillRect(worldX(steam.x), worldY(steam.y + steam.h - 8), steam.w, 8);
      if (steaming) {
        ctx.fillStyle = "rgba(231, 239, 228, 0.35)";
        ctx.fillRect(worldX(steam.x + 8), worldY(steam.y), steam.w - 16, steam.h);
      } else if (warning) {
        ctx.fillStyle = "rgba(213, 160, 91, 0.45)";
        ctx.fillRect(worldX(steam.x + 10), worldY(steam.y + 10), steam.w - 20, 8);
      }
    }

    for (const mark of ward.marks) {
      ctx.fillStyle = "#2c3338";
      ctx.fillRect(worldX(mark.x), worldY(mark.stand - 54), 8, 54);
      ctx.fillStyle = checkpoint === mark.id ? "#b6ff00" : "#31403a";
      ctx.beginPath();
      ctx.arc(worldX(mark.x + 4), worldY(mark.stand - 58), 6, 0, Math.PI * 2);
      ctx.fill();
    }
    if (ward.sigil) {
      ctx.save();
      ctx.translate(worldX(ward.sigil.x), worldY(ward.sigil.stand - 78));
      ctx.strokeStyle = gateOpen() ? "#b6ff00" : "#31403a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0.4, Math.PI * 1.7);
      ctx.stroke();
      ctx.strokeStyle = "#dc46ed";
      ctx.beginPath();
      ctx.moveTo(-6, 8);
      ctx.lineTo(0, -10);
      ctx.lineTo(7, 6);
      ctx.stroke();
      ctx.restore();
    }

    for (const foe of foes) {
      if (!foe.alive) continue;
      if (foe.kind === "drone" && (foe.state === "tell" || foe.state === "dash")) {
        ctx.save();
        ctx.globalAlpha = foe.state === "dash" ? 0.35 : 0.7;
        ctx.fillStyle = "#d5a05b";
        ctx.beginPath();
        ctx.moveTo(worldX(foe.x + foe.w / 2), worldY(foe.y + foe.h / 2));
        const reach = foe.state === "dash" ? 70 : 150;
        ctx.lineTo(worldX(foe.x + foe.w / 2 + foe.facing * reach), worldY(foe.y + foe.h / 2 - 28));
        ctx.lineTo(worldX(foe.x + foe.w / 2 + foe.facing * reach), worldY(foe.y + foe.h / 2 + 36));
        ctx.fill();
        ctx.restore();
      }
      if (foe.kind === "enforcer" && foe.state === "tell") {
        ctx.fillStyle = "rgba(213, 160, 91, 0.85)";
        ctx.fillRect(worldX(foe.facing > 0 ? foe.x + foe.w : foe.x - 40), worldY(foe.y + 28), 40, 6);
      }
      if (foe.kind === "warden" && (foe.state === "slamTell" || foe.state === "slam")) {
        const zx = foe.facing > 0 ? foe.x + foe.w * 0.3 : foe.x - 130;
        ctx.fillStyle = foe.state === "slam" ? "rgba(226, 91, 74, 0.55)" : "rgba(213, 160, 91, 0.4)";
        ctx.fillRect(worldX(zx), worldY(foe.floor - 8), 168, 8);
      }
      if (foe.kind === "warden" && foe.state === "beamTell") {
        ctx.strokeStyle = "rgba(213, 160, 91, 0.8)";
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(worldX(foe.x + foe.w / 2), worldY(foe.y + 52));
        ctx.lineTo(worldX(foe.x + foe.w / 2 + foe.facing * 280), worldY(foe.y + 52));
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const name: SheetName = foe.kind;
      let frame = 0;
      if (foe.kind === "drone") frame = foe.state === "tell" ? 1 : foe.state === "dash" ? 2 : foe.hurt > 0 ? 3 : 0;
      if (foe.kind === "enforcer") frame = foe.state === "patrol" ? Math.floor(player.anim / 8) % 2 : foe.state === "tell" ? 2 : foe.state === "strike" ? 3 : 0;
      if (foe.kind === "warden") {
        frame = foe.state === "slamTell" || foe.state === "slam" ? 1 : foe.state === "beamTell" ? 2 : foe.hurt > 0 ? 3 : 0;
      }
      const cell = foe.kind === "drone" ? 96 : foe.kind === "warden" ? 210 : 168;
      const drew = drawSprite(name, frame, foe.x + foe.w / 2, foe.y + foe.h + 6, cell, foe.facing);
      if (!drew) {
        ctx.fillStyle = foe.kind === "drone" ? "#3c444c" : "#2a3036";
        ctx.fillRect(worldX(foe.x), worldY(foe.y), foe.w, foe.h);
        ctx.fillStyle = "#d5a05b";
        ctx.fillRect(worldX(foe.x + 6), worldY(foe.y + 8), 10, 6);
      }
    }

    for (const shot of shots) {
      if (shot.friendly) {
        const drew = drawSprite("pulse", Math.floor(player.anim / 4) % 4, shot.x + 10, shot.y + 16, 64, shot.vx > 0 ? 1 : -1);
        if (!drew) {
          ctx.fillStyle = "#b6ff00";
          ctx.fillRect(worldX(shot.x), worldY(shot.y), shot.w, shot.h);
        }
      } else {
        ctx.fillStyle = "#d5a05b";
        ctx.fillRect(worldX(shot.x), worldY(shot.y), shot.w, shot.h);
      }
    }

    // Samira behind the body
    const px = player.x + player.w / 2;
    const py = player.y + player.h;
    if (echo && player.manifestT <= 0) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, echo.life);
      drawSprite("echo", Math.floor(echo.frame) % 4, echo.x, echo.y + player.h - 10, 92, player.facing);
      ctx.restore();
    }
    for (const g of ghosts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, g.life * 3);
      drawSprite("dodge", 1, g.x + player.w / 2, g.y + player.h, 150, player.facing);
      ctx.restore();
    }
    if (player.manifestT > 0) {
      ctx.save();
      ctx.globalAlpha = 0.88;
      drawSprite("tails", 2, px - player.facing * 20, py + 10, 250, player.facing);
      ctx.restore();
    } else if (!settings.reduced) {
      for (const mote of motes) {
        const mx = px + Math.cos(mote.a) * mote.r - player.facing * 6;
        const my = player.y + 46 + Math.sin(mote.a * 1.3) * 18;
        ctx.fillStyle = mote.a % 2 > 1 ? "rgba(220,70,237,0.8)" : "rgba(182,255,0,0.85)";
        ctx.fillRect(worldX(mx), worldY(my), 2.5, 2.5);
      }
    }

    const fr = playerFrame();
    const blink = player.iframe > 0 && !settings.reduced && Math.floor(performance.now() / 70) % 2 === 0;
    ctx.save();
    if (blink) ctx.globalAlpha = 0.45;
    if (player.hp > 0 && player.hp <= 30) ctx.shadowColor = "rgba(182,255,0,0.8)";
    const drewPlayer = drawSprite(fr.name, fr.frame, px, py, 200, player.facing);
    if (!drewPlayer) {
      ctx.fillStyle = "#151719";
      ctx.fillRect(worldX(player.x), worldY(player.y + 18), player.w, player.h - 18);
      ctx.fillStyle = "#d7c39a";
      ctx.fillRect(worldX(player.x + 8), worldY(player.y), 16, 16);
      ctx.fillStyle = "#b6ff00";
      ctx.fillRect(worldX(player.x + 14), worldY(player.y + 36), 2, 40);
    }
    ctx.restore();

    if (player.guard) {
      ctx.save();
      ctx.strokeStyle = "rgba(182, 255, 0, 0.9)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      const gx = player.facing > 0 ? player.x + player.w + 6 : player.x - 6;
      ctx.arc(worldX(gx), worldY(player.y + 58), 28, player.facing > 0 ? -1.1 : Math.PI - 1.1, player.facing > 0 ? 1.1 : Math.PI + 1.1);
      ctx.stroke();
      ctx.restore();
    }

    if (player.attackT > 0 && player.attackAge > 0.08 && player.attackAge < 0.22) {
      drawSprite("slash", Math.min(3, Math.floor(player.attackAge / 0.05)), px + player.facing * 36, player.y + 78, 110, player.facing);
    }

    for (const s of sparks) {
      ctx.globalAlpha = Math.max(0, s.life / s.max);
      ctx.fillStyle = s.color;
      ctx.fillRect(worldX(s.x), worldY(s.y), s.size, s.size);
    }
    ctx.globalAlpha = 1;

    if (ward.rain && !settings.reduced) {
      ctx.fillStyle = "rgba(190, 210, 220, 0.35)";
      const t = performance.now() / 18;
      for (let i = 0; i < 46; i++) {
        const rx = ((i * 97 + t) % (VIEW_W + 20)) - 10;
        const ry = ((i * 53 + t * 2.4) % (VIEW_H + 30)) - 10;
        ctx.fillRect(rx, ry, 1.2, 8);
      }
    }

    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.fillRect(0, 0, VIEW_W, 18);
    ctx.fillRect(0, VIEW_H - 16, VIEW_W, 16);
  };

  const loop = (t: number) => {
    if (!running) return;
    let dt = (t - last) / 1000;
    last = t;
    if (dt > 0.1) dt = 0.1;
    if (hitstop > 0 && mode === "play") {
      hitstop -= dt;
    } else {
      acc += dt;
      let steps = 0;
      while (acc >= 1 / 60 && steps < 5) {
        sim(1 / 60);
        acc -= 1 / 60;
        steps += 1;
      }
    }
    render(dt);
    if (stepsNeedHud(t)) publish();
    raf = requestAnimationFrame(loop);
  };

  let hudStamp = 0;
  let lastHud = "";
  const stepsNeedHud = (t: number) => {
    if (t - hudStamp < 120 && mode === "play") {
      const key = `${ward.id}|${player.hp}|${Math.floor(player.resonance)}|${mode}|${prompt}|${hintT > 0}|${toastT > 0}|${player.slot}|${cleared.has(ward.id)}`;
      if (key === lastHud) return false;
      lastHud = key;
    }
    hudStamp = t;
    return true;
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.repeat) return;
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
    keys.add(e.code);
    if (e.code === "Escape") {
      if (mode === "play") {
        mode = "pause";
        publish();
      } else if (mode === "pause") {
        mode = "play";
        publish();
      }
    }
    if ((e.code === "Enter" || e.code === "KeyF") && mode === "dialogue") api.advance();
  };
  const onKeyUp = (e: KeyboardEvent) => {
    keys.delete(e.code);
  };
  const clearHeld = () => {
    keys.clear();
    for (const k of Object.keys(touch)) touch[k] = false;
  };

  const api: GameApi = {
    start: () => {
      if (readSave()) {
        confirmText = "Start over? This device will forget every ward.";
        confirmAction = () => beginPlay(false);
        mode = "confirm";
        publish();
        return;
      }
      beginPlay(false);
    },
    continueGame: () => beginPlay(true),
    pause: () => {
      if (mode === "play") {
        mode = "pause";
        publish();
      }
    },
    resume: () => {
      if (mode === "pause" || mode === "settings") {
        mode = "play";
        publish();
      }
    },
    openSettings: () => {
      settingsReturn = mode === "pause" ? "pause" : "title";
      mode = "settings";
      publish();
    },
    closeSettings: () => {
      mode = settingsReturn === "pause" ? "pause" : "title";
      persistSettings();
      publish();
    },
    setMusic: (n) => {
      settings.music = n;
      audio.setVolumes(settings.music, settings.sfx);
      persistSettings();
      publish();
    },
    setSfx: (n) => {
      settings.sfx = n;
      audio.setVolumes(settings.music, settings.sfx);
      persistSettings();
      publish();
    },
    toggle: (key) => {
      settings[key] = !settings[key];
      persistSettings();
      publish();
    },
    setTouch: (touchMode) => {
      settings.touch = touchMode;
      persistSettings();
      publish();
    },
    setHanded: (handed) => {
      settings.handed = handed;
      persistSettings();
      publish();
    },
    setTouchScale: (n) => {
      settings.touchScale = n;
      persistSettings();
      publish();
    },
    setTouchOpacity: (n) => {
      settings.touchOpacity = n;
      persistSettings();
      publish();
    },
    advance: () => {
      if (mode !== "dialogue") return;
      dialogueI += 1;
      if (dialogueI >= dialogue.length) {
        mode = afterDialogue === "chapter" ? "chapter" : "play";
        dialogue = [];
      }
      publish();
    },
    skip: () => {
      if (mode !== "dialogue") return;
      mode = afterDialogue === "chapter" ? "chapter" : "play";
      dialogue = [];
      publish();
    },
    advanceWard: () => {
      if (mode !== "chapter") return;
      if (!ward.next) {
        mode = "title";
        publish();
        return;
      }
      enterWard(ward.next);
    },
    respawn: () => {
      player.hp = player.hpMax;
      player.dead = false;
      placePlayer(checkpoint, true);
      resetThreats();
      mode = "play";
      note("Back on the mark. The ward does not apologize.");
      publish();
    },
    title: () => {
      mode = "title";
      publish();
    },
    askNew: () => {
      confirmText = "Discard the checkpoint and begin the street again?";
      confirmAction = () => beginPlay(false);
      mode = "confirm";
      publish();
    },
    askReset: () => {
      confirmText = "Erase the saved chapter from this device?";
      confirmAction = () => {
        fresh();
        mode = "title";
        note("Record cleared.");
        publish();
      };
      mode = "confirm";
      publish();
    },
    confirmYes: () => {
      const fn = confirmAction;
      confirmAction = null;
      fn?.();
    },
    confirmNo: () => {
      confirmAction = null;
      mode = settingsReturn === "pause" && readSave() ? "pause" : "title";
      if (mode !== "title" && mode !== "pause") mode = "title";
      publish();
    },
    touch: (action, down) => {
      touch[action] = down;
      if (action === "pause" && down) api.pause();
    },
  };

  window.__controlsTest = {
    getX: () => player.x,
    getY: () => player.y,
    getFacing: () => player.facing,
    getSpeed: () => Math.abs(player.vx),
    getYaw: () => 0,
    setKeys: (codes: string[]) => {
      injected = codes;
    },
  };

  const qa = typeof location !== "undefined" && new URLSearchParams(location.search).has("qa");
  if (qa) {
    fresh();
    placePlayer("spawn", true);
    resetThreats();
    mode = "play";
  }

  void (async () => {
    const folder = (name: string) =>
      ["drone", "enforcer", "warden"].includes(name) ? "enemy" : ["pulse", "slash", "impact", "tails", "echo"].includes(name) ? "fx" : "hero";
    await Promise.all(
      SHEETS.map(async (name) => {
        sheets[name] = await Promise.all([0, 1, 2, 3].map((i) => loadImage(`/game/${folder(name)}/${name}/${i}.png`)));
      }),
    );
    const bgSources = [...new Set(Object.values(LEVELS).flatMap((entry) => [entry.far, entry.mid, entry.plate]))];
    await Promise.all(
      bgSources.map(async (src) => {
        pictures[src] = await loadImage(src);
      }),
    );
    applyVisuals();
    assetsReady = Boolean(sheets.idle?.[0]?.naturalWidth);
    publish();
  })();

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", clearHeld);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) clearHeld();
  });
  publish();
  raf = requestAnimationFrame(loop);

  return {
    api,
    destroy: () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", clearHeld);
      if (window.__controlsTest) delete window.__controlsTest;
    },
  };
}
