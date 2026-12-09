# Valeriy Fedushchin — Frontend portfolio

An English-language portfolio built with React and Vite. The interactive sculpture supports pointer rotation, and the scroll-driven section transitions respect the visitor’s reduced-motion preference.

[View the public portfolio](https://valeriy-fedushchin-portfolio.curvedcycle4096.chatgpt.site)

## Local development

Run the commands from the clone containing `package.json`. On Valeriy’s Mac, the clone is inside a parent folder with the same name:

```sh
cd /Users/valeriyfedushchin/works/AI/val-portfolio-blog/val-portfolio-blog
```

Use Node.js 22 or 24. With nvm and Node 24 installed, run `nvm use 24`. Then install the locked dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open the Local URL printed by Vite. Edits appear automatically. If npm reports ENOENT for package.json, check `pwd` and run `ls package.json` to verify the working directory.

## Editing the portfolio

- `profile.js` contains experience, skills, biography and contact links.
- `main.jsx` defines the page sections and navigation.
- `Sculpture.jsx` draws and animates the interactive sculpture.
- `useScrollDepth.js` tracks section positions. `style.css` defines the layout and scroll transformations.

## Build and publication

Run `npm run build` to create the production files in `dist/`. To inspect the production build locally, run `npm exec vite preview`.

Source changes are pushed to the private GitHub repository. Publication to OpenAI Sites is a separate deployment using the project configured in `.openai/hosting.json`.
