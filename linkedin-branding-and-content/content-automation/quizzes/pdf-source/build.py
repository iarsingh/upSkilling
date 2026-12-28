#!/usr/bin/env python3
"""Build a source-indexed draft library; never edits or schedules the live calendar."""
import collections, hashlib, html, json, re, random
from pathlib import Path
from recipes import RECIPES, FALLBACKS
ROOT=Path(__file__).parent
calendar_path=ROOT.parent.parent/'content-calendar.json'
calendar=json.loads(calendar_path.read_text()) if calendar_path.exists() else {'items':[]}
scheduled={x.get('questionId'):x for x in calendar['items'] if x.get('contentFormat')=='mcq'}
source=json.loads((ROOT/'source-questions.json').read_text())
answers=json.loads((ROOT/'source-answers.json').read_text())
manifest=json.loads((ROOT/'source-manifest.json').read_text())
SECTIONS={1:('MLOps',['#MLOps','#MachineLearning','#AIEngineering']),2:('Kubernetes',['#Kubernetes','#PlatformEngineering','#DevOps']),3:('Containers',['#Docker','#Containers','#DevSecOps']),4:('CI/CD & GitOps',['#DevOps','#GitOps','#CICD']),5:('Terraform & IaC',['#Terraform','#InfrastructureAsCode','#DevOps']),6:('Observability',['#Observability','#SRE','#DevOps']),7:('GCP & Cloud',['#GCP','#CloudComputing','#CloudEngineering']),8:('Linux, Networking & Security',['#Linux','#Networking','#DevSecOps']),9:('System Design',['#SystemDesign','#DistributedSystems','#SoftwareEngineering']),10:('SRE & Engineering Judgement',['#SRE','#PlatformEngineering','#EngineeringLeadership'])}
bykey={x['key']:x for x in RECIPES};bank=[];unmatched=[]
for s in source:
 section=int(re.search(r'Section (\d+)',s['section'])[1]);track,tags=SECTIONS[section]
 # Prefer the longest explicit matched concept; broad substrings must not eclipse
 # specific ones, such as 'feature flag' vs 'feature' or 'pod disruption' vs 'pod'.
 matches=[(max(len(m.group()) for m in re.finditer(r['pattern'],s['question'],re.I)),i,r) for i,r in enumerate(RECIPES) if re.search(r['pattern'],s['question'],re.I)]
 if matches:recipe=max(matches,key=lambda x:(x[0],x[1]))[2]
 else:recipe=bykey[FALLBACKS[section]];unmatched.append(s['number'])
 # Broad question families deliberately share reviewed mechanisms. Expose that
 # fact in the UI and report instead of claiming 1,000 independently authored cases.
 choices=[recipe['correct']]+recipe['wrong']
 random.Random(f"pdf-mcq-{s['number']}").shuffle(choices)
 offset=choices.index(recipe['correct'])
 item=dict(id=f"pdf-{s['number']:04d}",track=track,sourceNumber=s['number'],sourcePage=s['page'],sourceSection=s['section'],sourceQuestion=s['question'],sourceFile=manifest['filename'],recipeId=recipe['key'],adaptationType=('Concept-focused scenario draft' if recipe['key'].startswith('component-') else 'Related-topic scenario draft'),scenario=recipe['scenario'],question=recipe['question'],options=choices,answer='ABCD'[offset],explanation=recipe['explanation'],practicalTakeaway=recipe['practicalTakeaway'],hashtags=tags,reviewStatus='draft',scheduled=False)
 previous=bank[-1] if bank else None
 parts=[]
 if previous:
  parts.append(f"Previous quiz answer — PDF #{previous['sourceNumber']:04d}\nTopic: {previous['sourceQuestion']}\n{previous['question']}\n\n{previous['answer']}. {previous['options']['ABCD'.index(previous['answer'])]}\n\nWhy: {previous['explanation']}\n\nPractical takeaway: {previous['practicalTakeaway']}")
 parts.extend([f"{track} scenario quiz — PDF #{s['number']:04d}",f"Interview topic: {s['question']}",item['scenario'],item['question'],'\n'.join(f'{letter}. {option}' for letter,option in zip('ABCD',choices)),'Which option would you choose, and why? The answer appears in the next quiz in this draft sequence.',' '.join(tags)])
 item['caption']='\n\n'.join(parts)
 if item['id'] in scheduled:
  entry=scheduled[item['id']]
  item.update(scheduled=True,reviewStatus='scheduled',date=entry['date'],slot=entry['slot'],caption=entry['text'],previousQuestionId=entry.get('previousQuestionId'))
 if len(item['caption'])>3000:raise ValueError(f"Caption exceeds limit: {item['id']}")
 bank.append(item)
