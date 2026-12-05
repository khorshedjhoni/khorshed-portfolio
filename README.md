# Md Khorshedul Alam — Portfolio Refactor

This project separates the portfolio into a Vite + React frontend and an Express backend. The frontend uses Tailwind CSS, Framer Motion, and Lucide icons. The backend provides health, contact-form, and resume-download endpoints.

## Folder structure

```text
khorshed-portfolio-refactor/
├── frontend/
│   ├── public/
│   │   └── profile.jpg                 # Add your portrait here
│   ├── src/
│   │   ├── components/                 # Reusable UI components
│   │   ├── data/portfolio.js           # Portfolio content and links
│   │   ├── hooks/useContactForm.js     # Contact form state and API call
│   │   ├── sections/                   # Navbar, Hero, Skills, Projects, Education, Contact
│   │   ├── styles/index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/
│   ├── public/                         # Optional static resume PDF
│   ├── src/
│   │   ├── config/                     # Environment and mail transport
│   │   ├── controllers/                # Request handlers
│   │   ├── middleware/                 # Rate limit, 404, error handling
│   │   ├── routes/                     # API route definitions
│   │   ├── services/buildResumePdf.js  # ATS-friendly PDF fallback
│   │   ├── validators/                 # Contact form validation
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
└── README.md
```

## 1. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, copy the example file with:

```powershell
Copy-Item .env.example .env
```

Keep `VITE_API_URL=http://localhost:5000` for local development. Add your real profile photo as `frontend/public/profile.jpg`.

## 2. Backend setup

Open a second terminal:

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Set `EMAIL_USER` to the Gmail account used to send portfolio enquiries. Set `EMAIL_PASS` to a Google App Password generated for that account. Do not use your normal Gmail password and never commit `.env`.

`CLIENT_URLS` accepts comma-separated frontend origins, for example:

```env
CLIENT_URLS=http://localhost:5173,https://your-portfolio-domain.com
```

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health status |
| GET | `/api/resume` | Downloads a static PDF if configured/present; otherwise generates the PDF from the resume data in `buildResumePdf.js` |
| POST | `/api/contact` | Validates and emails a portfolio enquiry |

The contact endpoint accepts JSON with `name`, `email`, and `message`. It has server-side validation and a rate limit of five submissions per 15 minutes per IP.

## Requested UI changes included

- Removed the education and SDET badges beneath the applicant photo; only the photo remains.
- Removed the terminal icon before the hero role title.
- Replaced visible GitHub and LinkedIn text with icon-only links that have accessible labels and titles.
- Replaced the location text in the hero with a clickable map-pin icon opening Google Maps for Hathazari, Chattogram.
- Redesigned Technical Arsenal with a full-width Frontend Engineering feature card and four supporting category cards. The grid adapts from one column on phones to two on tablets and four on desktop.
- Removed MySQL and added RESTful APIs under Backend & Databases. Replaced Page Object Model in the QA & SDET skills list with Security Testing (Burp Suite); the Page Object Model remains mentioned in the DMoney project details because it describes that project’s test architecture.
- Added the supplied EduCare client and server repositories. Added the DMoney testing website and a clearly labelled GitHub Repository link; removed the DMoney Live button. Updated the generated resume PDF skill list to match the revised Backend and QA skills.
- Redesigned the Let's Connect section with contact cards, social links, and a dedicated message form.
- Added B.Sc. in Physics at Chittagong College to the Education section and retained the existing M.Sc. entry.
- Added the B.Sc. education entry to the dynamically generated resume PDF as well.

## Deployment notes

- Deploy `frontend/` as a static Vite site and `backend/` as a Node.js service.
- Set the frontend `VITE_API_URL` to the deployed backend base URL when they use different origins.
- Set backend `CLIENT_URLS` to the exact deployed frontend origin(s), without a trailing slash.
- Configure `EMAIL_USER`, `EMAIL_PASS`, and optionally `CONTACT_TO` on the backend host.
- If you want to serve a prebuilt resume PDF instead of generating one dynamically, provide `RESUME_FILE` as an absolute path or place the PDF at `backend/public/MdKhorshedulAlamFullStackDeveloper.pdf`.
- Replace the project live URLs or profile image only after confirming the intended destination and asset.

## Content accuracy notes

EduCare client repository: https://github.com/khorshedjhoni/Educare-client. EduCare server repository: https://github.com/khorshedjhoni/Educare-server. DMoney testing website: https://dmoneyportal.roadtocareer.net/. DMoney automation repository: https://github.com/khorshedjhoni/Dmoney_Playwright_testing. The project link and education details are kept as supplied; please verify that the current M.Sc. enrollment status and certificate dates remain accurate before publishing.
