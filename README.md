# Everyday Scenes

People with Down syndrome who live far from specialist support can struggle to find someone to practise everyday conversations with.

Everyday Scenes gives learners a place to rehearse what to say when a familiar plan changes. If a café runs out of coffee, they can ask what else is available, take time to think, and practise a new order.

[Open the live demo](https://adhityan924.github.io/everyday-scenes/) · [Three-minute walkthrough](docs/WALKTHROUGH.md#present-everyday-scenes-in-three-minutes) · [Architecture](docs/ARCHITECTURE.md)

## Why I built this

I’m from rural Tamil Nadu, India. Someone very close to my family has a son with Down syndrome. I saw firsthand how hard it was for his family to know what to practise with him at home. They searched Google for guidance and kept finding advice to seek specialist support. A school seemed like their best chance of finding it. The school they hoped could help was about 200 miles away and already had more applicants than places.

That made me think about what Tavus could make possible at home. A family could share a link and open it on a phone they already use, without installing an app or creating an account. Maya can play the person at the café counter, tell the learner their usual drink is sold out, and give them time to ask what else is available. They can ask for a hint or try again at their own pace.

Tamil is my mother tongue. I wanted people to be able to rehearse in the language they might use in that café, even when specialist support is far away.

## Try it

- **Go straight to Maya.** Choose **Start practicing**, **Order at the Café**, then **Practice with Maya**. When coffee is sold out, ask “What else is available?” From the home screen, **Open practice with Maya** lets you pick a scene during the call.
- **Try written practice and see progress.** Choose **Set up for a learner**, open **Learner progress**, and select **Sam**. Set up the café with the supports you want. In written practice, choose **Tea** in round one and **Coffee** in round two, confirming each choice. Open **View Sam’s progress** from the recap. You can also add a fictional learner.

The five courses cover a café, school office, bus change, workplace, and clinic. Written lessons are in English. Maya is configured for English, Tamil, Hindi, Telugu, Kannada, and Malayalam. Use fictional details in the demo. Live calls last up to three minutes. Written practice stays available if video can’t start or the demo reaches its [call limit](docs/TAVUS-INTEGRATION.md#connect-the-tested-bridge).

## Architecture

```mermaid
flowchart LR
    Host["GitHub Pages or local Python file server"] --> App["Everyday Scenes browser app"]
    App --> Written["Authored lessons and written practice"]
    App --> Setup["Supporter setup, guide and progress"]
    Written -->|Confirmed practice round| Store["Browser storage"]
    Setup <-->|Fictional profiles and progress| Store
    App -->|Video opt-in and fictional scene| Embed["Managed Tavus Embed"]
    Embed <-->|Session API and live call| Maya["Maya PAL on Tavus"]
```

- **The app** uses HTML, CSS, and JavaScript for the course catalog, written practice, and supporter tools. It checks written answers and saves confirmed rounds for a selected demo learner in browser storage. No app account or server database is required.
- **Tavus** runs Maya’s video, dialogue, scenario Knowledge, and optional Canvas choice cards. One PAL serves all five scenes. The browser loads the managed Embed on demand. The Embed calls Tavus to start the session using a public deployment ID. A course launch supplies fictional context and a greeting. Open practice uses Maya’s scene picker. API keys and learner progress stay outside the Embed.

[Module map](docs/ARCHITECTURE.md#find-the-code) · [Integration and privacy](docs/TAVUS-INTEGRATION.md) · [Maya’s prompt](docs/PAL-MCP-PRACTICE-PROMPT.txt) · [Scene knowledge](docs/PAL-PRACTICE-SCENARIOS.md)

## Run locally

Run `python3 app.py` from the repository root and open [http://127.0.0.1:8000](http://127.0.0.1:8000). Use that exact address for local video. The Python server serves the same browser files as GitHub Pages.

## Verification

The hosted Chrome check completed both written café rounds, joined a live Maya call, and returned to the course. In a separate hosted call, Maya replied in Tamil to a typed Tamil question. Simulated Tavus credit and call-limit failures confirmed that the written path stayed available. [Verification record](docs/VERIFICATION.md)

Run the 28 lesson and Embed tests with Node.js 20.11 or newer. Run the five Python HTTP contract tests with the local app running.

```sh
node --test tests/lesson.test.mjs
python3 -m unittest discover -s tests -p test_tavus_http.py -v
```

[Product brief, walkthroughs and project rules](docs/README.md)
