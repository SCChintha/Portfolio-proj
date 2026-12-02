# Computer Science Student Portfolio

A fast, responsive, accessible single-page portfolio built with **React**, **JavaScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Features

- Sticky navigation bar with active-section scroll spy, dark/light mode toggle (`localStorage` persisted), and mobile drawer
- Hero section with subtle animated gradient grid, typing role loop (respecting `prefers-reduced-motion`), Resume PDF download, and social links
- Categorized skills (`Languages`, `Frontend`, `Backend`, `Cloud / DevOps`, `Tools`)
- Filterable project grid (`All`, `Web`, `Backend`, `DevOps`, `AI/ML`) with full case-study modals (Problem, Solution, Features, Architecture, Outcome)
- Experience timeline (internships, hackathons, certifications, awards) & Education card
- Contact form ready for **Formspree** or **EmailJS** (with client-side validation + copy-to-clipboard email)
- SEO meta tags, Open Graph & Twitter card preview, SVG favicon, and self-hosted Inter & JetBrains Mono fonts

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build production bundle
npm run build

# 4. Preview production build locally
npm run preview
```

## Editing Your Content

- **Profile, Links, Skills, Experience & Education**: Edit `src/data/profile.js`.
  - Update `name`, `role`, `heroIntro`, `location`, `email`, `githubUrl`, and `linkedinUrl`.
  - To wire up the contact form with **Formspree**, paste your form endpoint into `contact.formspreeEndpoint` (e.g., `https://formspree.io/f/your-id`). Alternatively, fill `contact.emailJs` (`serviceId`, `templateId`, `publicKey`).
- **Projects**: Edit `src/data/projects.js` and add project objects to the `projects` array. Place project thumbnails in `public/images/projects/`.
- **Profile Photo**: Replace `public/images/avatar.svg` with your own photo (e.g., `public/images/profile.jpg`) and update `avatarUrl` in `src/data/profile.js`.
- **Resume PDF**: Replace `public/resume.pdf` with your actual resume PDF (keeping the same filename) or update `resumeUrl` in `src/data/profile.js`.
- **SEO / Page Title**: Update `<title>` and `<meta>` tags in `index.html`.

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects Vite via `vercel.json` (`npm run build`, output directory `dist`).
4. Click **Deploy**.

### GitHub Pages
1. Push your code to the `main` branch on GitHub.
2. In your GitHub repository, open **Settings → Pages → Build and deployment**, and set **Source** to **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` automatically sets `VITE_BASE_PATH` and deploys `dist/` on every push to `main`.
