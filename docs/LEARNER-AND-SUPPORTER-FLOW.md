# Learner and supporter experience

Everyday Scenes gives people with Down syndrome a place to rehearse everyday conversations. Some learners want pictures, fewer controls, or more time. Others want to go directly to the task. The design gives everyone the same basic path and lets them choose how much help to use. The journeys below are design scenarios to validate with people.

## Users and what they do

| User | Situation | Needs to do | Needs to see |
| --- | --- | --- | --- |
| Learner | Uses a phone independently or takes the device after setup. | Choose a course, then practise in writing or with Maya. From welcome, choose **Open practice with Maya** to pick the scene in a call. | What is happening now, which round they are in, what they can choose, and what they practised. |
| Parent or chosen supporter | Prepares a short activity at home, often on a shared device. | Choose a learner and situation together, set preferences, hand over the device, and see what was finished. | Which course to revisit and whether the learner completed its changed scenario. |
| Teacher | Prepares a relevant exercise for one learner and follows up at the next session. | Open one learner's progress, pick a suitable course and starting supports, and ask the learner how it went. | Per-course milestones. A course with one round done is a conversation starter about what to try next. |

Parents and teachers share a supporter interface in the demo. They can start with Sam or Alex or add a fictional nickname. A school deployment would need real identity, permissions and a retention policy before it could hold learner records.

## Journeys

```mermaid
flowchart TD
    Start[Open Everyday Scenes] --> Practice[Start practicing]
    Start -->|Open practice with Maya| Maya[Dedicated Maya video screen]
    Practice --> Direct[Tap a course photo card]
    Start --> Support[Set up for a learner]
    Support --> List[Learner progress]
    List --> Profile[Choose a demo learner]
    List --> Add[Add a fictional nickname]
    Add --> Profile
    Profile --> Review[Review course and round milestones]
    Review --> Setup[Set up practice for this learner]
    Setup --> Handoff[Choose course and supports, then hand over]
    Direct --> Ready[Get ready or start practice]
    Handoff --> Ready
    Ready -->|Start written practice| First[Round 1 of 2]
    Ready -->|Practice with Maya| Maya
    First -->|Learner confirms| Changed[Round 2 of 2]
    Changed -->|Learner confirms| Recap[Recap and a phrase to use again]
    Recap -->|Practice with Maya| Maya
    Maya -->|Entry was welcome| Start
    Maya -->|Entry was Get ready| Ready
    Maya -->|Entry was recap| Recap
    Recap -->|View saved progress after a named session| Profile
```

```text
LEARNER                             SUPPORTER
Order at the Café                   Sam’s progress
Round 1 of 2   [====] [    ]         1 of 5 courses finished
                                    [ Set up practice for Sam ]
Cashier’s line                      Order at the Café       2 of 2 rounds
Pause practice                      School office           1 of 2 rounds
[ Ask a question, if wanted ]       Bus change              No rounds yet
                                    At work                 No rounds yet
[ Coffee                     ]      Book a clinic           No rounds yet
[ Tea                        ]
[ Juice                      ]
[ Confirm choice ]   [ Hint ]
```

The learner gets a two-part step indicator at the top of the round. Its text says **Round 1 of 2** or **Round 2 of 2**. A scrollbar would only tell them how much of the page they have scrolled. Moving to round two means they practiced the first scene. It says nothing about how fast they answered or how much help they used.

Supporter progress shows **rounds finished per course** and **courses finished**. A round counts when the learner confirms an available answer. Both rounds count as a completed course, including practice with support. The display is a record of practice, with no claim about mastery or real-world independence. Retrying a course keeps the milestones already earned. Store only completed-round flags scoped to a demo learner and course. Current choices, answers, speech, pauses and hint use stay out of the progress record.

## When to talk and when to click

Each course's **Get ready** screen offers **Start written practice** and **Practice with Maya**. From welcome, **Open practice with Maya** starts a call where the learner can choose the café, school office, bus stop, workplace, or clinic by voice or card.

