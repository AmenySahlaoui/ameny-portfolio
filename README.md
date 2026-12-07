# Ameny Sahlaoui — Portfolio

A responsive personal portfolio website for Ameny Sahlaoui, an engineering student specializing in IoT and computer systems. The site presents her profile, technical expertise, studies, projects, certificates, achievements, and contact information.

This project is built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Features

- Animated introduction screen and custom cursor
- Responsive navigation and mobile menu
- Developer and IoT expertise presentation
- Home page with biography, skills, experience, and statistics
- Detailed presentation page with education, projects, and certificates
- Contact page with contact details and links
- Smooth page transitions and scroll animations
- Optimized local images through Next.js `Image`
- French-language interface

## Routes

| Route | Description |
|---|---|
| `/` | Portfolio overview, profile, expertise, and experience |
| `/presentation` | Detailed background, education, projects, and certifications |
| `/contact` | Contact information and social/professional links |

## Technologies

- **Next.js 16** — React framework and App Router
- **React 19** — component-based interface
- **TypeScript** — typed application code
- **Tailwind CSS 4** — utility-first styling
- **Framer Motion** — animations and transitions
- **Lucide React** — SVG icon components
- **ESLint** — code quality and linting

## Project structure

```text
.
├── public/
│   ├── ameny.jpg
│   ├── cert_amld.jpg
│   ├── cert_creativite.jpg
│   ├── cert_enactus.jpg
│   ├── cert_hackmingle.jpg
│   └── pink-globe.png
├── src/
│   ├── app/
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── presentation/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Backdrop.tsx
│       ├── ClientLayout.tsx
│       ├── CustomCursor.tsx
│       ├── Footer.tsx
│       ├── IntroAnimation.tsx
│       └── Navbar.tsx
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── eslint.config.mjs
└── tsconfig.json
```

## Requirements

- Node.js 18 or newer
- npm, Yarn, pnpm, or Bun

## Installation

Clone the repository:

```bash
git clone https://github.com/AmenySahlaoui/ameny-portfolio.git
cd ameny-portfolio
```

Install dependencies:

```bash
npm install
```

## Development

Start the local development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

The application reloads automatically when source files are changed.

## Production build

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Customization

### Personal information

Update profile text and metadata in:

- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/presentation/page.tsx`
- `src/app/contact/page.tsx`

### Images

Profile and certificate images are stored in `public/`. To replace an image, keep the same filename or update the referenced path in the relevant component or page.

### Styles and theme

Global styles are defined in:

```text
src/app/globals.css
```

The project also uses Tailwind CSS classes directly in JSX components.

### Navigation and layout

Shared navigation, footer, animations, and client layout behavior are implemented in:

```text
src/components/
```

## Deployment

### Vercel

Vercel is the simplest deployment option for this Next.js project:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Keep the detected framework preset: **Next.js**.
4. Deploy.

Alternatively, install the Vercel CLI:

```bash
npm install -g vercel
vercel
```

### Other static platforms

The project can be deployed to a Next.js-compatible hosting platform. For platforms that support Node.js only, ensure the server is configured to run `npm run build` followed by `npm run start`.

## Notes

- This is a private personal project configuration; no environment variables are currently required.
- The Next.js configuration currently includes an allowed development origin for a local network address.
- Certificate and profile images are stored directly in `public/`.

## Author

**Ameny Sahlaoui**

GitHub: [AmenySahlaoui](https://github.com/AmenySahlaoui)
