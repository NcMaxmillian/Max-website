# Nc Maxmillian — Senior Product Engineer & Architect

A modern, high-performance portfolio website built around a continuous 2K resolution canvas-based scroll animation with responsive glassmorphism sections.

---

## Highlights

- **Smooth 2K Canvas Scroll Animation**: 238 upscaled frames (2560 &times; 1440) rendered via HTML5 canvas with requestAnimationFrame LERP damping for silky smooth forward and backward scrubbing.
- **Modern Glassmorphism Design**: Frosted glass cards (`backdrop-filter: blur`) with warm gold/amber gradient accents that seamlessly blend with the character animation.
- **Zero Heavy Dependencies**: Pure HTML5, CSS3, and JavaScript — lightning-fast load times and zero framework bloat.
- **Production-Ready & Fully Flexible**: Works directly with any static hosting provider (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).

---

## Local Development

Run with Node.js:
```bash
npm start
# or
node server.js
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploying to Vercel

This project is pre-configured for **instant, zero-configuration Vercel deployment**:

1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New..."** &rarr; **"Project"**.
3. Import this repository: `NcMaxmillian/Max-website`.
4. Leave settings as default:
   - **Framework Preset**: *Other*
   - **Root Directory**: `./`
   - **Build Command**: *None*
   - **Output Directory**: `.` (or leave empty)
5. Click **Deploy**.

Vercel will automatically serve the site globally via its Edge Network with immutable asset caching configured via `vercel.json`.

---

## License

MIT &copy; 2027 Nc Maxmillian
