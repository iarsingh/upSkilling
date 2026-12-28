# Weekly MCQ series

Quizzes publish Wednesday, Saturday and Sunday at 02:00 Asia/Kolkata, alongside the regular Monday, Tuesday, Thursday and Friday posts. The workflow checks the calendar daily at 20:30 UTC on the previous day.

The first bank contains 24 original questions: six each for DevSecOps, System Design, FDE and DSA, rotating in that order across the quiz dates. It runs from 30 December 2026 through 21 February 2027. Regular post dates and order remain intact. Additional questions are needed to continue the quiz series after that date.

Each quiz is a text post with one question and four choices, not a LinkedIn poll. Each post reveals the immediately preceding quiz’s question, correct option and explanation before presenting the new MCQ. This follows chronological quiz order across all four subjects. The first post has no previous answer. Captions invite a choice and reasoning; the current answer is held for the next quiz post. `answer-key.md` contains all answers for editorial review. Answers are not posted as comments. Add another quiz after the final scheduled question to reveal its answer.

Edit `questions.json` to add reviewed questions with unique IDs. Preview or append them:

```bash
npm run schedule:quizzes -- --start=2027-02-24
npm run schedule:quizzes -- --start=2027-02-24 --apply
```

Existing question IDs, published IDs and occupied dates are skipped when adding new questions. Reruns refresh unpublished quiz captions with the previous answer; published captions and existing dates remain unchanged. Only Wednesday, Saturday and Sunday slots are used. The script writes drafts in `posts/` and appends entries to the active calendar. It never calls LinkedIn. `textOnly: true` prevents automatic image generation for these questions.
