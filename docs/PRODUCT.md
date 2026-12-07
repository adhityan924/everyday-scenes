# Everyday Scenes product brief

## Problem statement

Some people with Down syndrome need extra time to understand what they hear or put a reply into words. If a bus is cancelled, a fast conversation can leave little time to ask about another route and check that it goes to the right stop.

Everyday Scenes lets learners rehearse moments like this at their own pace through written exercises or live role-play with Maya, a Tavus video practice partner. A parent, teacher, or chosen supporter can prepare the activity. The learner decides when to start, what help to use, and what to confirm.

## Why I picked this

I’m from rural Tamil Nadu, India. Someone very close to my family has a son with Down syndrome. I saw firsthand how hard it was for his family to know where to start. They wanted to help him at home and were trying to work out what to practise together.

They looked on Google for guidance. The advice they found kept pointing them to someone with specialist training. A school seemed like the place to find that support. The school they hoped could help was about 200 miles away and already had more applicants than places. They were still left wondering what they could do together at home.

That made me think about the everyday moments Tavus could help people rehearse. A family can use Everyday Scenes in a browser on a smartphone or laptop with an internet connection. If you go to a café expecting coffee and it’s sold out, Maya can play the person at the counter and give you time to ask what else is available. You can ask for a hint or try again. I built it to give learners a place to practise deciding what to say before they face a similar moment in real life.

