# প্রতিশ্রুতি · Protishruti

![Protishruti](docs/cover.png)

If you've ever gone looking for insulin, or any medicine that isn't on every shelf, you know how it goes. You try the shop near your house. They don't have it. You try the next one. Then the one by the hospital. An hour later you might find it, or you might not.

Protishruti is our attempt to fix that. You take a photo of your prescription, the pharmacies near you tell you whether they have it, and once you've bought it, the app reminds you when to take it.

**Try the mockup:** https://protisruti-datapulse.netlify.app/

We're **Team Data Pulse**, and this is our entry for **Aethermind 2026** (BUCC, BRAC University), in the Medical & Healthcare track. It's aimed at UN SDG target **3.b**, access to essential medicines.

| | |
|---|---|
| Ehsanul Alam | Team lead |
| Adnan Hossain | |
| Shafakat Amin Bhuiyan | |
| Saiful Islam Saikat | |

## Why we're building it

Bangladesh has around 1.7 lakh licensed pharmacies. Not one of them can tell you what's on its shelf before you walk in. And the problem doesn't end at the counter: a study from southern Bangladesh found that 46.3% of people with type 2 diabetes weren't taking their medicine as prescribed (PMC7833014). A handwritten prescription with four medicines at three different times is easy to get wrong.

## How it works

**For patients**

You photograph the prescription. The app reads each medicine, the dose, whether it's before or after food, and for how many days, then checks every name against the list of registered medicines. If a name is hard to read, it shows up in yellow with the most likely matches and you pick the right one. Nothing goes further until you've confirmed every line.

Then it asks the three nearest licensed pharmacies. You see which shop has everything, how far away it is and how recently they confirmed, and you can get directions or call them. After that the app sets up your daily routine and reminds you at each dose. Two days before a medicine runs out, it offers to look again.

**For shopkeepers**

They get one question and two big buttons: আছে or নেই. That's the whole job. If they tap নেই, we won't ask them about that medicine again for 24 hours. Shops sign in with their drug licence number, so only licensed pharmacies get requests. In return they can see how many customers came through the app and which medicines people asked for that they didn't have.

To keep answers honest, every shop has a reliability score. If patients keep reporting that a medicine wasn't there, the score drops. Nobody can pay to be listed first.

## What's here right now

The competition rules only allow a static frontend until **11 December, 12:00 PM**, so this repo is the clickable mockup and nothing else. There's no backend, no database and no AI calls yet. Everything you see runs on sample data in the browser, and the shop names, doctor's name and prices are made up.

To get into the shopkeeper side, use the demo licence **`DEMO-0001`**. It's only for judging and will be removed before any real launch.

To run it yourself:

```bash
npm install
npm run dev
```

`npm run build` puts the static site in `dist/`.

## What we're building next (11–20 December)

React + Vite as a PWA, Supabase with PostGIS for shop locations and the nearest-shop search, the Gemini API for reading prescriptions, Firebase Cloud Messaging for notifications, and Leaflet with OpenStreetMap for the map. We'll host it on Vercel.

The full pitch deck is in [`docs/Protishruti_Pitch_Deck.pdf`](docs/Protishruti_Pitch_Deck.pdf).

## Tools we used

The mockup is built with React 18 and Vite 5. The fonts are Schibsted Grotesk, Noto Sans Bengali and IBM Plex Mono, all under the SIL Open Font License.

We used Claude (Anthropic) to help with screen design, parts of the mockup code and some of the writing. We've gone through all of it and can explain any part of it. We'll keep this list up to date as we add APIs and services during the build, as the rules ask.

## Licence

MIT. See [`LICENSE`](LICENSE).
