# Weekly MCQ series

Quizzes publish every day at 02:00 Asia/Kolkata, alongside the regular Monday, Tuesday, Thursday and Friday posts. The workflow checks the calendar daily at 20:30 UTC on the previous day.

The bank contains 48 original scenario-based questions: twelve each for DevSecOps, System Design, FDE and DSA, rotating in that order across the quiz dates. It runs daily from 29 December 2026 through 14 February 2027. Regular post dates and order remain intact. The 1,000 PDF quizzes follow immediately from 15 February 2027 through 10 November 2029.

Each quiz is a text post with a concrete scenario, one decision question and four choices, not a LinkedIn poll. Each post reveals the immediately preceding quiz’s question, correct option and explanation before presenting the new MCQ. This follows chronological quiz order across all four subjects. The first post has no previous answer. Captions invite a choice and reasoning; the current answer is held for the next quiz post. `answer-key.md` contains all answers for editorial review. Answers are not posted as comments. Add another quiz after the final scheduled question to reveal its answer.

Edit `questions.json` to add reviewed questions with unique IDs. Preview or append them:

```bash
npm run schedule:quizzes
npm run schedule:quizzes -- --apply
```

The scheduler loads the original bank and the PDF bank. New entries default to dates after the latest scheduled quiz; an explicit `--start` overrides that starting date. Existing question IDs, published IDs and occupied dates are skipped when adding new questions. Reruns refresh unpublished quiz captions with the previous answer; published captions and existing dates remain unchanged. One quiz is scheduled per day. Regular posts may share the same date and time. The script writes drafts in `posts/` and appends entries to the active calendar. It never calls LinkedIn. `textOnly: true` prevents automatic image generation for these questions.

## Interactive review

Open [interactive-quiz.html](interactive-quiz.html) in a browser. It is a standalone page with topic filtering, answer selection, immediate explanations, a practice score, navigation and a caption copy button. It needs no server and keeps practice results only in the current tab. If clipboard access is unavailable, the caption is selected for manual copying.

[questions-and-captions.md](questions-and-captions.md) contains all 48 caption drafts and editorial answer keys. These interactive controls are for local practice and review; LinkedIn receives the scheduled text MCQs.

After changing questions, refresh captions and rebuild these files:

```bash
npm run schedule:quizzes -- --apply
npm run build:quizzes
```

Each answer includes an explanation and a practical takeaway. New questions cover areas such as transactional outboxes, CI trust boundaries, customer authorization, staged rollouts, sliding windows, graph ordering and prefix sums. The original question order is preserved; daily scheduling compresses the original 48 quizzes into 48 consecutive days.

## Separate PDF library

The [PDF interview library](pdf-source/README.md) indexes all 1,000 original interview questions with source pages, related-topic MCQs, explanations and captions. They are scheduled after the original 48 quizzes, from 15 February 2027 through 10 November 2029. Open its [interactive page](pdf-source/interactive-quiz.html) or [section index](pdf-source/questions-and-captions.md). Those cards use shared scenario patterns; the original 48 questions retain their order on the daily schedule. The total scheduled quiz bank is 1,048.

To deliberately move all unpublished quizzes to consecutive days from a new date:

```bash
node quizzes/schedule.js --reschedule-daily --start=2026-12-29
node quizzes/schedule.js --reschedule-daily --start=2026-12-29 --apply
```

This preserves question order and published records, updates draft dates and leaves regular posts in place. Rebuild both interactive libraries afterward. The publishing workflow processes every item matching the day and 02:00 slot, so quiz and regular posts can both publish on the same date.
