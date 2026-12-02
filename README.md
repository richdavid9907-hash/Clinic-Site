# Lumière Medical Center

Premium multi-page healthcare website built with React, Vite, React Router, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages / Vercel / Netlify

- Push this project to a GitHub repository.
- For Vercel or Netlify, import the repository and use `npm run build` as the build command and `dist` as the output directory.
- For GitHub Pages, configure a Pages workflow or use a deployment action. For a custom domain, configure the domain in your hosting provider.

## Customize before launch

- Clinic contact details and opening hours: `src/components/Layout.jsx` and `src/pages/Contact.jsx`.
- Services, doctors, images and sample testimonials: `src/data.js`.
- Replace sample statistics in `src/components/Sections.jsx` with verified figures.
- Replace the map placeholder with the clinic's actual Google Maps embed.
- Connect the appointment and contact forms to a secure backend or booking provider. The current booking form only validates fields in the browser and explicitly does not submit or store an appointment.
- Replace all sample doctor credentials, testimonials, addresses and contact information with approved, verified details.
- Images are remotely hosted by Unsplash and require an internet connection. For production, download licensed images and self-host/optimize them.

## Notes

This is a front-end website, not a medical records or booking system. Do not collect patient health information until an appropriate secure backend, privacy notice, consent process and applicable compliance controls are in place.
