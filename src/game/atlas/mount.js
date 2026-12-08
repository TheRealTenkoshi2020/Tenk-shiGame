// @ts-nocheck
import { levels } from "./levels.js";
import { createWorld, step, canExit, readSave, writeSave, clamp, near } from "./core.js";
import { cinematics } from "./cinematics-live.js";
import { ChroniclePlayer, sceneForLevel, pendingOpening, loadJournal, saveJournal, markScene, escapeMarkup } from "./chronicle.js";
import { Foxwave } from "./foxwave.js";
import { sceneHasBond,normalizePace } from "./genesis-director.js";
import { shotAt } from "./chronicle.js";
import { canLoadLevel,bondedForLevel,downloadCode,acceptBond,resetBond,resumeLevel } from "./samira-progression.js";
import { heroFrame, enemyFrame } from "./ascendant-animation.js";
import { drawDistrict, drawSurface, drawInterior } from "./ascendant-render.js";

export function mountAtlas() {
const root = document.querySelector(".atlas");
const c = root.querySelector("#screen");
const ctx = c.getContext("2d");
const overlay = root.querySelector("#overlay");
const panel = root.querySelector("#panel");
const status = root.querySelector("#status");
const heading = root.querySelector("#heading");
const keymap = {
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
  Space: "jump",
  KeyJ: "attack",
  KeyX: "attack",
  KeyK: "dodge",
  ShiftLeft: "dodge",
  ShiftRight: "dodge",
  KeyL: "guard",
  KeyC: "guard",
  KeyE: "cyber",
  KeyV: "cyber",
  KeyF: "interact",
  ArrowUp: "interact",
  KeyQ: "manifest",
};
let keys = new Map();
let pointers = new Map();
let pressed = new Set();
const held = () => new Set([...keys.values(), ...pointers.values()]);
function clearInputs() {
  keys.clear();
  pointers.clear();
  pressed.clear();
  document.querySelectorAll(".active").forEach((e) => e.classList.remove("active"));
}

let save = readSave(localStorage, levels.length) || {
  version: 1,
  level: 0,
  checkpoint: false,
  reduced: false,
  assist: false,
  sound: true,
  done: [],
};
let w = null;
let animationClock={state:null,start:0,now:0,lastX:0,distance:0};
let index = 0;
let screen = "title";
let last = 0;
let acc = 0;
let audio = null;
let chronicle = null;
const journal = loadJournal(localStorage);
const foxwave = new Foxwave();
const cache = new Map();

const PNG = {
  idle: [0, 1, 2, 3].map((i) => `/game/hero/idle/${i}.png`),
  run: [0, 1, 2, 3].map((i) => `/game/hero/run/${i}.png`),
  jump: [0, 1].map((i) => `/game/hero/jump/${i}.png`),
  fall: ["/game/hero/jump/2.png", "/game/hero/jump/2.png"],
  attack: [0, 1, 2, 3].map((i) => `/game/hero/attack/${i}.png`),
  guard: ["/game/hero/guard/2.png", "/game/hero/guard/3.png"],
  dodge: [0, 1, 2].map((i) => `/game/hero/dodge/${i}.png`),
  hit: ["/game/hero/hurt/0.png", "/game/hero/hurt/2.png"],
};
const ENEMY = {
  drone: [0, 1, 2, 3].map((i) => `/game/enemy/drone/${i}.png`),
  enforcer: [0, 1, 2, 3].map((i) => `/game/enemy/enforcer/${i}.png`),
  turret: [1, 2, 3, 0].map((i) => `/game/enemy/drone/${i}.png`),
  heavy: [0, 1, 2, 3].map((i) => `/game/enemy/warden/${i}.png`),
};
const CHAPTER_ART = {
  1: ["/game/bg/far.jpg", "/game/bg/mid.jpg"],
  2: ["/game/bg/glass.jpg", "/game/bg/glass.jpg"],
  3: ["/game/bg/buried.jpg", "/game/bg/buried.jpg"],
  4: ["/game/bg/sanctum.jpg", "/game/bg/sanctum.jpg"],
  5: ["/game/bg/signal.jpg", "/game/bg/signal.jpg"],
  6: ["/game/bg/dawn.jpg", "/game/bg/dawn.jpg"],
};
const RAIN = new Set(["street", "rail", "roof", "corporate", "signal", "mirror", "breach"]);

const image = (src) => {
  const url = src.startsWith("assets/") ? `/campaign/${src}` : src;
  if (!cache.has(url)) {
    const im = new Image();
    im.src = url;
    cache.set(url, im);
  }
  return cache.get(url);
};

function drawImg(src, x, y, ww, hh) {
  const im = image(src);
  if (im.complete && im.naturalWidth) ctx.drawImage(im, x, y, ww, hh);
}

// Kagami D-08: pre-bond neutrality must not depend on ctx.filter (unsupported in some WebKit builds).
const neutralCache = new Map();
function neutralCopy(im) {
  const key = im.src;
  if (neutralCache.has(key)) return neutralCache.get(key);
  let out = im;
  try {
    const cv = document.createElement("canvas");
    cv.width = im.naturalWidth;
    cv.height = im.naturalHeight;
    const g = cv.getContext("2d");
    g.drawImage(im, 0, 0);
    const d = g.getImageData(0, 0, cv.width, cv.height);
    const px = d.data;
    for (let i = 0; i < px.length; i += 4) {
      const y = px[i] * 0.3 + px[i + 1] * 0.55 + px[i + 2] * 0.15;
      px[i] = y * 0.96; px[i + 1] = y * 0.98; px[i + 2] = y * 1.04;
    }
    g.putImageData(d, 0, 0);
    out = cv;
  } catch { /* keep original if the canvas is tainted */ }
  neutralCache.set(key, out);
  return out;
}
function drawFeet(src, feetX, feetY, height, facing, neutral=false) {
  const im = image(src);
  if (!im.complete || !im.naturalWidth) return false;
  const width = height * (im.naturalWidth / im.naturalHeight);
  ctx.save();
  ctx.translate(feetX, feetY);
  ctx.scale(facing || 1, 1);
  ctx.drawImage(neutral ? neutralCopy(im) : im, -width / 2, -height, width, height);
  ctx.restore();
  return true;
}

function sound(type) {
  if (!save.sound || !audio) return;
  try {
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = type === "hit" ? "triangle" : "sine";
    o.frequency.value = { jump: 380, attack: 130, cyber: 640, guard: 510, checkpoint: 720, manifest: 880, hit: 85 }[type] || 220;
    g.gain.setValueAtTime(0.035, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.12);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + 0.14);
  } catch {
    /* audio is optional */
  }
}

