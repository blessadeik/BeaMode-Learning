// pages/api/send-daily-email.js
// Called daily at 8am UTC by Vercel Cron Jobs
// Protected by CRON_SECRET so only Vercel can trigger it

import { Resend } from 'resend';
import { curriculum, weeklySchedule } from '../../lib/curriculum';

const resend = new Resend(process.env.RESEND_API_KEY);

// Calculate which week of the 24-week plan we're on
function getCurrentWeek() {
  const startDate = new Date(process.env.START_DATE || new Date().toISOString().split('T')[0]);
  const now = new Date();
  const msPerWeek = 7 * 24 * 60 * 60 * 1000;
  const week = Math.floor((now - startDate) / msPerWeek) + 1;
  return Math.min(Math.max(week, 1), 24); // clamp 1–24
}

// Map week number → phase index (0–3)
function getPhaseIndex(week) {
  if (week <= 6)  return 0;
  if (week <= 12) return 1;
  if (week <= 18) return 2;
  return 3;
}

// Coding challenge suggestions by rotation
const codingLinks = [
  { label: 'HackerRank Python', url: 'https://www.hackerrank.com/domains/python' },
  { label: 'LeetCode Easy — Arrays', url: 'https://leetcode.com/problemset/?difficulty=Easy&topicSlugs=array' },
  { label: 'LeetCode: Sliding Window', url: 'https://leetcode.com/tag/sliding-window/' },
  { label: 'LeetCode: Trees & Graphs', url: 'https://leetcode.com/tag/tree/' },
  { label: 'LeetCode: Dynamic Programming', url: 'https://leetcode.com/tag/dynamic-programming/' },
  { label: 'LeetCode: Blind 75', url: 'https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions' },
];

const motivational = [
  "The difference between who you are and who you want to be is what you do today.",
  "An hour a day compounds. 365 hours a year is a full-time month of mastery.",
  "You already did your qualifying. Now you're building the edge on top of it.",
  "Hard topics don't get easier. You get stronger.",
  "Show up today like future-you is watching.",
  "Consistency beats intensity. One hour, every day, no excuses.",
  "The algorithm doesn't care about motivation. It cares about practice.",
];

