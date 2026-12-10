# EsArGee

A single-page research website built with Vite, React, TypeScript, Tailwind CSS and shadcn/ui.

Run `npm ci` and then `npm run dev` for local development. Use `npm run build` to create the production site and `npm run preview` to preview it locally.

The Vision paragraph and placeholder contact address are in `src/config.ts`. The booking link and form open the visitor's email app. Replace the address with a working inbox before relying on it for enquiries. Edit upcoming offerings in `src/services.ts` and replace the temporary showcase photographs in `public/images/` as needed.

Select **GitHub Actions** as the source under **Settings → Pages**. The workflow builds and publishes `main` with the path reported by Pages. To move to `esargee.com`, configure the custom domain under Pages and point the domain's DNS to GitHub Pages.

The showcase photographs are temporary [Unsplash](https://unsplash.com/) images. The founder portraits were supplied for this site.
