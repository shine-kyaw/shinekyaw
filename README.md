# Shine Kyaw — Living Portfolio

A responsive personal portfolio built as an editorial “field journal” for projects, research, experience, skills, and interests across business, markets, investing, AI, and technology.

## Technology

- React 19 and TypeScript
- Next.js-compatible routing through Vinext
- Tailwind CSS 4
- Accessible, responsive CSS and lightweight React interactions
- Cloudflare Worker-compatible production output

## Run locally

### Requirements

- Node.js 22.13 or newer
- npm

### Setup

```bash
npm install
npm run dev
```

Open the local address shown in your terminal.

## Where to edit the website

Most personal information is centralized in `app/content.ts`. Start there to update:

- Name, headline, introduction, email, and location
- Navigation
- Focus areas
- Featured projects
- Experience and journey entries
- Skills and interests
- Social links

Other important files:

- `app/page.tsx` — main portfolio page and interactions
- `app/resume/page.tsx` — printable résumé page
- `app/globals.css` — visual system, responsive layout, and motion
- `app/layout.tsx` — SEO metadata, social sharing details, and favicon
- `public/` — static files such as the favicon and future project images

## Resume

The current résumé is a responsive HTML page at `/resume` and can be printed or saved as a PDF from the browser. To use a downloadable PDF instead:

1. Add the PDF to `public/`, for example `public/shine-kyaw-resume.pdf`.
2. Change `resumePath` in `app/content.ts` to `/shine-kyaw-resume.pdf`.

## Contact form

The contact form validates its fields and opens the visitor’s email application with a prepared message. It does not send or store data on a server. The destination email is controlled by `profile.email` in `app/content.ts`.

## Quality checks

```bash
npm run lint
npm run build
```

The production build also validates the generated deployment artifact.

## GitHub upload

Extract this ZIP, then upload the contents—not the enclosing folder—to the root of your GitHub repository. Do not upload `node_modules`, `dist`, `.next`, or `.sites-runtime`; those folders are generated locally and already excluded by `.gitignore`.
