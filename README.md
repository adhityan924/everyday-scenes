# Everyday Scenes

Everyday Scenes helps people with Down syndrome rehearse what to say when an everyday situation changes. At the café, coffee is sold out. The learner can ask what else is available, take a moment, and confirm a new choice. A parent, teacher, or chosen supporter can prepare the lesson and see which rounds the learner finished.

All five courses offer written practice and optional live roleplay with Maya. Everyday Scenes checks written choices and saves progress. Maya uses Tavus Knowledge to run each roleplay. [Tavus setup](docs/TAVUS-INTEGRATION.md#connect-the-tested-bridge) · [Verification](docs/VERIFICATION.md#current-tavus-integration-check)

[Open Everyday Scenes](https://adhityan924.github.io/everyday-scenes/) · [Three-minute demo](docs/WALKTHROUGH.md#present-everyday-scenes-in-three-minutes) · [Architecture](docs/ARCHITECTURE.md) · [Project documents](docs/README.md)

## Why I built this

I’m from rural Tamil Nadu. Through my mother’s small business, I met families raising children with Down syndrome. Parents told me about a school they hoped could help, roughly 200 miles away, that already had more applicants than places. At home, they were looking for ways to practise the moments that come up every day, like what to say when your usual order is unavailable or when the bus route changes.

I built Everyday Scenes so learners can rehearse those moments, ask for time or help, and decide what to do next. Tamil is my mother tongue, so I configured Maya’s Tavus video conversations to include Tamil alongside English, Hindi, Telugu, Kannada, and Malayalam. The app’s written lessons are in English. [Product brief](docs/PRODUCT.md#why-i-picked-this) · [Tavus language support](https://docs.tavus.io/sections/conversational-video-interface/language-support)

## Start here

- **Practise a scene.** Choose **Start practicing**, then **Order at the Café**. Try the written rounds or choose **Practice with Maya** for a live roleplay. Use fictional details.
- **Set up and review progress.** Choose **Set up for a learner**, then **Learner progress**. Choose Sam or add a fictional learner, choose the course and supports, and hand over the device.
- **Choose a scene with Maya.** Select **Open practice with Maya** on the welcome page. Ask “Show me the choices” after joining. [Live call checklist](docs/WALKTHROUGH.md#verify-open-practice-and-the-other-courses)

The browser saves progress for fictional learners. Tavus supplies Maya's voice, roleplay, authored scenario knowledge and optional choice cards. Written practice remains available when video cannot start.

## Run locally

From this folder, run the following command with Python 3.

```sh
python3 app.py
```

Open [Everyday Scenes on localhost](http://127.0.0.1:8000). Choose **Start practicing** to browse courses, **Set up for a learner** to choose supports and view progress, or **Open practice with Maya** to choose a scene in a video call. Use this exact address for local video. Press Control-C in the terminal to stop the server. The local demo uses Python's standard library and browser-native JavaScript.

## Reviewer paths

**Course video.** Choose **Start practicing**, open a course, then choose **Practice with Maya**. This option is also available from the written recap. The back button above the video ends the call and returns to your starting screen. [Live acceptance checklist](docs/WALKTHROUGH.md#verify-open-practice-and-the-other-courses)

The public demo allows one Maya call at a time, up to three minutes per call, and four starts per visitor per day within its eight-start daily limit. Both deployments use Tavus conversation credits. When a limit is reached or credits run out, written practice remains available. [Video configuration and limits](docs/TAVUS-INTEGRATION.md#connect-the-tested-bridge)

**Written practice and learner progress.**

1. Choose **Set up for a learner**, open **Learner progress**, then choose **Sam**. Select **Set up practice for Sam**, choose the café, and open the course.
2. Choose **Start written practice**. Coffee is sold out. You can use **Ask a question (optional)** to see what else is available. Select **Tea**, then choose **Confirm choice**. Choose **Go to round 2**.
3. Juice is sold out in round two. Select **Coffee** or **Tea**, choose **Confirm choice**, then choose **See recap**.
4. Choose **View Sam’s progress** to see two finished café rounds. Return to **All learners** and open **Alex** to see a separate record.

To start with an empty record, choose **Learner progress**, then **Add learner** and enter a fictional nickname. The new progress page opens with a link to set up practice.

A learner can open any course directly. The [course catalog](docs/PRODUCT.md#course-catalog) covers the café, school office, bus change, workplace, and clinic. Use **Ask the guide** for setup questions. After confirming a choice in written practice, the learner can try saying the suggested phrase or continue.

Written practice and help replies run locally. The open lesson resets on reload. Demo nicknames and written confirmations persist on this browser. Guest practice is unsaved. The demo uses no app account, database, or analytics. [Tavus call and progress boundary](docs/TAVUS-INTEGRATION.md#what-the-pal-learns-from-clicks)

## Verify

Use Node.js 20.11 or newer for the lesson, guide, progress and simulated PAL tests. Node.js is needed only to run the tests.

```sh
node --test tests/lesson.test.mjs
```

With the local app running, check the static file and disabled server-created-session contracts over HTTP.

```sh
python3 -m unittest discover -s tests -p test_tavus_http.py -v
```

The [architecture](docs/ARCHITECTURE.md) shows the module boundaries and the learner walkthrough. The [course and assistant guide](docs/COURSE-AND-ASSISTANT-GUIDE.md) explains how to write a lesson and maintain the assistant's sources and limits. The [verification record](docs/VERIFICATION.md) lists the checks and evidence from the local demo.
