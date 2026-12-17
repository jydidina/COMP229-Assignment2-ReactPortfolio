# COMP229 Assignment 2 — React Portfolio

Personal portfolio website built with React for **COMP229 Web Application Development**.

| | |
|---|---|
| Author | DinaJY |
| Student ID | 2024111534 |
| Stack | React 18 + Vite 4 + React Router 6 |
| Dev server | `http://localhost:5173` |
| Repository | https://github.com/jydidina/COMP229-Assignment2-ReactPortfolio |

## Pages

Six routes, all reachable from the navigation bar:

| Page | Route | What is on it |
|---|---|---|
| Home | `/` | Welcome message, mission statement, buttons to About and Projects |
| About Me | `/about` | Legal name, head-and-shoulder photo, short biography, link to the resume PDF |
| Projects | `/projects` | Three highlighted projects, each with an image, role and outcome |
| Education | `/education` | Qualifications with institution, dates and notes |
| Services | `/services` | List of services offered, with illustrations |
| Contact Me | `/contact` | Contact panel plus an interactive form (first name, last name, phone, email, message) |

The contact form captures the entered values, shows a confirmation and sends the visitor back to the
Home page; it does not post to a server.

## Custom logo

The logo in the navigation bar is drawn in code (an SVG hexagon with the initials **DJ**), so no
third-party mark is used.

## Project structure

```
portfolio-form/
├── index.html              HTML entry, mounts #root
├── vite.config.js          Vite + React plugin
├── public/
│   ├── resume.pdf          Resume pointed at by the About Me page
│   ├── favicon.svg
│   └── icons.svg           Icons used by the Services and Contact pages
└── src/
    ├── main.jsx            React root and BrowserRouter
    ├── App.jsx             Layout, navigation bar, logo, routes
    ├── App.css             Page and component styles
    ├── index.css           Global reset and typography
    ├── styles/local.css    Shared utility styles
    ├── assets/             Hero image and other images
    └── pages/              Home, About, Projects, Education, Services, Contact
```

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the built bundle
```

## Notes

- Every page is a separate component under `src/pages`, and all routes are declared in `App.jsx`.
- Images and the resume are served from `public/` or imported through `src/assets`, so Vite fingerprints
  them in the production build.
- `node_modules` and `dist` are excluded by `.gitignore`; `npm install` restores them.