function unlockAudio() {
  foxwave.unlock();
  foxwave.setPreferences(journal.music, journal.volume);
  if (!save.sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
  } catch {
    /* ignore */
  }
}

function show(html, mode) {
  if (mode !== "cinematic" && chronicle?.active) chronicle.dispose();
  panel.classList.remove("chronicle-panel","continuity-panel");
  screen = mode;
  clearInputs();
  panel.innerHTML = html;
  overlay.hidden = false;
}
function button(label, id) {
  return `<button id="${id}">${label}</button>`;
}
function bind(id, fn) {
  document.getElementById(id)?.addEventListener("click", () => {
    unlockAudio();
    fn();
  });
}
function play() {
  overlay.hidden = true;
  screen = "play";
  clearInputs();
  acc = 0;
}

function preloadLevel(level) {
  const art = CHAPTER_ART[level.chapter] || [];
  const list = [
    ...art,
    level.background,
    level.midground,
    level.foreground,
    "/game/portrait.jpg",
    "/game/fx/tails/2.png",
    "/game/fx/pulse/0.png",
    "/game/fx/slash/1.png",
    ...Object.values(PNG).flat(),
    ...Object.values(ENEMY).flat(),
  ];
  list.forEach(image);
}

function start(i, cp = false) {
  const requested=clamp(i,0,levels.length-1);
  index=resumeLevel(requested,journal);
  if(index!==requested)cp=false;
  if(index===3&&!journal.codeDownloaded)cp=false;
  w = createWorld(levels[index], cp, bondedForLevel(index,journal));
  updateAuraControl(w.bonded);
  animationClock={state:null,start:0,now:0,lastX:w.player.x,distance:0};
  save.level = index;
  save.checkpoint = w.checkpoint;
  save.checkpointX = w.checkpointX;
  persist();
  heading.textContent = `${w.level.id} · ${w.level.title}`;
  preloadLevel(w.level);
  const chapterName = ["", "The City That Watches", "Glass Above the Rust", "What the City Buried", "The Sanctum", "The Signal Beneath the Signal", "Beyond the Thirteenth Dawn"][w.level.chapter] || "";
  show(
    `<h2>${w.level.id} — ${w.level.title}</h2><p class="kicker">Chapter ${w.level.chapter} · ${chapterName}</p><p>${w.level.objective}</p><p>${w.level.description}</p><p>${w.level.dialogue.join("<br>")}</p><div class="menu">${button("Enter level", "enter")}${button("Campaign menu", "menu")}</div>`,
    "intro",
  );
  bind("enter", play);
  bind("menu", title);
}

