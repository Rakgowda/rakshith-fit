# Online PT coaching website

A one-page website for an online personal trainer, built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4.

Home page sections: hero, about the coach, how online coaching works, programs, client stories, FAQ and a booking form that sends enquiries to WhatsApp. A second page, `/macros` (menu: "Nutrition"), has a protein calculator, a BMR and daily calories calculator, a water intake calculator, and a searchable table of food macros per 100 g.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Make it yours

Almost everything you'll change is in **`src/content/site.ts`**: brand, contact details, the about text, programs and prices, and the FAQ.

- **Photo:** replace `src/assets/coach.jpg` (keep the name, or update the import in `src/components/Hero.tsx`). A portrait photo around 4:5 works best.
- **Client stories:** the Results section is hidden while the `testimonials` list is empty. Add real stories (with each client's permission) and it appears, with its menu link.
- **Food macros:** the `/macros` page's table of calories, protein, carbs and fat per 100 g is the `foods` list in `site.ts` (page text is `macrosPage`). Add or edit rows there; a new `category` gets its own filter button automatically.
- **Protein calculator:** the goals and their grams-per-kg ranges, and the example foods it shows for one meal, are `proteinCalculator` in `site.ts`. Example foods must match a row in `foods` (the build stops and tells you if one doesn't). Optional height and age adjust the target: above a BMI of 27.5 it uses the weight at BMI 23 for that height, from 65 the minimum rises to 1.0–1.2 g/kg, and under 18 it shows a note instead of a number. Those thresholds are `height` and `age` in `proteinCalculator`.
- **BMR calculator:** uses the Mifflin-St Jeor formula, then multiplies by the activity level for maintenance calories. The activity levels, their multipliers and the fat-loss and muscle-gain percentages are `bmrCalculator` in `site.ts`. A fat-loss target never goes below BMR. Weight, height and age are shared with the protein calculator.
- **Water calculator:** 30–35 ml per kg of body weight, plus 350 ml per 30 minutes of exercise and 500 ml for hot or humid weather, shown in litres and 250 ml glasses. All of these numbers are `waterCalculator` in `site.ts`. Weight is shared with the other calculators.
- **Meal builder:** visitors add foods (by search, or the + on any row of the food table), set the grams, and see the day's calories, protein, carbs and fat against their targets from the protein and BMR calculators. Text is `mealBuilder` in `site.ts`.
- **Saved numbers and share links:** everything typed into the nutrition tools is kept in one place (`src/components/calc-store.ts`), shared between the tools, and saved in the visitor's browser on that device only, so it's there next time ("Clear my numbers" forgets it). "Share link" copies a link such as `/macros/?w=70&h=170&a=30#protein` that reopens the page with the same numbers.
- **Send results on WhatsApp:** each calculator result and the meal builder have a "Send to Coach Rakshith" button that opens WhatsApp with the numbers typed out and a share link. The wording is `resultsShare` in `site.ts`. On phones and tablets there's also a round WhatsApp button in the corner on every page; its message is `whatsappMessage` in `site.contact`.
- **Plan quiz:** "Find your plan in 30 seconds" under Programs on the home page. Questions, answers and scoring are `programQuiz` in `site.ts`: each answer gives points to plans by their exact name (the build stops if a name doesn't match a program), a budget answer rules out plans above `maxBudget`, and ties go to the "Most popular" plan. The result links to WhatsApp and pre-selects the plan in the booking form.
- **Dark mode:** follows the visitor's phone or computer setting. The dark colours are the second set at the top of `src/app/globals.css`.
- **Install as an app and offline:** the site can be added to a phone's home screen like an app (an "Install the app" button appears in the footer where the browser supports it; iPhones get a short "Share, then Add to Home Screen" hint). Once visited, the pages and calculators also work without internet. The app details are in `src/app/manifest.ts`, the icon in `src/app/app-icon.tsx`, and the offline copy is handled by the service worker in `src/app/sw.js/route.ts`, which refreshes itself on every deploy.
- **Colours:** the theme is a light, minimal palette set at the top of `src/app/globals.css`: `canvas` (page background), `surface` (cards), `subtle` (alternating sections), `line` (borders), `fg` (text and main buttons), `muted` (secondary text) and `accent` (the green used for small highlights), with a second set for dark mode. The share picture (`src/app/og.png/route.tsx`) and `themeColor` in `src/app/layout.tsx` repeat these values, so change them there too.
- **Animation:** the hero animates in on load, and anything with a `data-reveal` attribute fades up when scrolled into view (add `style={revealDelay(i)}` to stagger a row). The styles are at the bottom of `src/app/globals.css`. People who turn on "reduce motion" on their device see no animation, and nothing is hidden if JavaScript is off.
- **Fonts:** Inter for text and Oswald for headings, set in `src/app/layout.tsx`.
- **Share picture:** the image shown when someone shares the site on WhatsApp or Instagram is made at build time from your photo and the hero text, in `src/app/og.png/route.tsx`. Open `/og.png` on the running site to see it.

## How the booking form works

The form doesn't need a backend. When someone submits it, WhatsApp opens with their name, number, goal and chosen program filled in, ready to send to the number in `site.contact.whatsapp`. To get enquiries by email instead, post the form data to a service such as Formspree or to a Next.js route handler in `src/components/ContactForm.tsx`.

## Deploy

**Vercel (easiest):** push the folder to a GitHub repository, import it at vercel.com/new, and press Deploy. No settings are needed. Add your domain in the project's Domains settings.

**GitHub Pages:** the workflow in `.github/workflows/deploy-pages.yml` builds the static site and publishes it on every push to `main`. Turn it on once in the repo's Settings > Pages by setting Source to "GitHub Actions". On GitHub's free plan the repository has to be public for Pages to work. The site is then at `https://<your-user>.github.io/<repo>/`.

If you later point your own domain (like rakshith.fit) at GitHub Pages, change `BASE_PATH` in the workflow to `""`, because the site will be served from the root instead of a sub-folder.

**Any other static host (Netlify, cPanel, S3):** build plain HTML files and upload the `out` folder.

```bash
STATIC_EXPORT=1 npm run build
```

On Windows PowerShell: `$env:STATIC_EXPORT=1; npm run build`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Project layout

```
src/
  app/          layout, home page, macros/ page, globals.css, sitemap, robots, og.png (share picture)
  components/   one file per section, plus ui.tsx (shared bits)
  content/      site.ts, all of the site's text
  assets/       coach photo, and fonts for the share picture
```
