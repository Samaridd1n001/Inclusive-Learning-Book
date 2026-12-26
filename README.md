# Inclusive Learning Book (ILB)

Accessible online education in **English, Russian and IT** for people with disabilities.
Live site: https://ilb-edu.netlify.app

ILB is built accessibility-first: every learner can adapt the whole platform to their needs, and all accessibility tools are free on every plan.

## Features

- **Accessibility panel**: dyslexia-friendly text, letter/word/line spacing, contrast and colour modes, large buttons, hover-to-click, big cursor, focus marks, reading ruler, simple view, reduced animation, no-timer mode, subtitles, speech speed
- **Friday**: voice assistant that opens pages, answers questions and toggles accessibility settings by voice (Chrome/Edge)
- **Alternative controls**: voice, camera-based hand tracking (video never leaves the device) and a sign-practice game
- **Courses**: English and Russian A1 to C2, a seven-month IT programme, placement test inside sign-up, daily plan
- **Live lessons**: small level groups in Telegram; links are protected and shown only to active Pro/Premium users
- **Plans**: Free, Pro (monthly) and Premium (yearly)
- **Accounts**: email and Google sign-in, cloud profile sync
- **Guest mode**: browse the platform without signing up

## Tech stack

| Part | Technology |
|---|---|
| Frontend | Plain HTML, CSS and JavaScript (no build step), service worker |
| Auth and database | Supabase (PostgreSQL, row-level security, Google OAuth) |
| Hosting | Netlify (static site) |
| AI assistant | Separate Python server on Render using Gemini and Groq models (own repository: `friday-ilb`) |

## Repository layout

```
ilb/        the website (the folder that is deployed; open index.html)
supabase/   SQL: schema.sql, tarif.sql (manual plan grants), live_links.example.sql
```

## Run locally

```bash
cd ilb
python3 -m http.server 8000
# open http://localhost:8000
```

Cloud features need your own Supabase project: put its URL and **publishable (anon) key** into `ilb/js/config.js` and run the SQL files in `supabase/`. Never commit a `service_role` key, a client secret or any AI API key.

## Status

Working in production: website, sign-up and login, placement test, accessibility panel, Friday, live-lesson schedule with protected access, plans, privacy policy and terms.

Not built yet (waiting for funding or an investor):

- Lesson video library
- Sign videos with a certified UzSL interpreter
- Automatic homework checking
- Online payments (Payme, Click; needs a registered legal entity)
- Legal review of the privacy policy and terms
- Testing with screen readers and real learners

## Contact

Email: inclusivelearningbook@gmail.com · Telegram: @Mister_Nobody01

## License

Copyright (c) 2026 Inclusive Learning Book. All rights reserved. The code is public for viewing and evaluation; please contact us before reusing it.
