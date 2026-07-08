// ============================================================
// DUNGEON CRAWLER BEN — engine
// ============================================================
const LS_KEY = "dcb_state_v1";

const defaultState = () => ({
  profile: null,
  weights: [],                 // {date:"YYYY-MM-DD", lbs:Number}
  mealLog: {},                 // date -> {breakfast:{id,logged}, ...}
  week: JSON.parse(JSON.stringify(DEFAULT_WEEK)),
  ticks: {},                   // weekKey -> {exId:true}
  completedWorkouts: {},       // weekKey -> {workoutId:true}
  shopChecked: {},             // ingredientKey -> true
  listGenerated: false,
  xp: 0,
  watch: {},                   // date -> {burn, mins}
  vitals: {},                  // date -> {water:Number, maxWater:Number, sleep:Number|null}
  counters: { mealsLogged: 0, workoutsCompleted: 0, yogaCompleted: 0, snacksLogged: 0, watchSyncs: 0, waterDays: 0, sleepsLogged: 0 },
  achievements: {}             // id -> ISO date
});

let S = load();
function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const s = Object.assign(defaultState(), JSON.parse(raw));
      // migrate old cm-based profiles to feet/inches
      if (s.profile && s.profile.height && s.profile.heightFt == null) {
        const totalIn = Math.round(s.profile.height / 2.54);
        s.profile.heightFt = Math.floor(totalIn / 12);
        s.profile.heightIn = totalIn % 12;
        delete s.profile.height;
      }
      return s;
    }
  } catch (e) { /* corrupted save = new game */ }
  return defaultState();
}
function save() { localStorage.setItem(LS_KEY, JSON.stringify(S)); }

// ---------- date helpers ----------
const fmtDate = d => d.toISOString().slice(0, 10);
const todayKey = () => fmtDate(new Date());
function mondayOf(d) {
  const x = new Date(d); const day = (x.getDay() + 6) % 7; // Mon=0
  x.setDate(x.getDate() - day); return fmtDate(x);
}
const weekKey = () => mondayOf(new Date());
const weekdayIdx = () => (new Date().getDay() + 6) % 7;

// ---------- units ----------
const toLbs = (st, lb) => st * 14 + lb;
function stLb(lbs) {
  const st = Math.floor(lbs / 14), lb = Math.round((lbs - st * 14) * 10) / 10;
  return `${st}st ${lb}lb`;
}

// ---------- XP / levels ----------
function level() { return Math.min(LEVEL_TITLES.length, Math.floor(Math.sqrt(S.xp / 25)) + 1); }
function xpForLevel(n) { return 25 * (n - 1) * (n - 1); }
function addXP(n) { S.xp += n; renderHUD(); }

// ---------- toasts ----------
const toastQueue = [];
let toastBusy = false;
function toast(headline, name, body, reward, isAch) {
  toastQueue.push({ headline, name, body, reward, isAch });
  pumpToasts();
}
function pumpToasts() {
  if (toastBusy || !toastQueue.length) return;
  toastBusy = true;
  const t = toastQueue.shift();
  const el = document.createElement("div");
  el.className = "toast" + (t.isAch ? " ach-toast" : "");
  el.innerHTML = `<div class="t-head">${t.headline}</div>
    <div class="t-name">${t.name}</div>
    <div class="t-body">${t.body || ""}</div>
    ${t.reward ? `<div class="t-reward">Reward: ${t.reward}</div>` : ""}`;
  el.onclick = () => el.remove();
  document.getElementById("toasts").appendChild(el);
  setTimeout(() => { el.remove(); toastBusy = false; pumpToasts(); }, t.isAch ? 7000 : 4000);
}
function systemSay(name, body) { toast("«SYSTEM ANNOUNCEMENT»", name, body, null, false); }

