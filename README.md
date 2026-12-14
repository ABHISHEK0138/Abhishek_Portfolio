# Abhishek — Salesforce Administrator & Developer Portfolio

A responsive, dual-theme portfolio built with Next.js 14 App Router, React, TypeScript and Tailwind CSS. Dark mode is the default; visitors can switch to light mode from the top navigation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

## Contact form email setup

The contact form uses the Resend API. Copy `.env.example` to `.env.local`, add a valid `RESEND_API_KEY`, and restart the dev server. Configure the same variable in your hosting provider for production. Without this key the API returns a configuration error rather than pretending a message was delivered.

## Resume

The current resume is stored at `public/resume.pdf`. Replace it with an updated PDF using the same filename when needed. The navigation download link uses `/api/download-resume`.

## Deployment (Vercel)

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Set the project root to the folder containing this `package.json` (the extracted project root).
4. Add `RESEND_API_KEY` under Project Settings → Environment Variables if you want the contact form to send email.
5. Deploy. The standard build command is `npm run build`.

## Main sections

- Hero and professional introduction
- About
- Salesforce expertise: administration, Flow, Apex/SOQL, LWC, migration, data and reporting
- Professional experience
- Selected projects
- Skills and certifications
- Interactive education panel (hover, focus or click)
- Contact

## Content accuracy

Professional roles, dates, education, grades, contact details and listed certification details are aligned to the supplied resume. The Salesforce Instance Migration is described as professional experience rather than presented as an independently owned public product.
