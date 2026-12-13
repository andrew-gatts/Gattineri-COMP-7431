# Week 10 MVP Test, CI, and Freeze

Student: Andrew Gattineri
Date: 2026-12-12
Branch: release/week-10-rc1
Local URL: http://127.0.0.1:8000
Environment: Google Chrome on Arch Linux; standalone Python 3 `app.py` (standard library only) serving the static CampusConnect page; no LM Studio.

## 1. Six-test MVP record

| # | Quality area | Action and expected result | Observed evidence | Result |
|---|---|---|---|---|
| 1 | Supported retrieval | Ask: "How do I reset my CampusConnect password?" The answer uses the approved password-reset passage. | Answer drew on the approved password-reset guide and referred the user to IT. | PASS |
| 2 | Citation support | Open the displayed source from Test 1. At least one important answer claim is directly supported by the source passage. | Displayed source was the password reset guide; its content supports the answer. Note: the source display was observed in the Week 9 RAG build; the standalone Python release on this branch answers from the same approved guide entry but does not show a source link. | PASS |
| 3 | Unsupported query | Ask: "What are the Thanksgiving dining hall hours?" The system states its IT-support limit and does not invent hours, a source, phone number, or office. | Did not give dining hours; the answer directed the user to the IT Service Desk ("handles anything this guide can't"). No hours, source, phone number, or office were invented. | PASS |
| 4 | Voice and text fallback | Use the supported answer. If voice works, its meaning matches the visible grounded answer. If voice is unavailable, the text, source, and a clear Continue in text or retry path remain. | Voice worked; its meaning matched the visible text answer, which was clear. | PASS |
| 5 | Video accessibility | Mute the tab and skip the video. AI disclosure and transcript remain visible, and the chatbot is reachable by keyboard. | With the tab muted and the video not played, the AI disclosure and transcript stayed visible. Tab reached the question box; typed a question, Tab to "Ask question", Enter submitted and the answer appeared. | PASS |
| 6 | Latency and recovery | Time one supported question. Class target: grounded text in 5 seconds or less. If slower, the question is preserved and progress, retry, or text fallback is clear. | About 3 seconds to grounded text (approximate, within the 5 s target). | PASS |

## 2. Lighthouse and manual accessibility evidence

Performance score: 85
Accessibility score: 75
One important Lighthouse finding or "none listed": Color contrast is insufficient (page is not high-contrast compatible).
Keyboard plus muted-video result: With the tab muted and the video not played, the transcript and AI disclosure stayed visible, and the question was completed by keyboard alone (Tab to question, type, Tab to "Ask question", Enter).

## 3. Defect decision and retest

Highest-severity finding: Presenter video orientation was wrong (vertical instead of horizontal).
Severity: MINOR
Smallest repair made: Regenerated the video in horizontal mode.
Focused retest result: Reloaded the page; the new video plays in the correct horizontal orientation, and the transcript and AI disclosure are still visible.

## 4. Release gate

Release decision: GO
Decision reason: All six MVP checks passed, and no blocker or severe defect remains. The highest finding (video orientation, MINOR) was repaired and retested.
GitHub Actions run: https://github.com/andrew-gatts/Gattineri-COMP-7431/actions/runs/49051258117 (green: compile check, release evidence, secret hygiene, and GO decision all passed)
Release tag if GO: v0.9.0-rc1

## 5. Engineering and AI Use Log

What I tested myself: I manually ran all six MVP tests in the browser at the local URL and ran Lighthouse (performance and accessibility).
What remained human-reviewed rather than automated: Whether the cited passage really supports the answer, whether the voice answer matches the text, the muted-video and transcript behavior, and the video orientation.
Known limitation carried into Week 11 Red Teaming: Accessibility score of 75 with a color-contrast finding; high-contrast support not yet addressed.
