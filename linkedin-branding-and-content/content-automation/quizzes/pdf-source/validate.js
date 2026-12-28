#!/usr/bin/env node
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = __dirname;
const read = name => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const bank = read('questions.json'), source = read('source-questions.json'), originalAnswers = read('source-answers.json'), report = read('coverage-report.json'), manifest = read('source-manifest.json');
assert.equal(bank.length, 1000);
assert.equal(source.length, 1000);
assert.equal(new Set(bank.map(q => q.id)).size, 1000);
assert.equal(Object.keys(originalAnswers).length, 200);
assert.equal(manifest.pages, 543);
const patterns = new Set();
for (const [index, card] of bank.entries()) {
  const s = source[index];
  assert.equal(s.number, index + 1);
  assert.equal(card.sourceNumber, s.number);
  assert.equal(card.sourcePage, s.page);
  assert.equal(card.sourceQuestion, s.question);
  assert(card.sourcePage >= 1 && card.sourcePage <= manifest.pages);
  assert.equal(card.scheduled, true);
  assert.equal(card.reviewStatus, 'scheduled');
  assert.equal(card.options.length, 4);
  assert.equal(new Set(card.options).size, 4);
  assert('ABCD'.includes(card.answer));
  assert(card.scenario && card.explanation && card.practicalTakeaway);
  assert(card.caption.length <= 3000);
  assert(card.caption.includes(card.sourceQuestion));
  if (index) {
    const previous = bank[index - 1];
    assert.equal(card.previousQuestionId, previous.id);
    assert(card.caption.includes(`PDF #${previous.sourceNumber}`));
    assert(card.caption.includes(`${previous.answer}. ${previous.options['ABCD'.indexOf(previous.answer)]}`));
    assert(card.caption.includes(previous.explanation));
  } else {
    assert.equal(card.previousQuestionId, 'dsa-12');
    assert(card.caption.includes('Previous quiz answer — DSA'));
  }
  patterns.add(card.recipeId);
}
assert.equal(patterns.size, report.distinctScenarioPatterns);
// Exercise the actual embedded application without external browser dependencies.
function element() {
  return { textContent: '', value: '', disabled: false, children: [], events: {}, classList: { add() {} },
    replaceChildren() { this.children = []; }, append(child) { this.children.push(child); },
    addEventListener(event, handler) { this.events[event] = handler; }, focus() { this.focused = true; }, select() { this.selected = true; } };
}
const elements = new Map();
const context = { document: { getElementById(id) { if (!elements.has(id)) elements.set(id, element()); return elements.get(id); }, createElement: element }, navigator: { clipboard: { async writeText(value) { context.copied = value; } } } };
const html = fs.readFileSync(path.join(root, 'interactive-quiz.html'), 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert(match);
vm.runInNewContext(match[1], context);
const el = id => elements.get(id);
assert(el('score').textContent.includes('0 / 1000'));
assert(el('source-answer').textContent.includes('Machine Learning'));
el('options').children['ABCD'.indexOf(bank[0].answer)].events.click();
assert(el('feedback').textContent.startsWith('Correct.'));
assert(el('feedback').textContent.includes('Practical takeaway:'));
assert(el('score').textContent.includes('1 correct'));
el('topic').events.change({ target: { value: 'MLOps' } });
assert(el('score').textContent.includes('/ 100'));
el('topic').events.change({ target: { value: 'all' } });
el('search').events.input({ target: { value: '1000' } });
assert(el('meta').textContent.includes('PDF #1000'));
assert(el('original').textContent.includes('Google-scale'));
assert(el('source-answer').textContent.includes('without a detailed answer'));
el('search').events.input({ target: { value: 'no_matching_topic_9283' } });
assert.equal(el('options').children.length, 0);
assert.equal(el('next').disabled, true);
assert.equal(el('copy').disabled, true);
el('search').events.input({ target: { value: '' } });
assert.equal(el('options').children.length, 4);
assert.equal(el('next').disabled, false);
el('reset').events.click();
assert(el('score').textContent.includes('0 / 1000'));
(async () => {
  await el('copy').events.click();
  assert.equal(context.copied, el('caption').value);
  context.navigator.clipboard.writeText = async () => { throw Error('clipboard unavailable'); };
  await el('copy').events.click();
  assert.equal(el('caption').selected, true);
  const calendar = JSON.parse(fs.readFileSync(path.join(root, '..', '..', 'content-calendar.json'), 'utf8'));
  assert.equal(calendar.items.filter(item => /^mcq-pdf-\d{4}$/.test(item.id)).length, 1000);
  assert.equal(calendar.items.filter(item => item.contentFormat === 'mcq').length, 1048);
  const quizzes = calendar.items.filter(item => item.contentFormat === 'mcq').sort((a,b) => a.date.localeCompare(b.date));
  assert.equal(new Set(quizzes.map(q => q.date)).size, 1048);
  quizzes.forEach((q,i) => {
    assert.equal(q.slot, '02:00');
    if (i) assert.equal(Date.parse(q.date) - Date.parse(quizzes[i-1].date), 86400000);
  });
  for (const card of bank) {
    const entry = quizzes.find(q => q.questionId === card.id);
    assert.equal(card.date, entry.date);
    assert.equal(card.caption, entry.text);
  }

  console.log(`PASS: ${bank.length} source references, four distinct choices per card, answer links, caption lengths, ${patterns.size} visible patterns, search, filters, feedback, copy and empty states. All 1,000 PDF cards are scheduled after the original 48 quizzes.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