(ROOT/'questions.json').write_text(json.dumps(bank,indent=2,ensure_ascii=False)+'\n')
counts=collections.Counter(x['recipeId'] for x in bank)
normalized=collections.defaultdict(list)
for row in source:
 normalized[re.sub(r'^(what (is|are)|explain|describe|design)\s+','',row['question'].lower()).rstrip('?.')].append(row['number'])
duplicates=[dict(topic=topic,sourceNumbers=numbers) for topic,numbers in normalized.items() if len(numbers)>1]
(ROOT/'source-topic-overlap.json').write_text(json.dumps(duplicates,indent=2)+'\n')
report=dict(normalizedRepeatedSourceTopics=len(duplicates),conceptFocusedCards=sum(x['recipeId'].startswith('component-') for x in bank),sourceQuestions=len(source),quizDrafts=len(bank),distinctScenarioPatterns=len(counts),sharedPatterns=True,unmatchedSourceNumbers=unmatched,questionsWithOriginalAnswers=len(answers),byTrack=dict(collections.Counter(x['track'] for x in bank)),answerDistribution=dict(collections.Counter(x['answer'] for x in bank)),maximumCaptionCharacters=max(len(x['caption']) for x in bank),builderChangedCalendar=False,scheduledPdfQuizzes=sum(x['scheduled'] for x in bank),adaptationNote='Each original question has one source-indexed draft card. Related topics reuse scenario patterns; these are companion exercises, not 1,000 independently authored scenarios or exact answers to every original interview prompt. Review tool-specific and advanced prompts against the original question before selecting publication candidates.',patternUsage=dict(counts))
(ROOT/'coverage-report.json').write_text(json.dumps(report,indent=2)+'\n')
# Keep review files navigable by splitting into the ten source sections.
folder=ROOT/'captions';folder.mkdir(exist_ok=True)
status_note=f"{sum(x['scheduled'] for x in bank)} PDF cards are scheduled; the calendar owns their dates and answer links."
index=['# PDF question library','',f"Source: {manifest['filename']}",'',f"{len(source)} extracted questions; {len(bank)} MCQ draft cards using {len(counts)} shared scenario patterns. {status_note} Original PDF questions are preserved; the companion MCQs and explanations are authored adaptations, not quoted source answers.",'','| Section | Source questions | Review file |','| --- | --- | --- |']
for section,(track,tags) in SECTIONS.items():
 subset=[x for x in bank if int(re.search(r'Section (\d+)',x['sourceSection'])[1])==section]
 filename=f'{section:02d}-questions-and-captions.md';lines=[f'# {track}: source questions and MCQ drafts','','Related-topic adaptations. Shared scenario patterns and scheduled dates are identified on each card.','']
 for x in subset:
  lines.extend([f"## PDF #{x['sourceNumber']:04d} — page {x['sourcePage']}",'',f"**Original interview question:** {x['sourceQuestion']}",'',f"**Adaptation:** {x['adaptationType']} · pattern `{x['recipeId']}`",'',f"**Publication:** {x.get('date', 'Unscheduled')} {x.get('slot', '')} IST",'','### Caption','',x['caption'],'','### Current answer key','',f"**{x['answer']}. {x['options']['ABCD'.index(x['answer'])]}**",'',x['explanation'],'',f"**Practical takeaway:** {x['practicalTakeaway']}",''])
 (folder/filename).write_text('\n'.join(lines))
 index.append(f'| {track} | {len(subset)} | [Questions and captions](captions/{filename}) |')