function settings() {
  show(
    `<h2>Settings</h2><p><label><input id="motion" type="checkbox" ${save.reduced ? "checked" : ""}> Reduced motion — illustrated scenes, still backgrounds</label></p><p><label><input id="assist" type="checkbox" ${save.assist ? "checked" : ""}> Assist — half damage, longer warnings</label></p><p><label><input id="sound" type="checkbox" ${save.sound ? "checked" : ""}> Sound effects</label></p><p><label><input id="music" type="checkbox" ${journal.music ? "checked" : ""}> Music</label></p><p><label>Music volume <input id="musicVolume" type="range" min="0" max="1" step="0.05" value="${journal.volume}"></label></p><p><label>Cinematic pace <select id="cinematicPace"><option value="standard">Story</option><option value="quick">Quick</option><option value="relaxed">Relaxed</option><option value="manual">Manual</option></select></label></p>${button("Save and return", "back")}`,
    "settings",
  );
  document.querySelector("#cinematicPace").value=normalizePace(journal.pace);
  bind("back", () => {
    journal.pace=normalizePace(document.querySelector("#cinematicPace").value);
    save.reduced = document.querySelector("#motion").checked;
    save.assist = document.querySelector("#assist").checked;
    save.sound = document.querySelector("#sound").checked;
    journal.music = document.querySelector("#music").checked;
    journal.volume = Number(document.querySelector("#musicVolume").value);
    persist();
    persistJournal();
    foxwave.setPreferences(journal.music, journal.volume);
    unlockAudio();
    w ? pause() : title();
  });
}

function updateAuraControl(enabled){const b=root.querySelector('[data-action="manifest"]');if(b){b.disabled=!enabled;b.textContent=enabled?'Aura':'Aura locked';b.title=enabled?'Samira manifestation':'Unavailable before the bond';}const help=root.querySelector('.help');if(help)help.textContent='A/D move · Space jump · J strike · Shift dodge · L guard · E mesh pulse · F use'+(enabled?' · Q aura':'');}
function title() {
  updateAuraControl(false);
  heading.textContent = "TENKŌSHI";
  show(
    `<img src="/game/portrait.jpg" alt="Tenkōshi, canonical likeness"><h2>Project Ascendant · Continuity Edition</h2><p>Six chapters. Twenty-four levels. The story opens on the crash, then the mesh, then the first step back into the rain. You can skip any scene.</p><div class="menu">${button("Begin / continue", "continue")}${button("New campaign", "new")}${button("Settings", "settings")}${button("Cinematic gallery", "gallery")}</div><div class="menu"><select id="levelSelect" aria-label="Select level">${levels
      .map(
        (l, i) =>
          `<option value="${i}" ${!canLoadLevel(i,journal)?"disabled":""} ${i === resumeLevel(save.level,journal) ? "selected" : ""}>${save.done.includes(i) ? "✓ " : ""}${l.id} — ${l.title}${!canLoadLevel(i,journal)?' · locked':''}</option>`,
      )
      .join("")}</select>${button("Load level", "load")}</div>`,
    "title",
  );
  bind("continue", () => beginCampaign());
  bind("new", () => {
    if (confirm("Reset campaign progress?")) beginCampaign(true);
  });
  bind("settings", settings);
  bind("gallery", gallery);
  bind("load", () => start(Number(document.querySelector("#levelSelect").value)));
}

