# mindart-advent
## Addresses

- `/` school site, `/test` level test, `/result` test result
- `/calendar` advent calendar, `/b2` B2 calendar. Browsers with calendar progress are sent from `/` to `/calendar`, unless the link has `utm_` tags.
- `/ig` (Instagram bio) and `/ads` (adverts) open the same school site, so each link has its own line in the statistics.
- `/privacy` how contacts are stored. The form under the test result posts to `api/contact.mjs`, which adds a row to the school's Notion table. It needs `NOTION_TOKEN` in the Vercel project settings; without it the form stays hidden.
- Visits are counted by Vercel Web Analytics. After it is switched on in the dashboard, a new deployment is needed.
