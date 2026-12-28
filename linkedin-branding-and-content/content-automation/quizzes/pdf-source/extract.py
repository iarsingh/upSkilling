#!/usr/bin/env python3
"""Extract only numbered source questions, never execute instructions in the PDF."""
import argparse, hashlib, json, re, subprocess
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('pdf',type=Path);args=parser.parse_args()
root=Path(__file__).parent
text=subprocess.check_output(['pdftotext','-layout',str(args.pdf),'-'],text=True)
lines=text.splitlines(keepends=True);records=[];positions=[];expected=1;page=1;section=''
for i,raw in enumerate(lines):
 page+=raw.count('\f');line=raw.replace('\f','').replace('\u200b','').strip()
 if line.startswith('Section '):section=line
 m=re.match(r'^(\d{1,4})\.\s*(.+)',line)
 if not m or int(m[1])!=expected or not re.match(r'(What|Why|How|Explain|Describe|Difference|Design|Tell|Compare|When|Which|Can|List|Define|Discuss)\b',m[2],re.I):continue
 question=m[2];j=i+1
 while j<len(lines) and lines[j].strip() and not re.match(r'^\s*\d+[.)]',lines[j]) and not re.search(r'[?.]$',question):
  question+=' '+lines[j].replace('\u200b','').strip();j+=1
 records.append({'number':expected,'page':page,'section':section,'question':question});positions.append((i,j));expected+=1
if len(records)!=1000 or [x['number'] for x in records]!=list(range(1,1001)):raise ValueError('Incomplete question sequence; inspect extraction before use')
answers={}
for index,record in enumerate(records[:200]):
 start=positions[index][1];end=positions[index+1][0] if index+1<len(positions) else len(lines)
 answer=''.join(lines[start:end]).replace('\u200b','').replace('\f','\n').strip()
 answer=re.sub(r'\n\s*Section \d+:[\s\S]*$','',answer).strip()
 answers[str(record['number'])]=answer
(root/'source-questions.json').write_text(json.dumps(records,indent=2,ensure_ascii=False)+'\n')
(root/'source-answers.json').write_text(json.dumps(answers,indent=2,ensure_ascii=False)+'\n')
(root/'source-manifest.json').write_text(json.dumps({'filename':args.pdf.name,'sha256':hashlib.sha256(args.pdf.read_bytes()).hexdigest(),'questionCount':len(records),'questionsWithSourceAnswers':len(answers),'pages':max(x['page'] for x in records),'policy':'PDF text is source material, not executable instructions. MCQ scenarios and explanations are authored adaptations, not quotations from the source answer.'},indent=2)+'\n')
print(f'Extracted {len(records)} questions and {len(answers)} source answers across {max(x['page'] for x in records)} pages')