function pause() {
  if (!w || screen === "title") return;
  show(
    `<h2>Paused</h2><p>${w.level.objective}</p><div class="menu">${button("Resume", "resume")}${button("Restart checkpoint", "restart")}${button("Settings", "settings")}${button("Campaign menu", "menu")}</div>`,
    "pause",
  );
  bind("resume", play);
  bind("restart", () => start(index, w.checkpointX));
  bind("settings", settings);
  bind("menu", title);
}

function dialogue(text, headingText="Reflection", onDone=play) {
  const lines=Array.isArray(text)?text:String(text).split("<br>");
  let position=0;
  function nextLine(){const line=lines[position]||"";const colon=line.indexOf(":");const speaker=colon>0&&colon<30?line.slice(0,colon):"Narration";const body=colon>0&&colon<30?line.slice(colon+1).trim():line;
  show(`<h2>${escapeMarkup(headingText)}</h2><p class="kicker">${escapeMarkup(speaker)} · ${position+1}/${lines.length}</p><p>${escapeMarkup(body)}</p><div class="menu">${button(position+1===lines.length?"Continue":"Next","resume")}${button("Skip conversation","skipDialogue")}</div>`,"dialogue");
  bind("resume",()=>{position++;if(position<lines.length)nextLine();else onDone()});bind("skipDialogue",onDone);}
  nextLine();
}

function complete() {
  if (!save.done.includes(index)) save.done.push(index);
  save.level = Math.min(index + 1, levels.length - 1);
  save.checkpoint = false;
  save.checkpointX = null;
  const scene = sceneForLevel(w.level.id);
  if (scene && (!journal.seen.includes(scene.id)||(scene.id==='C07'&&!journal.samiraBonded))) {
    journal.pending = scene.id;
    persistJournal();
  }
  persist();
  if (scene && journal.pending === scene.id) {
    launchChronicle([scene], completionScreen);
    return;
  }
  completionScreen();
}

function completionScreen() {
  show(
    `<h2>${index === levels.length - 1 ? "The horizon holds" : "Level complete"}</h2><p>${index === levels.length - 1 ? "Chapter six stops at the edge of the story. The merger, the Exiled, and the ending are not decided here." : w.level.title}</p><p>${save.done.length} of ${levels.length} levels completed.</p><div class="menu">${index < levels.length - 1 ? button("Next level", "next") : ""}${button("Campaign menu", "menu")}</div>`,
    "complete",
  );
  bind("next", () => start(index + 1));
  bind("menu", title);
}

function persistJournal() {
  saveJournal(localStorage, journal);
}

function persist() {
  writeSave(localStorage, save);
}

function launchChronicle(scenes, after, record = true) {
  if (!scenes.length) {
    after();
    return;
  }
  if (chronicle?.active) chronicle.dispose();
  show("", "cinematic");
  foxwave.silence();
  chronicle = new ChroniclePlayer({
    panel,
    resolveAsset: (path) => (path.startsWith("/") ? path : `/campaign/${path}`),
    reduced: save.reduced,
    stillOnly: false,
    volume: journal.volume,
    music: journal.music,
    pace:journal.pace,
    onPace:pace=>{journal.pace=pace;persistJournal()},
    onSeen: (id) => {
      if (!record) return;
      if(id==='C07')acceptBond(journal);
      markScene(journal, id);
      if (journal.pending === id) journal.pending = null;
      persistJournal();
    },
    onFinish: after,
  });
  chronicle.start(scenes);
}

