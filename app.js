const activityTypes = [
  { id: "water", icon: "💧", title: "Water tracker", detail: "Keep track of glasses and hydration.", category: "wellness", unit: "glasses", step: 1 },
  { id: "exercise", icon: "🏋️", title: "Exercise tracker", detail: "Record a workout or movement session.", category: "movement", unit: "minutes", step: 5 },
  { id: "caloriesburned", icon: "🔥", title: "Calories burned", detail: "Optionally enter a manual workout estimate.", category: "movement", unit: "kcal", step: 10 },
  { id: "running", icon: "🏃", title: "Running tracker", detail: "Log distance covered on a run.", category: "movement", unit: "km", step: 0.1 },
  { id: "walking", icon: "🚶", title: "Walking tracker", detail: "Record a walk or your step count.", category: "movement", unit: "steps", step: 100 },
  { id: "cycling", icon: "🚴", title: "Cycling tracker", detail: "Log a ride or cycling distance.", category: "movement", unit: "km", step: 0.1 },
  { id: "yoga", icon: "🧘", title: "Yoga tracker", detail: "Make a note of your yoga practice.", category: "wellness", unit: "minutes", step: 5 },
  { id: "stretching", icon: "🌿", title: "Stretching tracker", detail: "Track a little mobility and stretching.", category: "movement", unit: "minutes", step: 1 },
  { id: "meditation", icon: "🪷", title: "Meditation tracker", detail: "Log time spent in mindfulness.", category: "wellness", unit: "minutes", step: 1 },
  { id: "breathing", icon: "🌬️", title: "Breathing exercise", detail: "Record a calming breathing session.", category: "wellness", unit: "minutes", step: 1 },
  { id: "reading", icon: "📚", title: "Reading tracker", detail: "Track pages read or reading time.", category: "learning", unit: "pages", step: 1 },
  { id: "journal", icon: "📓", title: "Journal writing", detail: "Save a reflection from your day.", category: "wellness", unit: "minutes", step: 1 },
  { id: "gratitude", icon: "💛", title: "Gratitude journal", detail: "Capture something you appreciate.", category: "wellness", unit: "entries", step: 1 },
  { id: "mood", icon: "🙂", title: "Mood journal", detail: "Check in and notice how you feel.", category: "wellness", unit: "check-ins", step: 1 },
  { id: "habits", icon: "🔁", title: "Habit tracker", detail: "Log a habit you are building.", category: "wellness", unit: "habits", step: 1 },
  { id: "sleep", icon: "🌙", title: "Sleep log", detail: "Record your rest duration in hours.", category: "wellness", unit: "hours", step: 0.5 },
  { id: "meals", icon: "🥗", title: "Healthy meal log", detail: "Keep a mindful note of a meal.", category: "wellness", unit: "meals", step: 1 },
  { id: "calories", icon: "🍎", title: "Calorie counter", detail: "Manually record a calorie estimate.", category: "wellness", unit: "kcal", step: 50 },
  { id: "planner", icon: "🗓️", title: "Daily planner", detail: "Log a planned task or appointment.", category: "productivity", unit: "tasks", step: 1 },
  { id: "todo", icon: "☑️", title: "To-do list", detail: "Track a task you finished today.", category: "productivity", unit: "tasks", step: 1 },
  { id: "study", icon: "✏️", title: "Study session", detail: "Record focused learning time.", category: "learning", unit: "minutes", step: 5 },
  { id: "focus", icon: "⏱️", title: "Pomodoro & focus", detail: "Track a focus session in minutes.", category: "productivity", unit: "minutes", step: 5 },
  { id: "goals", icon: "🎯", title: "Goal manager", detail: "Log progress toward a personal goal.", category: "productivity", unit: "steps", step: 1 },
  { id: "challenges", icon: "🏅", title: "Personal challenges", detail: "Track a self-improvement challenge.", category: "wellness", unit: "challenges", step: 1 },
  { id: "rewards", icon: "🎁", title: "Rewards & points", detail: "Celebrate a small win with points.", category: "wellness", unit: "points", step: 10 },
  { id: "screentime", icon: "📵", title: "Screen-time check-in", detail: "Manually record a screen-time estimate.", category: "wellness", unit: "hours", step: 0.5 },
  { id: "weight", icon: "⚖️", title: "Weight check-in", detail: "Optionally track a measurement over time.", category: "wellness", unit: "kg", step: 0.1 },
];

const moods = [
  { id: "great", icon: "😄", label: "Great" },
  { id: "good", icon: "🙂", label: "Good" },
  { id: "okay", icon: "😐", label: "Okay" },
  { id: "low", icon: "😔", label: "Low" },
  { id: "tough", icon: "😣", label: "Tough" },
];

