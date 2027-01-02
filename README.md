# Om Prakash Yadav — Portfolio

A recruiter-focused portfolio for software, cloud and AI engineering. Built on Next.js App Router, TypeScript, React and React Three Fiber / Three.js (MIT-licensed open-source libraries). The 3D network and interface are original implementations.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to verify the production build.

## Structure

- `app/page.tsx`: portfolio entry
- `app/layout.tsx`: document metadata
- `app/globals.css`: responsive design system
- `components/portfolio/content.ts`: experience, selected work, skills and verified contact links
- `components/portfolio/Portfolio.tsx`: navigation, sections, filters and keyboard-accessible gallery
- `components/portfolio/OrbitScene.tsx`: lazy-loaded Three.js hero, reduced-motion/static fallback and off-screen animation suspension
- `public/`: existing photography, project screenshots and resume

The older components remain in the repository to preserve history but aren't mounted by the new page. Update career content in content.ts and replace public/resume.pdf when a refreshed resume is available. The portfolio retains existing third-party project screenshot URLs; these depend on their upstream hosts. No private client source code is linked.

## Deployment

Deploy as a Next.js application (for example through Vercel), or run `npm run build` followed by `npm start`. Review the preview deployment before merging the redesign branch.