function buildEmailHtml({ todayEntry, track, phase, week, siteUrl, dayName, quoteIndex }) {
  const trackColor = { ai: '#7F77DD', eeg: '#1D9E75', circuits: '#BA7517', code: '#378ADD', flex: '#D4537E', rest: '#888' };
  const isStudy = todayEntry.type === 'study';
  const isCode = todayEntry.type === 'code';
  const color = trackColor[todayEntry.track || todayEntry.type] || '#888';
  const quote = motivational[quoteIndex % motivational.length];

  let contentBlock = '';

  if (isStudy && track && phase) {
    const phaseData = curriculum[todayEntry.track].phases[getPhaseIndex(week)];
    const topicsList = phaseData.topics.map(t => `
      <tr>
        <td style="padding:8px 0;border-bottom:1px solid #2a2a2a;font-size:14px;color:#ccc">
          <span style="color:${color};margin-right:8px">▸</span>${t.title}
          <div style="font-size:12px;color:#666;margin-top:2px;padding-left:18px">${t.desc}</div>
        </td>
      </tr>`).join('');

    const resourcesHtml = phaseData.topics.slice(0, 2).flatMap(t => t.resources.slice(0, 1)).map(r => `
      <a href="${r.u}" style="display:inline-block;background:#1e1e1e;border:1px solid #333;border-radius:6px;padding:8px 14px;margin:4px;color:${color};text-decoration:none;font-size:13px">
        ↗ ${r.l}
      </a>`).join('');

    contentBlock = `
      <div style="background:#161616;border:1px solid #2a2a2a;border-radius:10px;padding:20px;margin-bottom:16px">
        <p style="color:#666;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 6px">Current Phase · Week ${week} of 24</p>
        <h3 style="color:#f0f0f0;font-size:18px;font-weight:600;margin:0 0 4px">${phaseData.phase}</h3>
        <p style="color:#888;font-size:13px;margin:0 0 16px">${phaseData.weeks}</p>
        <table style="width:100%;border-collapse:collapse">${topicsList}</table>
      </div>
      <div style="margin-bottom:16px">
        <p style="color:#888;font-size:12px;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.06em">Today's resources</p>
        ${resourcesHtml}
      </div>`;
  }

  if (isCode) {
    const codeLink = codingLinks[Math.floor(week / 4) % codingLinks.length];
    contentBlock = `
      <div style="background:#161616;border:1px solid #2a2a2a;border-radius:10px;padding:20px;margin-bottom:16px">
        <p style="color:#666;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 6px">Today's challenge</p>
        <h3 style="color:#f0f0f0;font-size:18px;font-weight:600;margin:0 0 12px">${codeLink.label}</h3>
        <p style="color:#888;font-size:14px;margin:0 0 16px">One hour. No distractions. Pick up where you left off or start the next problem set.</p>
        <a href="${codeLink.url}" style="display:inline-block;background:#1e1e1e;border:1px solid #333;border-radius:6px;padding:8px 14px;color:${color};text-decoration:none;font-size:13px">
          ↗ Open challenge
        </a>
      </div>`;
  }

  if (todayEntry.type === 'flex') {
    contentBlock = `
      <div style="background:#161616;border:1px solid #2a2a2a;border-radius:10px;padding:20px;margin-bottom:16px">
        <p style="color:#666;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 6px">Flex Day</p>
        <h3 style="color:#f0f0f0;font-size:18px;font-weight:600;margin:0 0 12px">Go Deep on Something</h3>
        <p style="color:#888;font-size:14px;margin:0">Extend a session from this week, work on one of your build projects, or revisit a topic that felt fuzzy. No structure — just make something.</p>
      </div>`;
  }

  if (todayEntry.type === 'rest') {
    contentBlock = `
      <div style="background:#161616;border:1px solid #2a2a2a;border-radius:10px;padding:20px;margin-bottom:16px">
        <h3 style="color:#f0f0f0;font-size:18px;font-weight:600;margin:0 0 10px">Rest Day 🛌</h3>
        <p style="color:#888;font-size:14px;margin:0">Take it easy. Your brain consolidates while you rest. Light revision only if you must — no new material. You've earned it.</p>
      </div>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>BeaMode — ${dayName}</title>
</head>
<body style="margin:0;padding:20px;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#f0f0f0">
<div style="max-width:580px;margin:0 auto">

  <!-- Header -->
  <div style="background:#111;border:1px solid #222;border-radius:12px;padding:24px 28px;margin-bottom:12px">
    <p style="margin:0 0 4px;font-size:11px;color:#555;text-transform:uppercase;letter-spacing:0.1em">BeaMode Learning</p>
    <h1 style="margin:0 0 4px;font-size:26px;font-weight:700;color:#f0f0f0">${dayName}</h1>
    <p style="margin:0;font-size:15px;font-weight:600;color:${color}">${todayEntry.label}</p>
    <p style="margin:6px 0 0;font-size:13px;color:#666">${todayEntry.note} · Week ${week} of 24</p>
    
    <!-- Progress bar -->
    <div style="margin-top:16px;background:#1e1e1e;border-radius:4px;height:4px">
      <div style="background:${color};height:4px;border-radius:4px;width:${Math.round((week/24)*100)}%"></div>
    </div>
    <p style="margin:4px 0 0;font-size:11px;color:#555">${Math.round((week/24)*100)}% through your 24-week plan</p>
  </div>

  <!-- Content -->
  ${contentBlock}

  <!-- CTA -->
  <div style="text-align:center;margin:20px 0">
    <a href="${siteUrl}" style="display:inline-block;background:${color};color:#fff;text-decoration:none;padding:14px 32px;border-radius:8px;font-size:15px;font-weight:600;letter-spacing:0.02em">
      Open Dashboard →
    </a>
    <p style="font-size:12px;color:#555;margin:8px 0 0">Log your progress and check off today's topics</p>
  </div>

  <!-- Quote -->
  <div style="border-top:1px solid #1e1e1e;padding-top:16px;margin-top:8px;text-align:center">
    <p style="font-size:13px;color:#555;font-style:italic;margin:0">"${quote}"</p>
  </div>

  <!-- Footer -->
  <div style="text-align:center;margin-top:20px">
    <p style="font-size:11px;color:#444;margin:0">BeaMode Learning · Daily reminder · <a href="${siteUrl}" style="color:#555">Open dashboard</a></p>
  </div>

</div>
</body>
</html>`;
}

export default async function handler(req, res) {
  // Only allow GET (from Vercel Cron) — verify secret
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization;
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const now = new Date();
    const dayIndex = now.getDay(); // 0 = Sunday
    const todayEntry = weeklySchedule[dayIndex];
    const week = getCurrentWeek();
    const dayName = todayEntry.day;

    const track = todayEntry.track ? curriculum[todayEntry.track] : null;
    const phase = track ? track.phases[getPhaseIndex(week)] : null;

    const html = buildEmailHtml({
      todayEntry,
      track,
      phase,
      week,
      siteUrl: process.env.SITE_URL || 'https://beamode.vercel.app',
      dayName,
      quoteIndex: dayIndex + week,
    });

    const subjectEmoji = { study: '📚', code: '💻', flex: '🔥', rest: '🛌' };
    const emoji = subjectEmoji[todayEntry.type] || '📚';

    const { data, error } = await resend.emails.send({
      from: 'BeaMode <onboarding@resend.dev>',
      to: [process.env.TO_EMAIL],
      subject: `${emoji} ${dayName}: ${todayEntry.label} | Week ${week} of 24`,
      html,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ error: error.message });
    }

    return res.status(200).json({
      success: true,
      day: dayName,
      week,
      emailId: data?.id,
    });
  } catch (err) {
    console.error('Handler error:', err);
    return res.status(500).json({ error: err.message });
  }
}
