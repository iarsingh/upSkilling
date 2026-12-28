#!/usr/bin/env node
// Append the reviewed question bank. Dry run by default; reruns preserve existing entries.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const questions = require('./questions.json');
const LETTERS = ['A', 'B', 'C', 'D'];
const TAGS = { DevSecOps: ['#DevSecOps', '#CloudSecurity', '#DevOps'], 'System Design': ['#SystemDesign', '#SoftwareEngineering', '#DistributedSystems'], FDE: ['#ForwardDeployedEngineer', '#AIEngineering', '#CustomerEngineering'], DSA: ['#DSA', '#Algorithms', '#InterviewPrep'] };
function schedule(start = '2026-12-30', apply = false) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || !Number.isFinite(Date.parse(start))) throw new Error('Expected YYYY-MM-DD start date');
  const calendar = JSON.parse(fs.readFileSync(path.join(ROOT, 'content-calendar.json'), 'utf8'));
  const published = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'publish-state.json'), 'utf8')).published.map(x => x.id));
  const known = new Set(calendar.items.map(x => x.id));
  const occupied = new Set(calendar.items.map(x => x.date));
  let cursor = new Date(`${start}T12:00:00Z`);
  const fresh = [];
  for (const q of questions) {
    if (!TAGS[q.track] || q.options.length !== 4 || !LETTERS.includes(q.answer) || !q.explanation) throw new Error(`Invalid question ${q.id}`);
    const id = `mcq-${q.id}`;
    if (known.has(id) || published.has(id)) continue;
    while (![0, 3, 6].includes(cursor.getUTCDay()) || occupied.has(cursor.toISOString().slice(0, 10))) cursor.setUTCDate(cursor.getUTCDate() + 1);
    const date = cursor.toISOString().slice(0, 10);
    const hashtags = TAGS[q.track];
    const text = [`${q.track} quiz: ${q.question}`, q.options.map((option, i) => `${LETTERS[i]}. ${option}`).join('\n'), 'Which option would you choose, and why?', hashtags.join(' ')].join('\n\n');
    if (text.length > 3000) throw new Error(`Caption too long: ${id}`);
    fresh.push({ id, date, slot: '02:00', pillar: `${q.track} MCQ`, topic: q.question, contentFormat: 'mcq', textOnly: true, hashtags, status: 'scheduled', text, draftPath: `quizzes/posts/${id}.md`, questionId: q.id });
    occupied.add(date); known.add(id);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  console.log(`${apply ? 'Scheduling' : 'Would schedule'} ${fresh.length} quizzes${fresh.length ? `: ${fresh[0].date} through ${fresh.at(-1).date}` : ''}`);
  if (!apply || !fresh.length) return fresh;
  fs.mkdirSync(path.join(__dirname, 'posts'), { recursive: true });
  for (const item of fresh) fs.writeFileSync(path.join(ROOT, item.draftPath), `---\ndate: ${item.date}\nslot: 02:00\nformat: mcq\nstatus: scheduled\nquestionId: ${item.questionId}\n---\n\n${item.text}\n`);
  calendar.items.push(...fresh);
  calendar.items.sort((a, b) => a.date.localeCompare(b.date) || a.slot.localeCompare(b.slot));
  calendar.schedule = '02:00 Asia/Kolkata: Mon/Tue/Thu/Fri regular posts; Wed/Sat/Sun MCQ quizzes';
  fs.writeFileSync(path.join(ROOT, 'content-calendar.json'), JSON.stringify(calendar, null, 2) + '\n');
  return fresh;
}
if (require.main === module) {
  try { schedule(process.argv.find(x => x.startsWith('--start='))?.slice(8), process.argv.includes('--apply')); }
  catch (e) { console.error(e.message); process.exitCode = 1; }
}
module.exports = { schedule };
