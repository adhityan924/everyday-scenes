# Tavus integration handoff

Everyday Scenes runs with the [local setup](../README.md#run-locally). Each of the five courses can open the same managed Tavus Embed. **Open practice with Maya** on the welcome page gives the learner a live scene picker. Written practice and the supporter guide use authored content. The [verification record](VERIFICATION.md#current-tavus-integration-check) tracks the current browser and conversation evidence.

## Who creates and uses the PAL

A **PAL** is the configured agent. A **deployment** determines how people reach it. A **conversation** is one call. One practice PAL, Maya, serves the local and reviewer sites through separate managed Embeds. A learner can open a course or choose a scene with Maya in Open practice. [Tavus PAL Maker](https://www.tavus.io/pal-maker) · [Deployment overview](https://docs.tavus.io/sections/deployments/overview)

| Person | Where they go | What they do |
| --- | --- | --- |
| Everyday Scenes maintainer | Tavus PAL Maker | Maintain Maya's stock face, voice and instructions. Publish changes to its Embed and configure its public deployment ID in Everyday Scenes. |
| Parent, teacher, or chosen supporter | **Parent and teacher help** in Everyday Scenes | Read the setup steps or ask the guide. Choose a course, first-hint preference and pictured choices. Apply them with **Open course** and hand the device to the learner. The planned support PAL will explain these same steps on that screen. |
| Learner | Welcome or any course in Everyday Scenes | Choose **Open practice with Maya** to select a scene in the call. In a course, **Practice with Maya** opens that scene from **Get ready** or the written recap. |

```mermaid
flowchart LR
    Maker[Maintainer in Tavus PAL Maker] --> Deploy[Publish the PAL as an Embed deployment]
    Deploy -->|Public deployment ID| Site[Everyday Scenes website]
    User[Learner or supporter] --> Site
    Site -->|Open practice with Maya| Call[Tavus hosts the conversation]
    Site --> Ready[Course Get ready screen]
    Ready --> State[Everyday Scenes confirms written choices in the browser]
    Ready -->|Practice with Maya| Call
    State --> Recap[Written recap]
    Recap -->|Practice with Maya| Call
    Call -->|Return to welcome from Open practice| Site
    Call -->|Return to entry screen| Ready
    Call -->|Return to entry screen| Recap
```

### Choose a face and voice

For the first demo, pick a stock face and stock voice in PAL Maker. The documented APIs also let a trusted operator set `default_face_id` and `layers.tts.voice_id`. The PAL can inherit a face’s default voice. Tavus documents custom faces from images or video and custom voices as a separate provisioning workflow. Review account access and likeness permission before contemplating that workflow. [Stock faces](https://docs.tavus.io/sections/faces/stock-faces) · [Create PAL](https://docs.tavus.io/api-reference/pals/create-pal) · [Tavus voice configuration](https://docs.tavus.io/sections/conversational-video-interface/pal/tts) · [Face overview](https://docs.tavus.io/sections/faces/overview)

Use Maker for manual configuration. It supports previewing and publishing drafts once a PAL has a deployment. API updates target the live PAL and can conflict with a Maker draft. The browser needs only the public **deployment ID**. Keep provisioning secrets in the operator’s environment. [PAL editing lifecycle](https://docs.tavus.io/sections/conversational-video-interface/pal/editing-lifecycle) · [Tavus web app quickstart](https://docs.tavus.io/sections/conversational-video-interface/quickstart/build-first-app)

## What each platform hosts

| Path | Hosting and tradeoff |
| --- | --- |
| **Tavus Landing Page** | A standalone PAL conversation on a Tavus-hosted link. Use it for a quick conversation preview when useful. It exposes the PAL directly. The Everyday Scenes course picker, supports, and checked retry live on the Everyday Scenes site. [Tavus Landing Page](https://docs.tavus.io/sections/deployments/landing-page) |
| **Managed Embed in Everyday Scenes** | GitHub Pages serves `web/` under `/everyday-scenes/`. Tavus hosts calls on a dedicated screen reached from welcome, a course, or the written recap. The Python server and session stubs serve local development. [Tavus web app quickstart](https://docs.tavus.io/sections/conversational-video-interface/quickstart/build-first-app) |
| **Custom conversation API** | Useful if later requirements demand server-owned authorization or call orchestration. It adds a backend and key management. [Tavus Create Conversation](https://docs.tavus.io/api-reference/conversations/create-conversation) |

The authored parent and teacher guide already supports setup. A future support PAL could explain the available supports on **Parent and teacher help**.

## Where the PAL appears

The **Get ready** screen for every course offers **Start written practice** and **Practice with Maya**. After two confirmed written rounds, **See recap** shows what the learner practised and offers **Practice with Maya** again. The welcome page also offers **Open practice with Maya**. All entry points open the same dedicated screen. The learner starts the call in the player with the camera off at entry. [Tavus embed options](https://docs.tavus.io/sections/deployments/embed#attributes)

| Screen | Video layout |
| --- | --- |
| Desktop | Give the player the main area of the screen. Keep the return control and a short explanation of the speaking activity visible. |
| Phone | Let the player use the available width. Keep the return button ahead of the player so the learner can exit during device setup or a call. |

The player fills a container with a defined size. Tavus uses its compact layout below 900 CSS pixels of container width. Check sizing, the start control and the way back at 390 and 1280 pixels. [Tavus embed sizing](https://docs.tavus.io/sections/deployments/embed#sizing)

```mermaid
flowchart LR
    Home[Welcome] -->|Open practice with Maya| Video[Dedicated video screen]
    Home --> Arrive[Get ready in a course]
    Arrive --> First[Confirm a choice in written round one]
    Arrive -->|Practice with Maya| Video
    First --> Second[Confirm a choice from the changed menu]
    Second --> Recap[See recap]
    Recap -->|Practice with Maya| Video
    Video -->|Started from welcome| Home
    Video -->|Started from Get ready| Arrive
    Video -->|Started from recap| Recap
```

The video mount sits outside the written view. **Back to home** returns to welcome after Open practice. **Back to course** returns to **Get ready** and **Back to recap** returns to the completed recap. A cancelled setup, ended call, or failed connection also returns to the screen where the learner entered. [Host communication and lifecycle](https://docs.tavus.io/sections/deployments/host-communication)

For a live check, open a course and verify that Maya starts the chosen scene. From Open practice, verify the choice of five scenes by voice or card. Ask for a hint or more time, respond in your own words, then end the call and check the return screen. The café steps give one concrete example. [Live café checklist](WALKTHROUGH.md#verify-the-live-café)

Maya can offer one optional Question, Text, or Image card. The choice controls on the video screen belong to Maya's cards. See [when to talk and when to click](LEARNER-AND-SUPPORTER-FLOW.md#when-to-talk-and-when-to-click).

## What the PAL learns from clicks

Written choices, confirmations and hints stay in Everyday Scenes. For course video, the app sends the fictional scene and role at call start. In Open practice, Maya asks the learner to choose a scene within the call. Spoken choices and hosted Canvas card actions stay within Tavus. Only explicit written confirmation earns progress. [Tavus host communication](https://docs.tavus.io/sections/deployments/host-communication) · [Hosted Canvas](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/integrations/hosted)

| Learner action | Result |
| --- | --- |
| Confirm a written choice | The app checks availability, records a valid milestone, and shows an optional phrase to say. An unavailable choice keeps the round open with a retry message. |
| Choose **Practice with Maya** | The app opens the Embed with the course selected. |
| Choose **Open practice with Maya** | The app opens the same Embed with Maya's scene picker. |
| Speak or respond on a card | Tavus handles the reply within the conversation. |
| Leave video or end the call | The app closes or clears the Embed and returns to the entry screen with the same written progress. |

### Connect the tested bridge

[`web/tavus.mjs`](../web/tavus.mjs) loads the pinned SDK and manages call events. [`web/tavus-config.mjs`](../web/tavus-config.mjs) holds the public deployment ID. The player loads after the learner chooses **Practice with Maya**. The automated tests use a stand-in for the Embed to exercise call events.

The local Embed uses [Maya](https://maker.tavus.io/dev/pals/update?pal_id=p02109bfbd38). It allows `http://127.0.0.1:8000` and one concurrent call of up to three minutes. Additional calls use the Tavus account's conversation credit balance. Both daily limit fields are blank. Device check is on and visitor memory is off. The app requests captions on and the camera off at entry. Maya uses the authored scenes in Tavus Knowledge.

The reviewer Embed allows `https://adhityan924.github.io`. It uses the same Maya PAL with visitor memory off, no preset scene, one call at a time, and a three-minute call limit. It allows eight starts per day total and four per visitor. GitHub Pages serves the app at `/everyday-scenes/`. Tavus matches the origin, which excludes that path. [Reviewer site](https://adhityan924.github.io/everyday-scenes/) · [Tavus deployment protections](https://docs.tavus.io/sections/deployments/overview#protecting-your-deployment)

The video screen states the duration before joining. About 150 seconds after joining, the app shows one notice and sends the same words to Maya through `conversation.echo`. Tavus enforces the cutoff. Leaving or ending the call clears its pending warning. The return screen explains how to start a fresh call. The app saves written milestones and starts each video conversation fresh. [Tavus host communication](https://docs.tavus.io/sections/deployments/host-communication) · [Echo interaction](https://docs.tavus.io/sections/event-schemas/conversation-echo)

The pinned Embed can report different rejected starts through the same unavailable event. While the player is open, the app reads a copy of the failed response from this deployment's exact Tavus start endpoint. It leaves the original response to the Embed and restores the browser's fetch function on exit. An explicit credit shortage gets the credit message. Other billing errors, busy responses, device failures and unclear refusals each get guidance. Provider payloads stay out of learner-facing messages. [Pinned Embed implementation](https://unpkg.com/@tavus/embed@0.27.0/dist/index.iife.js)

Use the following steps to reproduce the setup. See the [live call checklist](WALKTHROUGH.md#verify-the-live-café) for the next verification run.

1. Create one restricted Embed for Maya with the [practice prompt](PAL-MCP-PRACTICE-PROMPT.txt) and approved guardrails. Disable **Unique memory per visitor** and omit memory tags. Use `camera-on-start="off"`. Everyday Scenes uses the public deployment ID. [Embed configuration](https://docs.tavus.io/sections/deployments/embed)
2. Mount the Embed on the dedicated video screen. For a selected course, provide the scene via `conversational-context` and the welcome via `custom-greeting`. Open practice uses Maya's scene picker. Bind call events before insertion. [Tavus greeting and context](https://docs.tavus.io/sections/deployments/embed#context-and-greeting) · [Tavus session example](https://github.com/Tavus-Engineering/tavus-examples/tree/main/examples/embed-session-flow)
3. Check that the Embed closes on exit and a new video opt-in creates a fresh player. A cancelled or failed start returns to welcome, **Get ready**, or the recap, depending on the entry. [Host communication](https://docs.tavus.io/sections/deployments/host-communication)
4. Test with an adult and fictional content. Check Open practice, each selected course, and video after written practice. Ask for an optional card, check denied permission and exiting during the conversation, then verify a fresh call has no cross-call memory.

`startConversation()` can resolve after a failed start. The app handles microphone denial, conversation errors and a cancelled device check. Consult the verification record for the tested fallback cases. [Published SDK interface](https://unpkg.com/@tavus/embed@0.27.0/dist/integration.d.ts) · [Tavus host communication](https://docs.tavus.io/sections/deployments/host-communication)

### External dependency failures

Video depends on the Embed script, the browser's microphone and network, and Tavus's ability to start and sustain a call. Written practice, the supporter guide and saved progress are local to the browser. On failure, Everyday Scenes dismisses the player, returns to the entry screen and announces the next step. A retry starts only when the learner chooses video again.

| Failure | Learner experience |
| --- | --- |
| Tavus identifies exhausted credits | Explain why Maya is unavailable and offer written practice. |
| Other billing refusal, deployment limit, capacity or rate limit | Show the available reason. For a busy call, suggest trying again in a moment. Written practice remains available. |
| Microphone denied, device unavailable or setup cancelled | Give microphone guidance for a device error. Return to the entry screen after cancellation. |
| Embed download fails, the connection drops or a launch stage times out | Give connection guidance when available. Otherwise show a simple unavailable message and the written option. A call that already joined can end and offer a fresh start. |
| Tavus refuses the origin or returns an unknown error | Show a page-specific or general unavailable message. Keep provider diagnostics and credentials outside the learner UI. |

Chrome verified two simulated Tavus HTTP 402 responses, one with a credit shortage and one with a deployment limit, then confirmed an answer in written practice. These checks used no call credits. Replay them when updating the Embed. For repeated failures, check the deployed origin, the account balance and Tavus service status. [Verification record](VERIFICATION.md#local-call-limits-and-provider-failures) · [Tavus status](https://status.tavus.io/)

### Monitor usage and credits

| Question | Source |
| --- | --- |
| How many conversation minutes has the account used, and how many remain? | The maintainer checks **PAL Maker → Billing** before shared demos. Tavus Billing is authoritative for the account's allowance and usage. The public API contract lists no endpoint for the remaining balance. [Tavus Billing](https://maker.tavus.io/dev/billing) · [Tavus API contract](https://docs.tavus.io/openapi.yaml) |
| How often is Maya's Embed used? | Tavus **Get Deployment** exposes `usage_today` and `usage_total`. A read through Tavus MCP confirmed both fields for the localhost deployment. These counters track starts for that deployment. [Get Deployment](https://docs.tavus.io/api-reference/deployments/get-deployment) |
| How much video time is used in Everyday Scenes? | A future operator view could estimate connected minutes from the Embed's join and end events. Count each completed conversation once, mark calls with missing timestamps as incomplete, and compare the totals with Tavus Billing. The Billing page also reflects usage outside Everyday Scenes. [Embed events](https://docs.tavus.io/sections/deployments/host-communication) · [Tavus pricing](https://www.tavus.io/pricing) |

For this demo, use Billing for minutes and Tavus MCP for deployment counts. If a pilot needs automated reporting, collect aggregate call counts, estimated duration and categorized failures in an operator-only view. Keep any Tavus API key in a server-side secret and keep learner names, transcripts and raw provider responses out of the usage data. [Tavus authentication](https://docs.tavus.io/api-reference/authentication)

## Make the café practice PAL-led

Maya introduces the café and plays the cashier. The learner can ask about the menu, make a spoken choice, ask for a card, or request more time. Maya draws both menus from Tavus Knowledge. To practise the changed menu, the learner can ask “Can we try another round?” and then ask for juice. If juice is sold out, they can ask what else is available and choose another drink. The learner can leave the call and return to **Get ready** or the written recap.

| Tavus capability | Everyday Scenes use and acceptance check |
| --- | --- |
| Magic Canvas | A Question card can show the five-scene picker in Open practice or offer choices during a roleplay. Maya can also give a Text hint or a curated Image. The pinned Embed renders Canvas in a frame, so the local content policy allows `https://mcp-ui.tavus.io` as a frame origin. Hosted card answers go to Tavus. [Question component](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/components/question) · [Hosted Canvas](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/integrations/hosted) · [Pinned Embed](https://unpkg.com/@tavus/embed@0.27.0/dist/index.iife.js) |
| Knowledge Base, Image and Slide Presenter | Maya's reviewed scenario source contains the role, original request, change and available options for each scene. A future support PAL could attach the reviewed supporter guide and use curated images or a short deck for setup. [Knowledge Base](https://docs.tavus.io/sections/conversational-video-interface/knowledge-base) · [Image cards](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/components/image) · [Slide Presenter](https://docs.tavus.io/sections/conversational-video-interface/skills/presentation) |
| Objectives | Tavus can observe whether the learner asked about alternatives during the call. Everyday Scenes progress records the two confirmed written rounds. [Objectives](https://docs.tavus.io/sections/conversational-video-interface/pal/objectives) |
| Memory | Demonstrate continuity with a separate, opted-in adult test using fictional data, a stable participant tag, and one pinned preference such as short spoken turns. Verify recall for the same tag and isolation for a different tag. The shared learner demo keeps **Unique memory per visitor** off because it keys on the browser, and progress remains in Everyday Scenes. [Embed memory](https://docs.tavus.io/sections/deployments/embed#persistent-memory) · [Memory stores](https://docs.tavus.io/sections/conversational-video-interface/memories) |
| Turn-taking, captions and Perception | Keep patient turn-taking, captions and an explicit video start. Use what the learner says, including requests to wait, for pacing. Keep the camera off at entry. Keep camera and screen-sharing use out of the learner assessment. Verify that quiet thinking and a spoken stop request leave app progress in place. [Perception](https://docs.tavus.io/sections/conversational-video-interface/pal/perception) · [Guardrails](https://docs.tavus.io/sections/conversational-video-interface/guardrails) |

Tavus MCP at `https://mcp.tavus.io/mcp` is a maintainer tool for editing PALs and attaching skills. The Docs MCP provides documentation. A runtime MCP connector lets a PAL reach another service during a call. The app's calls use the provider's built-in conversation and Canvas features. [Developer MCP](https://docs.tavus.io/sections/agent-tools/mcp-server) · [Runtime connectors](https://docs.tavus.io/sections/conversational-video-interface/pal/mcp-connectors)

### Compare Maker and MCP before choosing the Embed

1. In PAL Maker, test the existing café PAL draft with an adult and the fictional preview menu. Check the question card, spoken response, request to wait, changed menu, and spoken exit. [Exact preview steps](WALKTHROUGH.md#test-the-maker-café-draft)
2. Build a separate PAL using developer MCP. Inventory available skills and tool schemas, then attach capabilities that support the named practice scenarios. Give it Everyday Scenes guardrail names, the reviewed knowledge, the same menu fixtures, and a measurable objective. Run the same test cases. Exercise persistent memory separately using a fictional adult participant and an isolated tag.
3. Compare the observed results. Publish the selected PAL to an Embed authorized for the app’s exact origin. Open video from **Get ready**, test an optional Canvas hint, and return to the course. Then complete both written rounds, open video from the recap, and verify that the return preserves the completion. Keep the deployment ID and verification record tied to the selected PAL.

The [MCP Practice Partner](https://maker.tavus.io/dev/pals/update?pal_id=p02109bfbd38), named Maya in Maker, powers video in the app. The [versioned prompt](PAL-MCP-PRACTICE-PROMPT.txt) defines the interaction and capability use. The [scenario source](PAL-PRACTICE-SCENARIOS.md) records the role, goal, choices and changes for each scene. Tavus holds the Knowledge, cards, objective, guardrails, and call-ending tool. The [test script](WALKTHROUGH.md#test-the-mcp-practice-partner) covers the standalone roleplays.

Maya's saved greeting identifies her as the Everyday Scenes AI practice partner and speaks the scene names. Magic Canvas shows the optional picker on a conversational turn when the learner is still choosing. When a scene is chosen, Maya introduces the setting, role, and starting plan, then waits for readiness. She starts in character and gives the learner a turn to make their request. The selected scenario supplies what changes and which choices remain. [PAL greeting](https://docs.tavus.io/api-reference/pals/create-pal) · [When cards appear](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/api/configuration#when-cards-appear)

Course videos, Open practice, and standalone Maya use the same five scenes. A fresh course call passes its scene and role so Maya can begin that roleplay. Open practice starts with the scene picker. The clinic scene lets the learner choose hospital appointment or dental cleaning before rehearsing a fictional booking. [Tavus PAL strategies](https://docs.tavus.io/sections/onboarding-guide/pal-strategies)

To revise a scenario, start from the repository source. Name the revised source **Everyday Scenes Practice Scenarios** and tag it `everyday-scenes`, `roleplay`, and `appointment-practice`. Wait until Tavus marks the source ready. Detach the previous version from Maya, review the Knowledge change, and apply it. Keep the previous document available for rollback. Confirm that the live PAL has one scenario attachment and that its text matches the repository. [Tavus document update](https://docs.tavus.io/api-reference/documents/patch-document)

| Tavus feature | Role in Everyday Scenes |
| --- | --- |
| Calendar and Alert | Maya can show two fictional times for the selected hospital or dental cleaning scenario. She can also show a dismissible confirmation after a learner confirms a choice and asks for visual feedback. Speech covers the same information. [Calendar](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/components/calendar) · [Alert](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/components/alert) |
| Languages | The standalone PAL opens in English and also has Hindi, Tamil, Telugu, Kannada and Malayalam configured. Verify hearing, speaking and switching languages while keeping the current scene. The app's lesson text is English. [Language checks](WALKTHROUGH.md#test-the-mcp-practice-partner) · [Tavus language support](https://docs.tavus.io/sections/conversational-video-interface/language-support) |
| Patient idle engagement | After a long silence, offer a hint or more time once per unanswered question. Keep explicit pauses quiet. This is prompt guidance and requires a live acceptance check before using it in the app. [Conversational flow](https://docs.tavus.io/sections/conversational-video-interface/pal/conversational-flow#7-idle_engagement) |
| Memory | Use an opted-in synthetic test participant to demonstrate a support preference carrying across calls, then check a different participant sees no recall. Tavus learns from calls after they end. Keep the test conversations fictional and check what the store captured. Shared-browser learner progress belongs in Everyday Scenes. [Tavus Memories](https://docs.tavus.io/sections/conversational-video-interface/memories) |
| Browser Use and Internet Search | Browser Use runs authored flows in a cloud browser. It fits a narrated tour of published setup pages for parents and teachers. Internet Search runs every turn when enabled. Keep practice grounded in the authored lessons and evaluate live search separately for a supporter PAL answering public resource questions. [Browser Use](https://docs.tavus.io/sections/conversational-video-interface/skills/browser-use) · [Internet Search](https://docs.tavus.io/sections/conversational-video-interface/skills/internet-search) |
| Scheduling Embed | A future supporter PAL could schedule a real onboarding call through an approved Calendly calendar. The fictional clinic uses only the Calendar component. [Scheduling Embed](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/components/scheduling-embed) |

Use developer MCP to provision and verify the PAL. A learner conversation uses the reviewed course knowledge. Tavus Docs can answer implementation questions on a builder or support PAL. The account connector also exposes account resources and conversation summaries, which fall outside learner practice. [Tavus Docs connector](https://www.tavus.io/connectors/tavus-docs) · [Tavus account connector](https://www.tavus.io/connectors/tavus)

### Opening a practice call from the app

Every call starts a fresh conversation. Course calls use `conversational-context` to identify the selected scene and role and `custom-greeting` to introduce it. Tavus Knowledge supplies the available choices and the change for each scene. Open practice leaves the scene choice to the learner within the call. [Embed greeting and context](https://docs.tavus.io/sections/deployments/embed#context-and-greeting)

| App input | Opening behavior |
| --- | --- |
| Course with Sam or Alex | Address the built-in learner, introduce Maya as the practice partner and set up the course scene. |
| Course with a guest or user-created profile | Introduce the course scene with a generic welcome. |
| Open practice or standalone Maya | Offer café, school office, bus stop, workplace, or clinic. Accept a spoken choice or a card selection. |

Maya starts the chosen role when the learner says they are ready. For a clinic course, Maya asks whether the learner wants to practise a hospital appointment or dental cleaning. User-entered nicknames, profile IDs, progress flags, typed guide questions and settings stay in Everyday Scenes. Test a new guest call after a named call to check the generic greeting.

### Proposed voice choice tool

An earlier design proposed a PAL tool that highlighted an app choice. The dedicated video activity uses spoken orders and optional Tavus cards. Revisit a host tool only if a future course needs the PAL to operate a separate app control. The host would validate each tool request against the active session and return a result with the matching call ID. [Host tool calls](https://docs.tavus.io/sections/deployments/host-communication#letting-the-pal-act-on-the-page)

### Show the setting

Use the existing course photo to establish the setting before a call. The PAL can show a curated image beside the video on request using Magic Canvas Image. For example, let a learner ask to see the school office or the fictional bus stop. Select the image using the active course. The same familiar face can play the role in each scene. [Image component](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/components/image)

Maker identified the current stock Maya face as Phoenix-4.5. Tavus documents a green-screen option that composites backgrounds in custom frontend code, and excludes Phoenix-4.5 from that option. Maker’s stock face picker and the current PAL’s Advanced Settings exposed no selectable backdrop for these scenes. [Background customizations](https://docs.tavus.io/sections/conversational-video-interface/conversation/customizations/background-customizations)

## Local endpoint contract

| Method and path | Response in this prototype |
| --- | --- |
| `GET /api/tavus/status` | `200` with `available: false` for server-created sessions, the profile names `practice` and `support`, and a reason. `HEAD` returns matching headers and an empty body. |
| `POST /api/tavus/sessions/{profile}` | The profile must be `practice` or `support`. A bodyless request returns `503` and `error.code: TAVUS_UNAVAILABLE`. An unknown profile returns `404`. A request body returns `400`. |

Use the session placeholder only if Everyday Scenes later needs to own session creation. It accepts no lesson notes, personal details, or configuration. It allocates no session or media room. The Embed handles its own conversation lifecycle.

## Preferred live route

Use one managed Tavus Embed for the practice PAL. A future support PAL would get a separate deployment. The Embed manages its own call lifecycle. Pass the public deployment ID to `<tavus-embed>` and keep the provisioning key private. [Tavus web app quickstart](https://docs.tavus.io/sections/conversational-video-interface/quickstart/build-first-app) · [Embed configuration](https://docs.tavus.io/sections/deployments/embed)

| Profile | Setup | First live check |
| --- | --- | --- |
| `practice` | Use a stock face and the [practice prompt](PAL-MCP-PRACTICE-PROMPT.txt). Supply the selected scene and role in course video. Let Maya ask for the scene in Open practice. | Check entry and return from welcome, a course, and a recap. Test a spoken choice and a card choice. |
| `support` | Use the support prompt and attach only approved sources such as the [setup knowledge draft](PAL-SETUP-KNOWLEDGE.txt). Keep the practice lesson state and learner details outside this session. | Ask how to set up a school-office lesson and compare the reply with the source. Ask a question outside the source and request an exercise answer. Check the replies and verify that no setting changes while the PAL gives guidance. |

Tavus documents PAL prompts, explicit knowledge document IDs, and guardrail IDs. Use reviewed sources and confirm the actual replies in the live check. [Create PAL](https://docs.tavus.io/api-reference/pals/create-pal) · [Knowledge base](https://docs.tavus.io/sections/conversational-video-interface/knowledge-base)

1. In PAL Maker, create the practice PAL with its own prompt and a stock face. Publish its Embed deployment. When the support PAL is needed, give it a separate prompt and attach only the reviewed documents after processing. An API-provisioned deployment uses `channel: "embed"` and `status: "active"`. [Tavus web app quickstart](https://docs.tavus.io/sections/conversational-video-interface/quickstart/build-first-app) · [Knowledge base](https://docs.tavus.io/sections/conversational-video-interface/knowledge-base)
2. Confirm the exact test origin, account limits and privacy settings before enabling any new origin. The local origin is `http://127.0.0.1:8000`. The loopback app document allows the pinned SDK, Daily's call-machine loader, and Tavus's bot-check frame. Daily's bundled loader uses dynamic evaluation, which this local document explicitly permits. Validate the hosted site's policy and media path before making it available to reviewers. Use fictional data and an adult for the first check. [Deployment protections](https://docs.tavus.io/sections/deployments/overview#protecting-your-deployment) · [Pinned SDK source](https://unpkg.com/@tavus/embed@0.27.0/dist/index.mjs)
3. Let the learner start through the Embed after it is ready. Use the Embed's lifecycle events to show connection status. Keep answers and cards inside the Tavus conversation. [Host communication](https://docs.tavus.io/sections/deployments/host-communication)
4. End the conversation on exit or profile change. Return to the entry screen when the call cannot start or ends early. Test denied permission, a retry, and reviewer access. [Host communication](https://docs.tavus.io/sections/deployments/host-communication)

## Where context and memory come from

| Information | How Tavus receives it | Everyday Scenes decision |
| --- | --- | --- |
| Role and behavior | The PAL's `system_prompt` sets its instructions. | The owner configures Maya's role, voice, and guardrails. The [versioned prompt](PAL-MCP-PRACTICE-PROMPT.txt) records the role instructions for review. |
| Current practice scene | The managed Embed sends `conversational-context` at call start. The API field is `conversational_context`. | Supply the fictional scene and role for a course. In Open practice, Maya asks for the scene in the call. |
| Reviewed help content | A PAL can retrieve from attached knowledge documents after Tavus processes them. | Maya uses the reviewed [scenario source](PAL-PRACTICE-SCENARIOS.md). The app's supporter help screen uses authored material. |
| Lesson progress | Everyday Scenes tracks the selected course, round and confirmed choice in the browser. | The browser records progress when the learner confirms an available choice in writing. |

Each new course call starts the selected scene afresh. Use a separate PAL for a future support role with its own prompt and approved sources. Cross-call memory settings are separate from transcript, recording and retention controls. [Embed context and memory](https://docs.tavus.io/sections/deployments/embed#context-and-greeting) · [API memory behavior](https://docs.tavus.io/sections/conversational-video-interface/memories)

The Embed uses lifecycle events for call status and teardown. The app supplies scene context and the opening greeting for course calls. Maya handles the conversation and card responses in Tavus. [Host communication](https://docs.tavus.io/sections/deployments/host-communication)

Start the support PAL with verbal guidance to the existing setup form. If a later trial shows that people need help filling it in, consider a `suggest_setup` tool that offers a reviewable draft with known course, level and picture values. Bind it to the active support connection, validate its arguments, and discard invalid, duplicate and late events. Only the user can apply the proposal. Verify the real lifecycle following the first-party example. [Host communication](https://docs.tavus.io/sections/deployments/host-communication) · [Tavus embed session example](https://github.com/Tavus-Engineering/tavus-examples/blob/main/examples/embed-session-flow/README.md)

## What gets stored

| Data | Owner and proposed handling |
| --- | --- |
| Courses, menus, notes, hints and tests | Everyday Scenes ships fictional fixtures in [courses.mjs](../web/courses.mjs) and the test files. They need no seed data or database. |
| Course choice, settings, in-progress round state and typed guide input | Everyday Scenes owns the lesson and settings in the open browser page. The optional course player sends the fictional course scene and role to Tavus. Profile identifiers, written choices, settings, and typed guide input stay in the browser. Refresh resets the active exercise. |
| Fictional nicknames and completed rounds | Everyday Scenes stores fictional nicknames and completion flags in this browser. The built-in Sam or Alex nickname can appear in the custom greeting. User-entered nicknames, demo profile IDs and completion flags stay in the browser. The app saves no progress for guest practice. |
| PAL instructions, face, voice and help documents | Tavus holds the provisioned asset configuration and uploaded knowledge. The repo keeps the reviewable prompt and [setup knowledge draft](PAL-SETUP-KNOWLEDGE.txt). Only approved help material goes to the support PAL. [Create PAL](https://docs.tavus.io/api-reference/pals/create-pal) · [Tavus knowledge base](https://docs.tavus.io/sections/conversational-video-interface/knowledge-base) |
| Live media, scene context and conversation events | Tavus processes enabled media and the fictional scene during a live call. The conversation API documents an end-of-call transcript among its verbose events. Set `camera-on-start="off"` for the first embed. Keep transcript copies out of Everyday Scenes and verify provider access and retention on the intended account. [Embed options](https://docs.tavus.io/sections/deployments/embed#attributes) · [Get Conversation](https://docs.tavus.io/api-reference/conversations/get-conversation) |
| Cross-call memory | The managed embed’s **Unique memory per visitor** is on by default and can create a per-browser tag in local storage. Switch it off and omit `memory-stores` for both demo deployments. If using the API later, omit `participant_tags` and legacy `memory_stores`. Verify that a fresh call lacks prior personal context. [Embed persistent memory](https://docs.tavus.io/sections/deployments/embed#persistent-memory) · [Tavus Memories](https://docs.tavus.io/sections/conversational-video-interface/memories) |
| Audio/video recording | Leave recording off and leave customer recording storage unconfigured for the demo. Tavus documents an opt-in recording pipeline that writes to a configured customer bucket. The transcript and memory controls above still need separate checks. [Conversation recordings](https://docs.tavus.io/sections/conversational-video-interface/quickstart/conversation-recordings) |

End a call for normal cleanup. Tavus documents a separate operation for deleting a conversation. The docs reviewed do not establish an exact retention period for this account. Confirm actual transcript access, retention, deletion and recording settings before any real learner pilot. Keep the first live checks to adult reviewers and fictional content. Add durable progress only if learners want to resume across visits or a pilot calls for approved reporting. [End Conversation](https://docs.tavus.io/api-reference/conversations/end-conversation) · [Delete Conversation](https://docs.tavus.io/api-reference/conversations/delete-conversation) · [Tavus privacy policy](https://www.tavus.io/privacy-policy)

Tavus shared a public example of Damien building a tutor called Will for his daughter. The public caption describes a tailored learning experience. It gives no account settings, database design, or retention details. [Tavus post](https://x.com/tavus/status/2110779018606006683) · [Readable copy](https://teapawt.net/tavus/status/2110779018606006683)

## When a server route is needed

Choose the server-owned route if the project requires app-controlled session authorization or lifecycle management the embed cannot meet. Map the approved profile to a server-side PAL ID. Use Tavus Create Conversation and End Conversation from the server. Before enabling it, design ownership checks, rate limits, duplicate-start protection and cleanup. Return only the join data the client needs. Keep the API key in server-side secrets. [Create Conversation](https://docs.tavus.io/api-reference/conversations/create-conversation) · [End Conversation](https://docs.tavus.io/api-reference/conversations/end-conversation)

## Evidence needed to enable live use

Record the tested PAL setup, origin, observed answers and call teardown for each profile. Verify the provider's memory, recording and retention settings. Start a second call in the same browser and check that it cannot recall a harmless fictional clue from the first. Verify that late or malformed provider events cannot advance an exercise. Check that the browser and shared artifacts contain no API key and that the deployment handles quota or unavailability. Local HTTP results verify the skeleton. Real provider access, audio, dialogue, quotas and reviewer access require a live run.

Use the [guardrail and oversight scenarios](COURSE-AND-ASSISTANT-GUIDE.md#guardrails-and-human-oversight) as the live acceptance set. Tavus guardrails can steer and flag behavior. Everyday Scenes still enforces the rules for lesson confirmation, data access and session boundaries. Before a pilot, have the project owner review failures with an educator. Keep written practice available if the live path needs to be disabled. For a later pilot, prefer aggregate fallback, timeout and refusal counts over collecting raw learner dialogue. [Tavus guardrails](https://docs.tavus.io/sections/conversational-video-interface/guardrails)