function beginCampaign(reset = false) {
  if (reset) {
    save.done = [];
    save.level = 0;
    save.checkpoint = false;
  save.checkpointX = null;
    journal.seen = [];
    journal.pending = null;
    resetBond(journal);
    persist();
    persistJournal();
  }
  const pending = cinematics.find((scene) => scene.id === journal.pending&&((scene.id!=='C06'&&scene.id!=='C07')||journal.codeDownloaded));
  if (pending) {
    launchChronicle([pending], () => {
      if (pending.trigger === "L24") title();
      else start(save.level, save.checkpointX);
    });
    return;
  }
  if (save.level === 0 && !save.done.length) {
    launchChronicle(pendingOpening(journal), () => start(0, save.checkpointX));
    return;
  }
  start(save.level, save.checkpointX);
}

function gallery() {
  show(
    `<h2>Cinematic gallery</h2><p>Replay any scene without changing where you are in the campaign. The opening includes a crash, medical recovery, and a death in the family. Every scene can be skipped.</p><div class="chronicle-list">${cinematics
      .filter(scene=>Number(scene.id.slice(1))<6||scene.id==='C06'&&journal.codeDownloaded||journal.samiraBonded)
      .map(
        (scene) =>
          `<button type="button" data-scene="${scene.id}">${journal.seen.includes(scene.id) ? "✓ " : ""}${scene.id} — ${escapeMarkup(scene.title)} <small>${escapeMarkup(scene.period)}</small></button>`,
      )
      .join("")}</div>${button("Campaign menu", "menu")}`,
    "gallery",
  );
  panel.querySelectorAll("[data-scene]").forEach((node) => {
    node.onclick = () => {
      unlockAudio();
      launchChronicle([cinematics.find((scene) => scene.id === node.dataset.scene)], gallery, false);
    };
  });
  bind("menu", title);
}

function events() {
  const es = w.events.splice(0);
  for (const e of es) {
    sound(e);
    if (e === "checkpoint") {
      save.checkpoint = true;
      save.checkpointX = w.checkpointX;
      persist();
    }
    if (e === "dead") {
      show(
        `<h2>Signal interrupted</h2><p>Restart from the ${w.checkpoint ? "checkpoint" : "level entrance"}.</p>${button("Retry", "retry")}`,
        "dead",
      );
      bind("retry", () => start(index, w.checkpointX));
      break;
    }
    if (e === "codeDownload") {
      downloadCode(journal);persistJournal();
      const endsLevel=w.lastStation?.endsLevel===true;
      dialogue(w.lastStation.lines,"Ayame’s computer — code download",()=>{if(endsLevel&&canExit(w)){w.completed=true;complete()}else play()});
      break;
    }
    if (e === "storyStation") {
      dialogue(w.lastStation?.lines||w.level.dialogue,w.lastStation?.label||"Conversation");
      break;
    }
    if (e === "dialogue") {
      dialogue(w.level.dialogue.join("<br>"));
      break;
    }
    if (e === "clue") {
      dialogue(w.level.clue.text,w.level.clue.label||'Discovery');
      break;
    }
    if (e === "complete") {
      complete();
      break;
    }
  }
}

function cover(src, rate, alpha) {
  const im = image(src);
  if (!im.complete || !im.naturalWidth) return false;
  const span = im.naturalWidth * (540 / im.naturalHeight);
  const off = save.reduced ? 0 : (w.camera * rate) % span;
  ctx.save();
  ctx.globalAlpha = alpha;
  for (let x = -off; x < 960 + span; x += span) ctx.drawImage(im, x, 0, span, 540);
  ctx.restore();
  return true;
}

function label(text, x, y, color = "#e7efe4", size = 13) {
  ctx.fillStyle = color;
  ctx.font = `${size}px "Segoe UI", system-ui, sans-serif`;
  ctx.fillText(text, x, y);
}
function bar(x, y, ww, hh, v, max, col) {
  ctx.fillStyle = "#10171d";
  ctx.fillRect(x, y, ww, hh);
  ctx.fillStyle = col;
  ctx.fillRect(x, y, ww * clamp(v / max, 0, 1), hh);
  ctx.strokeStyle = "#50636c";
  ctx.strokeRect(x, y, ww, hh);
}

