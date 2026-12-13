# DE EXCLUSIVE Collection – Modern Next.js 14

Luxury fashion brand website, fully modernized with React state, Framer Motion animations, and contemporary UX patterns.

## What's New (v1.1)

- **Light mode only** – dark mode disabled (theme toggle code kept but button removed)
- **Low-end device optimized**: shorter animations, prefers-reduced-motion support, lighter shadows, smaller images, shorter preloader
- **New Joggers section** with premium lounge/athleisure pieces

## What's New (v1.0 Modern Update)

### Animations & Motion
- **Framer Motion** powered page transitions, staggered reveals, and micro-interactions
- Smooth hero slider with Ken-Burns scale effect and content fade-ins
- Scroll-triggered section animations (fade-up + stagger)
- Animated mobile menu (spring physics)
- Testimonial cross-fade carousel
- Product card hover lift + image zoom
- Category cards with elegant scale-on-hover
- Back-to-top button with enter/exit animation
- Preloader with elegant letter-spacing + line reveal

### Modern Features
- **Scroll progress bar** at the top of the page
- Proper **React state** for slider, menu, theme, wishlist (no more `window.` hacks)
- Theme toggle with system preference detection + localStorage persistence
- Wishlist heart toggle with visual feedback
- Glassmorphism navigation on scroll (backdrop-filter)
- Improved accessibility (aria-labels, focus-visible)
- Cleaner component structure and data-driven slides/products/testimonials
- Responsive category grid + horizontal lookbook scroller
- Newsletter form
- Footer with social links and current year

### Tech Stack
- Next.js 14 (App Router)
- React 18 + TypeScript
- Framer Motion 11
- Custom CSS design system (CSS variables for light/dark)
- Font Awesome + Google Fonts (Playfair Display, Montserrat, Cormorant Garamond)
- Netlify-ready

## Getting Started

```bash
cd De-exclusive-main
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  layout.tsx          # Root layout, fonts, metadata
  page.tsx            # Modern home page (Framer Motion)
  editorial/page.tsx  # Editorial page
  globals.css         # Design system + modern enhancements
public/
  Img/                # Product images
  Logo.jpeg
```

## Deploy

Push to GitHub and connect to Netlify (uses `@netlify/plugin-nextjs`).

Or:

```bash
npm run build
npm start
```
