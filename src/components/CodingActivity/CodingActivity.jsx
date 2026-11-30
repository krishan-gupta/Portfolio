import React, { useEffect, useMemo, useState } from 'react';
import {
  GITHUB_USERNAME,
  LEETCODE_USERNAME,
  buildFallbackActivity,
  isCacheFresh,
  loadCodingActivity,
  readCachedActivity,
} from '../../data/codingActivity';
import './CodingActivity.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function getLevel(count) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function formatDateLabel(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return `${MONTHS[dt.getMonth()]} ${dt.getDate()}, ${dt.getFullYear()}`;
}

export function CodingActivity() {
  const [activity, setActivity] = useState(() => readCachedActivity() || buildFallbackActivity());
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    let active = true;
    const cached = readCachedActivity();
    if (isCacheFresh(cached)) return undefined;

    loadCodingActivity().then((next) => {
      if (active && next?.days?.length) {
        setActivity(next);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    let githubTotal = 0;
    let leetcodeTotal = 0;
    let activeDays = 0;
    let bestStreak = 0;
    let run = 0;

    for (const d of activity.days) {
      githubTotal += d.github;
      leetcodeTotal += d.leetcode;
      const val = d.github + d.leetcode;
      if (val > 0) {
        activeDays += 1;
        run += 1;
        if (run > bestStreak) bestStreak = run;
      } else {
        run = 0;
      }
    }

    return {
      githubTotal,
      leetcodeTotal,
      total: githubTotal + leetcodeTotal,
      activeDays,
      bestStreak,
    };
  }, [activity.days]);

  const { weeks, monthLabels } = useMemo(() => {
    const cols = [];
    for (let i = 0; i < activity.days.length; i += 7) {
      cols.push(activity.days.slice(i, i + 7));
    }

    const labels = [];
    let lastMonth = -1;
    cols.forEach((week, colIdx) => {
      const firstDay = week[0];
      if (!firstDay) return;
      const monthIdx = Number(firstDay.date.split('-')[1]) - 1;
      if (monthIdx !== lastMonth) {
        labels.push({ colIdx, label: MONTHS[monthIdx] });
        lastMonth = monthIdx;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [activity.days]);

  const statusText =
    activity.source === 'live'
      ? 'Live sync'
      : activity.source === 'partial'
        ? 'Live + cached'
        : activity.source === 'cached'
          ? 'Saved cache'
          : 'Offline snapshot';

  return (
    <section id="activity" className="section coding-activity-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">04 // ACTIVITY</span>
          <h2 className="section-title">
            <span className="text-gradient">Engineering Activity</span>
          </h2>
          <p className="section-subtitle">
            Unified GitHub commits and LeetCode submissions across the past 12 months.
          </p>
        </div>

        <div className="activity-card">
          {/* Top Bar: Unified Label + Profile Links */}
          <div className="activity-toolbar">
            <span className="activity-source-badge">GITHUB + LEETCODE</span>

            <div className="activity-links">
              <span className="activity-status-pill" data-source={activity.source}>
                <span className="activity-status-dot" />
                {statusText}
              </span>
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="activity-profile-link"
              >
                GitHub &#8599;
              </a>
              <a
                href={`https://leetcode.com/u/${LEETCODE_USERNAME}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="activity-profile-link"
              >
                LeetCode &#8599;
              </a>
            </div>
          </div>

          {/* Summary Telemetry Strip */}
          <div className="activity-stats-strip">
            <div className="activity-stat">
              <span className="activity-stat-value">{stats.total}</span>
              <span className="activity-stat-label">Total Contributions</span>
            </div>
            <div className="activity-stat">
              <span className="activity-stat-value">{stats.githubTotal}</span>
              <span className="activity-stat-label">GitHub</span>
            </div>
            <div className="activity-stat">
              <span className="activity-stat-value">{stats.leetcodeTotal}</span>
              <span className="activity-stat-label">LeetCode</span>
            </div>
            <div className="activity-stat">
              <span className="activity-stat-value">{stats.activeDays}</span>
              <span className="activity-stat-label">Active Days</span>
            </div>
            <div className="activity-stat">
              <span className="activity-stat-value">{stats.bestStreak}d</span>
              <span className="activity-stat-label">Best Streak</span>
            </div>
          </div>

          {/* Heatmap Grid */}
          <div className="heatmap-scroll-wrap">
            <div className="heatmap-board" style={{ '--week-cols': weeks.length }}>
              {/* Month Labels */}
              <div className="heatmap-months" aria-hidden="true">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.colIdx}`}
                    className="heatmap-month-label"
                    style={{ gridColumnStart: m.colIdx + 1 }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              <div className="heatmap-body">
                {/* Day-of-week labels */}
                <div className="heatmap-weekdays" aria-hidden="true">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                {/* 53x7 Grid */}
                <div className="heatmap-weeks" role="grid" aria-label="Contribution heatmap">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="heatmap-week-col">
                      {week.map((day) => {
                        const count = day.github + day.leetcode;
                        const level = getLevel(count);
                        return (
                          <button
                            key={day.date}
                            type="button"
                            className={`heatmap-cell level-${level}`}
                            aria-label={`${count} contributions on ${formatDateLabel(day.date)}`}
                            onMouseEnter={() => setHovered({ ...day, count })}
                            onFocus={() => setHovered({ ...day, count })}
                            onMouseLeave={() => setHovered(null)}
                            onBlur={() => setHovered(null)}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Hover Readout & Legend */}
          <div className="activity-footer">
            <div className="activity-readout">
              {hovered ? (
                <>
                  <strong>{hovered.count} contributions</strong> on {formatDateLabel(hovered.date)}
                  <span className="activity-readout-split">
                    {' '}({hovered.github} GitHub · {hovered.leetcode} LeetCode)
                  </span>
                </>
              ) : (
                <span>Hover over any square to inspect daily GitHub &amp; LeetCode activity</span>
              )}
            </div>

            <div className="heatmap-legend" aria-hidden="true">
              <span>Less</span>
              <span className="heatmap-cell level-0" />
              <span className="heatmap-cell level-1" />
              <span className="heatmap-cell level-2" />
              <span className="heatmap-cell level-3" />
              <span className="heatmap-cell level-4" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
