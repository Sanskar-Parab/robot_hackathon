# AETHER SHARD — Robotics Hackathon

A futuristic landing page for a robotics hackathon event, featuring an interactive 3D Spline robot scene, GSAP scroll-driven animations, and a custom cyber cursor.

## Tech Stack

- [Vite](https://vitejs.dev/) — dev server & bundler
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling
- [@splinetool/runtime](https://www.npmjs.com/package/@splinetool/runtime) — interactive 3D scene
- [GSAP](https://gsap.com/) + ScrollTrigger — scroll animations & parallax

## Sections

| Section | Description |
|---------|-------------|
| **Hero** | Full-screen intro with 3D Spline robot, animated HUD elements, and CTA buttons |
| **Marquee** | Auto-scrolling ticker: Robotics, Autonomy, AI, Computer Vision, Mechatronics |
| **About** | Event overview with glass-morphism info cards (Format, Domain, Mode, Mission) |
| **Challenges** | Four problem statements: Autonomous Navigation, Machine Vision, Swarm Intelligence, Search & Rescue |
| **Event Flow** | Four-phase timeline: Discover, Design, Build, Deploy |
| **Footer** | Site links and branding |

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
├── index.html          # Main HTML entry
├── src/
│   ├── main.js         # App logic: Spline loader, cursor, GSAP animations
│   └── style.css       # Tailwind + custom styles (glass panels, cursor, grid)
├── vite.config.js      # Vite + Tailwind plugin
└── package.json
```

## License

MIT
