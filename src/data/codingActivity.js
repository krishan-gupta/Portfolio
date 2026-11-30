export const GITHUB_USERNAME = 'krishan-gupta';
export const LEETCODE_USERNAME = 'krishan_gupta';

const CACHE_KEY = 'kg_coding_activity_v2';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const FETCH_TIMEOUT_MS = 6500;

function toIsoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function toUtcIsoDate(d) {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDateWindow() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // Start ~52 weeks ago aligned to Sunday
  const start = new Date(today);
  start.setDate(start.getDate() - 364);
  start.setDate(start.getDate() - start.getDay());

  const dates = [];
  const cursor = new Date(start);
  while (cursor <= today) {
    dates.push(toIsoDate(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

// Deterministic offline fallback so the grid renders cleanly even with no network
export function buildFallbackActivity() {
  const dates = getDateWindow();
  const days = dates.map((date, idx) => {
    const seed = (idx * 37 + 13) % 97;
    const isActive = seed < 38;
    const github = isActive ? ((seed % 5) + (idx % 7 === 2 ? 2 : 0)) : 0;
    const leetcode = seed % 11 === 0 ? 2 : seed % 7 === 0 ? 1 : 0;
    return { date, github, leetcode };
  });
  return {
    days,
    fetchedAt: null,
    source: 'offline',
  };
}

async function fetchJsonWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchGitHubMap() {
  const data = await fetchJsonWithTimeout(
    `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
  );
  const map = {};
  if (Array.isArray(data?.contributions)) {
    for (const item of data.contributions) {
      if (item?.date) {
        map[item.date] = Number(item.count) || 0;
      }
    }
  }
  return map;
}

function parseLeetCodeCalendar(rawCalendar) {
  const map = {};
  const obj = typeof rawCalendar === 'string' ? JSON.parse(rawCalendar) : rawCalendar;
  if (!obj || typeof obj !== 'object') return map;

  for (const [ts, count] of Object.entries(obj)) {
    const ms = Number(ts) * 1000;
    if (!Number.isFinite(ms)) continue;
    const iso = toUtcIsoDate(new Date(ms));
    map[iso] = (map[iso] || 0) + (Number(count) || 0);
  }
  return map;
}

async function fetchLeetCodeMap() {
  try {
    const data = await fetchJsonWithTimeout(
      `/api/leetcode?username=${encodeURIComponent(LEETCODE_USERNAME)}`
    );
    if (data?.submissionCalendar) {
      return parseLeetCodeCalendar(data.submissionCalendar);
    }
  } catch {
    // Fallback to public proxy if /api/leetcode is unavailable (e.g. static preview)
  }

  const fallbackData = await fetchJsonWithTimeout(
    `https://alfa-leetcode-api.onrender.com/${LEETCODE_USERNAME}/calendar`
  );
  if (fallbackData?.submissionCalendar) {
    return parseLeetCodeCalendar(fallbackData.submissionCalendar);
  }
  throw new Error('LeetCode calendar unavailable');
}

export function readCachedActivity() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.days) || parsed.days.length === 0) return null;
    return {
      days: parsed.days,
      fetchedAt: parsed.fetchedAt || null,
      source: parsed.source || 'cached',
    };
  } catch {
    return null;
  }
}

function writeCachedActivity(days, source) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        days,
        source,
        fetchedAt: Date.now(),
      })
    );
  } catch {
    /* ignore storage quota errors */
  }
}

export function isCacheFresh(cached) {
  if (!cached?.fetchedAt || cached.source !== 'live') return false;
  return Date.now() - cached.fetchedAt < CACHE_TTL_MS;
}

export async function loadCodingActivity() {
  const cached = readCachedActivity();
  const dates = getDateWindow();

  const [ghResult, lcResult] = await Promise.allSettled([
    fetchGitHubMap(),
    fetchLeetCodeMap(),
  ]);

  const ghOk = ghResult.status === 'fulfilled';
  const lcOk = lcResult.status === 'fulfilled';

  // If both failed, use cached live data if available, otherwise offline fallback
  if (!ghOk && !lcOk) {
    return cached || buildFallbackActivity();
  }

  // Merge live data with cached/0 for whichever source succeeded
  const cachedByDate = {};
  if (cached?.days) {
    for (const d of cached.days) {
      cachedByDate[d.date] = d;
    }
  }

  const ghMap = ghOk ? ghResult.value : null;
  const lcMap = lcOk ? lcResult.value : null;

  const days = dates.map((date) => ({
    date,
    github: ghMap ? (ghMap[date] || 0) : (cachedByDate[date]?.github || 0),
    leetcode: lcMap ? (lcMap[date] || 0) : (cachedByDate[date]?.leetcode || 0),
  }));

  const source = ghOk && lcOk ? 'live' : 'partial';
  writeCachedActivity(days, source);

  return {
    days,
    fetchedAt: Date.now(),
    source,
  };
}