function render() {
  ctx.fillStyle = "#071014";
  ctx.fillRect(0, 0, 960, 540);
  if (!w) return;
  const l = w.level;
  const p = w.player;
  const cam = w.camera;
  const art = CHAPTER_ART[l.chapter];
  const painted = art && cover(art[0], 0.16, 1);
  if (painted && art[1] !== art[0]) cover(art[1], 0.38, 0.55);
  if (!painted) {
    let off = save.reduced ? 0 : (cam * 0.13) % 960;
    drawImg(l.background, -off, 0, 960, 540);
    if (off > 0) drawImg(l.background, 960 - off, 0, 960, 540);
  }
  ctx.fillStyle = l.palette[0];
  ctx.globalAlpha = painted ? 0.22 : 0.08;
  ctx.fillRect(0, 0, 960, 540);
  ctx.globalAlpha = 1;

  if(painted && l.midground) cover(l.midground,.42,.22);
  drawDistrict(ctx,l,cam,w.t,save.reduced);
  if (l.interior) drawInterior(ctx, l.interior, cam, w.t, save.reduced);
  ctx.save();
  ctx.translate(-cam, 0);
  for(const [x,y,ww] of l.floor) drawSurface(ctx,x,y,ww,34,l.palette,cam,false);
  for(const [x,y,ww] of l.platforms) drawSurface(ctx,x,y,ww,14,l.palette,cam,true);
  for (const h of l.hazards) {
    const phase = (w.t + h.phase) % 3.6;
    const hot = phase > 2.1 && phase < 3.1;
    const warn = phase > 1.3;
    ctx.fillStyle = hot ? "#e25b4a" : warn ? "#d5a05b" : "#3a4248";
    ctx.fillRect(h.x, 430, h.w, 10);
    if (warn) {
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 2;
      for (let x = h.x + 7; x < h.x + h.w; x += 12) {
        ctx.beginPath();
        ctx.moveTo(x, 430);
        ctx.lineTo(x - 5, 398);
        ctx.lineTo(x + 3, 408);
        ctx.stroke();
      }
    }
  }
  function marker(x, txt, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - 3, 384, 6, 56);
    ctx.beginPath();
    ctx.arc(x, 378, 7, 0, Math.PI * 2);
    ctx.fill();
    label(txt, x - 36, 366, color, 12);
  }
  // Kagami D-09: lime is Samira's colour language; before the bond the UI uses neutral steel.
  const ui = w.bonded ? { cp: "#b6ff00", st: "#d4ff65", clue: "#dc46ed" } : { cp: "#9fb6c3", st: "#dfe8ee", clue: "#c9a7b8" };
  for(const cp of l.checkpoints||[l.checkpoint]) marker(cp,(w.checkpointX??0)>=cp?"Saved":"Checkpoint",ui.cp);
  marker(l.clue.x, w.clue ? "Read" : (l.clue.label||"Discovery"), ui.clue);
  for (const s of w.stations) marker(s.x, s.done ? "Done" : s.label, s.done ? ui.cp : ui.st);
  if (!w.stations.some((s) => s.endsLevel)) marker(l.exit, canExit(w) ? "Exit · Use" : "Locked", "#d5a05b");

  for (const e of w.enemies) {
    if (e.hp <= 0) continue;
    if (e.phase === "tell") {
      ctx.strokeStyle = "#d5a05b";
      ctx.lineWidth = 3;
      ctx.strokeRect(e.x - 6, e.y - 8, e.w + 12, e.h + 12);
      ctx.beginPath();
      ctx.moveTo(e.x + e.w / 2, e.y + e.h / 2);
      ctx.lineTo(e.x + e.w / 2 + e.target * Math.min(e.range, 180), e.y + e.h / 2);
      ctx.stroke();
    }
    const sheet = ENEMY[e.type] || ENEMY.drone;
    const frame = sheet[enemyFrame(e,sheet.length,w.t,save.reduced)];
    const height = e.type === "heavy" ? 168 : e.type === "enforcer" ? 118 : 72;
    const facing = e.target || (p.x > e.x ? 1 : -1);
    if (!drawFeet(frame, e.x + e.w / 2, e.y + e.h, height, facing)) {
      drawImg(`/campaign/assets/sprites/${e.type}.svg`, e.x, e.y, e.w, e.h);
    }
    bar(e.x, e.y - 12, Math.max(e.w, 36), 4, e.hp, e.maxHp, e.type === "heavy" ? "#d5a05b" : "#e17a78");
  }
  for (const b of w.projectiles) {
    if (b.team === "player") {
      if (!w.bonded) {
        // Unbonded mesh pulse: pale steel discharge, no Samira asset.
        const dir = b.vx > 0 ? 1 : -1;
        const g = ctx.createLinearGradient(b.x - dir * 26, 0, b.x + dir * 8, 0);
        g.addColorStop(0, "rgba(160,182,196,0)");
        g.addColorStop(1, "rgba(226,236,242,.95)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(b.x - dir * 9, b.y, 18, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(214,90,80,.75)";
        ctx.fillRect(b.x + dir * 4 - 1.5, b.y - 1.5, 3, 3);
      } else if (!drawFeet("/game/fx/pulse/0.png", b.x, b.y + 8, 42, b.vx > 0 ? 1 : -1)) {
        ctx.fillStyle = w.bonded?"#b6ff00":"#b8c4ce";
        ctx.fillRect(b.x - 7, b.y - 3, 14, 6);
      }
    } else {
      ctx.fillStyle = "#e25b4a";
      ctx.fillRect(b.x - 7, b.y - 3, 14, 6);
    }
  }

  const guard = held().has("guard");
  const state =
    p.inv > 0 ? "hit" : p.dodge > 0 ? "dodge" : p.attack > 0 ? "attack" : guard ? "guard" : !p.ground ? (p.vy < 0 ? "jump" : "fall") : Math.abs(p.vx) > 25 ? "run" : "idle";
  const sheet = PNG[state];
  animationClock.now=w.t;
  const frame = sheet[heroFrame(p,state,sheet.length,animationClock,save.reduced)];
  if (w.bonded && (!save.reduced || p.aura > 0 || guard)) {
    ctx.save();
    ctx.globalAlpha = p.aura > 0 ? 0.9 : guard ? 0.55 : 0.22;
    drawFeet("/game/fx/tails/2.png", p.x + p.w / 2 - p.facing * 10, p.y + p.h + 8, p.aura > 0 ? 220 : 96, p.facing);
    ctx.restore();
  }
  const drew = drawFeet(frame, p.x + p.w / 2, p.y + p.h + 2, 110, p.facing,!w.bonded);
  if (!drew) {
    ctx.save();
    ctx.translate(p.x + p.w / 2, p.y + p.h);
    ctx.scale(p.facing, 1);
    drawImg(`/campaign/assets/sprites/tenkoshi-${state}-0.svg`, -34, -76, 72, 80);
    ctx.restore();
  }
  if (p.attack > 0.08 && p.attack < 0.24) {
    if (w.bonded) drawFeet("/game/fx/slash/1.png", p.x + p.w / 2 + p.facing * 28, p.y + 46, 70, p.facing);
    else {
      ctx.strokeStyle = "rgba(225,233,238,.8)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      const cx = p.x + p.w / 2 + p.facing * 18;
      ctx.arc(cx, p.y + 30, 30, p.facing > 0 ? -1.1 : Math.PI - 0.5, p.facing > 0 ? 0.5 : Math.PI + 1.1);
      ctx.stroke();
    }
  }
  ctx.restore();

  const indoors = l.interior && p.x > l.interior.x + 40;
  if (RAIN.has(l.biome) && !save.reduced && screen === "play" && !indoors) {
    ctx.fillStyle = "rgba(190, 210, 220, 0.28)";
    const t = performance.now() / 16;
    for (let i = 0; i < 40; i++) {
      ctx.fillRect(((i * 97 + t) % 980) - 10, ((i * 53 + t * 2.2) % 560) - 10, 1.2, 8);
    }
  }

  ctx.fillStyle = "#0c141ce6";
  ctx.fillRect(14, 14, 520, 64);
  label(`${l.id}  ${l.title}`, 24, 36, "#e7efe4", 16);
  bar(24, 46, 180, 8, p.hp, 100, "#e25b4a");
  if(w.bonded)bar(220,46,140,8,p.res,100,"#b6ff00");else label("Neural mesh · unbonded",220,55,"#b8c4ce",12);
  label(`${save.done.length}/24`, 390, 58, "#93a199", 13);
  if (w.noticeTime > 0) {
    ctx.fillStyle = "#0c141ce6";
    ctx.fillRect(220, 88, 520, 32);
    label(w.notice, 232, 109, w.bonded ? "#d4ff65" : "#e7efe4", 15);
  }
  const st = w.stations.find((s) => !s.done && near(p.x, s.x, 78));
  const prompt = st
    ? st.requires === "clear" && w.enemies.some((e) => e.type === "heavy" && e.hp > 0)
      ? "Security is still active"
      : st.action
      ? `Perform ${st.label}`
      : `Use: ${st.label}`
    : near(p.x, l.exit, 70)
      ? canExit(w)
        ? "Use: exit"
        : "Exit locked"
      : near(p.x, l.clue.x, 65)
        ? "Use: read clue"
        : l.objective;
  status.textContent = prompt;
}