const profileFields = [
  { id: "name", label: "Full name", placeholder: "Your name" },
  { id: "username", label: "Username", placeholder: "Choose a username" },
  { id: "age", label: "Age", type: "number", placeholder: "Optional" },
  { id: "gender", label: "Gender", placeholder: "Optional" },
  { id: "email", label: "Email address", type: "email", placeholder: "you@example.com" },
  { id: "phone", label: "Phone number", type: "tel", placeholder: "Optional" },
  { id: "birthday", label: "Date of birth", type: "date" },
  { id: "bio", label: "Biography", wide: true, placeholder: "A little about you…" },
  { id: "height", label: "Height", placeholder: "Optional, e.g. 170 cm" },
  { id: "weight", label: "Weight", placeholder: "Optional, e.g. 65 kg" },
  { id: "personalGoals", label: "Personal goals", placeholder: "What matters to you?" },
  { id: "wellnessGoals", label: "Wellness goals", placeholder: "How would you like to feel?" },
  { id: "fitnessGoals", label: "Fitness goals", placeholder: "Movement goals" },
  { id: "favoriteActivities", label: "Favorite activities", placeholder: "What do you enjoy?" },
  { id: "interests", label: "Interests & hobbies", placeholder: "Things you love" },
];

const quotes = [
  "You don’t have to do it all. Just take the next kind step.",
  "Rest is not a reward. It is part of the journey.",
  "Small steps still move you forward.",
  "You deserve the same kindness you give to others.",
  "Progress can be quiet. Keep showing up for yourself.",
  "A fresh start can begin in the middle of any day.",
  "Taking care of yourself is a practice, not a finish line.",
];

const challenges = [
  { title: "Make room to recharge", detail: "Take five minutes away from your screen and stretch or step outside." },
  { title: "Hydrate with care", detail: "Pause for a glass of water when you finish your next task." },
  { title: "Find a quiet moment", detail: "Take three slow breaths and notice how your body feels." },
  { title: "Get a little fresh air", detail: "Step outside or open a window for a few mindful minutes." },
  { title: "Celebrate a small win", detail: "Write down one thing you did today that you feel good about." },
  { title: "Make time to move", detail: "Try a short stretch or gentle walk at a pace that feels right." },
];

const todayKey = localDateKey(new Date());
const storageKey = "happy-habit-state";
const legacyStorageKey = "daywell-state";
const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
const state = stored ? JSON.parse(stored) : {};
state.createdAt = state.createdAt || todayKey;
state.days = state.days || {};
state.profile = state.profile || { name: "", username: "" };
state.days[todayKey] = state.days[todayKey] || {};
const today = state.days[todayKey];
today.goals = today.goals || {};
today.checklists = today.checklists || {};
today.activityLogs = today.activityLogs || [];
today.recent = today.recent || [];
let currentLogId = null;
let timerSeconds = 25 * 60;
let timerInterval = null;

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
  if (localStorage.getItem(legacyStorageKey)) localStorage.removeItem(legacyStorageKey);
}

function dayState(dateKey) {
  return state.days[dateKey] || { goals: {}, checklists: {}, activityLogs: [], recent: [] };
}

