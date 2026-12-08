# NIRVA STUDIOS

A cinematic website for an independent film, visuals and creative direction studio.

## Run locally

Requires Node.js 20.19+ or 22.12+. Run `npm install`, then `npm run dev`. For production, run `npm run build` and `npm run preview`.

## Add video assets

Place a compressed H.264 showreel at `public/videos/showreel.mp4`. The player uses a visual fallback until the file exists. Add a compressed poster image in `public/posters/` and update its path in `src/main.jsx`. Add portfolio pieces in `src/data/content.js`; store optimized posters under `public/posters/` and add a video source to the preview dialog as films become available. Current project tiles are explicitly marked as sample placeholder visuals, not client work. Prefer web-optimized H.264 MP4 or WebM and poster images sized for their displayed dimensions.

## Connect Formspree

Create a Formspree form and set `data-endpoint` on the enquiry form in `src/main.jsx` to its endpoint, such as `https://formspree.io/f/your-id`. Required fields and email validation are in place; until a real endpoint is configured, the form displays a clear setup message. A honeypot field provides basic spam screening.

## Before launch

Configure the business email, WhatsApp and social profile URLs in the footer. Replace external sample photography with approved studio imagery, configure Formspree, add a social share image, and review the privacy copy.
