# Jothi T: portfolio (React + Vite)

## First: add your email
Copy `.env.example` to `.env` and type your address after `VITE_CONTACT_EMAIL=`.
This turns on the email row, the "Email me" button and email drafts from the form.
On Netlify (Git deploy), add the same variable under the site's environment variables.

## Run
    npm install
    npm run dev       # local preview
    npm run build     # production files in dist/

## Add your files, then rebuild
| What | Save as |
|---|---|
| Your photo | src/assets/images/profile.jpg |
| Amirdham website screenshot | src/assets/images/amirdham.jpg |
| Novitech certificate | src/assets/certificates/novitech.jpg (or .pdf) |
| Tareega certificate | src/assets/certificates/tareega.jpg (or .pdf) |
| Testing certificate | src/assets/certificates/testing.jpg (or .pdf) |
| Your resume | src/assets/resume/Jothi_T_Resume.pdf (replaces the generated one) |

png and webp also work. Compress images first (about 1200px wide, under 300 KB).
The generated resume has no email address. Use your own resume file, or run
`scripts/make_resume.py` (needs reportlab) with VITE_CONTACT_EMAIL set.

All other text is in `src/data.js`. Add your paper's DOI to `publication.link`.

## Deploy on Netlify
Run `npm run build` and drag `dist/` onto Netlify, or import the Git repository.

## Contact form
By default it validates input and opens a pre-filled email draft.
To receive submissions on Netlify: enable form detection in the site's Forms
settings, set `USE_NETLIFY_FORMS = true` in `src/data.js`, redeploy, and send
yourself a test message.

After deploying, add a canonical link and `og:url` with your real address in index.html.