function daysBetween(start, end) {
  const dates = [];
  const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const finish = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  while (cursor <= finish) {
    dates.push(localDateKey(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function logsFor(days) {
  return days.reduce((all, date) => all.concat(dayState(date).activityLogs || []), []);
}

function completedGoals(day) {
  return Object.values(day.goals || {}).filter(Boolean).length;
}

function setTab(tabName) {
  const pageId = `page-${tabName.toLowerCase().replace(/\s+/g, "-")}`;
  document.querySelectorAll(".page").forEach((page) => {
    const active = page.id === pageId;
    page.hidden = !active;
    page.classList.toggle("is-visible", active);
  });
  document.querySelectorAll(".tab-button").forEach((button) => {
    const active = button.dataset.tab === tabName;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (tabName === "Dashboard") renderDashboard();
  if (tabName === "My Profile") renderProfile();
  if (tabName === "Homepage") renderHome();
}

function renderGoals() {
  const goals = [
    ["water", "Drink water mindfully"],
    ["move", "Move your body a little"],
    ["pause", "Take a mindful pause"],
    ["nourish", "Make time to nourish yourself"],
    ["reflect", "Write one kind thought"],
  ];
  document.querySelector("#home-goals").innerHTML = goals.map(([id, title]) => `
    <label class="checkin-row${today.goals[id] ? " is-done" : ""}">
      <input type="checkbox" data-goal="${id}" ${today.goals[id] ? "checked" : ""} />
      <span>${title}</span>
    </label>`).join("");
}

function updateHomeProgress() {
  const count = completedGoals(today);
  const percent = Math.round((count / 5) * 100);
  document.querySelector("#daily-percent").textContent = `${percent}%`;
  document.querySelector("#daily-ring").style.setProperty("--progress", `${percent}%`);
  document.querySelector("#daily-ring").setAttribute("aria-valuenow", percent);
  document.querySelector("#summary-goals").textContent = count;
  document.querySelector("#summary-water").textContent = today.water || 0;
  document.querySelector("#summary-mood").textContent = moods.find((mood) => mood.id === today.mood)?.icon || "—";
}

function updateWater() {
  const amount = Math.min(today.water || 0, 8);
  document.querySelector("#water-count").textContent = amount;
  const progress = document.querySelector("#water-progress");
  progress.setAttribute("aria-valuenow", amount);
  progress.querySelector("span").style.width = `${(amount / 8) * 100}%`;
  document.querySelector("#water-reminder").textContent = amount >= 8
    ? "You’ve reached your daily water goal. Nice work."
    : amount >= 5 ? "You’re getting close to your water goal." : "A sip of water is a lovely place to start.";
  updateHomeProgress();
}

function renderMood() {
  document.querySelector("#mood-options").innerHTML = moods.map((mood) => `
    <button class="mood-button${today.mood === mood.id ? " is-selected" : ""}" type="button" data-mood="${mood.id}" aria-pressed="${today.mood === mood.id}">
      <span>${mood.icon}</span><small>${mood.label}</small>
    </button>`).join("");
  document.querySelector("#mood-feedback").textContent = today.mood
    ? `Thanks for checking in. You’re feeling ${moods.find((mood) => mood.id === today.mood).label.toLowerCase()} today.`
    : "Every feeling is welcome here.";
}

function renderRecent() {
  const items = (today.recent || []).slice(-3).reverse();
  document.querySelector("#recent-activity").innerHTML = items.length
    ? items.map((item) => `<p class="recent-line"><span>✓</span> ${item}</p>`).join("")
    : "Your completed check-ins will appear here.";
  const won = completedGoals(today) + (today.activityLogs || []).length;
  document.querySelector("#achievement-title").textContent = won >= 1 ? "First step celebrated" : "Your journey starts here";
  document.querySelector("#achievement-copy").textContent = won >= 1 ? "You made a little time for yourself today. Keep it up." : "Complete a check-in to earn your first little win.";
}

function renderHome() {
  updateGreeting();
  const now = new Date();
  document.querySelector("#daily-quote p").textContent = quotes[Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000) % quotes.length];
  const challenge = challenges[Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000) % challenges.length];
  document.querySelector("#challenge-title").textContent = challenge.title;
  document.querySelector("#challenge-description").textContent = challenge.detail;
  document.querySelector("#streak-count").textContent = calculateStreak();
  document.querySelector("#sleep-time").value = today.sleepTime || "21:30";
  updateSleepReminder();
  document.querySelector("#quick-note").value = today.note || "";
  document.querySelector("#gratitude-entry").value = today.gratitude || "";
  const challengeButton = document.querySelector("#challenge-button");
  challengeButton.disabled = Boolean(today.challengeDone);
  challengeButton.textContent = today.challengeDone ? "Challenge complete ✓" : "I did this";
  renderGoals();
  renderMood();
  renderChecklist();
  renderPriorities();
  renderRecent();
  updateWater();
  updateHomeProgress();
}

function updateGreeting() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning ☀️" : hour < 17 ? "Good afternoon 🌤️" : "Good evening 🌙";
  const name = state.profile.name || "friend";
  document.querySelector("#greeting").textContent = `${greeting}, ${name}!`;
  document.querySelector("#today-date").textContent = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }).toUpperCase();
}

function calculateStreak() {
  let count = 0;
  const cursor = new Date();
  if (completedGoals(dayState(localDateKey(cursor))) === 0 && !(dayState(localDateKey(cursor)).activityLogs || []).length) cursor.setDate(cursor.getDate() - 1);
  while (count < 366) {
    const dateKey = localDateKey(cursor);
    const day = dayState(dateKey);
    if (completedGoals(day) === 0 && !(day.activityLogs || []).length) break;
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function calculateLongestStreak(dateKeys) {
  let longest = 0;
  let current = 0;
  let previousDateKey = null;
  dateKeys.sort().forEach((dateKey) => {
    const day = dayState(dateKey);
    if (completedGoals(day) === 0 && !(day.activityLogs || []).length) {
      current = 0;
      previousDateKey = null;
      return;
    }
    const expectedNext = previousDateKey ? new Date(`${previousDateKey}T12:00:00`) : null;
    if (expectedNext) expectedNext.setDate(expectedNext.getDate() + 1);
    const consecutive = expectedNext && localDateKey(expectedNext) === dateKey;
    current = consecutive ? current + 1 : 1;
    longest = Math.max(longest, current);
    previousDateKey = dateKey;
  });
  return longest;
}

function renderChecklist() {
  document.querySelectorAll("[data-checklist]").forEach((input) => {
    input.checked = Boolean(today.checklists[input.dataset.checklist]);
  });
}

function renderPriorities() {
  const priorities = today.priorities || ["Take a moment for myself", "Move a little", "Finish one important task"];
  document.querySelector("#priority-list").innerHTML = priorities.map((text, index) => `
    <label class="priority-row"><span>${index + 1}</span><input type="text" data-priority="${index}" value="${escapeAttribute(text)}" aria-label="Priority ${index + 1}" /></label>`).join("");
}

function escapeAttribute(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function updateSleepReminder() {
  const time = document.querySelector("#sleep-time").value || "21:30";
  today.sleepTime = time;
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;
  const isBedtime = hours * 60 + minutes <= new Date().getHours() * 60 + new Date().getMinutes();
  document.querySelector("#sleep-message").textContent = isBedtime
    ? `It’s wind-down time. Give yourself a calm moment.`
    : `Your reminder is set for ${displayHour}:${String(minutes).padStart(2, "0")} ${suffix}.`;
}

function renderActivityCatalog(filter = "all") {
  const visible = activityTypes.filter((item) => filter === "all" || item.category === filter);
  document.querySelector("#activity-catalog").innerHTML = visible.map((item) => {
    const logs = (today.activityLogs || []).filter((log) => log.id === item.id);
    const total = logs.reduce((sum, log) => sum + Number(log.value || 0), 0);
    return `<article class="card activity-card">
      <span class="activity-card-icon">${item.icon}</span>
      <div class="activity-card-copy"><span class="activity-category">${item.category}</span><h2>${item.title}</h2><p class="muted">${item.detail}</p>
        <p class="activity-total">${logs.length ? `${formatNumber(total)} ${item.unit} · ${logs.length} ${logs.length === 1 ? "entry" : "entries"} today` : "No entries today yet"}</p></div>
      <button class="outline-button" type="button" data-log="${item.id}">＋ Log</button>
    </article>`;
  }).join("");
  document.querySelector("#activity-count").textContent = (today.activityLogs || []).length;
}

function formatNumber(number) {
  return Number.isInteger(number) ? String(number) : Number(number.toFixed(1)).toString();
}

function openLogDialog(id) {
  const activity = activityTypes.find((item) => item.id === id);
  if (!activity) return;
  currentLogId = id;
  document.querySelector("#dialog-title").textContent = activity.title;
  document.querySelector("#dialog-description").textContent = activity.detail;
  document.querySelector("#log-value-label").textContent = `Amount (${activity.unit})`;
  document.querySelector("#log-unit").textContent = activity.unit;
  const input = document.querySelector("#log-value");
  input.step = activity.step;
  input.min = activity.step;
  input.value = activity.id === "water" ? "1" : "";
  input.placeholder = activity.id === "water" ? "1" : "Enter an amount";
  document.querySelector("#log-note").value = "";
  document.querySelector("#log-dialog").showModal();
  input.focus();
}

function addActivityLog() {
  const activity = activityTypes.find((item) => item.id === currentLogId);
  const value = Number(document.querySelector("#log-value").value);
  if (!activity || !Number.isFinite(value) || value <= 0) {
    document.querySelector("#log-value").focus();
    return false;
  }
  const note = document.querySelector("#log-note").value.trim();
  today.activityLogs.push({ id: activity.id, value, note, time: Date.now() });
  today.recent = today.recent || [];
  today.recent.push(`${activity.title} · ${formatNumber(value)} ${activity.unit}`);
  if (activity.id === "water") today.water = Math.min(8, (today.water || 0) + value);
  if (activity.id === "mood") today.mood = moods.find((mood) => mood.label.toLowerCase() === note.toLowerCase())?.id || today.mood;
  saveState();
  renderActivityCatalog(document.querySelector(".filter-button.is-selected").dataset.filter);
  renderHome();
  renderDashboard();
  return true;
}

function aggregateLogs(logs, id) {
  return logs.filter((log) => log.id === id).reduce((sum, log) => sum + Number(log.value || 0), 0);
}

function renderDashboard() {
  const now = new Date();
  const currentWeek = daysBetween(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6), now);
  const previousWeek = daysBetween(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 13), new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7));
  const weekLogs = logsFor(currentWeek);
  const previousLogs = logsFor(previousWeek);
  const weekGoals = currentWeek.reduce((sum, key) => sum + completedGoals(dayState(key)), 0);
  const prevGoals = previousWeek.reduce((sum, key) => sum + completedGoals(dayState(key)), 0);
  const dailyAverage = Math.round((weekGoals / 35) * 100);
  const progressPercent = Math.min(100, Math.round((weekLogs.length + weekGoals) / (7 * 5 + 7) * 100));
  document.querySelector("#weekly-percent").textContent = `${progressPercent}%`;
  document.querySelector("#weekly-ring").style.setProperty("--progress", `${progressPercent}%`);
  document.querySelector("#weekly-habits").textContent = weekLogs.length;
  document.querySelector("#weekly-goals").textContent = weekGoals;
  document.querySelector("#weekly-consistency").textContent = `${dailyAverage}%`;
  document.querySelector("#weekly-rating").textContent = progressPercent >= 75 ? "Wonderful rhythm" : progressPercent >= 40 ? "Building consistency" : progressPercent > 0 ? "A growing start" : "Getting started";
  const comparison = (weekLogs.length + weekGoals) - (previousLogs.length + prevGoals);
  document.querySelector("#weekly-comparison").textContent = comparison > 0 ? `↑ ${comparison} more check-ins` : comparison < 0 ? `↓ ${Math.abs(comparison)} check-ins` : comparison === 0 && (weekLogs.length + weekGoals) ? "Keeping steady" : "No previous data";
  document.querySelector("#weekly-chart").innerHTML = currentWeek.map((key) => {
    const day = dayState(key);
    const count = (day.activityLogs || []).length + completedGoals(day);
    const pct = Math.min(100, Math.round(count / 6 * 100));
    return `<div class="mini-chart-day" title="${key}: ${count} check-ins"><span style="height:${pct}%"></span><small>${new Date(`${key}T12:00:00`).toLocaleDateString(undefined, { weekday: "narrow" })}</small></div>`;
  }).join("");

  const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const trackingStart = new Date(`${state.createdAt}T12:00:00`);
  const monthStart = trackingStart > firstOfMonth ? trackingStart : firstOfMonth;
  const monthKeys = daysBetween(monthStart, now);
  const monthLogs = logsFor(monthKeys);
  const monthGoals = monthKeys.reduce((sum, key) => sum + completedGoals(dayState(key)), 0);
  const activeDays = monthKeys.filter((key) => (dayState(key).activityLogs || []).length + completedGoals(dayState(key)) > 0).length;
  const pastMonthKeys = monthKeys.filter((key) => key < todayKey);
  const activePastDays = pastMonthKeys.filter((key) => (dayState(key).activityLogs || []).length + completedGoals(dayState(key)) > 0).length;
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
  const lastKeys = daysBetween(lastMonthStart, lastMonthEnd);
  const lastCount = logsFor(lastKeys).length + lastKeys.reduce((sum, key) => sum + completedGoals(dayState(key)), 0);
  const thisCount = monthLogs.length + monthGoals;
  const growth = lastCount ? Math.round(((thisCount - lastCount) / lastCount) * 100) : (thisCount ? 100 : 0);
  document.querySelector("#monthly-done").textContent = thisCount;
  document.querySelector("#monthly-missed").textContent = Math.max(0, pastMonthKeys.length - activePastDays);
  document.querySelector("#monthly-growth").textContent = `${growth > 0 ? "+" : ""}${growth}%`;
  document.querySelector("#monthly-trend").textContent = thisCount ? `${activeDays} active ${activeDays === 1 ? "day" : "days"} so far this month. Keep building at your own pace.` : "Your monthly trends will grow as you log activities.";
  renderCalendar(now);

  const yearKeys = daysBetween(new Date(now.getFullYear(), 0, 1), now);
  const monthlyCounts = Array.from({ length: now.getMonth() + 1 }, (_, month) => {
    const keys = daysBetween(new Date(now.getFullYear(), month, 1), new Date(now.getFullYear(), month + 1, 0));
    return { name: new Date(now.getFullYear(), month, 1).toLocaleDateString(undefined, { month: "short" }), count: logsFor(keys).length + keys.reduce((sum, key) => sum + completedGoals(dayState(key)), 0) };
  });
  const bestMonth = monthlyCounts.reduce((best, item) => item.count > best.count ? item : best, { name: "—", count: 0 });
  document.querySelector("#year-milestones").textContent = Math.floor((logsFor(yearKeys).length + yearKeys.reduce((sum, key) => sum + completedGoals(dayState(key)), 0)) / 10);
  document.querySelector("#year-streak").textContent = `${calculateLongestStreak(yearKeys)} days`;
  document.querySelector("#year-best-month").textContent = bestMonth.count ? bestMonth.name : "—";
  document.querySelector("#year-score").textContent = `${Math.round(Math.min(100, (logsFor(yearKeys).length + yearKeys.reduce((sum, key) => sum + completedGoals(dayState(key)), 0)) / Math.max(1, yearKeys.length * 2) * 100))}/100`;
  document.querySelector("#year-chart").innerHTML = monthlyCounts.map((month) => `<div class="year-chart-month" title="${month.name}: ${month.count} check-ins"><span style="height:${Math.min(100, month.count * 10)}%"></span><small>${month.name}</small></div>`).join("");
  renderAnalytics();
}

function renderCalendar(now) {
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  const leading = (first.getDay() + 6) % 7;
  const totalDays = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  document.querySelector("#calendar-heading").textContent = now.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const cells = [];
  for (let i = 0; i < leading; i++) cells.push("<span class=\"calendar-empty\"></span>");
  for (let day = 1; day <= totalDays; day++) {
    const key = localDateKey(new Date(now.getFullYear(), now.getMonth(), day));
    const data = dayState(key);
    const done = (data.activityLogs || []).length + completedGoals(data);
    cells.push(`<span class="calendar-day${key === todayKey ? " is-today" : ""}${done ? " has-activity" : ""}" title="${key}: ${done} check-ins">${day}</span>`);
  }
  document.querySelector("#calendar-grid").innerHTML = ["M", "T", "W", "T", "F", "S", "S"].map((day) => `<span class="calendar-weekday">${day}</span>`).join("") + cells.join("");
}

function renderAnalytics() {
  const now = new Date();
  const week = daysBetween(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6), now);
  const logs = logsFor(week);
  const data = [
    ["Water consumption", `${formatNumber(aggregateLogs(logs, "water"))} glasses`, "Daily, weekly and monthly hydration entries", "water"],
    ["Sleep analytics", logs.filter((log) => log.id === "sleep").length ? `${formatNumber(aggregateLogs(logs, "sleep") / logs.filter((log) => log.id === "sleep").length)} hrs avg` : "No entries yet", "Average duration from your sleep logs", "sleep"],
    ["Exercise analytics", `${formatNumber(aggregateLogs(logs, "exercise"))} min`, "Exercise minutes recorded", "exercise"],
    ["Reading analytics", `${formatNumber(aggregateLogs(logs, "reading"))} pages`, "Pages or time recorded", "reading"],
    ["Habit completion", `${Math.round((logs.filter((log) => log.id === "habits").length / 7) * 100)}%`, "Habit check-ins this week", "habits"],
    ["Mood trends", logs.filter((log) => log.id === "mood").length ? `${logs.filter((log) => log.id === "mood").length} check-ins` : "No entries yet", "Mood patterns from your check-ins", "mood"],
    ["Productivity score", `${Math.min(100, logs.filter((log) => ["todo", "planner", "focus", "study"].includes(log.id)).length * 10)}/100`, "Based on tasks and focus entries", "todo"],
    ["Wellness score", `${Math.min(100, Math.round((logs.length / 14) * 100))}/100`, "A simple reflection of logged care", "meditation"],
    ["Focus time", `${formatNumber(aggregateLogs(logs, "focus"))} min`, "Pomodoro and focus sessions", "focus"],
    ["Screen time", `${formatNumber(aggregateLogs(logs, "screentime"))} hrs`, "Manual screen-time estimates", "screentime"],
    ["Calories burned", `${formatNumber(aggregateLogs(logs, "caloriesburned"))} kcal`, "Optional manual workout estimates", "caloriesburned"],
    ["Weight progress", logs.filter((log) => log.id === "weight").length ? `${formatNumber(logs.filter((log) => log.id === "weight").slice(-1)[0].value)} kg` : "No entries yet", "Optional manual check-ins", "weight"],
    ["Steps analytics", `${formatNumber(aggregateLogs(logs, "walking"))} steps`, "Walking entries logged this week", "walking"],
    ["Challenge completion", `${logs.filter((log) => log.id === "challenges").length} completed`, "Challenge check-ins", "challenges"],
    ["Achievement progress", `${Math.min(100, (completedGoals(today) + today.activityLogs.length) * 10)}%`, "Progress toward small milestones", "goals"],
    ["Personal bests", `${Math.max(0, ...Object.values(state.days).map((day) => day.activityLogs?.length || 0))} logs`, "Most activity logs in one day", "habits"],
    ["Life balance index", `${Math.min(100, new Set(logs.map((log) => log.id)).size * 8)}/100`, "Variety across your tracked activities", "goals"],
    ["Activity heat map", `${week.filter((key) => (dayState(key).activityLogs || []).length).length} active days`, "Recent activity at a glance", "habits"],
    ["Milestone tracker", `${logs.length} / 10`, "Entries toward your next milestone", "rewards"],
    ["Personal growth", `${Math.min(100, logs.length * 5)}%`, "A reflection of your recent check-ins", "goals"],
  ];
  document.querySelector("#analytics-grid").innerHTML = data.map(([title, value, detail, id]) => `<article class="card analytics-card"><p class="eyebrow">${title}</p><strong>${value}</strong><p class="muted">${detail}</p><button class="text-link" type="button" data-analytics-log="${id}">Log this <span aria-hidden="true">→</span></button></article>`).join("");
}