Tamil is my mother tongue, so I wanted Maya to speak it. Tavus lets me enable other languages so learners elsewhere can practise with Maya in a language they use at home. Maya is configured for Tamil, English, Hindi, Telugu, Kannada, and Malayalam. Written lessons in the current prototype are in English. A pilot with learners and supporters could show how useful it is for families far from specialist support. [Tavus language support](https://docs.tavus.io/sections/conversational-video-interface/language-support)

## Why explore this

Access to educational support varies by place. In UNICEF’s pooled analysis of participating household surveys, 25% of rural primary-school-age children with one or more functional difficulties were out of school, compared with 11% of their urban peers with functional difficulties. A separate survey of 220 families of children with Down syndrome in two regions of Saudi Arabia found reported reliable access to special education of 52% in the group used as a rural proxy and 71% in the urban proxy. The figures describe different populations and outcomes. They motivate local discovery and cannot estimate demand for Everyday Scenes or predict its effects. [UNICEF, Figure 4.8](https://data.unicef.org/wp-content/uploads/2021/11/Seen-Counted-Included-Children-with-disabilities-Report_Advance-copy_24Nov21.pdf#page=73) · [Saudi family survey, Table 5](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2025.1651534/full#T5)

**Product hypothesis.** Some people want more chances to rehearse a conversation when a patient practice partner is unavailable. A short exercise may give them a way to practise with the supports they choose. The written path runs locally and needs no video call. Its usefulness in low-connectivity settings, the language requirements, and access to a suitable device still need customer discovery.

## Two paths to the same practice

| Person | Starting point | What success looks like |
| --- | --- | --- |
| Learner | Wants to order a drink at a café. Opens the course for written or video practice, or asks Maya for the café in Open practice. | When coffee is sold out, they ask what else is available, choose another drink, and try a changed menu. A confirmed written choice earns a progress milestone. |
| Parent, teacher, or chosen supporter | Wants a short practice exercise or to see which rounds were finished. | Chooses a learner and a course, agrees on supports, and hands over the device. Opens the learner's progress to pick the next activity. |

Both are illustrative journeys. No customer interviews or pilot outcomes are claimed. For early discovery, ask learners what they last wanted to practise, when they needed more time or a different kind of help, and what would make them choose to repeat the activity. Ask a chosen supporter how they prepare it today. With permission, observe a learner use the written path before asking them to compare it with video.

## Core requirements

| Outcome | Acceptance check |
| --- | --- |
| Easy supporter handoff | A supporter selects the intended course and applies starting supports. Cancel leaves the lesson unchanged. The learner can ask for help or pause directly in the round. |
| Learner-controlled practice | The learner can enter directly, ask the person in the scene a question, pause with their choice intact, and confirm an available choice. A second round tests the same skill with a changed scenario. The recap offers the same words for a future conversation. |
| Grounded setup help | The guide can explain the documented setup. Questions outside its scope receive a clear boundary and an appropriate next step. |
| Clear progress | The learner sees the current round. A supporter can open a demo learner and see verified rounds finished for each course on this browser. |
| Live practice proof | An adult reviewer can launch the chosen course scene or use Open practice to pick a scene with Maya. In the call, they can ask for time or options and choose by voice or card. Check the return to the entry screen and verify that written progress stays as it was. |

The demo includes five written courses, supporter setup with an authored guide, and progress for fictional learners. One PAL, Maya, leads video practice for each course and offers a five-scene picker in Open practice. The [user stories and flow diagrams](LEARNER-AND-SUPPORTER-FLOW.md) describe what each person can do. The [integration handoff](TAVUS-INTEGRATION.md#who-creates-and-uses-the-pal) explains how the project owner manages the PAL.

## Course catalog

| Course | What the learner practises |
| --- | --- |
| Order at the Café | Check what is available and confirm a different drink when the first choice is sold out. |
| Ask for supplies at the school office | Choose an available supply and confirm a request for class. |
| Ask about a bus change | Check what changed, ask about another route, and confirm that it still goes to the same stop. The routes and destination are fictional. |
| Ask for clearer instructions at work | Request a demonstration, one spoken step at a time, or a short checklist. Try again when a different form of support is unavailable. |
| Book a clinic appointment | Ask about an available time and confirm it. The written rounds practise a hospital appointment, then dental cleaning. The times are fictional. |

The travel course draws on published travel-training guidance about familiar journeys, disruptions, and asking for help. The workplace course draws on employer guidance that recommends agreeing on accessible instructions and visual supports with each worker. These resources informed the choice of topics. The two Everyday Scenes scenarios are original and still need feedback from learners. [Downs Syndrome Association travel guidance](https://www.downs-syndrome.org.uk/benefits-and-financial-help/pip-mobility-and-adult-social-care-transport/) · [Down Syndrome Queensland travel training](https://www.downsyndrome.org.au/qld/services-and-supports/people-with-down-syndrome/kids-youth-and-adults/staging-travel-training/) · [Down Syndrome Australia employer guide](https://www.downsyndrome.org.au/national/wp-content/uploads/2020/02/DSA_AGuideForEmployers_PracticalStrategies-1.pdf#page=12)

## What to measure in a pilot

| Measure | How to count it |
| --- | --- |
| Usability of the changed round | Learners who confirm an available choice divided by learners who start the changed round. Report counts and modes used. |
| Conversation skill in practice | With the learner's permission, observe whether they ask what's available, ask what changed, or request help in their own words or preferred form of communication. Record the support they choose and how it helps. |
| Willingness to repeat | Learners who say they would practise again divided by learners who answer the question. Report missing responses separately. |
| Setup handoff | Among supporters who start setup, count how many open the intended course with the agreed preferences. Observe where people ask for help or change a setting. |
| Value of live dialogue | Compare the same unavailable-item moment in written and live practice. Note whether the live partner understood the learner's request for a pause or help and whether the person preferred that mode. |

Record support choices and pauses as normal actions. Keep evidence qualitative for a small early sample. A prototype completion shows what happened in the app. Real-world skill transfer needs separate follow-up.

## Why try Tavus here

A written roleplay gives us a baseline for testing the lesson and its supports. Live dialogue adds a chance to handle an unplanned request such as “give me a moment” or “what else have you got?” Everyday Scenes keeps confirmation and preference changes in its own controls. Compare both modes to see whether the extra flexibility is worth the latency, cost, and additional data handling. A separate PAL for supporter setup is a future option. [Integration handoff](TAVUS-INTEGRATION.md)
