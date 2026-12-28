#!/usr/bin/env node
// Append the reviewed question bank. Dry run by default; reruns refresh unpublished captions without moving existing entries.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const pdfBankPath = path.join(__dirname, 'pdf-source', 'questions.json');
const questions = [...require('./questions.json'), ...(fs.existsSync(pdfBankPath) ? JSON.parse(fs.readFileSync(pdfBankPath, 'utf8')) : [])];
const LETTERS = ['A', 'B', 'C', 'D'];
const TAGS = { DevSecOps: ['#DevSecOps', '#CloudSecurity', '#DevOps'], 'System Design': ['#SystemDesign', '#SoftwareEngineering', '#DistributedSystems'], FDE: ['#ForwardDeployedEngineer', '#AIEngineering', '#CustomerEngineering'], DSA: ['#DSA', '#Algorithms', '#InterviewPrep'] };
function quizText(q, previous, hashtags) {
  const sections = [];
  if (previous) {
    const answer = previous.options[LETTERS.indexOf(previous.answer)];
    sections.push(`Previous quiz answer — ${previous.track}${previous.sourceNumber ? ` · PDF #${previous.sourceNumber}` : ''}\n${previous.sourceQuestion ? `Topic: ${previous.sourceQuestion}\n` : ''}${previous.question}\n\n${previous.answer}. ${answer}\n\nWhy: ${previous.explanation}\n\nPractical takeaway: ${previous.practicalTakeaway}`);
  }
  sections.push(`Today's ${q.track} scenario quiz${q.sourceNumber ? ` · PDF #${q.sourceNumber}` : ''}`, ...(q.sourceQuestion ? [`Interview topic: ${q.sourceQuestion}`] : []), q.scenario, q.question,
    q.options.map((option, i) => `${LETTERS[i]}. ${option}`).join('\n'),
    'Which option would you choose, and why? The answer will appear in the next quiz post.',
    hashtags.join(' '));
  return sections.join('\n\n');
}
function draftMarkdown(item) {
  return `---\ndate: ${item.date}\nslot: ${item.slot}\nformat: mcq\nstatus: scheduled\nquestionId: ${item.questionId}\n---\n\n${item.text}\n`;
}
function refreshQuizCaptions(items, published) {
  const bank = new Map(questions.map(q => [q.id, q]));
  const quizzes = items.filter(x => x.contentFormat === 'mcq')
    .sort((a, b) => a.date.localeCompare(b.date) || a.slot.localeCompare(b.slot));
  const changed = [];
  let previous = null;
  for (const item of quizzes) {
    const q = bank.get(item.questionId);
    if (!q) throw new Error(`Missing question: ${item.questionId}`);
    if (!published.has(item.id)) {
      const text = quizText(q, previous, item.hashtags);
      if (text.length > 3000) throw new Error(`Caption too long: ${item.id}`);
      if (item.text !== text || item.previousQuestionId !== (previous?.id || null)) {
        item.text = text;
        item.previousQuestionId = previous?.id || null;
        changed.push(item);
      }
    }
    previous = q;
  }
  return changed;
}
function schedule(start = null, apply = false) {
  const calendar = JSON.parse(fs.readFileSync(path.join(ROOT, 'content-calendar.json'), 'utf8'));
  if (!start) {
    const dates = calendar.items.filter(x => x.contentFormat === 'mcq').map(x => x.date).sort();
    const after = new Date(`${dates.at(-1) || '2026-12-29'}T12:00:00Z`);
    after.setUTCDate(after.getUTCDate() + 1);
    start = after.toISOString().slice(0, 10);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || !Number.isFinite(Date.parse(start))) throw new Error('Expected YYYY-MM-DD start date');
  const published = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'publish-state.json'), 'utf8')).published.map(x => x.id));
  const known = new Set(calendar.items.map(x => x.id));
  const occupied = new Set(calendar.items.filter(x => x.contentFormat === 'mcq').map(x => x.date));
  let cursor = new Date(`${start}T12:00:00Z`);
  const fresh = [];
  for (const q of questions) {
    const hashtags = TAGS[q.track] || q.hashtags;
    if (!Array.isArray(hashtags) || hashtags.length < 3 || q.options.length !== 4 || !LETTERS.includes(q.answer) || !q.explanation || !q.scenario || !q.practicalTakeaway) throw new Error(`Invalid question ${q.id}`);
    const id = `mcq-${q.id}`;
    if (known.has(id) || published.has(id)) continue;
    while (occupied.has(cursor.toISOString().slice(0, 10))) cursor.setUTCDate(cursor.getUTCDate() + 1);
    const date = cursor.toISOString().slice(0, 10);
    const text = [`${q.track} quiz: ${q.question}`, q.options.map((option, i) => `${LETTERS[i]}. ${option}`).join('\n'), 'Which option would you choose, and why?', hashtags.join(' ')].join('\n\n');
    if (text.length > 3000) throw new Error(`Caption too long: ${id}`);
    fresh.push({ id, date, slot: '02:00', pillar: `${q.track} MCQ`, topic: q.sourceQuestion || q.question, ...(q.sourceNumber ? {sourceNumber: q.sourceNumber, sourcePage: q.sourcePage, sourceFile: q.sourceFile, recipeId: q.recipeId} : {}), contentFormat: 'mcq', textOnly: true, hashtags, status: 'scheduled', text, draftPath: `quizzes/posts/${id}.md`, questionId: q.id });
    occupied.add(date); known.add(id);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  console.log(`${apply ? 'Scheduling' : 'Would schedule'} ${fresh.length} quizzes${fresh.length ? `: ${fresh[0].date} through ${fresh.at(-1).date}` : ''}`);
  calendar.items.push(...fresh);
  const changed = refreshQuizCaptions(calendar.items, published);
  console.log(`${apply ? 'Updating' : 'Would update'} ${changed.length} quiz captions with previous answers`);
  if (!apply || (!fresh.length && !changed.length)) return fresh;
  fs.mkdirSync(path.join(__dirname, 'posts'), { recursive: true });
  for (const item of new Set([...fresh, ...changed])) fs.writeFileSync(path.join(ROOT, item.draftPath), draftMarkdown(item));
  calendar.items.sort((a, b) => a.date.localeCompare(b.date) || a.slot.localeCompare(b.slot));
  calendar.schedule = '02:00 Asia/Kolkata: daily MCQ quiz; Mon/Tue/Thu/Fri regular posts also retained';
  fs.writeFileSync(path.join(ROOT, 'content-calendar.json'), JSON.stringify(calendar, null, 2) + '\n');
  return fresh;
}
function rescheduleDaily(start, apply = false) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start || '') || !Number.isFinite(Date.parse(start))) throw new Error('Daily rescheduling requires --start=YYYY-MM-DD');
  const calendar = JSON.parse(fs.readFileSync(path.join(ROOT, 'content-calendar.json'), 'utf8'));
  const published = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'publish-state.json'), 'utf8')).published.map(x => x.id));
  const targets = calendar.items.filter(x => x.contentFormat === 'mcq' && !published.has(x.id))
    .sort((a, b) => a.date.localeCompare(b.date) || a.slot.localeCompare(b.slot));
  const occupied = new Set(calendar.items.filter(x => x.contentFormat === 'mcq' && published.has(x.id)).map(x => x.date));
  const cursor = new Date(`${start}T12:00:00Z`);
  for (const item of targets) {
    while (occupied.has(cursor.toISOString().slice(0, 10))) cursor.setUTCDate(cursor.getUTCDate() + 1);
    item.date = cursor.toISOString().slice(0, 10);
    item.slot = '02:00';
    occupied.add(item.date);
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  refreshQuizCaptions(calendar.items, published);
  console.log(`${apply ? 'Rescheduling' : 'Would reschedule'} ${targets.length} quizzes daily: ${targets[0]?.date} through ${targets.at(-1)?.date}`);
  if (!apply) return targets;
  for (const item of targets) fs.writeFileSync(path.join(ROOT, item.draftPath), draftMarkdown(item));
  calendar.items.sort((a, b) => a.date.localeCompare(b.date) || a.slot.localeCompare(b.slot) || a.id.localeCompare(b.id));
  calendar.schedule = '02:00 Asia/Kolkata: daily MCQ quiz; Mon/Tue/Thu/Fri regular posts also retained';
  fs.writeFileSync(path.join(ROOT, 'content-calendar.json'), JSON.stringify(calendar, null, 2) + '\n');
  return targets;
}
if (require.main === module) {
  try {
    const start = process.argv.find(x => x.startsWith('--start='))?.slice(8);
    const apply = process.argv.includes('--apply');
    if (process.argv.includes('--reschedule-daily')) rescheduleDaily(start, apply);
    else schedule(start, apply);
  }
  catch (e) { console.error(e.message); process.exitCode = 1; }
}
module.exports = { schedule, rescheduleDaily, quizText, refreshQuizCaptions };
