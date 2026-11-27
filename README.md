# Hemtak Website

Custom-coded React + Vite website for Hemtak with React Router, WhatsApp-only enquiry, email contact, responsive pages and full-screen project previews.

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

## Routes
- `/` Home
- `/about` About Hemtak
- `/services` Services
- `/projects` Project gallery
- `/projects/farmers-kitchen` Featured Farmers Kitchen preview
- `/projects/cafe-street` Cafe Street preview
- `/projects/saffron` Saffron preview
- `/projects/khadak-singh` Khadak Singh Dhaba preview
- `/contact` Contact

## Deployment note
This is a client-side routed SPA. Configure your hosting provider to rewrite unknown paths to `/index.html` so direct route refreshes work. For Vercel, the included `vercel.json` handles this. Some third-party sample websites may block iframe embedding; the preview page includes an "Open website" fallback link.
