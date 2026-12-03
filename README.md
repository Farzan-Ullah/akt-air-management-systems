# AKT AIR MANAGEMENT SYSTEMS

Static React + JavaScript website for **AKT AIR MANAGEMENT SYSTEMS** (Hyderabad, Telangana, India).

## Stack
- React 18 + JavaScript
- Vite 6
- React Router v7
- Tailwind CSS
- Lucide React

## Local Development
```bash
cd client
npm install
npm run dev
```
The site runs at `http://localhost:5173`.

## Editing Content
All website content (company info, services, projects, industries, FAQs, and About page details) is stored statically in:
- `client/src/data/siteData.js`

## Production Build & Deployment
```bash
cd client
npm run build
```
Deploy the `client` directory to **Vercel**, **Netlify**, or any static hosting provider (`client/vercel.json` is configured for SPA routing).
