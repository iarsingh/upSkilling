'use strict';
const el = (id) => document.getElementById(id);
let busy = false;

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);
  try {
    const response = await fetch(path, { ...options, signal: controller.signal });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || `Request failed (${response.status})`);
    return body;
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('Request timed out. Check that Ollama and your model are running.');
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

async function refreshStatus() {
  try {
    const health = await request('/health');
    el('connection').textContent = '● API connected';
    el('provider').textContent = health.provider === 'demo' ? 'Demo' : 'Ollama';
    el('provider-detail').textContent = health.provider === 'demo' ? 'Deterministic extracts' : (health.model || 'Local model inference');
    el('prompt').textContent = health.active_prompt;
    el('mode-notice').hidden = false;
    el('mode-notice').textContent = health.provider === 'demo'
      ? 'Demo mode · Answers are extracted from runbooks. To use your local LLM, restart with: python3 -m llmops --provider ollama serve'
      : 'Ollama mode · Answers use your configured local model. API connectivity does not guarantee model readiness.';
  } catch (_) {
    el('connection').textContent = '● API unavailable';
    el('provider').textContent = 'Unavailable';
    el('provider-detail').textContent = 'Check the server terminal';
    el('prompt').textContent = '—';
    el('mode-notice').hidden = false;
    el('mode-notice').textContent = 'Cannot reach the API. Start the server with python3 -m llmops serve, then refresh this page.';
  }
  try {
    const response = await fetch('/metrics', { signal: AbortSignal.timeout(5000) });
    if (!response.ok) throw new Error('metrics unavailable');
    const metrics = await response.text();
    for (const [id, name] of [['requests', 'llmops_requests_total'], ['errors', 'llmops_errors_total']]) {
      const match = metrics.match(new RegExp(`^${name} (\\d+)$`, 'm'));
      el(id).textContent = match ? Number(match[1]).toLocaleString() : '—';
    }
  } catch (_) {
    el('requests').textContent = '—';
    el('errors').textContent = '—';
  }
}

function renderResult(result, milliseconds) {
  el('answer').textContent = result.answer;
  el('answer-provider').textContent = result.provider === 'demo' ? 'Demo extract' : 'Ollama answer';
  el('elapsed').textContent = `${(milliseconds / 1000).toFixed(2)}s round trip`;
  el('trace-id').textContent = result.trace_id;
  el('answer-prompt').textContent = result.prompt_version;
  el('model').textContent = result.model;
  el('sources').replaceChildren();
  el('source-count').textContent = `${result.sources.length} sources`;
  for (const source of result.sources) {
    const card = document.createElement('article');
    card.className = 'source';
    const head = document.createElement('div');
    head.className = 'source-head';
    const name = document.createElement('strong');
    name.textContent = `[${source.id}]`;
    const score = document.createElement('span');
    score.textContent = `Retrieval score ${source.score.toFixed(4)}`;
    head.append(name, score);
    const text = document.createElement('p');
    text.textContent = source.text;
    card.append(head, text);
    el('sources').append(card);
  }
  if (!result.sources.length) {
    const message = document.createElement('p');
    message.className = 'hint';
    message.textContent = 'No relevant evidence found. Try a question about the available runbook topics.';
    el('sources').append(message);
  }
}

el('question').addEventListener('input', () => {
  el('count').textContent = `${el('question').value.length} / 2000`;
});
for (const example of document.querySelectorAll('.example')) {
  example.addEventListener('click', () => {
    if (busy) return;
    el('question').value = example.dataset.question;
    el('question').dispatchEvent(new Event('input'));
    el('question').focus();
  });
}
el('ask-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (busy) return;
  const question = el('question').value.trim();
  if (!question) {
    el('question').setCustomValidity('Enter a question.');
    el('question').reportValidity();
    return;
  }
  busy = true;
  el('question').readOnly = true;
  el('submit').disabled = true;
  el('submit').textContent = 'Generating…';
  el('response-state').textContent = 'WORKING';
  el('empty').hidden = true;
  el('result').hidden = true;
  el('error').hidden = true;
  el('loading').hidden = false;
  el('announcement').textContent = 'Generating an answer.';
  const start = performance.now();
  try {
    const result = await request('/v1/ask', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }),
    });
    renderResult(result, performance.now() - start);
    el('result').hidden = false;
    el('response-state').textContent = 'COMPLETE';
    el('announcement').textContent = 'Answer ready. Evidence and request details are below.';
  } catch (error) {
    el('error').textContent = error.message === 'Failed to fetch' ? 'Cannot reach the server. Check that it is running, then try again.' : error.message;
    el('error').hidden = false;
    el('response-state').textContent = 'REQUEST FAILED';
    el('announcement').textContent = 'Request failed.';
  } finally {
    busy = false;
    el('question').readOnly = false;
    el('loading').hidden = true;
    el('submit').disabled = false;
    el('submit').textContent = 'Generate answer ↗';
    refreshStatus();
  }
});
el('question').addEventListener('input', () => el('question').setCustomValidity(''));
refreshStatus();
