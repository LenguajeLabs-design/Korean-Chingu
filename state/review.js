const day = 86400000;
const intervals = [1, 3, 7, 16];

// Box zero is a miss, immediately available for a short retry.
export function migrate(record = {}) {
  if (Number.isInteger(record.box) && record.box >= 0 && record.box <= 4 && Number.isFinite(record.due)) return record;
  const box = record.needsPractice || !record.attempts ? 0 : 2;
  return {...record, box, due: box ? (record.lastPracticedAt || 0) + intervals[box-1] * day : 0};
}

export function schedule(previous, grade, now = Date.now()) {
  const {box: current} = migrate(previous);
  const box = grade === "again" ? 0 : grade === "hard" ? 1 : Math.min(current + 1, 4);
  return {box, due: box ? now + intervals[box-1] * day : now};
}

export function reviewIds(progress, mode = "due", now = Date.now()) {
  const order = mode === "weak" ? (a,b) => b[1].misses - a[1].misses :
    mode === "said" ? (a,b) => b[1].saidAt - a[1].saidAt : (a,b) => a[1].due - b[1].due;
  return Object.entries(progress).map(([id,r]) => [id, migrate(r)])
    .filter(([,r]) => r.attempts > 0 && (mode === "weak" ? r.misses > 0 : mode === "said" ? r.saidAt > 0 : r.due <= now))
    .sort(order).map(([id]) => id);
}
