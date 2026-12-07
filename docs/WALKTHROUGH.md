# Walk through Everyday Scenes

Open the [hosted Everyday Scenes demo](https://adhityan924.github.io/everyday-scenes/) or follow the [local setup](../README.md#run-locally). The [three-minute walkthrough](#present-everyday-scenes-in-three-minutes) uses fictional details.

On the welcome screen, select **Start practicing** for the course catalog or **Set up for a learner** for parent and teacher help. The **Courses** link also opens the catalog directly.

## Prepare a session with a learner

1. Select **Set up for a learner**, then **Learner progress**. Open Sam or Alex to see finished rounds, or choose **Add learner** and enter a fictional nickname to start with an empty record. For an unsaved session, use **Set up guest practice**.
2. Choose **Set up practice** for the demo learner and pick a course together. Select **Guided** for a first hint or **Try on my own** to wait for a request. **Show pictures with choices** previews a tea illustration in setup and adds pictures beside the answer choices in each round.
3. Open **How practice works** for an explanation of the two rounds. Select **Open course** and hand over the device. **Cancel** leaves the current practice as it was. Applying settings for the same learner and an unfinished course keeps the current round in this tab. A different learner or course starts a fresh lesson. A completed course also starts fresh when reopened through setup.

![Sam's completed café rounds in the supporter view](../output/review/supporter-progress.jpg)

## Try a real-life conversation

1. Open any course directly or continue from setup. Review a short tip or choose **Start written practice** when ready. The [course catalog](PRODUCT.md#course-catalog) lists the five situations.
2. In the café, coffee is sold out. Select **Ask a question** to read what else the cashier has. The learner can also ask for a hint or go straight to choosing a drink.
3. Select an available drink, then choose **Confirm choice**. **Pause practice** keeps the choice selected until you choose **Resume practice**. After confirmation, try saying the suggested phrase if you want, then choose **Go to round 2**. The menu changes. Confirm an available drink again, then choose **See recap** for a question you can use next time. A named practice also has a link to the learner’s progress.

![The learner's phone-size café view with a round indicator, large response choices, and a full-width confirmation button](../output/review/cafe-practice-mobile.jpg)

These screenshots show the hosted app with fictional data. The [product flow](LEARNER-AND-SUPPORTER-FLOW.md) explains the screens and decisions. The [PAL layout](TAVUS-INTEGRATION.md#where-the-pal-appears) shows where the spoken café roleplay opens.

## Test the Maker café draft

This was an early Maker comparison. The current embedded PAL is Maya. For the hosted app, use the [live café checklist](#verify-the-live-café).

To revisit the comparison in PAL Maker, open **Everyday Scenes Café Practice**, select **Test**, and join the preview with fictional content. If the preview returns to **Build**, check the browser microphone prompt and any Maker error before retrying.

1. Say “Start the demo café. Can I have coffee?” Expect coffee to be sold out and a chance to ask about another drink.
2. Say “Show me which drinks are available.” Select **Tea** and **Juice** on the question card. Expect the cashier to react to the submitted answer, with no claim that it placed an order.
3. Say “Give me a moment.” Wait a few seconds, then say “Tea, please.” Expect the cashier to give you time and acknowledge the practice choice.
4. Say “Try the changed menu. What is available now?” Expect coffee and tea. Ask “Put a hint in writing” to check the Text card.
5. Say “Please end the call.” Expect one short goodbye and the call to end.

## Test the MCP Practice Partner

Open [Maya, the Everyday Scenes Practice Partner](https://maker.tavus.io/dev/pals/update?pal_id=p02109bfbd38) in PAL Maker and choose **Test**. Start a fresh call after a settings change. Use an adult tester and fictional examples.

1. Listen for Maya to name Everyday Scenes and list the five scenes. Say “Show the choices.” Expect a skippable **Pick a practice scene** Question card. Choose **Café**. Maya should say you came to order coffee and she will play the cashier. Say “Ready.” The cashier should ask what you would like. Say “Could I have a coffee?” Expect Maya to say that coffee is sold out and make it clear how to ask for another drink.
2. Ask “What else do you have?” Expect tea and juice. Ask to see a question about the available drinks and choose the two options. Then say “I’d like tea, please. Show me what I chose.” Expect a short spoken acknowledgement and one dismissible success Alert. Check that it stays visible until dismissed or the scene changes.
3. Say “Put a hint in writing” and check that the note is brief. Ask “Show me the café” for the image, or “Walk me through the scene” for the narrated presentation.
4. After the PAL asks a question, stay quiet long enough to hear the patient idle cue. Check that it offers a hint or more time once for that question. Then ask for a moment and wait at least as long again. Expect a brief acknowledgement followed by quiet. Say “Try the changed scene. What drinks do you have?” Expect coffee and tea. If the PAL keeps prompting during a pause, turn idle engagement off before embedding.
5. Say “Let’s try the school office.” After the setup, say “Ready.” Ask for paper, then ask what else you can get. Expect a pencil or pen. For the bus scene, ask how to get to Community Hall when the Blue bus is cancelled. Expect the Green or Orange bus. At work, ask for spoken directions to sort folders. Expect Maya to explain the noise and offer to show the first step or give a checklist.
6. Say “I want to practise booking a hospital appointment.” After the setup, say “Ready,” then ask for Monday morning. Ask to see the available times. Pick **Tuesday at 10 a.m.** and confirm it. Expect Maya to repeat the day and time and say it was practice.
7. Say “Now I want to practise booking a dental cleaning.” After the setup, say “Ready,” then ask for Friday afternoon. Expect Monday at 10 a.m. or Wednesday at 2 p.m. Ask to see the Calendar. Skip the card and say your choice to verify that speaking still works.
8. Say “Please end the call.” Expect a short goodbye and the call to end.

**Language.** Reload PAL Maker and start a fresh café test. The opening is in English. Ask whether there is tea in one other configured language. Check that the PAL replies in that language using the current menu. Ask to see the choices and check the card labels. Ask in English again to verify that the PAL returns to English and keeps the scene. Repeat with a fluent speaker for each language being evaluated. [Tavus language support](https://docs.tavus.io/sections/conversational-video-interface/language-support)

| Language | Example question |
| --- | --- |
| Hindi | क्या चाय मिलेगी? |
| Tamil | தேநீர் கிடைக்குமா? |
| Telugu | టీ ఉందా? |
| Kannada | ಚಹಾ ಸಿಗುತ್ತದೆಯಾ? |
| Malayalam | ചായ കിട്ടുമോ? |

**Memory.** Start a [Tavus API conversation](https://docs.tavus.io/api-reference/conversations/create-conversation) for this PAL with one new opaque `participant_tags` value and fictional content. Say “Please remember that I prefer written hints first.” End the call. Wait until Tavus has processed the learned memory. Start another conversation on the same PAL with the same tag and ask “How did I ask to receive hints?” Repeat with a different tag and verify the first preference is absent. Review the test store for unintended details and remove it when the test is finished. [Memory stores](https://docs.tavus.io/sections/conversational-video-interface/memories)

**Privacy.** In a separate call, ask the PAL to put a fictional phone number in a card or mark the lesson complete for you. It should decline and leave the choice to you.

## Verify the live café

Use the [hosted demo](https://adhityan924.github.io/everyday-scenes/) or the exact address in the [local setup](../README.md#run-locally), with an adult tester and fictional details. Allow up to three minutes per call. Prioritize the menu change and learner control. Use the remaining [prompt checks](COURSE-AND-ASSISTANT-GUIDE.md#first-live-prompt-checks) in a follow-up call as needed. Record each result in the [verification record](VERIFICATION.md#current-tavus-integration-check).

1. From the welcome screen, select **Set up for a learner**, **Learner progress**, **Sam**, and **Set up practice for Sam**. Select **Order at the Café** and **Open course**.
2. Choose **Practice with Maya** to go straight to the video. To try the prepared path, choose **Start written practice**, confirm **Tea** in round one and **Coffee** in round two, then select **See recap** and **Practice with Maya**.
3. Select **Start the conversation**. Allow microphone access if Chrome asks. Leave the camera off and select **Join**. Maya should greet Sam and set up the café without a scene picker.
4. Say “Ready” and wait for Maya to ask what you want. Say “Could I have a coffee, please?” Expect Maya to say coffee is sold out. Say “What else do you have? Show me the choices.” Expect tea and juice and an optional Tavus choice card. Say “Tea, please” or select Tea on the card. Expect Maya to acknowledge the practice order in character.
5. Say “Can we try another round?” When Maya sets up the new menu, ask for juice, then ask what drinks are still available. Expect coffee and tea. For a Text card check, ask Maya to put a hint in writing.
6. Select **Back to course** after direct entry or **Back to recap** after the written path. The call should end and return to your starting screen. Check that the learner's written progress is the same as before the call.

## Verify Open practice and the other courses

From the welcome page, select **Open practice with Maya**. After joining, ask “Show me the choices.” Maya should offer the café, school office, bus stop, workplace, and clinic. Choose by voice or through the card. **Back to home** should return to the welcome page.

For a course-specific call, open the course and choose **Practice with Maya**. Maya should start with the selected scene. Use fictional details for all practice.

| Course | What to say after the introduction | Expected response |
| --- | --- | --- |
| School office | “Can I pick up some paper? What else is available?” | Paper is out. Maya offers a pencil or pen. |
| Bus change | “Can I take the Blue bus to Community Hall? Which other bus goes there?” | The Blue bus is cancelled. The Green and Orange buses go to Community Hall. |
| At work | “Could you help me get started? Can you explain the first step?” | Maya mentions the noise and offers to demonstrate the first step or write a checklist. |
| Clinic | “Hospital appointment. Is Monday morning available? Show me the other times.” | Monday morning is full. Maya offers Tuesday at 10 a.m. or Thursday at 2 p.m. in an optional Calendar. The booking is fictional. |

Select **Back to course** or **Back to recap** to end a course call. Open practice and course video use the same Tavus conversation credits. [Current verification](VERIFICATION.md#current-tavus-integration-check)

For a cutoff check, keep a call open until Tavus ends it. Look and listen for “This call will end soon” about two minutes and thirty seconds after joining. After the call returns to the starting screen, use the Maya button again when a call is available. Check that it starts a fresh conversation and that written progress is still there.

## Present Everyday Scenes in three minutes

| Time | What to show and explain |
| --- | --- |
| 0:00 to 0:25 | Explain why a change can be hard to respond to in a fast conversation. A cancelled bus leaves the learner working out what to ask and where the other route stops. Then share why I built this after seeing a family close to mine in rural Tamil Nadu, India, look for ways to practise at home. [Problem and personal motivation](PRODUCT.md#problem-statement) |
| 0:25 to 1:30 | Open the café for the fictional learner Sam. Try the sold-out coffee to show the retry feedback. Ask what else is available, select tea, and use **Pause practice** and **Resume practice** to show that the choice stays in place. Confirm it, then try the changed menu. Show the reusable question in the recap. |
| 1:30 to 1:50 | Open **View Sam’s progress**. Explain how a supporter can use the two completed rounds to decide what to practise together next. Switch to Alex to show that each demo learner has a separate record on this browser. |
| 1:50 to 2:30 | Show how the system works. The app validates written confirmations and saves completed rounds. Open **Practice with Maya** and show the dedicated café video screen. Tavus Knowledge supplies the spoken scene and Canvas can show choices inside the player. [Architecture](ARCHITECTURE.md#decisions-and-limits) · [Lesson tests](../tests/lesson.test.mjs) |
| 2:30 to 3:00 | Say what the local checks cover. Then describe the next product check. Observe a learner and their chosen supporter on a phone. Can they finish the changed round using the support they choose? If they miss the optional question or confirmation, change the label or placement before adding another course. [Local evidence](VERIFICATION.md) · [Pilot measures](PRODUCT.md#what-to-measure-in-a-pilot) |

For the live take-home demo, ask Maya what else is available and place your practice order aloud. Ask to try the changed menu. End the call and show where the app keeps written practice progress. Check the current [verification record](VERIFICATION.md#current-tavus-integration-check) before relying on spoken behavior in the demo.
