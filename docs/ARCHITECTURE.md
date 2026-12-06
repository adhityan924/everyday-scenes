# Everyday Scenes architecture

The Python process serves files from `web/` and the disabled Tavus endpoints on loopback. Lesson state and authored guide answers live in the browser. The browser sends no learner input to the server. The [endpoint contract and live handoff](TAVUS-INTEGRATION.md) explain the server boundary.

## Tech stack

| Area | Current implementation and planned hosting |
| --- | --- |
| Frontend | Native HTML, CSS, and browser JavaScript ES modules. It has no frontend framework or compilation step. |
| Content and data | Authored courses and guide answers in JavaScript. The active exercise lives in browser memory. Fictional nicknames and confirmed rounds are stored in browser local storage. |
| Local serving | Python 3 standard-library HTTP server on `127.0.0.1:8000`, with local Tavus status and session stubs. |
| Tests | Node.js built-in test runner for lesson, guide and Embed adapter behavior, Python `unittest` for the HTTP contract, and browser walkthroughs. |
| Video practice | Tavus PAL Maker holds Maya's configuration. Everyday Scenes lazy-loads a pinned, integrity-checked managed Embed and supplies its public deployment ID. The deployment allows the local loopback origin. |
| Reviewer site | GitHub Pages serves `web/` over HTTPS under `/everyday-scenes/`. The publishing workflow checks lesson behavior and uploads those browser files. Relative URLs work on both the hosted site and the local server. |

```mermaid
flowchart LR
    Server[Python local file server] --> Page[Browser and guest navigation]
    Server --> Offline[Offline Tavus status and session endpoints]
    Page --> Practice[Practice interface]
    Page --> Help[Parent and teacher help]
    Help --> Progress[Choose or add a demo learner and review progress]
    Progress --> Setup
    Help --> Setup[Choose and apply starting supports]
    Setup --> Practice
    Courses[Authored courses and fictional choices] --> Practice
    Practice --> Rules[Lesson state and validation]
    Progress -->|New fictional nickname| Storage[Browser nicknames and progress flags]
    Rules -->|Confirmed round for a demo learner| Storage
    Storage --> Progress
    Practice -->|Video opt-in and selected scene| Embed[Tavus managed Embed]
    Page -->|Open practice with Maya| Embed
    Embed --> Knowledge[Tavus scenario Knowledge and Canvas]
    Help --> Status[Tavus readiness stub]
    Help --> Answers[Approved answers and scope checks]
```

## Learner walkthrough

```mermaid
flowchart LR
    Start[Open Everyday Scenes] --> Browse[Start practicing]
    Browse --> Pick[Choose a course]
    Start --> Help[Set up for a learner]
    Help --> Setup[Choose supports and open course]
    Setup --> Notes
    Pick --> Notes[Read short notes]
    Pick --> Try[Start written practice]
    Notes --> Try
    Notes --> Video[Practice with Maya]
    Try --> Choice[Choose and confirm]
    Try --> Ask[Ask the person in the scene]
    Ask --> Reply[Read the current reply]
    Reply --> Choice
    Choice -->|Unavailable item| Try
    Choice -->|Available item| Phrase[Optional phrase to say]
    Phrase --> Round[Try a changed scene]
    Round --> Recap[Read the recap and a reusable question]
    Recap --> Video
    Start --> Open[Open practice with Maya]
    Open --> Scene[Choose a scene with Maya]
    Scene --> Video
```

The [video layout](TAVUS-INTEGRATION.md#where-the-pal-appears) gives Maya her own screen for all five courses. She uses Tavus Knowledge for the chosen roleplay and can offer Canvas cards. Open practice uses Maya's general greeting and scene picker. Written confirmations are the source of learner progress.

## Delivery plan

1. **Complete locally.** Restrict Maya's Embed to the loopback origin. Verify entry from a course, its recap, and Open practice. Check that each returns to its starting screen.
2. **Verify the live calls.** Check the scene introductions, spoken choices, optional Canvas cards, and ending the call. Record each result in the verification log. [Live call checklist](WALKTHROUGH.md#verify-open-practice-and-the-other-courses)
3. **Publish the reviewer links.** Share the clean repository and serve `web/` at a stable HTTPS URL. Allow that exact origin in Tavus. Open the repo and site from a fresh reviewer session. Exercise written and video practice on the hosted version, confirm both links open, and check that the reviewer has call capacity after the verification runs. The written walkthrough stays available if the call limit is reached.

The [integration handoff](TAVUS-INTEGRATION.md#connect-the-tested-bridge) covers the live event sequence and acceptance checks. The [verification record](VERIFICATION.md) records current local proof.

## Find the code

| File | Responsibility |
| --- | --- |
| [app.py](../app.py) | Serve `web/` and the disabled Tavus endpoints on `127.0.0.1:8000`. The site serves the walkthrough screenshots. Private notes, documentation and PDFs stay outside the web root. |
| [web/index.html](../web/index.html) and [web/styles.css](../web/styles.css) | Page shell, keyboard focus, layouts, and labeled choice illustrations. |
| [web/app.mjs](../web/app.mjs) | Navigation, course views, settings, and the dedicated Maya video screen. |
| [web/courses.mjs](../web/courses.mjs) | Lesson cards, scenes, choices, hints, and a practice question with a reply for each round. The recap reuses the question. |
| [web/lesson.mjs](../web/lesson.mjs) | Validate learner actions and enforce transitions without a timer. |
| [web/setup.mjs](../web/setup.mjs) | Validate course and initial support choices. Preserve the round when applying changes to an existing course. |
| [web/progress.mjs](../web/progress.mjs) | Save a fictional nickname under a generated ID and record each completed round once per learner and course. Read milestones with a visible fallback for unavailable storage. |
| [web/help.mjs](../web/help.mjs) | Map supported questions to authored answers and give explicit boundaries. |
| [web/tavus.mjs](../web/tavus.mjs) | Load the pinned Embed, prepare course greetings and context, and manage call events. |
| [web/tavus-config.mjs](../web/tavus-config.mjs) | Hold Maya's public deployment ID. An empty value hides the video options. |
| [tests/lesson.test.mjs](../tests/lesson.test.mjs) and [tests/test_tavus_http.py](../tests/test_tavus_http.py) | Check the courses, help responses, and offline HTTP contract. |

## Decisions and limits

- The browser owns confirmation. An unavailable choice, a hint, a practice question, a pause, and a support change leave the current round in place. A fresh round starts with a new reply and no question asked.
- A local guide uses authored text and simple matching. It has limited wording coverage, never repeats submitted text, and cannot fetch records or complete an exercise.
- The current lesson and settings are tab-local. Reload resets them. Confirmed milestones are scoped to a demo learner, course and round in local storage. Guest practice never writes milestones. There is no account or server-side progress store.
- Send the selected fictional scene and welcome only when a learner starts video from a course. Tavus handles roleplay and spoken or card choices. Keep the deployment ID public and provisioning secrets private. [Data lifecycle](TAVUS-INTEGRATION.md#what-gets-stored) · [Call and progress boundary](TAVUS-INTEGRATION.md#what-the-pal-learns-from-clicks) · [Verification](VERIFICATION.md#current-tavus-integration-check)
- Availability and cost are separate concerns. Written practice stays usable through Tavus failures. The app returns learners to their entry screen with a clear message and preserves written progress. The maintainer checks Tavus Billing before shared demos. [External dependency failures](TAVUS-INTEGRATION.md#external-dependency-failures) · [Usage and credits](TAVUS-INTEGRATION.md#monitor-usage-and-credits)
