# Arpita & Swapnil — Wedding Invitation Website

## Add your song
Put your MP3 in `public/music/` and name it exactly:
`wedding-song.mp3`

The website loads `/music/wedding-song.mp3`. Music starts when the guest taps **Open Your Invitation** (required by mobile browser autoplay rules). It loops, fades in, and can be paused/resumed using the floating music button.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```
Vite outputs the deployable site to `dist/`.

## Deploy to Vercel
IMPORTANT: This ZIP has `package.json` and `index.html` directly at its root. Upload the contents of the extracted folder directly to the ROOT of your GitHub repository, not inside another nested folder.

Vercel settings:
- Framework Preset: Vite
- Root Directory: `./`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## Invitation details
- Mehendi: Dec 26, 2026 · 6:00 PM onwards · Gajanan Plaza, Near Kshitij Palace, Amravati
- Haldi: Dec 27, 2026 · 9:00 AM onwards · Gajanan Plaza, Near Kshitij Palace, Amravati
- Sangeet: Dec 27, 2026 · 7:00 PM onwards · Telai Celebrations, Shegao Naka–Rahatgaon Road, Amravati
- Wedding: Dec 28, 2026 · 11:10 AM · Telai Celebrations, Shegao Naka–Rahatgaon Road, Amravati
- RSVP: Sudhir Raut · +91 95274 20095

The RSVP number and event details are in `index.html` and can be edited there.