index+=['','The PDF sequence follows source-number order after the original 48 quizzes. Scheduled captions reveal the preceding scheduled quiz’s answer, including the bridge from the original series to PDF question 1. The active calendar owns publication dates.','','[Interactive library](interactive-quiz.html) · [Machine-readable questions](questions.json) · [Coverage and reuse report](coverage-report.json)']
(ROOT/'questions-and-captions.md').write_text('\n'.join(index)+'\n')
# Reuse the tested local interactive UI, adding source lookup, searching and reference answers.
base=(ROOT.parent/'interactive-quiz.html').read_text()
base=re.sub(r'const bank = .*?;\nconst letters',lambda _: 'const bank = '+json.dumps(bank,ensure_ascii=False).replace('<','\\u003c')+';\nconst letters',base,count=1,flags=re.S)
base=base.replace('Engineering Quiz Studio','PDF Interview Quiz Library').replace('ENGINEERING QUIZ STUDIO','PDF INTERVIEW PRACTICE LIBRARY')
base=base.replace('48 scenario questions across DevSecOps, system design, FDE and DSA. Choose an option to see the explanation, then copy the scheduled LinkedIn caption.',f'1,000 source-indexed question cards across 10 sections, with MCQ drafts, explanations and copyable captions. Related topics reuse {len(counts)} scenario patterns. These are companion exercises, not exact answers to every source prompt.')
base=re.sub(r'<select id="topic">.*?</select>',lambda _:'<select id="topic"><option value="all">All sections</option>'+''.join(f'<option>{html.escape(track)}</option>' for track,tags in SECTIONS.values())+'</select>',base,count=1,flags=re.S)
base=base.replace('<button id="reset">','<label for="search">Search</label><input id="search" type="search" placeholder="Topic or source question number" style="font:inherit;padding:12px;border-radius:10px;border:1px solid #a7b5c9;max-width:100%"><button id="reset">')
base=base.replace('<p id="scenario"></p>','<p id="original" class="muted"></p><p id="scenario"></p>')
base=base.replace('<section class="caption-panel">','<section class="caption-panel"><details><summary>Original PDF answer, where available</summary><p id="source-answer" style="white-space:pre-wrap;overflow-wrap:anywhere"></p></details></section><section class="caption-panel">',1)
base=base.replace('LinkedIn caption for this question','Scheduled LinkedIn caption for this question').replace('Ready-to-copy caption','Scheduled caption')
base=base.replace('Includes the previous scheduled quiz’s answer, followed by this question. Topic filters do not change the publication sequence. The first quiz has no previous answer.','Uses the active calendar’s previous-answer link, including the last quiz from the original 48-question series before PDF question 1. Refresh this library after changing publication order.')
base=base.replace('Scheduled quiz posts: Wednesday, Saturday and Sunday at 02:00 IST. Practice scores are kept in this tab only. Copying does not publish to LinkedIn.','These 1,000 PDF quizzes follow the original 48-quiz series, Wednesday, Saturday and Sunday at 02:00 IST, from 21 April 2027 through 7 September 2033. Practice scores are kept only in this tab. Copying does not publish. Original interview answers are available for source questions 1–200. Tool names and guidance in the source may be historical; verify current product details before publication.')
base=base.replace("let selectedTopic = 'all', index = 0;","const sourceAnswers = "+json.dumps(answers,ensure_ascii=False).replace('<','\\u003c')+";\nlet selectedTopic = 'all', index = 0, search = '';")
base=base.replace("const visible = () => bank.filter(q => selectedTopic === 'all' || q.track === selectedTopic);", "const visible = () => bank.filter(q => (selectedTopic === 'all' || q.track === selectedTopic) && (!search || (String(q.sourceNumber) === search || [q.sourceQuestion,q.scenario,q.question,q.track].join(' ').toLowerCase().includes(search))));")
base=base.replace('selection = answers.get(q.id);', 'selection = q ? answers.get(q.id) : undefined;')
base=base.replace("  el('meta').textContent = q.track + ' · Question ' + (index + 1) + ' of ' + list.length + ' · ' + q.date + ' at ' + q.slot + ' IST';", """  if (!q) {
    el('meta').textContent = 'No matching questions'; el('original').textContent = ''; el('scenario').textContent = ''; el('question').textContent = 'Try another search or section.';
    el('options').replaceChildren(); el('feedback').textContent = ''; el('caption').value = ''; el('source-answer').textContent = ''; el('score').textContent = '0 matching questions'; el('progress').value = 0;
    el('next').disabled = true; el('previous').disabled = true; el('copy').disabled = true; el('copy-status').textContent = ''; return;
  }
  el('next').disabled = false; el('copy').disabled = false;
  el('meta').textContent = q.track + ' · Card ' + (index + 1) + ' of ' + list.length + ' · PDF #' + q.sourceNumber + ' · page ' + q.sourcePage + ' · ' + (q.scheduled ? q.date + ' at ' + q.slot + ' IST' : 'Unscheduled draft');
  el('original').textContent = 'Original interview question: ' + q.sourceQuestion + ' | Related-topic scenario pattern: ' + q.recipeId;
  el('source-answer').textContent = sourceAnswers[String(q.sourceNumber)] || 'The PDF provides the interview question here without a detailed answer. The MCQ explanation is an authored companion exercise, not a quoted PDF answer.';""")
base=base.replace("el('topic').addEventListener", "el('search').addEventListener('input', e => {search=e.target.value.trim().toLowerCase();index=0;render();});\nel('topic').addEventListener",1)
base=base.replace("el('next').addEventListener('click', () => {index=", "el('next').addEventListener('click', () => {if(!visible().length)return;index=")
(ROOT/'interactive-quiz.html').write_text(base)
print(json.dumps({k:v for k,v in report.items() if k!='patternUsage'},indent=2))
