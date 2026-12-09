# Valeriy Fedushchin — Frontend portfolio

An English-language portfolio built with React, TypeScript and Vite. The interactive sculpture supports pointer rotation, and the scroll-driven heading animations respect the visitor’s reduced-motion preference.

[View the public portfolio](https://valeriy-fedushchin-portfolio.curvedcycle4096.chatgpt.site)

## Local development

Run the commands from the repository root, where `package.json` is located. On Valeriy’s Mac:

```sh
cd /Users/valeriyfedushchin/works/AI/val-portfolio-blog
```

Use Node.js 22 or 24. With nvm and Node 24 installed, run `nvm use 24`. Then install the locked dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. Edits appear automatically. If npm reports ENOENT for package.json, check `pwd` and run `ls package.json` to verify the working directory.

## Editing the portfolio

- `profile.ts` contains experience, skills, biography and contact links.
- `main.tsx` defines the page sections and navigation.
- `Sculpture.tsx` draws and animates the interactive sculpture.
- `SectionTitle.tsx` animates individual heading letters. `style.css` defines the layout and scroll transformations.

## Build and publication

Run `npm run typecheck` for a strict TypeScript check. Run `npm run build` to create the production files in `dist/`. To inspect the production build locally, run `npm exec vite preview`.

Every push to main triggers the Portfolio build workflow. It checks TypeScript, builds the site and uploads dist with the commit SHA in revision.txt. An hourly Codex automation checks the latest main commit and publishes its successful build to the existing public OpenAI Site. The live revision.txt identifies the deployed GitHub commit.