// ---------- achievements ----------
function unlock(id) {
  if (S.achievements[id]) return;
  const a = ACHIEVEMENTS.find(x => x.id === id);
  if (!a) return;
  S.achievements[id] = new Date().toISOString();
  toast("🏆 New Achievement!", `${a.icon} ${a.name}`, a.desc, a.reward, true);
  save();
  renderAchievements();
}
function lostLbs() {
  if (!S.profile || !S.weights.length) return 0;
  const start = toLbs(S.profile.startSt, S.profile.startLb);
  const current = S.weights[S.weights.length - 1].lbs;
  return Math.max(0, start - current);
}
function streakDays() {
  let n = 0; const d = new Date();
  while (true) {
    const k = fmtDate(d);
    const day = S.mealLog[k];
    if (day && Object.values(day).some(v => v && v.logged)) { n++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return n;
}
function checkAchievements() {
  if (S.profile) unlock("charSheet");
  if (S.counters.mealsLogged >= 1) unlock("firstMeal");
  if (S.counters.mealsLogged >= 50) unlock("meals50");
  if (S.counters.workoutsCompleted >= 1) unlock("firstWorkout");
  if (S.counters.workoutsCompleted >= 10) unlock("workouts10");
  if (S.counters.yogaCompleted >= 1) unlock("firstYoga");
  if (S.counters.snacksLogged >= 1) unlock("snackLogged");
  if (S.weights.length >= 1) unlock("firstWeighIn");
  if ((S.counters.watchSyncs || 0) >= 1) unlock("watchSync");
  if ((S.counters.sleepsLogged || 0) >= 1) unlock("firstSleep");
  if ((S.counters.waterDays || 0) >= 1) unlock("waterDay");
  if (waterStreak() >= 7) unlock("waterWeek");
  if (S.listGenerated) unlock("shoppingList");
  if (streakDays() >= 7) unlock("streak7");
  const wk = S.completedWorkouts[weekKey()] || {};
  if (wk.w1 && wk.w2 && wk.w3) unlock("fullWeek");
  const lost = lostLbs();
  if (lost >= 7) unlock("lost7");
  if (lost >= 14) unlock("lost14");
  if (lost >= 28) unlock("lost28");
  if (lost >= 42) unlock("lost42");
  if (level() >= 5) unlock("level5");
}

// ============================================================
// HUD
// ============================================================
function renderHUD() {
  const lv = level();
  document.getElementById("hud-level").textContent = lv;
  document.getElementById("hud-title").textContent = LEVEL_TITLES[lv - 1];
  const cur = xpForLevel(lv), next = xpForLevel(lv + 1);
  const pct = Math.min(100, Math.round(((S.xp - cur) / (next - cur)) * 100));
  document.getElementById("hud-xpfill").style.width = pct + "%";
  document.getElementById("hud-xplabel").textContent = `${S.xp} XP — ${next - S.xp} to level ${lv + 1}`;
  const goal = S.profile ? S.profile.goalLb : 42;
  const floorsTotal = Math.ceil(goal / 7);
  const floorsCleared = Math.min(floorsTotal, Math.floor(lostLbs() / 7));
  document.getElementById("hud-floors").textContent = `${floorsCleared} / ${floorsTotal}`;
}

// ============================================================
// CHARACTER SHEET
// ============================================================
function calcCalories(p) {
  const kg = toLbs(p.startSt, p.startLb) * 0.453592;
  const latest = S.weights.length ? S.weights[S.weights.length - 1].lbs * 0.453592 : kg;
  const cm = (p.heightFt * 12 + p.heightIn) * 2.54;
  const bmr = Math.round(10 * latest + 6.25 * cm - 5 * p.age + (p.sex === "m" ? 5 : -161));
  const tdee = Math.round(bmr * p.activity);
  const floor = p.sex === "m" ? 1500 : 1200;
  const target = Math.max(floor, tdee - 600);
  const rate = Math.round(((tdee - target) * 7 / 3500) * 10) / 10;
  return { bmr, tdee, target, rate };
}
function renderProfile() {
  const p = S.profile;
  if (!p) return;
  document.getElementById("p-name").value = p.name;
  document.getElementById("p-sex").value = p.sex;
  document.getElementById("p-age").value = p.age;
  document.getElementById("p-ft").value = p.heightFt;
  document.getElementById("p-in").value = p.heightIn;
  document.getElementById("p-st").value = p.startSt;
  document.getElementById("p-lb").value = p.startLb;
  document.getElementById("p-goal").value = p.goalLb;
  document.getElementById("p-activity").value = p.activity;
  const c = calcCalories(p);
  document.getElementById("calorie-cards").style.display = "flex";
  document.getElementById("c-bmr").textContent = c.bmr;
  document.getElementById("c-tdee").textContent = c.tdee;
  document.getElementById("c-target").textContent = c.target;
  document.getElementById("c-rate").textContent = c.rate + " lb";
}
document.getElementById("save-profile").onclick = () => {
  const name = document.getElementById("p-name").value.trim() || "Ben";
  const age = +document.getElementById("p-age").value;
  const heightFt = +document.getElementById("p-ft").value, heightIn = +document.getElementById("p-in").value || 0;
  const st = +document.getElementById("p-st").value, lb = +document.getElementById("p-lb").value || 0;
  if (!age || !heightFt || !st) { systemSay("Insufficient Data", "The System requires age, height and starting weight. It cannot compute calories from vibes."); return; }
  S.profile = {
    name, age, heightFt, heightIn, startSt: st, startLb: lb,
    sex: document.getElementById("p-sex").value,
    goalLb: +document.getElementById("p-goal").value,
    activity: +document.getElementById("p-activity").value
  };
  save(); renderProfile(); renderWeights(); renderHUD(); checkAchievements();
  systemSay("Character Saved", `Welcome to the crawl, ${name}. Your daily target is ${calcCalories(S.profile).target} kcal. Spend it wisely.`);
};

// ---------- weight log ----------
document.getElementById("log-weight").onclick = () => {
  const st = +document.getElementById("w-st").value, lb = +document.getElementById("w-lb").value || 0;
  if (!st) { systemSay("Missing Number", "The scale said something. Type it in."); return; }
  const prev = lostLbs();
  S.weights.push({ date: todayKey(), lbs: toLbs(st, lb) });
  addXP(15); save(); renderWeights(); renderProfile(); renderHUD(); checkAchievements();
  const lost = lostLbs();
  if (lost > prev) systemSay("Weigh-In Logged", `${stLb(toLbs(st, lb))}. Total lost: ${stLb(lost)}. The dungeon shrinks around you.`);
  else systemSay("Weigh-In Logged", "The number is the number. Trends matter, single weigh-ins don't. Crawl on.");
};
function renderWeights() {
  const cur = S.weights.length ? S.weights[S.weights.length - 1].lbs : (S.profile ? toLbs(S.profile.startSt, S.profile.startLb) : null);
  document.getElementById("w-current").textContent = cur ? stLb(cur) : "–";
  document.getElementById("w-lost").textContent = S.weights.length ? stLb(lostLbs()) : "–";
  const goal = S.profile ? S.profile.goalLb : 42;
  document.getElementById("w-togo").textContent = S.profile ? stLb(Math.max(0, goal - lostLbs())) : "–";

  // floors
  const wrap = document.getElementById("floors");
  wrap.innerHTML = "";
  const total = Math.ceil(goal / 7);
  for (let i = 1; i <= total; i++) {
    const boss = (i * 7) % 14 === 0;
    const cleared = lostLbs() >= i * 7;
    const el = document.createElement("div");
    el.className = "floor" + (cleared ? " cleared" : "") + (boss ? " boss" : "");
    el.innerHTML = `<span class="icon">${cleared ? "✅" : boss ? "👹" : "🚪"}</span>Floor ${i}<br><span class="small">-${i * 7} lb${boss ? " (BOSS)" : ""}</span>`;
    wrap.appendChild(el);
  }

  // chart
  const chart = document.getElementById("chart");
  if (S.weights.length < 2) {
    if (S.weights.length === 1) chart.innerHTML = `<p class="muted small" style="padding:10px">First data point logged (${stLb(S.weights[0].lbs)}). One more weigh-in and the descent chart appears.</p>`;
    return;
  }
  const w = 640, h = 160, pad = 30;
  const vals = S.weights.map(x => x.lbs);
  const min = Math.min(...vals) - 2, max = Math.max(...vals) + 2;
  const pts = vals.map((v, i) => {
    const x = pad + (i / (vals.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / (max - min)) * (h - pad * 2);
    return [x, y];
  });
  const line = pts.map(p => p.join(",")).join(" ");
  chart.innerHTML = `<svg viewBox="0 0 ${w} ${h}" style="width:100%">
    <polyline points="${line}" fill="none" stroke="#e8b44a" stroke-width="2.5"/>
    ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#5bc46a"><title>${S.weights[i].date}: ${stLb(vals[i])}</title></circle>`).join("")}
    <text x="${pad}" y="14" fill="#9a92a8" font-size="11">${stLb(Math.max(...vals))}</text>
    <text x="${pad}" y="${h - 6}" fill="#9a92a8" font-size="11">${stLb(Math.min(...vals))}</text>
  </svg>`;
}

// ============================================================
// APPLE WATCH (via iPhone Shortcut URL params, or manual entry)
// ============================================================
function ingestWatch(burn, mins, date, silent) {
  date = date || todayKey();
  burn = Math.max(0, Math.round(burn) || 0);
  mins = Math.max(0, Math.round(mins) || 0);
  if (!burn && !mins) return;
  if (!S.watch) S.watch = {};
  const first = !S.watch[date];
  S.watch[date] = { burn, mins };
  if (first) {
    S.counters.watchSyncs = (S.counters.watchSyncs || 0) + 1;
    addXP(Math.min(30, Math.round(burn / 50) + Math.round(mins / 5)));
  }
  save(); renderWatch(); renderMeals(); checkAchievements();
  if (!silent) systemSay("Watch Data Assimilated", `${burn} active kcal and ${mins} exercise minutes absorbed from the wrist-mounted informant. The System sees everything now.`);
}
function renderWatch() {
  const w = (S.watch || {})[todayKey()];
  document.getElementById("aw-today").textContent = w
    ? `Today's report: ${w.burn} active kcal burned · ${w.mins} exercise minutes. (Re-filing replaces today's numbers — no double-dipping, Crawler.)`
    : "No report filed today.";
}
document.getElementById("aw-save").onclick = () => {
  ingestWatch(+document.getElementById("aw-burn").value, +document.getElementById("aw-mins").value);
};
// ingest from URL: index.html?burn=450&mins=32&sleep=7.5 (sent by the iPhone Shortcut)
(function watchFromURL() {
  const q = new URLSearchParams(location.search);
  if (!q.has("burn") && !q.has("mins") && !q.has("sleep")) return;
  setTimeout(() => {
    ingestWatch(+q.get("burn"), +q.get("mins"), q.get("date"));
    if (+q.get("sleep") > 0) ingestSleep(+q.get("sleep"), q.get("date"), true);
  }, 300);
  history.replaceState(null, "", location.pathname); // clean URL so a refresh doesn't re-ingest
})();

// ============================================================
// CAMP VITALS (sleep & water)
// ============================================================
const WATER_GOAL = 8; // flasks (~250ml each, ≈2L)

function vitalsToday() {
  if (!S.vitals) S.vitals = {};
  const k = todayKey();
  if (!S.vitals[k]) S.vitals[k] = { water: 0, maxWater: 0, sleep: null };
  return S.vitals[k];
}
function waterStreak() {
  let n = 0; const d = new Date();
  // today doesn't break the streak if it's merely unfinished yet
  const today = (S.vitals || {})[todayKey()];
  if (today && today.water >= WATER_GOAL) n++;
  d.setDate(d.getDate() - 1);
  while (true) {
    const v = (S.vitals || {})[fmtDate(d)];
    if (v && v.water >= WATER_GOAL) { n++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return n;
}
function drinkFlask(i) {
  const v = vitalsToday();
  // tap an empty flask to fill up to it; tap a full flask to undo back to it
  const newCount = i < v.water ? i : i + 1;
  const gained = Math.max(0, newCount - (v.maxWater || 0));
  v.water = newCount;
  if (gained) {
    v.maxWater = newCount;
    addXP(gained * 2);
    if (newCount >= WATER_GOAL) {
      S.counters.waterDays = (S.counters.waterDays || 0) + 1;
      addXP(10);
      systemSay("Fully Hydrated", `All ${WATER_GOAL} flasks drained. +${gained * 2 + 10} XP. Your kidneys, the unsung support class, thank you.`);
    }
  }
  save(); renderVitals(); renderMeals(); checkAchievements();
}
function sleepComment(hrs) {
  if (hrs < 6) return `${hrs}h. That's not a long rest, Crawler, that's a cutscene. Expect a -2 to willpower saves today — plan your snacks accordingly.`;
  if (hrs <= 9) return `${hrs}h. A proper long rest. Hunger hormones suppressed, recovery buffed. The dungeon hates a well-slept crawler.`;
  return `${hrs}h. Hibernation protocol detected. Impressive, but the dungeon does eventually expect you to show up.`;
}
function ingestSleep(hrs, date, fromWatch) {
  if (isNaN(hrs)) return;
  if (hrs > 24) hrs = hrs / 60; // Shortcut sent minutes — convert
  hrs = Math.round(Math.min(16, Math.max(0, hrs)) * 10) / 10;
  date = date || todayKey();
  if (!S.vitals) S.vitals = {};
  if (!S.vitals[date]) S.vitals[date] = { water: 0, maxWater: 0, sleep: null };
  const v = S.vitals[date];
  const first = v.sleep == null;
  v.sleep = hrs;
  if (fromWatch) v.sleepAuto = true; else delete v.sleepAuto;
  if (first) {
    S.counters.sleepsLogged = (S.counters.sleepsLogged || 0) + 1;
    addXP(10);
  }
  save(); renderVitals(); checkAchievements();
  if (fromWatch) systemSay("Sleep Report Assimilated", `⌚ The wrist informant watched you sleep. ${sleepComment(hrs)}`);
  else systemSay("Rest Logged", sleepComment(hrs));
}
document.getElementById("sleep-save").onclick = () => {
  const raw = document.getElementById("sleep-hrs").value;
  if (raw === "") { systemSay("No Data", "The System cannot log a night it wasn't told about. Type the hours."); return; }
  ingestSleep(+raw);
};
function renderVitals() {
  const v = vitalsToday();
  const row = document.getElementById("flask-row");
  row.innerHTML = "";
  for (let i = 0; i < WATER_GOAL; i++) {
    const b = document.createElement("button");
    b.className = "flask" + (i < v.water ? " full" : "");
    b.textContent = "🧪";
    b.title = `Flask ${i + 1}`;
    b.onclick = () => drinkFlask(i);
    row.appendChild(b);
  }
  const streak = waterStreak();
  document.getElementById("water-status").textContent =
    `${v.water} / ${WATER_GOAL} flasks today (+2 XP each, +10 for the full set)` +
    (streak >= 2 ? ` · 🌊 ${streak}-day hydration streak` : "");
  document.getElementById("sleep-status").textContent = v.sleep != null
    ? `Last night: ${v.sleep}h logged${v.sleepAuto ? " ⌚ (reported by the wrist informant)" : ""}. (Re-logging replaces it — the System keeps one number per night.)`
    : "No rest logged today. Aim for 7–9 hours — it's the cheapest fat-loss buff in the game. Your Watch can file this automatically — see the setup guide.";
}

// ============================================================
// MESS HALL (daily meals)
// ============================================================
const SLOT_TYPES = ["breakfast", "lunch", "dinner", "snack"];
function todayLog() {
  const k = todayKey();
  if (!S.mealLog[k]) {
    const plan = S.week[weekdayIdx()];
    S.mealLog[k] = {};
    SLOT_TYPES.forEach(t => S.mealLog[k][t] = { id: plan[t], logged: false });
  }
  return S.mealLog[k];
}
function mealById(id) { return MEALS.find(m => m.id === id); }

function renderMeals() {
  const log = todayLog();
  const wrap = document.getElementById("meal-slots");
  wrap.innerHTML = "";
  SLOT_TYPES.forEach(type => {
    const slot = log[type];
    const meal = mealById(slot.id);
    const options = MEALS.filter(m => m.type === type)
      .map(m => `<option value="${m.id}" ${m.id === slot.id ? "selected" : ""}>${m.name} (${m.kcal} kcal)</option>`).join("");
    const div = document.createElement("div");
    div.className = "meal-slot";
    div.innerHTML = `
      <div class="slot-head">
        <span class="slot-type">${type}</span>
        <select data-type="${type}" ${slot.logged ? "disabled" : ""}>${options}</select>
        <button class="btn small secondary" data-reroll="${type}" ${slot.logged ? "disabled" : ""}>🎲</button>
        ${slot.logged
          ? `<span class="logged">✓ Eaten (+10 XP)</span>`
          : `<button class="btn small" data-log="${type}">Log It</button>`}
      </div>
      <div class="meal-detail">
        <div class="macros">${meal.kcal} kcal · ${meal.protein}g protein · ${meal.mins} min</div>
        <div>${meal.how}</div>
        <ul>${meal.ingredients.map(([k, q]) => `<li>${q} — ${INGREDIENTS[k].name}</li>`).join("")}</ul>
      </div>`;
    wrap.appendChild(div);
  });
  wrap.querySelectorAll("select").forEach(sel => sel.onchange = e => {
    todayLog()[e.target.dataset.type].id = e.target.value; save(); renderMeals();
  });
  wrap.querySelectorAll("[data-reroll]").forEach(b => b.onclick = () => {
    const type = b.dataset.reroll;
    const pool = MEALS.filter(m => m.type === type && m.id !== todayLog()[type].id);
    todayLog()[type].id = pool[Math.floor(Math.random() * pool.length)].id;
    save(); renderMeals();
  });
  wrap.querySelectorAll("[data-log]").forEach(b => b.onclick = () => {
    const type = b.dataset.log;
    todayLog()[type].logged = true;
    S.counters.mealsLogged++;
    if (type === "snack") S.counters.snacksLogged++;
    addXP(10); save(); renderMeals(); checkAchievements();
  });

  // kcal summary
  const target = S.profile ? calcCalories(S.profile).target : null;
  const eaten = SLOT_TYPES.reduce((sum, t) => sum + (log[t].logged ? mealById(log[t].id).kcal : 0), 0);
  const planned = SLOT_TYPES.reduce((sum, t) => sum + mealById(log[t].id).kcal, 0);
  const aw = (S.watch || {})[todayKey()];
  const vit = (S.vitals || {})[todayKey()];
  const awNote = (aw ? ` · ⌚ ${aw.burn} kcal burned, ${aw.mins} min exercise` : "")
    + (vit && vit.water ? ` · 💧 ${vit.water}/${WATER_GOAL} flasks` : "");
  document.getElementById("kcal-summary").innerHTML = target
    ? `Eaten: <b class="${eaten <= target ? "under" : "over"}">${eaten}</b> / ${target} kcal target · full day as planned: ${planned} kcal${awNote}`
    : `Planned day: ${planned} kcal — save your Character Sheet to get a personal target.${awNote}`;
}

// ============================================================
// THE BODEGA (weekly plan + shopping list)
// ============================================================
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function renderWeekPlan() {
  const wrap = document.getElementById("week-plan");
  wrap.innerHTML = `<h3>This Week's Menu</h3>` + S.week.map((d, i) => {
    const names = SLOT_TYPES.map(t => mealById(d[t]).name).join(" · ");
    const kcal = SLOT_TYPES.reduce((s, t) => s + mealById(d[t]).kcal, 0);
    return `<p class="muted small" style="margin:4px 0"><b style="color:var(--gold)">${DAY_NAMES[i]}</b> — ${names} <span style="color:var(--blue)">(${kcal} kcal)</span></p>`;
  }).join("");
}
document.getElementById("reroll-week").onclick = () => {
  S.week = S.week.map(() => {
    const pick = t => { const p = MEALS.filter(m => m.type === t); return p[Math.floor(Math.random() * p.length)].id; };
    return { breakfast: pick("breakfast"), lunch: pick("lunch"), dinner: pick("dinner"), snack: pick("snack") };
  });
  S.shopChecked = {};
  save(); renderWeekPlan(); document.getElementById("shop-list").innerHTML = "";
  systemSay("Menu Rerolled", "A new week of rations has been generated. Hit Generate to rebuild the loot list.");
};
document.getElementById("gen-list").onclick = () => {
  const counts = {};
  S.week.forEach(d => SLOT_TYPES.forEach(t => {
    mealById(d[t]).ingredients.forEach(([k]) => counts[k] = (counts[k] || 0) + 1);
  }));
  const keys = Object.keys(counts).sort((a, b) => INGREDIENTS[a].name.localeCompare(INGREDIENTS[b].name));
  const totals = [0, 0, 0, 0];
  const rows = keys.map(k => {
    const ing = INGREDIENTS[k];
    const best = Math.min(...ing.prices);
    ing.prices.forEach((p, i) => totals[i] += p);
    const got = S.shopChecked[k];
    return `<tr class="${got ? "got" : ""}">
      <td><input type="checkbox" data-got="${k}" ${got ? "checked" : ""}></td>
      <td>${ing.name}</td><td class="muted">${ing.pack}</td><td class="muted">${counts[k]} meal${counts[k] > 1 ? "s" : ""}</td>
      ${ing.prices.map(p => `<td class="price ${p === best ? "best" : ""}">£${p.toFixed(2)}</td>`).join("")}
    </tr>`;
  }).join("");
  const bestStore = totals.indexOf(Math.min(...totals));
  const mixed = keys.reduce((s, k) => s + Math.min(...INGREDIENTS[k].prices), 0);
  document.getElementById("shop-list").innerHTML = `
    <table class="shop">
      <thead><tr><th></th><th>Item</th><th>Pack</th><th>Used in</th>${STORES.map(s => `<th style="text-align:right">${s}</th>`).join("")}</tr></thead>
      <tbody>${rows}
        <tr class="totals"><td></td><td>TOTAL (one-store basket)</td><td></td><td></td>${totals.map(t => `<td class="price">£${t.toFixed(2)}</td>`).join("")}</tr>
      </tbody>
    </table>
    <div>
      <span class="store-pill">🏆 Cheapest single store: ${STORES[bestStore]} — £${totals[bestStore].toFixed(2)}</span>
      <span class="store-pill">🧌 Loot-goblin mode (cheapest item everywhere): £${mixed.toFixed(2)}</span>
    </div>
    <p class="muted small" style="margin-top:8px">Assumes a stocked spice rack and buys whole packs — staples like oats, rice and oil will roll over into future weeks, so real weekly spend drops fast after week one.</p>`;
  document.getElementById("shop-list").querySelectorAll("[data-got]").forEach(cb => cb.onchange = () => {
    S.shopChecked[cb.dataset.got] = cb.checked; save();
    cb.closest("tr").classList.toggle("got", cb.checked);
  });
  if (!S.listGenerated) { S.listGenerated = true; addXP(10); }
  save(); checkAchievements();
};

