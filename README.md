# Hemtak Website

Custom-coded React + Vite website for Hemtak. The app uses React Router for page navigation, responsive layouts, WhatsApp-only enquiries, email contact and full-screen project previews.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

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
The production files are generated in `dist/`.

## Routes and page content
The shared site header and footer appear on every standard route:
- `/` — Home, featured projects, services and contact call-to-action
- `/about` — About Hemtak
- `/services` — Services
- `/projects` — Project gallery
- `/contact` — WhatsApp, email and location details

Project preview routes show the selected website in a full-screen preview:
- `/projects/farmers-kitchen`
- `/projects/cafe-street`
- `/projects/saffron`
- `/projects/khadak-singh`

Unknown paths display a not-found page with a link back home. Internal navigation uses React Router links.

## Deployment note
This is a client-side routed SPA. Configure your hosting provider to rewrite unknown paths to `/index.html` so direct route refreshes work. For Vercel, the included `vercel.json` handles this. Some third-party sample websites may block iframe embedding; the preview page includes an "Open website" fallback link.
