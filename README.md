# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
pnpm dlx sv@0.15.1 create --template minimal --types ts --add prettier eslint --install pnpm VersatusOmni
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Adding certifications

Place public PDFs directly in `static/certs/`. Refresh `/Certs` locally or commit the PDFs and redeploy on Netlify. The gallery sorts cards alphabetically and turns filenames such as `Azure_Fundamentals.pdf` into “Azure Fundamentals”.

The gallery uses the browser’s PDF viewer for previews. For a consistent preview on devices without an embedded viewer, add a matching image such as `Azure_Fundamentals.png`. The card always links to the original PDF.

For **Historical Certifications**, place PDFs and matching previews in `static/certs/historical/`. Move expired credentials there manually. The gallery groups certificates by folder and does not parse expiration dates.

To show dates on a card, add the exact PDF filename to `src/routes/Certs/dates.ts`. Use `YYYY-MM-DD` for `firstIssued` (original award), `issued` (version shown), and `expires`. Omit unknown dates. When renewing a credential, retain its original date and update the version and expiration dates.