// ============================================================
// TRAINING GROUNDS
// ============================================================
function renderWorkouts() {
  document.getElementById("week-of").textContent = weekKey();
  const wk = weekKey();
  const ticks = S.ticks[wk] || {};
  const done = S.completedWorkouts[wk] || {};
  const wrap = document.getElementById("workouts");
  wrap.innerHTML = "";
  WORKOUTS.forEach(w => {
    const div = document.createElement("div");
    div.className = "workout panel";
    div.style.padding = "14px";
    div.innerHTML = `
      <div class="workout-head">
        <h3>${w.icon} ${w.name}</h3>
        ${done[w.id] ? `<span class="done-tag">✓ CLEARED THIS WEEK (+25 XP)</span>` : ""}
      </div>
      <p class="muted small">${w.blurb}</p>
      ${w.exercises.map(ex => `
        <div class="exercise" id="ex-${ex.id}">
          <div class="ex-head">
            <input type="checkbox" data-tick="${ex.id}" data-workout="${w.id}" ${ticks[ex.id] ? "checked" : ""}>
            <span class="ex-name ${ticks[ex.id] ? "ticked" : ""}">${ex.name}</span>
            <span class="sets">${ex.sets}</span>
            <button class="toggle-detail" data-toggle="${ex.id}">how-to & video</button>
          </div>
          <div class="detail">
            <div class="variant">🏠 <b>Home:</b> ${ex.home}</div>
            <div class="variant">🏋️ <b>Gym:</b> ${ex.gym}</div>
            <div style="margin-top:5px">${ex.desc}</div>
            <div class="safety">⚠️ ${ex.safety}</div>
            <a class="vid" href="${ex.video}" target="_blank" rel="noopener">▶ Watch how to do it safely</a>
          </div>
        </div>`).join("")}`;
    wrap.appendChild(div);
  });
  wrap.querySelectorAll("[data-toggle]").forEach(b => b.onclick = () => {
    document.getElementById("ex-" + b.dataset.toggle).classList.toggle("open");
  });
  wrap.querySelectorAll("[data-tick]").forEach(cb => cb.onchange = () => {
    const wk2 = weekKey();
    if (!S.ticks[wk2]) S.ticks[wk2] = {};
    S.ticks[wk2][cb.dataset.tick] = cb.checked;
    if (cb.checked) addXP(5);
    // workout complete?
    const w = WORKOUTS.find(x => x.id === cb.dataset.workout);
    const allDone = w.exercises.every(ex => S.ticks[wk2][ex.id]);
    if (!S.completedWorkouts[wk2]) S.completedWorkouts[wk2] = {};
    if (allDone && !S.completedWorkouts[wk2][w.id]) {
      S.completedWorkouts[wk2][w.id] = true;
      S.counters.workoutsCompleted++;
      if (w.id === "w3") S.counters.yogaCompleted++;
      addXP(25);
      systemSay("Workout Cleared", `${w.name} complete. +25 XP. Hydrate, crawler.`);
    }
    save(); renderWorkouts(); checkAchievements();
  });
}

