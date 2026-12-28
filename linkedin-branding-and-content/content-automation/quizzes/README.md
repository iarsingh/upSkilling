# Weekly MCQ series

Quizzes publish Wednesday, Saturday and Sunday at 02:00 Asia/Kolkata, alongside the regular Monday, Tuesday, Thursday and Friday posts. The workflow checks the calendar daily at 20:30 UTC on the previous day.

The bank contains 48 original scenario-based questions: twelve each for DevSecOps, System Design, FDE and DSA, rotating in that order across the quiz dates. It runs from 30 December 2026 through 18 April 2027. Regular post dates and order remain intact. Additional questions are needed to continue the quiz series after that date.

Each quiz is a text post with a concrete scenario, one decision question and four choices, not a LinkedIn poll. Each post reveals the immediately preceding quiz’s question, correct option and explanation before presenting the new MCQ. This follows chronological quiz order across all four subjects. The first post has no previous answer. Captions invite a choice and reasoning; the current answer is held for the next quiz post. `answer-key.md` contains all answers for editorial review. Answers are not posted as comments. Add another quiz after the final scheduled question to reveal its answer.

Edit `questions.json` to add reviewed questions with unique IDs. Preview or append them:

```bash
npm run schedule:quizzes -- --start=2027-02-24
npm run schedule:quizzes -- --start=2027-02-24 --apply
```

The scheduler loads the original bank and the PDF bank. New entries default to dates after the latest scheduled quiz; an explicit `--start` overrides that starting date. Existing question IDs, published IDs and occupied dates are skipped when adding new questions. Reruns refresh unpublished quiz captions with the previous answer; published captions and existing dates remain unchanged. Only Wednesday, Saturday and Sunday slots are used. The script writes drafts in `posts/` and appends entries to the active calendar. It never calls LinkedIn. `textOnly: true` prevents automatic image generation for these questions.

## Interactive review

Open [interactive-quiz.html](interactive-quiz.html) in a browser. It is a standalone page with topic filtering, answer selection, immediate explanations, a practice score, navigation and a caption copy button. It needs no server and keeps practice results only in the current tab. If clipboard access is unavailable, the caption is selected for manual copying.

[questions-and-captions.md](questions-and-captions.md) contains all 48 caption drafts and editorial answer keys. These interactive controls are for local practice and review; LinkedIn receives the scheduled text MCQs.

After changing questions, refresh captions and rebuild these files:

```bash
npm run schedule:quizzes -- --apply
npm run build:quizzes
```

Each answer includes an explanation and a practical takeaway. New questions cover areas such as transactional outboxes, CI trust boundaries, customer authorization, staged rollouts, sliding windows, graph ordering and prefix sums. The original quiz dates are preserved; the additional 24 questions start on 24 February 2027.

## Separate PDF library

The [PDF interview library](pdf-source/README.md) indexes all 1,000 original interview questions with source pages, related-topic MCQs, explanations and captions. They are scheduled after the original 48 quizzes, from 21 April 2027 through 7 September 2033. Open its [interactive page](pdf-source/interactive-quiz.html) or [section index](pdf-source/questions-and-captions.md). Those cards use shared scenario patterns; the existing 48 quiz dates are unchanged. The total scheduled quiz bank is 1,048.
