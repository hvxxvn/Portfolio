# Muhammad Hassan Jaffer - AI Engineer Portfolio

React + Vite + Tailwind CSS v4 portfolio.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Images

Images load from `public/images/` (`gadget-01.webp` ... `gadget-12.webp`, `console.webp`, `reel.webp`, `glove.webp`).
Run `npm run images` once to download the template images there, or drop your own files with the same names.
If a file is missing, the hosted template image is used instead.

## Edit your details

Everything is in `src/components/ui/molten-ink-template.tsx`:

- `public/Muhammad_Hassan_Jaffer_CV.pdf` - the CV the Download CV button saves (replace the file to update it)
- `TITLES` / `KINDS` - the 12 project names and categories in the work grid
- `DEFAULT_MANIFESTO` - the "Who I am" lines
- `name`, `script`, `tagline`, `email`, `signoff` - hero and footer text (defaults in the component), or pass them as props in `src/App.tsx`
- Replace the project images by passing your own `works` prop (`{ image, title, kind, year, tile }`)

Based on the MIT-licensed Molten Ink Template by Kedhareswer Naidu (see LICENSE).
