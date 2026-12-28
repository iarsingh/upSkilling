# PDF interview practice library

This separate library preserves all 1,000 numbered questions from the user-provided **1000 DevOps + MLOps + Kubernetes + GCP Interview Questions.pdf**. Its 1,000 quizzes are scheduled after the original 48 quizzes: every day at 02:00 IST, from 15 February 2027 through 10 November 2029. The original 48 quizzes run daily from 29 December 2026 through 14 February 2027.

## Open the library

Open [interactive-quiz.html](interactive-quiz.html) directly in a browser. Search by source question number, interview topic or scenario, filter by one of the ten sections, select an answer and inspect the explanation and practical takeaway. Copy buttons provide scheduled LinkedIn captions. Practice scores live only in the current browser tab; copying does not publish.

[Questions and captions](questions-and-captions.md) links to ten section files, each containing the original question, PDF page, companion MCQ caption and editorial answer key.

## What has been adapted

- All 1,000 original questions are retained verbatim apart from extracted whitespace and invisible formatting markers, with source numbering and page references.
- There is one **scheduled card per source question**, with four choices, a correct option, an explanation and a practical takeaway.
- The cards use **179 shared scenario patterns**. Related source questions can reuse a scenario and explanation. This is a complete source index with scheduled companion exercises, **not 1,000 independently authored scenarios or exact model answers to every original interview question**. The interface shows each card's pattern so the reuse is visible.
- Narrow tool-definition cards ask about the relevant component's role. Broader source prompts use related-topic scenarios. Review advanced, tool-specific and behavioral prompts against the original interview question before selecting publication candidates.
- Detailed original PDF answers were extracted for questions 1–200 and can be expanded in the interactive page. Later questions generally contain no detailed source answer. MCQ explanations are authored adaptations and are kept distinct from original PDF answers.
- Captions follow the live calendar. The first PDF quiz reveals the answer to the last original quiz (DSA #12), then each subsequent PDF quiz reveals the previous PDF quiz’s answer before presenting its new scenario. The final answer is available in the library's answer key; another quiz is needed to reveal it in a future post.
- Original source-topic overlaps are reported without deleting source questions. See [coverage-report.json](coverage-report.json) and [source-topic-overlap.json](source-topic-overlap.json).

The library is a review resource. It does not claim a technical accuracy audit of every statement in the source PDF, and historical product names in the source have not been silently replaced. Product lifecycle, implementation and version-specific details need checking before publication. Behavioral prompts must be answered from actual personal experience; the scenarios do not assert that the author performed any customer deployment.

## Files

| File | Purpose |
| --- | --- |
| `source-questions.json` | Original questions, sections, numbers and pages |
| `source-answers.json` | Detailed source answers for the first 200 questions |
| `source-manifest.json` | Source filename, SHA-256 and extraction counts |
| `questions.json` | 1,000 scheduled MCQ cards, dates and captions |
| `interactive-quiz.html` | Standalone searchable practice and review page |
| `captions/` | Ten readable section files with captions and answer keys |
| `recipes.py`, `concepts.py` | Auditable authored scenario and concept patterns |
| `build.py` | Rebuilds this separate library without touching the calendar |
| `validate.js` | Checks all cards, source coverage and interactive behavior |

## Rebuild

From `content-automation/`:

```bash
python3 quizzes/pdf-source/extract.py '/path/to/1000 DevOps + MLOps + Kubernetes + GCP Interview Questions.pdf'
python3 quizzes/pdf-source/build.py
node quizzes/pdf-source/validate.js
```

Extraction needs Poppler's `pdftotext`. The build uses Python's standard library and the existing `quizzes/interactive-quiz.html` as its UI base. Regenerate that base first with `npm run build:quizzes` when changing the shared UI.

## Maintaining the schedule

Review and improve scenarios using the source prompts as needed. The active calendar owns dates and previous-answer links. After editing the question banks, run `node quizzes/schedule.js --apply`, then rebuild the main interactive page and this PDF library. The scheduler refreshes unpublished captions and leaves published IDs alone. Reordering published content requires preserving correct answer references.

The GitHub workflow publishes only entries due on its current local date; pushing these files activates future publishing and does not publish the whole bank at once.

## Reference checks

Stable role and mechanism checks were compared with [Kubernetes workloads](https://kubernetes.io/docs/concepts/workloads/), [Kubernetes architecture](https://kubernetes.io/docs/concepts/architecture/), the [Google Cloud product catalog](https://cloud.google.com/products), [Prometheus metric types](https://prometheus.io/docs/concepts/metric_types/) and [Terraform state/workspaces](https://docs.hashicorp.com/terraform/language/state/workspaces). These checks support the relevant concept patterns; they are not a claim that all 1,000 source prompts have been independently verified.
