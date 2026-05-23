import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import { curriculum, weeklySchedule, codingChallenges, TRACK_COLORS } from '../lib/curriculum';

const STORAGE_KEY = 'beamode-completed';

const TRACK_BG = {
  ai:       'rgba(127,119,221,0.10)',
  eeg:      'rgba(29,158,117,0.10)',
  circuits: 'rgba(186,117,23,0.10)',
};

const CODE_COLORS = {
  Foundation:   '#1D9E75',
  Intermediate: '#378ADD',
  Advanced:     '#D4537E',
  Projects:     '#BA7517',
};

// ─── Helper: calculate current week from START_DATE ─────────────────────────
function getCurrentWeekInfo() {
  const startEnv = process.env.NEXT_PUBLIC_START_DATE;
  if (!startEnv) return { week: 1, phase: 0 };
  const start = new Date(startEnv);
  const now   = new Date();
  const week  = Math.min(Math.max(Math.floor((now - start) / (7 * 24 * 3600 * 1000)) + 1, 1), 24);
  const phase = week <= 6 ? 0 : week <= 12 ? 1 : week <= 18 ? 2 : 3;
  return { week, phase };
}

// ─── Small components ────────────────────────────────────────────────────────
function ProgressBar({ value, color }) {
  return (
    <div style={{ height: 4, background: '#222', borderRadius: 2, overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${value}%`, background: color, borderRadius: 2, transition: 'width 0.4s ease' }} />
    </div>
  );
}

function Badge({ children, color, bg }) {
  return (
    <span className="pill" style={{ background: bg || `${color}18`, color }}>
      {children}
    </span>
  );
}

function ResourceLink({ href, label, color }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '7px 10px', borderRadius: 6, marginBottom: 4,
        background: '#1a1a1a', border: '1px solid #2a2a2a',
        color, textDecoration: 'none', fontSize: 13,
        transition: 'border-color 0.15s',
      }}
    >
      <span style={{ fontSize: 12 }}>↗</span>
      {label}
    </a>
  );
}

// ─── Curriculum tab ──────────────────────────────────────────────────────────
function CurriculumTab({ completed, onToggle }) {
  const [activeTrack,    setActiveTrack]    = useState('ai');
  const [expandedPhase,  setExpandedPhase]  = useState(0);
  const [expandedTopic,  setExpandedTopic]  = useState(null);

  const track = curriculum[activeTrack];
  const color = TRACK_COLORS[activeTrack];

  const totalTopics = Object.values(curriculum)
    .flatMap(t => t.phases.flatMap(p => p.topics)).length;
  const doneCount = Object.values(completed).filter(Boolean).length;
  const pct = Math.round((doneCount / totalTopics) * 100);

  return (
    <>
      {/* Overall progress */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
          <span style={{ fontSize: 13, color: '#888' }}>Overall progress</span>
          <span style={{ fontSize: 13, fontWeight: 600, color }}>{doneCount} / {totalTopics} topics</span>
        </div>
        <ProgressBar value={pct} color={color} />
      </div>

      {/* Track selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
        {Object.entries(curriculum).map(([key, t]) => {
          const isActive = activeTrack === key;
          const tColor = TRACK_COLORS[key];
          const trackDone = t.phases.flatMap((p, pi) =>
            p.topics.filter((_, ti) => completed[`${key}-${pi}-${ti}`])
          ).length;
          const trackTotal = t.phases.flatMap(p => p.topics).length;
          return (
            <button
              key={key}
              onClick={() => { setActiveTrack(key); setExpandedPhase(0); setExpandedTopic(null); }}
              style={{
                background: isActive ? TRACK_BG[key] : '#111',
                border: `1px solid ${isActive ? tColor : '#252525'}`,
                borderRadius: 10, padding: '12px 10px', textAlign: 'left',
                transition: 'all 0.15s',
              }}
            >
              <div style={{ fontSize: 20, marginBottom: 4 }}>{t.emoji}</div>
              <p style={{ fontSize: 12, fontWeight: isActive ? 600 : 400, color: isActive ? '#f0f0f0' : '#888', lineHeight: 1.3, margin: '0 0 6px' }}>{t.label}</p>
              <div style={{ height: 2, background: '#222', borderRadius: 1 }}>
                <div style={{ height: '100%', width: `${Math.round((trackDone/trackTotal)*100)}%`, background: tColor, borderRadius: 1 }} />
              </div>
              <p style={{ fontSize: 10, color: '#555', margin: '3px 0 0' }}>{trackDone}/{trackTotal}</p>
            </button>
          );
        })}
      </div>

      {/* Phase accordion */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {track.phases.map((phase, pi) => {
          const phaseDone  = phase.topics.filter((_, ti) => completed[`${activeTrack}-${pi}-${ti}`]).length;
          const isExpanded = expandedPhase === pi;
          return (
            <div key={pi} style={{ border: '1px solid #222', borderRadius: 10, overflow: 'hidden' }}>
              <button
                onClick={() => setExpandedPhase(isExpanded ? null : pi)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', padding: '12px 16px',
                  background: isExpanded ? '#161616' : '#111',
                  border: 'none', textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#f0f0f0' }}>{phase.phase}</span>
                  <Badge color="#888" bg="#1e1e1e">{phase.weeks}</Badge>
                  <span style={{ fontSize: 12, color }}>
                    {phaseDone}/{phase.topics.length} done
                  </span>
                </div>
                <span style={{ color: '#555', fontSize: 16 }}>{isExpanded ? '▲' : '▼'}</span>
              </button>

              {isExpanded && (
                <div style={{ padding: '8px 10px 10px', background: '#0e0e0e' }}>
                  {phase.topics.map((topic, ti) => {
                    const key      = `${activeTrack}-${pi}-${ti}`;
                    const isDone   = !!completed[key];
                    const isOpen   = expandedTopic === key;
                    return (
                      <div
                        key={ti}
                        style={{
                          border: '1px solid #222', borderRadius: 8, marginBottom: 5,
                          overflow: 'hidden', opacity: isDone ? 0.55 : 1,
                          transition: 'opacity 0.2s',
                        }}
                      >
                        {/* Topic header row */}
                        <div
                          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', cursor: 'pointer', background: '#111' }}
                          onClick={() => setExpandedTopic(isOpen ? null : key)}
                        >
                          {/* Check button */}
                          <button
                            onClick={e => { e.stopPropagation(); onToggle(key); }}
                            aria-label={isDone ? 'Mark incomplete' : 'Mark complete'}
                            style={{
                              width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                              border: `2px solid ${isDone ? color : '#444'}`,
                              background: isDone ? color : 'transparent',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}
                          >
                            {isDone && <span style={{ color: '#fff', fontSize: 10, lineHeight: 1 }}>✓</span>}
                          </button>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: '#f0f0f0', textDecoration: isDone ? 'line-through' : 'none' }}>
                              {topic.title}
                            </p>
                            <p style={{ margin: 0, fontSize: 12, color: '#666', lineHeight: 1.4 }}>
                              {topic.desc}
                            </p>
                          </div>
                          <span style={{ color: '#444', fontSize: 13, flexShrink: 0 }}>{isOpen ? '▲' : '▼'}</span>
                        </div>

                        {/* Expanded resources */}
                        {isOpen && (
                          <div style={{ borderTop: '1px solid #1e1e1e', padding: '10px 12px', background: '#0d0d0d' }}>
                            <p style={{ margin: '0 0 8px', fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Resources</p>
                            {topic.resources.map((r, ri) => (
                              <ResourceLink key={ri} href={r.u} label={r.l} color={color} />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

// ─── Schedule tab ────────────────────────────────────────────────────────────
function ScheduleTab() {
  const todayIndex = new Date().getDay();
  const typeColor  = { study: TRACK_COLORS, code: '#378ADD', flex: '#D4537E', rest: '#666' };

  return (
    <>
      <p style={{ color: '#666', fontSize: 13, marginBottom: 16 }}>
        Your weekly rhythm - 1 hr study · 3 tracks · coding every other day.
      </p>
      {weeklySchedule.map((entry, i) => {
        const isToday = i === todayIndex;
        const color = entry.type === 'study'
          ? TRACK_COLORS[entry.track]
          : entry.type === 'code' ? '#378ADD'
          : entry.type === 'flex' ? '#D4537E'
          : '#555';
        return (
          <div
            key={i}
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              border: `1px solid ${isToday ? color : '#222'}`,
              borderRadius: 10, padding: '12px 16px', marginBottom: 8,
              background: isToday ? `${color}0d` : '#111',
            }}
          >
            <div style={{ width: 90, flexShrink: 0 }}>
              <p style={{ margin: 0, fontWeight: isToday ? 700 : 500, fontSize: 14, color: isToday ? '#f0f0f0' : '#888' }}>
                {entry.day}
                {isToday && <span style={{ fontSize: 10, color, marginLeft: 6 }}>TODAY</span>}
              </p>
            </div>
            <div style={{ flex: 1 }}>
              <Badge color={color} bg={`${color}18`}>{entry.label}</Badge>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: '#555' }}>{entry.note}</p>
            </div>
            <p style={{ fontSize: 12, color: '#555', flexShrink: 0 }}>
              {entry.type === 'rest' ? '—' : entry.type === 'flex' ? '1hr+' : '1hr'}
            </p>
          </div>
        );
      })}

      {/* Platform links */}
      <div style={{ marginTop: 20, border: '1px solid #222', borderRadius: 10, padding: '16px 18px' }}>
        <p style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600 }}>Key platforms</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 8 }}>
          {[
            { label: 'Kaggle',         url: 'https://www.kaggle.com',                  e: '🏆' },
            { label: 'fast.ai',        url: 'https://www.fast.ai',                     e: '🚀' },
            { label: 'deeplearning.ai',url: 'https://www.deeplearning.ai',             e: '🧠' },
            { label: 'MNE-Python',     url: 'https://mne.tools/stable/',               e: '〜' },
            { label: 'PhysioNet',      url: 'https://physionet.org',                   e: '❤️' },
            { label: 'LeetCode',       url: 'https://leetcode.com',                    e: '💻' },
            { label: 'HackerRank',     url: 'https://www.hackerrank.com',              e: '👾' },
            { label: 'arXiv cs.LG',   url: 'https://arxiv.org/list/cs.LG/recent',    e: '📄' },
          ].map((p, i) => (
            <a key={i} href={p.url} target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', background: '#161616', border: '1px solid #222', borderRadius: 8, textDecoration: 'none', color: '#ccc', fontSize: 13 }}>
              <span>{p.e}</span>{p.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

// ─── Coding tab ──────────────────────────────────────────────────────────────
function CodingTab() {
  return (
    <>
      <p style={{ color: '#666', fontSize: 13, marginBottom: 16 }}>
        Progressive challenges — Foundation through applied projects. Every other day, 1 hour.
      </p>
      {codingChallenges.map((grp, gi) => (
        <div key={gi} style={{ marginBottom: 20 }}>
          <Badge color={CODE_COLORS[grp.level]} bg={`${CODE_COLORS[grp.level]}18`}>{grp.level}</Badge>
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {grp.items.map((item, ii) => (
              <a
                key={ii}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  border: '1px solid #222', borderRadius: 10, padding: '12px 14px',
                  textDecoration: 'none', color: '#f0f0f0', background: '#111',
                }}
              >
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: 500, fontSize: 14 }}>{item.label}</p>
                  <p style={{ margin: 0, fontSize: 12, color: '#666' }}>{item.desc}</p>
                </div>
                <span style={{ color: '#444', fontSize: 14, flexShrink: 0 }}>↗</span>
              </a>
            ))}
          </div>
        </div>
      ))}
      <div style={{ border: '1px solid #222', borderRadius: 10, padding: '14px 16px', background: '#111', marginTop: 4 }}>
        <p style={{ margin: '0 0 6px', fontSize: 14, fontWeight: 600 }}>The coding rule</p>
        <p style={{ margin: 0, fontSize: 13, color: '#777', lineHeight: 1.7 }}>
          Alternate days between pure algorithm challenges (LeetCode/HackerRank) and applied projects (building with the theory you studied). The projects are where muscle memory forms.
        </p>
      </div>
    </>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────
export default function Home() {
  const [completed,  setCompleted]  = useState({});
  const [activeTab,  setActiveTab]  = useState('curriculum');
  const [mounted,    setMounted]    = useState(false);

  // Load from localStorage after mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setCompleted(JSON.parse(saved));
    } catch (_) {}
    setMounted(true);
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch (_) {}
  }, [completed, mounted]);

  const handleToggle = useCallback((key) => {
    setCompleted(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const totalTopics = Object.values(curriculum).flatMap(t => t.phases.flatMap(p => p.topics)).length;
  const doneCount   = Object.values(completed).filter(Boolean).length;
  const pct         = Math.round((doneCount / totalTopics) * 100);

  const tabs = [
    { id: 'curriculum', label: '📚 Curriculum' },
    { id: 'schedule',   label: '🗓 Schedule'   },
    { id: 'coding',     label: '💻 Coding'     },
  ];

  const today       = weeklySchedule[new Date().getDay()];
  const todayColor  = today.track ? TRACK_COLORS[today.track] : today.type === 'code' ? '#378ADD' : today.type === 'flex' ? '#D4537E' : '#555';

  return (
    <>
      <Head>
        <title>BeaMode Learning</title>
        <meta name="description" content="24-week AI, EEG, and Circuits learning plan" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🔥</text></svg>" />
      </Head>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 16px 60px' }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, color: '#f0f0f0' }}>
                 BeaMode Learning
              </h1>
              <p style={{ margin: '4px 0 0', color: '#666', fontSize: 13 }}>
                1 hr daily · 3 tracks · 24-week roadmap
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[
                { v: doneCount, l: 'done'  },
                { v: totalTopics, l: 'total' },
                { v: `${pct}%`,   l: 'done'  },
              ].map((s, i) => (
                <div key={i} style={{ background: '#161616', border: '1px solid #222', borderRadius: 8, padding: '8px 14px', textAlign: 'center', minWidth: 56 }}>
                  <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#f0f0f0' }}>{mounted ? s.v : '—'}</p>
                  <p style={{ margin: 0, fontSize: 10, color: '#555', marginTop: 1 }}>{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <ProgressBar value={mounted ? pct : 0} color="#7F77DD" />

          {/* Today's session banner */}
          <div style={{ marginTop: 12, background: `${todayColor}10`, border: `1px solid ${todayColor}40`, borderRadius: 8, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 18 }}>📅</span>
            <div>
              <p style={{ margin: 0, fontSize: 12, color: '#666' }}>Today — {today.day}</p>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: todayColor }}>{today.label}</p>
            </div>
          </div>
        </div>

        {/* Tab nav */}
        <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #222', marginBottom: 20 }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                border: 'none', background: 'none', padding: '10px 16px',
                fontSize: 14, fontWeight: activeTab === tab.id ? 600 : 400,
                color: activeTab === tab.id ? '#f0f0f0' : '#666',
                borderBottom: `2px solid ${activeTab === tab.id ? '#7F77DD' : 'transparent'}`,
                marginBottom: -1,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'curriculum' && <CurriculumTab completed={mounted ? completed : {}} onToggle={handleToggle} />}
        {activeTab === 'schedule'   && <ScheduleTab />}
        {activeTab === 'coding'     && <CodingTab />}
      </div>
    </>
  );
}