function renderProfile() {
  const profile = state.profile;
  document.querySelector("#profile-name-display").textContent = profile.name || "Your name";
  document.querySelector("#profile-handle-display").textContent = `@${profile.username || "yourname"} · Taking it one day at a time`;
  document.querySelector("#profile-initial").textContent = (profile.name || "H").trim().charAt(0).toUpperCase();
  document.querySelector("#header-avatar").textContent = (profile.name || "H").trim().charAt(0).toUpperCase();
  const image = document.querySelector("#profile-image");
  image.hidden = !profile.avatar;
  image.src = profile.avatar || "";
  document.querySelector("#profile-initial").hidden = Boolean(profile.avatar);
  document.querySelector("#profile-form").innerHTML = profileFields.map((field) => `
    <label class="profile-field${field.wide ? " field-wide" : ""}"><span>${field.label}</span>
      ${field.id === "gender"
        ? `<select data-profile="${field.id}"><option value="">Prefer not to say</option>${["Woman", "Man", "Non-binary", "Self-describe"].map((option) => `<option${profile[field.id] === option ? " selected" : ""}>${option}</option>`).join("")}</select>`
        : field.wide
          ? `<textarea data-profile="${field.id}" rows="2" placeholder="${field.placeholder}">${escapeHtml(profile[field.id] || "")}</textarea>`
          : `<input data-profile="${field.id}" type="${field.type || "text"}" value="${escapeAttribute(profile[field.id] || "")}" placeholder="${field.placeholder || ""}" />`}
    </label>`).join("");
  const dayCount = Object.values(state.days).reduce((sum, day) => sum + (day.activityLogs || []).length, 0);
  const xp = dayCount * 10 + Object.values(state.days).reduce((sum, day) => sum + completedGoals(day) * 5, 0);
  const level = Math.floor(xp / 100) + 1;
  const stats = [
    ["Current streak", `${calculateStreak()} days`], ["Lifetime streak", `${calculateLongestStreak(Object.keys(state.days))} days`],
    ["Total XP points", `${xp} XP`], ["User rank", level > 5 ? "Care champion" : level > 2 ? "Growing" : "New leaf"],
    ["Achievements", `${Math.floor(xp / 50)} earned`], ["Badges", `${Math.floor(xp / 100)} unlocked`],
    ["Progress level", `Level ${level}`], ["Activities logged", `${dayCount}`],
  ];
  document.querySelector("#profile-stats").innerHTML = stats.map(([label, value]) => `<div><span class="eyebrow">${label}</span><strong>${value}</strong></div>`).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
}

