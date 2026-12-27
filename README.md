# mindart-advent
## Addresses

- `/` school site, `/test` level test, `/result` test result
- `/calendar` advent calendar, `/b2` B2 calendar. Browsers with calendar progress are sent from `/` to `/calendar`, unless the link has `utm_` tags.
- `/ig` (Instagram bio) and `/ads` (adverts) open the same school site, so each link has its own line in the statistics.
- `/privacy` how contacts are stored. The form under the test result posts to `api/contact.mjs`, which sends it to the school's private Telegram chat through the school's bot. It needs `TELEGRAM_TOKEN` and `TELEGRAM_CHAT` in the Vercel project settings (`/api/contact?setup` makes the bot send the chat number to whoever pressed Start); without them the form stays hidden.
- Visits are counted by Vercel Web Analytics. After it is switched on in the dashboard, a new deployment is needed.
