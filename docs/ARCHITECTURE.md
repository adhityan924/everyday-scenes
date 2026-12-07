# Everyday Scenes architecture

GitHub Pages serves the reviewer app from `web/`. A Python process serves the same files locally. The browser runs written practice and supporter setup. For video, the browser loads the managed Tavus Embed, which starts the conversation with Tavus. See the [integration guide](TAVUS-INTEGRATION.md) for the data boundary and local endpoint stubs.

## Tech stack

| Area | Current implementation |
| --- | --- |
| Frontend | Native HTML, CSS, and browser JavaScript ES modules. It has no frontend framework or compilation step. |
| Content and data | Authored courses and guide answers in JavaScript. The active exercise lives in browser memory. Fictional nicknames and confirmed rounds are stored in browser local storage. |
| Local serving | Python 3 standard-library HTTP server on `127.0.0.1:8000`, with local Tavus status and session stubs. |
| Tests | Node.js built-in test runner for lesson, guide and Embed adapter behavior, Python `unittest` for the HTTP contract, and browser walkthroughs. |
| Video practice | Tavus PAL Maker holds Maya's configuration. Everyday Scenes lazy-loads a pinned, integrity-checked managed Embed and selects the public deployment ID for the local or reviewer origin. |
| Reviewer site | GitHub Pages serves `web/` over HTTPS under `/everyday-scenes/`. The publishing workflow checks lesson behavior and uploads those browser files. Relative URLs work on both the hosted site and the local server. |

```mermaid
flowchart LR
    Pages["GitHub Pages"] -->|Serves web files| App
    Local["Local Python file server"] -->|Serves web files| App
    subgraph Browser["Learner or supporter browser"]
        App["Everyday Scenes UI"]
        App --> Practice["Authored courses and written lesson rules"]
        App --> Support["Supporter setup, guide and progress"]
        Practice -->|Confirmed rounds| Storage["Browser local storage"]
        Support <-->|Fictional profiles and progress| Storage
        App -->|Video opt-in and fictional scene| Embed["Managed Tavus Embed"]
    end
    Embed <-->|Session API and live call| PAL["Maya PAL on Tavus"]
    PAL --- Content["Role and guardrails, scene Knowledge and optional Canvas cards"]
```

Each course can pass its fictional scene and a greeting into the Embed. Open practice lets Maya offer the scene list. The live browser integration uses a public deployment ID. The local [Tavus endpoint stubs](TAVUS-INTEGRATION.md#local-endpoint-contract) stay disabled for server-created sessions.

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

## Deployment and verification

The [reviewer app](https://adhityan924.github.io/everyday-scenes/) and localhost use separate, origin-restricted deployments of the same PAL. The [GitHub Pages workflow](../.github/workflows/pages.yml) runs the Node tests and publishes only `web/`. See the [hosted verification](VERIFICATION.md#hosted-browser-check) for the café results and the [live checklist](WALKTHROUGH.md#verify-open-practice-and-the-other-courses) for follow-up call checks.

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
| [tests/lesson.test.mjs](../tests/lesson.test.mjs) and [tests/test_tavus_http.py](../tests/test_tavus_http.py) | Check the browser logic, simulated Embed events, and local HTTP contract. |

## Decisions and limits

- The browser owns confirmation. An unavailable choice, a hint, a practice question, a pause, and a support change leave the current round in place. A fresh round starts with a new reply and no question asked.
- A local guide uses authored text and simple matching. It has limited wording coverage, never repeats submitted text, and cannot fetch records or complete an exercise.
- The current lesson and settings are tab-local. Reload resets them. Confirmed milestones are scoped to a demo learner, course and round in local storage. Guest practice never writes milestones. There is no account or server-side progress store.
- Send the selected fictional scene and welcome only when a learner starts video from a course. Tavus handles roleplay and spoken or card choices. Keep the deployment ID public and provisioning secrets private. [Data lifecycle](TAVUS-INTEGRATION.md#what-gets-stored) · [Call and progress boundary](TAVUS-INTEGRATION.md#what-the-pal-learns-from-clicks) · [Verification](VERIFICATION.md#current-tavus-integration-check)
- Availability and cost are separate concerns. Written practice stays usable through Tavus failures. The app returns learners to their entry screen with a clear message and preserves written progress. The maintainer checks Tavus Billing before shared demos. [External dependency failures](TAVUS-INTEGRATION.md#external-dependency-failures) · [Usage and credits](TAVUS-INTEGRATION.md#monitor-usage-and-credits)