// ============================================================
// TROPHY ROOM
// ============================================================
function renderAchievements() {
  const grid = document.getElementById("ach-grid");
  grid.innerHTML = ACHIEVEMENTS.map(a => {
    const un = S.achievements[a.id];
    return `<div class="ach ${un ? "unlocked" : "locked"}">
      <span class="icon">${un ? a.icon : "🔒"}</span>
      <div class="ach-name">${a.name}</div>
      ${un ? `<div class="ach-desc">${a.desc}</div><div class="ach-reward">Reward: ${a.reward}</div>
              <div class="ach-date">Unlocked ${un.slice(0, 10)}</div>`
           : `<div class="ach-desc">???</div>`}
    </div>`;
  }).join("");
}

// ============================================================
// TABS + INIT
// ============================================================
document.querySelectorAll("nav button").forEach(b => b.onclick = () => {
  document.querySelectorAll("nav button").forEach(x => x.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  document.getElementById("tab-" + b.dataset.tab).classList.add("active");
});

renderHUD();
renderProfile();
renderWeights();
renderWatch();
renderVitals();
renderMeals();
renderWeekPlan();
renderWorkouts();
renderAchievements();
if (!S.profile) {
  systemSay("Welcome to the Crawl", "Fill in your Character Sheet so the System can compute your daily calorie budget. Then eat, train, and descend.");
}
