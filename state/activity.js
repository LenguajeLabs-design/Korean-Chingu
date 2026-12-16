const key = "korean-chingu-activity";
const dayNumber = (date = new Date()) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
let activity = {};
try { activity = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
export const plays = id => activity.rounds?.[id] || 0;
export function complete(id, xp) {
  const today = dayNumber();
  activity.days ||= {};
  activity.rounds ||= {};
  activity.days[today] = (activity.days[today] || 0) + 1;
  activity.rounds[id] = plays(id) + 1;
  activity.xp = (activity.xp || 0) + xp;
  try { localStorage.setItem(key, JSON.stringify(activity)); } catch {}
}
export function stats(departure) {
  const now = dayNumber();
  const days = activity.days || {};
  let streak = 0;
  for (let i = days[now] ? now : now - 1; days[i]; --i) streak++;
  const d = Date.parse(departure)/86400000 - now;
  const trip = !Number.isFinite(d) ? "" : d > 0 ? "D−" + d + " to Korea" : "Day " + (1-d) + " in Korea";
  return {streak, today:days[now] || 0, xp:activity.xp || 0, trip};
}
