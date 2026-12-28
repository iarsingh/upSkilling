#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const questions = require('./questions.json');
const calendar = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'content-calendar.json'), 'utf8'));
const letters = ['A', 'B', 'C', 'D'];
const entries = questions.map(q => {
  const post = calendar.items.find(x => x.questionId === q.id);
  if (!post) throw new Error(`Missing scheduled caption: ${q.id}`);
  return { ...q, caption: post.text, date: post.date, slot: post.slot };
});
const safeJSON = JSON.stringify(entries).replace(/</g, '\\u003c');
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Engineering Quiz Studio</title>
<style>
:root{font-family:system-ui,sans-serif;color:#17233b;background:#f2f5fa}*{box-sizing:border-box}body{margin:0}main{max-width:960px;margin:auto;padding:32px 20px}h1{font-size:clamp(28px,5vw,42px);margin:8px 0}p{line-height:1.6}.eyebrow{font-size:13px;font-weight:750;color:#3155a6;letter-spacing:.1em}header{margin-bottom:24px}.controls{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:20px 0}select,button{font:inherit;border-radius:10px;padding:12px;border:1px solid #a7b5c9;background:white;color:#17233b}button{cursor:pointer}button:hover{border-color:#3155a6;background:#f0f4ff}button:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #5279db;outline-offset:3px}button:disabled{cursor:default}article,.caption-panel{border:1px solid #d6dfed;background:white;border-radius:18px;padding:24px;margin:18px 0;box-shadow:0 8px 30px #17233b06}.meta{font-size:14px;color:#4b5c77}h2{font-size:24px;line-height:1.4}#options{display:grid;gap:12px}.option{text-align:left;line-height:1.5}.option.correct{border:2px solid #16825c;background:#e8f8f0}.option.incorrect{border:2px solid #b33a48;background:#fff0f2}#feedback{padding:16px;border-radius:10px;background:#edf3ff;margin-top:18px}#feedback:empty{display:none}.nav{display:flex;justify-content:space-between;gap:12px;margin-top:22px}.primary{background:#234faf;color:white}.primary:hover{background:#183e92;color:white}textarea{width:100%;min-height:310px;border:1px solid #b9c7db;border-radius:10px;padding:14px;font:14px/1.6 ui-monospace,monospace;resize:vertical}progress{width:100%;height:12px;accent-color:#3155a6}summary{cursor:pointer;font-weight:650}.muted{color:#4b5c77;font-size:14px}#copy-status{min-height:24px}label{font-weight:600}footer{font-size:13px;color:#4b5c77;margin:28px 0}button[hidden]{display:none}
</style></head><body><main>
<header><div class="eyebrow">ENGINEERING QUIZ STUDIO</div><h1>Think it through. Pick an answer.</h1><p>${entries.length} scenario questions across DevSecOps, system design, FDE and DSA. Choose an option to see the explanation, then copy the scheduled LinkedIn caption.</p></header>
<div class="controls"><label for="topic">Topic</label><select id="topic"><option value="all">All topics</option><option>DevSecOps</option><option>System Design</option><option>FDE</option><option>DSA</option></select><button id="reset">Reset practice</button></div>
<p id="score" role="status" aria-live="polite"></p><progress id="progress" max="${entries.length}" value="0" aria-label="Questions answered in current topic"></progress>
<article aria-labelledby="question"><div id="meta" class="meta"></div><p id="scenario"></p><h2 id="question"></h2><div id="options" role="group" aria-labelledby="question"></div><div id="feedback" role="status" aria-live="polite"></div><div class="nav"><button id="previous">← Previous</button><button id="next" class="primary">Next question →</button></div></article>
<section class="caption-panel"><details><summary>LinkedIn caption for this question</summary><p class="muted">Includes the previous scheduled quiz’s answer, followed by this question. Topic filters do not change the publication sequence. The first quiz has no previous answer.</p><label for="caption">Ready-to-copy caption</label><textarea id="caption" readonly></textarea><div class="controls"><button id="copy" class="primary">Copy caption</button></div><p id="copy-status" role="status" aria-live="polite"></p></details></section>
<footer>Scheduled quiz posts: Wednesday, Saturday and Sunday at 02:00 IST. Practice scores are kept in this tab only. Copying does not publish to LinkedIn.</footer>
</main><script>
const bank = ${safeJSON};
const letters = ['A','B','C','D'];
let selectedTopic = 'all', index = 0;
const answers = new Map();
const el = id => document.getElementById(id);
const visible = () => bank.filter(q => selectedTopic === 'all' || q.track === selectedTopic);
function render() {
  const list = visible(), q = list[index], selection = answers.get(q.id);
  el('meta').textContent = q.track + ' · Question ' + (index + 1) + ' of ' + list.length + ' · ' + q.date + ' at ' + q.slot + ' IST';
  el('scenario').textContent = q.scenario;
  el('question').textContent = q.question;
  el('options').replaceChildren();
  q.options.forEach((option, i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'option';
    button.textContent = letters[i] + '. ' + option;
    if (selection !== undefined) {
      button.disabled = true;
      if (letters[i] === q.answer) {button.classList.add('correct');button.textContent += ' — Correct answer';}
      else if (i === selection) {button.classList.add('incorrect');button.textContent += ' — Your answer';}
    }
    button.addEventListener('click', () => {answers.set(q.id,i);render();el('feedback').focus();});
    el('options').append(button);
  });
  el('feedback').tabIndex = -1;
  el('feedback').textContent = selection === undefined ? '' : (letters[selection] === q.answer ? 'Correct. ' : 'Not quite. The correct answer is ' + q.answer + '. ') + q.explanation + ' Practical takeaway: ' + q.practicalTakeaway;
  const done = list.filter(x => answers.has(x.id));
  const correct = done.filter(x => letters[answers.get(x.id)] === x.answer).length;
  el('score').textContent = done.length + ' / ' + list.length + ' answered · ' + correct + ' correct';
  el('progress').max = list.length; el('progress').value = done.length;
  el('caption').value = q.caption; el('copy-status').textContent = '';
  el('previous').disabled = index === 0;
  el('next').textContent = index === list.length - 1 ? 'Back to first question ↺' : 'Next question →';
}
el('topic').addEventListener('change', e => {selectedTopic=e.target.value;index=0;render();});
el('next').addEventListener('click', () => {index=(index+1)%visible().length;render();el('question').tabIndex=-1;el('question').focus();});
el('previous').addEventListener('click', () => {if(index>0)index--;render();el('question').tabIndex=-1;el('question').focus();});
el('reset').addEventListener('click', () => {answers.clear();index=0;render();});
el('copy').addEventListener('click', async () => {
  try {await navigator.clipboard.writeText(el('caption').value);el('copy-status').textContent='Caption copied.';}
  catch {el('caption').focus();el('caption').select();el('copy-status').textContent='Caption selected. Press Ctrl+C or Command+C to copy.';}
});
render();
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'interactive-quiz.html'), html);
const md = ['# Questions and LinkedIn captions', '', `${entries.length} scenario quizzes. Answer keys appear below each caption for editorial review; scheduled captions reveal only the previous quiz’s answer.`, ''];
for (const q of entries) {
  md.push(`## ${q.id} — ${q.track}`, '', `Scheduled: ${q.date}, ${q.slot} IST`, '', '### Caption', '', q.caption, '', '### Answer key for this question', '', `**${q.answer}. ${q.options[letters.indexOf(q.answer)]}**`, '', q.explanation, '', `**Practical takeaway:** ${q.practicalTakeaway}`, '');
}
fs.writeFileSync(path.join(__dirname, 'questions-and-captions.md'), md.join('\n'));
console.log('Built interactive-quiz.html and questions-and-captions.md with ' + entries.length + ' quizzes.');

fs.writeFileSync(path.join(__dirname, 'answer-key.md'), '# MCQ answer key\n\nEditorial reference. Each scheduled quiz reveals the preceding question’s answer.\n\n' + entries.map(q => `## ${q.id} — ${q.track}\n\n${q.scenario}\n\n${q.question}\n\n**Answer: ${q.answer}. ${q.options[letters.indexOf(q.answer)]}**\n\n${q.explanation}\n\n**Practical takeaway:** ${q.practicalTakeaway}`).join('\n\n') + '\n');
