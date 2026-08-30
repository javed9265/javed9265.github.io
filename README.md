# 🤖 Javaid Ahmad Sheikh | AI & ML Engineer — Interactive 3D WebGL Portfolio

<div align="center">
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Three.js-0.182-black?style=for-the-badge&logo=threedotjs" alt="Three.js" />
  <img src="https://img.shields.io/badge/R3F-9.4-purple?style=for-the-badge&logo=react" alt="React Three Fiber" />
  <img src="https://img.shields.io/badge/GSAP-3.14-green?style=for-the-badge&logo=greensock" alt="GSAP" />
  <img src="https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite" alt="Vite" />
</div>

<br/>

An interactive 3D portfolio for **Javaid Ahmad Sheikh** (AI/ML engineer — Python · LangGraph · FastAPI). Instead of scrolling pages, you walk through a hand-drawn, infinite 3D corridor and enter rooms: a **Gallery** of projects, an **About sky** you fly through as a paper airplane, an **Experience & Certifications** monitor tower, and an ocean **Contact** room.

> [!NOTE]
> Ensure hardware acceleration is enabled in your browser settings to experience the smooth 60 FPS high-tier rendering of this application.

## 🚀 Quick Start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

Optional (contact form delivery): copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY`
(free key from [web3forms.com](https://web3forms.com) using `javidsheikh752@gmail.com`).
Without a key, the contact form falls back to opening the visitor's mail app.

## 🚪 The Rooms

| Room | What's inside | Content lives in |
|---|---|---|
| **Corridor** | "JAVAID" hero text, dodging sketch avatar | `src/components/canvas/corridor/HeroText.jsx` |
| **Gallery** | Clothesline of flip-cards: AIVOA.AI, Asylen Ventures, Tollgate, 100-Hires, this portfolio | `FALLBACK_PROJECTS` in `GalleryRoom.jsx` |
| **About** | Fly through the sky: name cloud, certifications, AMITY/WORK islands, skill balloons | `AboutRoom.jsx` + `InfiniteSkyManager.jsx` |
| **Studio** | Monitor tower: BiigTech, HCLTech, GCP ML cert, Azure AI cert | `src/components/canvas/rooms/Studio/contentData.js` |
| **Contact** | Barrel links: LinkedIn, GitHub, Resume (PDF), Phone, Email + message-in-a-bottle form | `ContactRoom.jsx` + `MessagePaper.jsx` |

All content is **hardcoded on purpose** — no CMS account required. Sanity CMS support is
built in but disabled: set a real project id in `src/config/sanity.js` (and `seo-plugin.js`)
to fetch content from a CMS instead of the fallback data.

## 🎨 Asset Pipeline

Hand-drawn style textures (tech logos, skill balloons, journey islands, certificate cards,
monitor screens, project cover cards) are generated as SVG → WebP with sharp:

```bash
node scripts/generate_assets.mjs           # all generated textures
node scripts/build_screenshot_cards.mjs    # project cards from real screenshots (tmp/screens/)
```

Project card art for AIVOA.AI / Asylen Ventures / this site is a pencil-sketch conversion of
real screenshots; Tollgate and 100-Hires use generated sketch covers.

## 🚀 Key Performance Architectures

1. **Invisible Semantic SEO Fallback:** bypasses WebGL canvas SEO limitations via `sr-only-seo` indexing DOM injections, rendering fully visible semantic trees to search-engine crawlers without mounting heavy bundles.
2. **Asynchronous Shader Compilation:** `gl.compileAsync` during the preloading phase inside a hidden `RoomWarmup` Suspense boundary pre-compiles complex materials without blocking the main React update thread.
3. **Baked Global Tinting & Lighting:** real-time WebGL shadow maps replaced with baked-in global textures, dropping GPU compute overhead while maintaining visual depth.
4. **DOM Mutation Bypassing:** critical animation properties write directly to `ref.current.style`, bypassing React `setState` render cycles to conserve CPU.
5. **Adaptive Device Tiering:** auto-detects `navigator.deviceMemory`, hardware concurrency, and viewport sizes to scale WebGL resolution (`dpr`), antialiasing, and texture loading strictness on the fly.

---

## 📬 Contact

- GitHub: [github.com/javed9265](https://github.com/javed9265)
- LinkedIn: [javaid-sheikh-833838356](https://www.linkedin.com/in/javaid-sheikh-833838356/)
- Email: [javidsheikh752@gmail.com](mailto:javidsheikh752@gmail.com)

## 📄 License

Original code © Tomasz "ITom" Szmajda (see LICENSE). Content and branding © Javaid Ahmad Sheikh.
