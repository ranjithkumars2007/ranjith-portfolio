# Ranjith Kumar — Developer Portfolio

Modern, responsive personal developer portfolio built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Personalizing Content

All personal information, links, and media slots are centralized so updates take only a few lines:

| Item | File to update |
| --- | --- |
| Profile photo | Place image in `src/assets/images/`, import it in `src/data/profile.js`, and set `PROFILE.profileImage` |
| Gradix certificate scan | Place image in `src/assets/certificates/`, import it in `src/data/profile.js`, and set `image` inside `CERTIFICATES` |
| Resume PDF | Place `Ranjith_Kumar_Resume.pdf` in `public/` and set `PROFILE.resumeUrl = '/Ranjith_Kumar_Resume.pdf'` |
| LinkedIn URL | Set `PROFILE.socials.linkedin` in `src/data/profile.js` |
| Email address | Set `PROFILE.email` in `src/data/profile.js` |
| Contact form backend | Set `PROFILE.contactEndpoint` (e.g., Formspree, Web3Forms, or your API URL) in `src/data/profile.js` |
| Projects | Edit `src/data/projects.js` |
| Skills | Edit `src/data/skills.js` |

## Verified Repositories Included

- `TVK` — https://github.com/ranjithkumars2007/TVK (`https://tvk-rk28.vercel.app`, verified HTTP 200)
- `white-mist` — https://github.com/ranjithkumars2007/white-mist (live link omitted; `https://white-mist-red.vercel.app` returned HTTP 404 during verification)
- `fresh-catering-` — https://github.com/ranjithkumars2007/fresh-catering-