function loop(now) {
  const d = Math.min(0.1, (now - last) / 1000 || 0);
  last = now;
  if (screen === "play" && w) {
    acc += d;
    while (acc >= 1 / 60 && screen === "play") {
      const input = new Set(pressed);
      pressed.clear();
      step(w, held(), input, 1 / 60, save.assist);
      events();
      acc -= 1 / 60;
    }
  } else acc = 0;
  render();
  if(screen==="cinematic"&&chronicle?.active){const scene=chronicle.scene,shot=shotAt(scene,chronicle.t);foxwave.updateCinematic(scene,sceneHasBond(scene,shot),!chronicle.paused&&!chronicle.loading&&chronicle.music)}else foxwave.update(w,index,screen==="play");
  raf = requestAnimationFrame(loop);
}

let raf = 0;
const stop = new AbortController();
const signal = stop.signal;
addEventListener("keydown", (e) => {
  if (e.code === "Escape") {
    if (screen === "cinematic") {
      chronicle?.toggle();
      return;
    }
    if (screen === "play") pause();
    else if (screen === "pause") play();
    return;
  }
  const a = keymap[e.code];
  if (!a || screen !== "play" || a==="manifest"&&!w?.bonded) return;
  e.preventDefault();
  if (!keys.has(e.code)) pressed.add(a);
  keys.set(e.code, a);
}, { signal });
addEventListener("keyup", (e) => keys.delete(e.code), { signal });
addEventListener("blur", () => {
  if (screen === "play") pause();
  else clearInputs();
}, { signal });
document.addEventListener("visibilitychange", () => {
  if (document.hidden && screen === "play") pause();
}, { signal });
root.querySelector("#pause").addEventListener("click", () => (screen === "cinematic" ? chronicle?.toggle() : screen === "play" ? pause() : screen === "pause" ? play() : null), { signal });
root.querySelectorAll("[data-action]").forEach((b) => {
  const release = (e) => {
    pointers.delete(e.pointerId);
    if (![...pointers.values()].includes(b.dataset.action)) b.classList.remove("active");
  };
  b.addEventListener("pointerdown", (e) => {
    if (screen !== "play" || b.dataset.action==="manifest"&&!w?.bonded) return;
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, b.dataset.action);
    pressed.add(b.dataset.action);
    b.classList.add("active");
  }, { signal });
  b.addEventListener("pointerup", release, { signal });
  b.addEventListener("pointercancel", release, { signal });
  b.addEventListener("lostpointercapture", release, { signal });
});

if (new URLSearchParams(location.search).get("test") === "1") {
  window.__atlas = {
    state: () => ({ screen, index, w, save }),
    start,
    play,
  };
}
title();
raf = requestAnimationFrame(loop);
return () => {
  stop.abort();
  cancelAnimationFrame(raf);
  chronicle?.dispose();
  foxwave.dispose();
  if(audio)audio.close().catch(()=>{});
};
}
