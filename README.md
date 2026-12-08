# Youssef — portfolio

Personal portfolio for an IoT & software engineering student at ISITCom.
Next.js (App Router) + TypeScript + Tailwind CSS, fully static.

## Run

```bash
cd portfolio
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Editing content

All copy lives in **`src/content/profile.ts`** — profile, summary, skills,
projects, and interests. Components read from it, so no JSX changes are needed
for text updates.

Still to fill in (left empty on purpose so nothing is invented):

| Field | Where it appears |
| --- | --- |
| `email`, `linkedin` | Contact section (hidden while empty) |
| `degree`, `year`, `graduation` | About + Education |
| `github` | Header + Contact — confirm the account URL first |

Language levels are listed without a CEFR level on purpose.

## ## Photos

The strip under Skills uses three Unsplash-licensed photographs as atmosphere
(credited on the page). To use your own, drop files into `public/photos/` and
update the `photos` array in `src/components/Snapshots.tsx` — `src`, `alt`,
`caption`, `credit` and the starting rotation.

## Structure

```
src/
  app/            layout, page, global theme
  components/     Hero, About, Skills, Snapshots, Projects, Education, Contact, Header, Footer
  content/        profile.ts — single source of truth for all text
public/photos/    gallery images
```