function setupTimer() {
  document.querySelector("#timer-start").addEventListener("click", (event) => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      event.currentTarget.textContent = "Resume focus";
      return;
    }
    event.currentTarget.textContent = "Pause";
    timerInterval = setInterval(() => {
      timerSeconds -= 1;
      const minutes = Math.floor(timerSeconds / 60);
      const seconds = timerSeconds % 60;
      document.querySelector("#timer-display").textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerSeconds = 25 * 60;
        today.activityLogs.push({ id: "focus", value: 25, note: "Completed focus timer", time: Date.now() });
        today.recent.push("Focus timer · 25 minutes");
        saveState();
        renderHome();
        document.querySelector("#timer-display").textContent = "25:00";
        document.querySelector("#timer-start").textContent = "Start focus";
        window.alert("Focus session complete. Take a little breather.");
      }
    }, 1000);
  });
  document.querySelector("#timer-reset").addEventListener("click", () => {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 25 * 60;
    document.querySelector("#timer-display").textContent = "25:00";
    document.querySelector("#timer-start").textContent = "Start focus";
  });
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const tabButton = event.target.closest("[data-tab]");
  const tabLink = event.target.closest("[data-tab-link]");
  const logButton = event.target.closest("[data-log], [data-analytics-log]");
  const moodButton = event.target.closest("[data-mood]");
  const filterButton = event.target.closest("[data-filter]");
  const completeButton = event.target.closest("[data-complete]");
  if (tabButton) setTab(tabButton.dataset.tab);
  if (tabLink) {
    event.preventDefault();
    setTab(tabLink.dataset.tabLink);
  }
  if (event.target.closest("#add-water")) {
    today.water = Math.min(8, (today.water || 0) + 1);
    today.activityLogs.push({ id: "water", value: 1, note: "", time: Date.now() });
    today.recent.push("Water tracker · 1 glass");
    saveState();
    updateWater();
    renderActivityCatalog(document.querySelector(".filter-button.is-selected").dataset.filter);
    renderRecent();
  }
  if (logButton) openLogDialog(logButton.dataset.log || logButton.dataset.analyticsLog);
  if (moodButton) {
    today.mood = moodButton.dataset.mood;
    const mood = moods.find((item) => item.id === today.mood);
    today.activityLogs.push({ id: "mood", value: moods.indexOf(mood) + 1, note: mood.label, time: Date.now() });
    today.recent.push(`Mood check-in · ${mood.label}`);
    saveState();
    renderMood();
    renderRecent();
    updateHomeProgress();
  }
  if (filterButton) {
    document.querySelectorAll(".filter-button").forEach((button) => button.classList.toggle("is-selected", button === filterButton));
    renderActivityCatalog(filterButton.dataset.filter);
  }
  if (completeButton) {
    today.challengeDone = true;
    completeButton.textContent = "Challenge complete ✓";
    completeButton.disabled = true;
    today.recent.push("Daily challenge completed");
    saveState();
    renderRecent();
  }
  if (event.target.closest("#calendar-toggle")) {
    const button = event.target.closest("#calendar-toggle");
    const calendar = document.querySelector("#calendar-wrap");
    const expanded = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Hide calendar" : "Show calendar";
    calendar.hidden = !expanded;
  }
  if (event.target.closest(".save-gratitude")) {
    today.gratitude = document.querySelector("#gratitude-entry").value.trim();
    if (today.gratitude) today.recent.push("Gratitude reflection saved");
    saveState();
    renderRecent();
    event.target.closest(".save-gratitude").textContent = "Saved ✓";
  }
});

