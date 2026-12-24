# Dhruti Shah portfolio

Next.js, TypeScript, Tailwind CSS and Motion.

- `npm run dev` starts the site on http://localhost:3000
- `npm run build` writes the finished site to `out/`
- `npm run lint` checks the code
- `npm test` checks Pip's answers

## Going live

Every push to `main` runs `.github/workflows/deploy.yml`, which tests and builds the site and publishes it at https://dhruti2505.github.io/portfolio/. The site lives under `/portfolio` there, so links to files in `public/` need `basePath` from `src/lib/basePath.ts` in front.

## Editing

- All text, links and projects: `src/data/portfolio.ts`
- Photo: replace `public/dhruti.png` with another transparent PNG
- CV: replace `public/Dhruti_Shah_Resume.pdf`
- Colours: the two `:root` blocks (light and dark) at the top of `src/app/globals.css`

## Animations

- Intro: `src/components/Intro.tsx`, plays once per browser session. Remove `<Intro />` and the `introScript` tag in `layout.tsx` together to drop it.
- Inspect mode: labels live in `src/data/inspect.ts` and match the `data-inspect` attributes
- Penguin: `src/components/Penguin.tsx`, which opens the chat in `PipChat.tsx`
- Pip's eyes: `src/components/PenguinEyes.tsx`, with the blink under `.penguin-lid` in `globals.css`
- CV scroll: `src/components/CvScroll.tsx`, opened from Pip's hand or chat. It shows text from `portfolio.ts`, not the PDF. Its motion is under `.cv-scroll` in `globals.css`.
- Project covers: keyframes live in the `@theme` block of `globals.css`

## Pip's answers

Pip is not an AI. `src/lib/pip.ts` matches words in a question to a topic and answers with text from `portfolio.ts`, so editing the profile updates Pip too.

- Greeting, quick questions and site tips: `pip` in `portfolio.ts`
- New wordings: add them to the topic's `phrases` in `src/lib/pip.ts`, with an example in `src/lib/pip.test.ts`
- New project, company or skill: also add its name to `PROJECT_NAMES`, `COMPANY_NAMES` or `SKILLS`. When a skill in `UNLISTED` joins the profile, move it to `SKILLS`.