The video activity uses a larger screen for the conversation. Maya leads the interaction with spoken replies and optional cards. In the clinic roleplay, the learner chooses whether to practise calling for a hospital appointment or a dental cleaning. All appointment times are fictional. The learner returns to welcome, **Get ready**, or the recap, depending on where they opened video. [Verification record](VERIFICATION.md#current-tavus-integration-check)

| Moment | Written practice | Video with Maya |
| --- | --- | --- |
| Start | Open a course and choose **Start written practice**. | Choose **Practice with Maya** in a course or **Open practice with Maya** on welcome. Select **Start the conversation** and follow the microphone check. |
| Ask or take time | Use **Ask a question (optional)** for the authored exchange. Use **Get a hint** or **Pause practice** when needed. | Ask the cashier in your own words. Ask Maya to show the choices, give a hint, or wait. |
| Choose and confirm | Select an available option and use **Confirm choice**. An optional phrase appears after a valid confirmation. | Say your choice or use Maya's card when offered. |
| Continue | Try the changed situation in round two, then see the recap. | Ask Maya to try another round. Use **Back to home**, **Back to course** or **Back to recap** to return. |

The two written rounds let the learner practise the same skill with different choices. **Try on my own** changes when hints appear. Confirming both written rounds completes the course. The optional call lets learners rehearse a conversation at their own pace and leaves written progress as it was. [W3C clear instructions](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o4p07-step-instructions/) · [W3C alternatives to voice-only navigation](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o6p04-voice-menus/) · [App and call responsibilities](TAVUS-INTEGRATION.md#what-the-pal-learns-from-clicks)

## Challenge the design

| Question | Decision and reason | What would change it |
| --- | --- | --- |
| Does adding progress make practice feel like an exam? | Use position in the activity and a plain-language recap. Skip percentages, countdowns, grades, and comparisons. | If learners read the segments as a score, keep only the wording. |
| Does moving settings reduce learner control? | Put setup preferences in the supporter area. Keep reading, hints, asking a question and pausing available in the round. Agree on settings together. | If learners frequently want to toggle pictures mid-round, add that one control next to the choices. |
| What happens if a teacher or parent uses a shared device? | Require an explicit demo profile selection to save progress. The catalog opens guest practice. Switching from Sam to Alex starts a separate lesson. | For real records, require authorized access. This prototype does not establish who owns a device or who is allowed to view a learner's data. |
| What can a supporter infer after one round? | They can see it was finished on this browser. They can ask the learner whether to repeat or try the changed situation. | If a real pilot needs a recent activity log, validate how much is useful before storing timestamps. |
| Where can a learner start video? | Offer video from welcome, **Get ready**, and the recap. A course opens its own scene. Open practice lets the learner pick a scene with Maya. | Observe whether learners can find their preferred path and return to the screen they left. |

## What changes from the previous version

The old home page gave space to a decorative conversation preview. The learner page had a settings panel and a second way to navigate through the modules. Replace those with photo cards you can tap anywhere, one column for the scene and responses, and a short position indicator. Keep the existing lesson rules. Move settings into the supporter form and add a profile view so a parent or teacher can check progress without reading the practice screen.

Use rounded rectangles with clear borders, one primary color, real scene images, short labels and visible focus. Keep the same order of scene, help, choices and confirmation across all five courses. Aim for primary controls at least 44 CSS pixels high. W3C's design guidance supports prioritizing the main action and giving brief instructions next to the task. [Make the page purpose clear](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o1p01-clear-purpose/) · [Avoid too much content](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o5p03-manageable-quantity/) · [Step-by-step instructions](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o4p07-step-instructions/) · [Target size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)

## Verify the decision with people

Ask a learner to show how they pick an activity, find their place in it, take a break, and try the changed scene. Observe whether they find video from welcome or a course and can return to the screen they left. Ask a parent or teacher to prepare for Sam, find Sam's progress afterward, and explain what the two milestones tell them. Observe where they hesitate before giving directions. Use browser tests for workflow and learner observation for usability. [Local verification](VERIFICATION.md)
