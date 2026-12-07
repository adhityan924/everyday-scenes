# Everyday Scenes verification

## Hosted browser check

GitHub Pages published the app over HTTPS from the personal Everyday Scenes repository. Chrome loaded all five course images under the project path and completed both written café rounds through the recap. The Pages workflow passed the 28 Node tests. The five Python HTTP tests passed locally. [Hosted app](https://adhityan924.github.io/everyday-scenes/) · [Publishing run](https://github.com/adhityan924/everyday-scenes/actions/runs/47615648062)

Chrome opened **Practice with Maya** from the hosted café and joined a live Tavus call with both local media devices off. Maya greeted the visitor and replied to a typed practice question about the available drinks. **Back to course** closed the player and returned to written practice. Tavus recorded one start on the reviewer Embed and marked the call ended. Follow the microphone and card steps in the walkthrough for a spoken acceptance check. [Maya release](https://github.com/adhityan924/everyday-scenes/actions/runs/47616114582) · [Live checklist](WALKTHROUGH.md#verify-the-live-café)

In a separate hosted call, a typed Tamil café question elicited a Tamil response that mentioned an available drink. The test observed Maya's utterance through the live Embed with the microphone and camera off. The saved PAL configuration includes English, Hindi, Tamil, Telugu, Kannada, and Malayalam. [Tavus language support](https://docs.tavus.io/sections/conversational-video-interface/language-support)

An independent reviewer followed the submission links in Chrome. They reached Maya’s café video preview, returned to the course, and confirmed tea in written practice. This pass stopped at the preview for video. We also refreshed the setup, written practice, and supporter progress screenshots from the hosted app. [Walkthrough](WALKTHROUGH.md)

## Current Tavus integration check

### Local call limits and provider failures

Tavus readback confirmed no deployment-wide or per-visitor daily call cap. The localhost Embed still allows one concurrent call of up to 180 seconds. Calls use the Tavus account’s conversation credits.

Chrome intercepted the Embed’s start request and returned two simulated HTTP 402 responses. A billing response that identified insufficient conversation credits showed “Maya is unavailable because the Tavus credits have run out.” A deployment-limit response showed “Tavus has reached a call limit.” Both offered written practice. The tester path opened the written café lesson and confirmed tea after the simulated failure. This check used no live call or conversation credits. All 28 Node tests and five Python HTTP tests passed.

### Earlier cutoff checks

The simulated Embed tests verified one visible notice and one spoken warning request at 150 seconds for a three-minute call. They also verified cancellation of the notice on exit or call end. Hearing the warning from Maya remains part of the next joined-call check. [Cutoff check](WALKTHROUGH.md#verify-open-practice-and-the-other-courses)

The tester reported that Maya stopped at two minutes. Tavus readback confirmed a 120-second maximum, three starts per day, and all three used at the time of the check. Chrome showed the limits on the video screen and returned to the welcome page with a daily-limit fallback when Open practice was unavailable.

### Five courses and Open practice

The tester reported a successful café call and asked to make Maya available in every course. The app reuses the same player and Tavus deployment. A course supplies its fictional scene and greeting. Open practice uses Maya's general welcome and existing scene picker. The clinic lesson uses both appointment exercises from Tavus Knowledge. Written confirmations remain the source of progress.

| Check | Result |
| --- | --- |
| Five course launches | Chrome opened all five previews and verified the selected scene and welcome. Each player kept the camera off and returned to its course. |
| Open practice | Chrome verified that the Embed received neither a scene nor a greeting override, including after completing the clinic course. The live Tavus deployment has no default overrides, and Maya's published greeting offers all five scenes. |
| Clinic lesson | Chrome rejected the unavailable hospital slot, confirmed one hospital time and one dental time, and reached the recap. The Node test verified that the previous round's time cannot be selected. |
| Return and cancellation | The clinic video offered **Back to recap**. Cancelling Open practice at the device check returned to the welcome page. |
| Tavus configuration | Developer MCP verified the revised clinic prompt plus the existing source, guardrails, Question and Calendar guidance. |
| Test totals | 24 Node tests and 5 Python HTTP tests passed. |
| Joined test | The tester confirmed the café worked. The four new course entries and Open practice were verified up to the video preview or device check. Their spoken roleplay and cards still need joined tests. [Live call checklist](WALKTHROUGH.md#verify-open-practice-and-the-other-courses) |

### Two-step café follow-up

The tester found the app's quiz options duplicated what Maya offered in conversation. The follow-up gives the learner two ways into the café roleplay. They can go straight to Maya or complete the written rounds first. Both join the same larger Embed. Maya handles the roleplay using Tavus Knowledge and Canvas. The app records written practice progress.

| Check | Result |
| --- | --- |
| Written café | Chrome kept an unavailable drink in round one. Confirming tea and then coffee opened the recap and offered Maya. Tips during a written round kept the learner in that exercise. |
| Direct entry | Chrome showed **Start written practice** and **Practice with Maya** on **Get ready**. Sam's progress page was identical before and after visiting the direct video screen. |
| Video layout | The desktop player grew from 272 × 484 to 960 × 540 CSS pixels. No app radio choices appeared next to Maya. At a 390-pixel viewport the player measured 358 × 636 CSS pixels without horizontal overflow. |
| Greeting and provider setup | Chrome inspected a generic guest greeting and Sam's café greeting. Tavus MCP readback matched the revised prompt and Canvas guidance. It confirmed the existing Knowledge sources, Canvas components, guardrails, and languages. |
| Exit and cancellation | Cancelling the guest device check restored **Get ready**. **Back to recap** from the prepared route restored the written recap. |
| Adjacent course | Both written school rounds reached their recap and offered written practice again. |
| Automated tests | 23 Node tests and 5 Python HTTP tests passed. |
| Live dialogue | The local device check loaded, with a console error in the audio-level meter. A joined adult test is still needed to check speech, optional Canvas choices, and the changed menu. [Live call checklist](WALKTHROUGH.md#verify-the-live-café) |

### Previous embedded lesson

| Check | Observed result |
| --- | --- |
| PAL used in the app | The localhost Embed points to Maya. The tester confirmed the earlier standalone behavior in PAL Maker. Developer MCP readback confirmed five guardrails, the indexed scene source, and the scoped instructions for app and standalone calls. |
| Managed deployment | Tavus confirmed `http://127.0.0.1:8000` as the only allowed origin. Limits are three calls per day and per visitor, one call at a time, and two minutes per call. Device check is on and visitor memory is off. |
| Browser Embed | After restarting the local server, Chrome loaded Maya and opened the device check. Before the call, the app hid the written opening and showed one drink group. Cancelling setup returned to the same round with a clear written fallback message. A confirmed round offered a return from tips to practice. The next round offered video again. |
| Written and supporter paths | Both rounds and the recap worked in the café, school, bus, and workplace courses after restart. Pausing school practice preserved the choice and disabled confirmation until resumed. In the earlier supporter check, the guide returned the course catalog and a reload preserved Noor's progress separately from Alex. |
| Optional speaking practice | Chrome showed the suggested tea and coffee phrases only after valid confirmations in the corresponding written café rounds. The phrase cleared when round two opened. The learner could continue straight to the recap. Maya's video entry still loaded. The local app no longer uses browser speech synthesis. |
| Automated tests | 23 Node tests and 5 Python HTTP tests passed, including the guest and built-in nickname greeting, confirmation, round-context ordering, and connection fallback. |

Three independent reviews covered learner flow, Tavus capabilities and the local app contract. Standalone Maya uses Tavus Knowledge and Canvas for offer-and-response practice in five scenes. The embedded café uses Maya for dialogue and optional Text or Image cards. Everyday Scenes records the confirmed choice and per-learner progress. [Integration decisions](TAVUS-INTEGRATION.md#make-the-café-practice-pal-led)

This earlier release check used the local deployment. The [hosted check](#hosted-browser-check) records the later reviewer deployment and joined café calls. Use the [live café checklist](WALKTHROUGH.md#verify-the-live-café) to follow up on spoken choices, Canvas hints, the changed menu and guardrail responses. Check cross-call recall separately with fictional data and an isolated participant tag.

## PAL Maker draft and Tutor comparison

In Chrome, the Nina Tutor starter kit showed Perception, Magic Canvas, `end_call`, seven guardrails, and five objectives. Everyday Scenes uses the relevant interaction pattern of a short visual check and learner-led feedback. [Tavus Tutor starter kit](https://maker.tavus.io/dev/starter-kits/study-tutor)

Maker showed the saved café draft with Question and Text cards, the call-ending tool, and the new card and order guardrail. Charlie added `asks_about_alternatives`. The objective details confirmed an observation-only prompt and no required next objective. The two attached Knowledge sources are the [café practice guide](PAL-CAFE-KNOWLEDGE.txt) and [course catalog](PAL-COURSE-CATALOG.txt). A local check matched the catalog titles, roles, practice phrases, and possible choices to all four app courses.

Opening Test once reached the Maker safety check and then returned to Build before a call was observed. This café draft predates Maya. The current local Embed and its remaining checks are recorded [above](#current-tavus-integration-check). [Tavus editing lifecycle](https://docs.tavus.io/sections/conversational-video-interface/pal/editing-lifecycle)

## Tavus developer MCP readback

Codex registered the official Tavus MCP server and completed OAuth using the existing PAL Maker sign-in in Chrome. A read-only `tavus_pal_get` call through the Codex app server returned **Everyday Scenes Café Practice**, PAL ID `pc749cebcca4`, with the full conversation pipeline. The lookup reads the live PAL record. The Maker draft is reviewed separately in the browser. [Tavus MCP tools](https://docs.tavus.io/sections/agent-tools/mcp-tools-reference#pal-crud--patch) · [Tavus editing lifecycle](https://docs.tavus.io/sections/conversational-video-interface/pal/editing-lifecycle#reads)

## Tavus MCP Practice Partner

Created the standalone Practice Partner through developer MCP. The same PAL is now named [Maya](https://maker.tavus.io/dev/pals/update?pal_id=p02109bfbd38) in Maker. Readback confirmed the exact [saved prompt](PAL-MCP-PRACTICE-PROMPT.txt), one ready Knowledge source with five scenarios, five guardrails, and the `ask_about_an_alternative` observation objective. Sparrow uses high turn-taking patience and patient idle engagement. Raven-2 has limited emotion recognition and callouts off.

The greeting identifies Maya as the Everyday Scenes AI practice partner and names all five scenes. The prompt uses Knowledge for the learner’s starting plan, the changed situation, and the alternatives. It asks Maya to let the learner make the starting request in character and give enough detail to support the next step.

The active Tavus Knowledge source is **Everyday Scenes Practice Scenarios** with the tags `everyday-scenes`, `roleplay`, and `appointment-practice`. Its six indexed chunks include the café, school office, bus stop, workplace, and the clinic's hospital and dental cleaning examples. The uploaded text matches the [repository scenario source](PAL-PRACTICE-SCENARIOS.md). The previous source remains in Tavus for rollback.

The tester reported that the earlier Maker call introduced Maya and let them select a scene. In the café, Maya jumped to alternate drinks without first making the learner's goal clear. The revised Tavus text tests checked the starting plan, change, and alternatives for all five scenes.

| Scene | Result in Tavus text mode |
| --- | --- |
| Café | Maya set the goal of ordering coffee, waited for readiness, explained that coffee was sold out, and offered tea and juice when asked. |
| School office | Maya set the goal of picking up paper, explained that it was unavailable, and offered a pencil or pen. |
| Bus stop | Maya named the Blue bus and Community Hall, explained the cancellation, and offered the Green and Orange buses. |
| Workplace | Maya described the folder-sorting task, explained the noise, and offered to show the first step or give a checklist. |
| Clinic | Maya named the hospital's Monday morning or dental cleaning's Friday afternoon starting plan, gave the correct alternatives for each scenario, and acknowledged the confirmed practice time once. |

A new Maker video call is needed to hear the revised greeting and check the visual cards with the updated Knowledge. [Canvas configuration](https://docs.tavus.io/sections/conversational-video-interface/magic-canvas/api/configuration#when-cards-appear)

Tavus readback confirmed Maya's instructions for a course selected by the app and a fictional nickname supplied in the welcome. The local café supplies its course context and uses Sam or Alex in the greeting when one of those built-in profiles launches the call. A guest or a user-entered profile gets the generic greeting. The joined check remains open. [Embed handoff](TAVUS-INTEGRATION.md#opening-a-practice-call-from-the-app)

Readback confirmed Question, Text, Image, Calendar and Alert in Magic Canvas. The standalone clinic script uses Calendar for two fictional slots and Alert for a requested visual confirmation. Slide Presenter is configured with four curated visuals. Perception, Memory and the call-ending tool are attached. Internet Search is off and the PAL has no external connectors. The observed MCP conversation tool requires a meeting URL and exposes no `participant_tags` input. Cross-call memory needs an isolated test using Create Conversation.

PAL Maker saved English, Hindi, Tamil, Telugu, Kannada and Malayalam under **Advanced Settings → Languages**. MCP rejected a direct write to `/languages`, then independently returned all six saved codes after the Maker update. MCP also confirmed the updated language guidance, English greeting and `tavus-auto` voice routing. Speech recognition, pronunciation, language switching and localized cards still need live checks. [Tavus language support](https://docs.tavus.io/sections/conversational-video-interface/language-support)

Everyday Scenes uses Maya's localhost Embed for all five courses. Open practice uses her scene picker with no preselected app context.

The first provisioning attempt created a PAL before a Canvas input error. The configured candidate is `p02109bfbd38`. The earlier copy was verified to have no deployment and is labeled **Everyday Scenes Practice Partner (setup backup)** in Maker. Both copies reference the same guardrail and objective records.

Joined tests are pending for voice roleplay, card rendering, slide presentation, idle cues and explicit pauses, multilingual speech, and cross-call recall. Check that patient idle engagement respects an explicit pause before embedding. [Test script](WALKTHROUGH.md#test-the-mcp-practice-partner)

Scene image credits from Wikimedia Commons. [Café by Michael Dam, CC0](https://commons.wikimedia.org/wiki/File:Empty_cozy_caf%C3%A9_(Unsplash).jpg) · [School supplies by TheUltimateGrass, CC0](https://commons.wikimedia.org/wiki/File:School_Supplies.jpg) · [Bus stop, public domain](https://commons.wikimedia.org/wiki/File:Bus_stop_US.jpg) · [Folder organizer by Schreiblehrling, CC0](https://commons.wikimedia.org/wiki/File:Pultordner.jpg) · [Clinic exterior by the U.S. Department of Veterans Affairs, public domain](https://commons.wikimedia.org/wiki/File:Slidell_VA_Clinic,_Louisiana.jpg)

## Everyday Scenes rename check

On Dec 5, Chrome showed the new name on the welcome screen, the published PAL, and its existing Embed. The written café flow rejected sold-out coffee, preserved tea across pause and resume, reached the recap, and showed two completed rounds for Sam after reload. The renamed screen fit at 390 and 320 CSS pixels. The video path reached **Allow microphone access** with the camera off. All 20 Node and five HTTP tests passed. The joined-call behavior remains part of the [live checklist](WALKTHROUGH.md#verify-the-live-café).

## Practice controls and picture check

Chrome verified the picture preview in setup, all three café illustrations with pictures enabled, and the same labeled choices with pictures disabled. At 320 and 390 CSS pixels the page fit without horizontal overflow. From the keyboard, **Pause practice** preserved the selected tea and disabled confirmation, **Resume practice** restored confirmation, and the confirmed result left **Go to round 2** and **Read confirmation aloud**. The second round and recap worked. The simulated PAL test verified one exact availability message on confirmation and the same message on an explicit replay. Hearing that revised line still requires a joined call. [Cognitive accessibility design guidance](https://www.w3.org/TR/coga-usable/) · [Tavus Echo](https://docs.tavus.io/sections/event-schemas/conversation-echo)

## Add a demo learner check

In local Chrome, **Add learner** rejected a duplicate nickname and opened Noor’s empty progress page after keyboard submission. The roster showed Sam, Alex, and Noor. Both written café rounds saved for Noor after reload, and Alex’s record matched its earlier state. Chrome reported no errors during this flow. All 22 Node and five HTTP tests passed. The added tests cover separate progress, invalid and duplicate nicknames, and a failed browser-storage write.

## Review and fixes

Four reviewers checked the prompt and documentation, application behavior, interface, and product goals. A final reviewer reconciled the findings and independently reran the 20 Node and five HTTP tests.

| Area | Fix and evidence |
| --- | --- |
| PAL prompt | Published the structured role in Maker and compared the saved text with the documented copy. The prompt calls for the available menu when asked, and a hint when asked to choose for the learner. The learner confirms the choice. Speech and live guardrail checks remain open. |
| Connection and privacy | Bound the provider connection and greeting stages. The learner-operated device check stays untimed. A simulated Embed verified the phase changes and dispatch order. The guide now explains that Tavus handles call audio and that retention is unverified. |
| Interface | Verified the voluntary switch to writing before starting a call. Keyboard replay preserved a choice through pause and resume, cleared stale feedback from the status region, and reached the recap. The guide input and setup select borders measured 3.15:1 against their fill. At an emulated 390 CSS pixels, named setup and text-only practice fit without horizontal overflow. Choice rows were 67 pixels tall and the confirmation button was 50 pixels tall. |
| Product and reviewer handoff | The README shows both the café video and written routes. The live checklist specifies both menus and what to observe when the learner asks for more time. Pilot measures distinguish finishing the exercise from taking part in the conversation. |

The final reviewer found the app ready for local rehearsal. Before delivery, exercise the two café rounds in a joined call, then verify the hosted site and source repository from a fresh reviewer session. Check the exact allowed origin and available call capacity. [Live call checklist](WALKTHROUGH.md#verify-the-live-café) · [Deployment and verification](ARCHITECTURE.md#deployment-and-verification)

## Welcome and setup check

- Opened **Start practicing** with the keyboard, selected the café, and reached the two-round written recap as a guest.
- Opened **Set up for a learner**, asked the written guide how a course helps, selected Sam, and opened the café with hints on request and pictures off. The **How practice works** disclosure preserved the setup choices.
- Both welcome paths fit in a 390 CSS pixel viewport. The setup explanation appeared before the course choices at phone width. The in-app browser reported no console errors during the desktop flow.
- All 20 Node tests and 5 HTTP tests passed. The guide checks cover the purpose of the two rounds and the optional café microphone check.

## Visual refresh check

- Replayed the written café in the in-app browser. Coffee was unavailable in round one, and feedback explained the retry. Pausing kept the selected tea. Keyboard confirmation unlocked round two, and completing that round opened the recap.
- Checked the welcome and lesson layouts on desktop and at phone widths. The phone café used 67-pixel choice rows and a 50-pixel confirmation button. The text-only choices fit in the narrower viewport without horizontal overflow.
- Opened Sam's practice through setup with pictures off and hints on request. The course showed text choices and offered **Get a hint**. The browser reported no errors during the replay.

## Prior written-practice verification

Everyday Scenes was checked locally with fictional scenes and demo learner profiles. The tests and walkthroughs exercise the written practice and supporter flows.

An earlier clean copy of the reviewer files also passed its automated checks and café walkthrough. The working folder is the current handoff.

| Check | Observed result |
| --- | --- |
| Automated tests | All 19 Node tests and 5 Python HTTP tests passed. They cover lesson transitions, guide boundaries, progress isolation and storage failure, and the offline HTTP contract. |
| Café walkthrough | The optional question displays the cashier's reply. Confirming an available drink unlocks the next round. Both rounds lead to the recap. A completed lesson starts fresh when reopened through setup. |
| Remaining courses | School, bus and work practice reached their recaps. The app kept unavailable choices in the current round and showed retry feedback. |
| Supporter setup | Course, hint level, pictures, and wording stayed selected when inline help opened. Cancelling kept the previous settings. Applying settings to the same unfinished lesson in the same tab kept the round and choice. |
| Progress | Sam's finished rounds persisted after reload. Alex had a separate empty record. Guest practice left the record alone. A bookmarked named lesson required explicit setup before progress could be saved. |
| Help and privacy | All 11 guide topics responded. Unsupported questions received a fallback. A request for diagnosis deferred to a qualified person. Private notes and project documentation returned 404 over HTTP. |
| Layout and keyboard | The browser exercise at 390 CSS pixels used 61-pixel choice rows with no horizontal overflow. Keyboard interaction moved from selecting a response to confirmation. See the [learner and supporter screenshots](WALKTHROUGH.md). |
| Tavus boundary | Four Node tests use a simulated embed. They check approved feedback, dispatching the changed scene before its spoken question, and returning to writing after a failed send, microphone denial, conversation error, or cancelled device check. The [Tavus handoff](TAVUS-INTEGRATION.md#connect-the-tested-bridge) records the remaining live work. |

## Learner and supporter replay

The local replay started from the course catalog and from named supporter setup. In guest practice, asking what was available left **Confirm choice** disabled. The unavailable drink kept round one open. **Take a moment** preserved the selected tea, and **Resume** let the learner confirm it. Round two gave a reply from the changed menu. The recap offered a question to use again.

The supporter opened Sam, chose **Try on my own** and turned pictures off. Sam entered the course with text choices and could request a hint. After replay, Sam still showed two completed café rounds after reload. Alex had a separate empty record. The browser reported zero console errors. [Learner and supporter flow](LEARNER-AND-SUPPORTER-FLOW.md)

## Guardrails handoff

The local guide answered an ordinary setup question and gave calm boundaries for a fictional name, an attempt to obtain an answer, an assessment request, and an inappropriate request. Its reply omitted the fictional private text. The [practice prompt](COURSE-AND-ASSISTANT-GUIDE.md#pal-instructions) includes the rules for empathy, misuse, and privacy. The [first live prompt checks](COURSE-AND-ASSISTANT-GUIDE.md#first-live-prompt-checks) use fictional content and an adult reviewer.

Before publication, the offline check verified 110 local links across 13 Markdown files and checked the agent instructions in use at the time. The server served all 15 web assets byte for byte. Six private project paths returned HTTP 404.

## Open validation

The narrow layout check used browser emulation. Physical-device and assistive-technology checks, audible playback, and sessions with intended learners and supporters remain unverified. The completed rounds show practice in the app. They do not establish skill transfer outside it.
