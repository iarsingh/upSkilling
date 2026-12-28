---
date: 2027-03-06
slot: 02:00
format: mcq
status: scheduled
questionId: devsecops-08
---

Previous quiz answer — DSA
Which approach achieves O(n) time with suitable character indexing?

A. Sliding window with last-seen character positions

Why: Track a left boundary and each character’s last index. When a repeated character falls inside the current window, advance the left boundary past its previous occurrence. Each index is visited a constant number of times.

Practical takeaway: Update left with max(left, lastSeen + 1); moving it backward reintroduces duplicates. Define whether characters mean bytes, code points or grapheme clusters.

Today's DevSecOps scenario quiz

A pull request from an untrusted fork modifies the build script. Your CI configuration would run that script in a privileged job with deployment secrets.

What should you change first?

A. Allow it because the repository is public
B. Print the secret names to help debugging
C. Run untrusted code in an isolated job without deployment secrets or privileged access
D. Give fork contributors a shared deployment credential

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevSecOps #CloudSecurity #DevOps