document.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement)) return;
  const goal = event.target.dataset.goal;
  const checklist = event.target.dataset.checklist;
  const profileKey = event.target.dataset.profile;
  if (goal) {
    today.goals[goal] = event.target.checked;
    if (event.target.checked) today.recent.push("Daily goal completed");
    saveState();
    renderGoals();
    updateHomeProgress();
    renderRecent();
  }
  if (checklist) {
    today.checklists[checklist] = event.target.checked;
    saveState();
  }
  if (profileKey) {
    state.profile[profileKey] = event.target.value;
    saveState();
    renderProfile();
    renderHome();
  }
  if (event.target.id === "sleep-time") {
    today.sleepTime = event.target.value;
    saveState();
    updateSleepReminder();
  }
  if (event.target.id === "avatar-upload" && event.target.files?.[0]) {
    const file = event.target.files[0];
    if (!file.type.startsWith("image/") || file.size > 2_000_000) {
      window.alert("Choose an image smaller than 2 MB.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      state.profile.avatar = reader.result;
      saveState();
      renderProfile();
    });
    reader.readAsDataURL(file);
  }
});

document.addEventListener("input", (event) => {
  if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) return;
  if (event.target.id === "quick-note") {
    today.note = event.target.value;
    saveState();
    document.querySelector("#note-status").textContent = "Saved just now · only in this browser";
  }
  if (event.target.dataset.priority !== undefined) {
    const priorities = today.priorities || ["Take a moment for myself", "Move a little", "Finish one important task"];
    priorities[Number(event.target.dataset.priority)] = event.target.value;
    today.priorities = priorities;
    saveState();
  }
});

document.querySelector("#log-form").addEventListener("submit", (event) => {
  if (event.submitter?.id !== "save-log") return;
  if (!addActivityLog()) event.preventDefault();
});

document.querySelector("#sleep-time").addEventListener("input", updateSleepReminder);

renderHome();
renderActivityCatalog();
renderProfile();
setupTimer();
window.setInterval(() => {
  updateGreeting();
  updateSleepReminder();
}, 60_000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Happy Habit could not register its offline service worker.", error);
    });
  });
}
