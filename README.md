# Snackyatra 🇮🇳

**India's First Regional Snack Subscription Box**

A premium e-commerce website built with React + Vite. Snackyatra curates authentic, small-batch regional snacks from across India and delivers them to urban Indians who have never experienced them.

---

## Live Demo
> [snackyatra.vercel.app](https://snackyatra.vercel.app) *(deploy link)*

---

## The Idea

Swiggy and Zomato give you the same 10 dishes in every city. Amazon sells mass-produced brands. Nobody curates the hyperlocal snacks made by regional families for generations. Snackyatra fixes that — one region, one box, every month.

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero video + featured boxes + story + testimonials + how it works |
| Shop | `/shop` | All 8 boxes with region filter |
| Box Detail | `/box/:id` | Full box info, snack list, add to cart |
| Cart | `/cart` | Cart items, order summary, checkout + success screen |
| About | `/about` | Brand story, problem statement, values |

---

## Tech Stack

- **React 18** + **Vite**
- **React Router DOM** — client-side routing
- **React Context API** — global cart state
- **Plain CSS** — no Tailwind, no UI libraries
- **Google Fonts** — Cormorant Garamond + Inter

---

## Features

- Fullscreen hero video (autoplay, muted, looped)
- Animated loading screen on first visit
- Transparent → white navbar on scroll/hover
- Region filter on shop page (South / North / West / East / Northeast)
- Add to cart with instant badge update
- Quantity controls + remove item in cart
- Checkout success screen
- Responsive — mobile, tablet, desktop
- 8 regional snack boxes with unique stories and snack lists

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/GRIMMZOWW/snackyatra.git

# Install dependencies
cd snackyatra
npm install

# Start dev server
npm run dev
```

---

## Project Structure

```
src/
  components/
    Header/         ← Sticky navbar with scroll + hover states
    Hero/           ← Fullscreen video hero
    HomeFeatured/   ← 2 featured boxes on homepage
    StoryStrip/     ← Dark brand story section
    Testimonials/   ← Customer quote carousel
    HomeHowItWorks/ ← 3-step process section
    Footer/         ← Cinematic footer + dark links
    LoadingScreen/  ← Animated first-load screen
  pages/
    Home/           ← Landing page
    Shop/           ← All boxes + filter
    BoxDetail/      ← Individual box page
    Cart/           ← Cart + checkout
    About/          ← Brand story page
  context/
    CartContext.jsx ← Global cart state
  data/
    boxes.js        ← All 8 snack box objects
```

---

## Design Inspiration

- **Moncler.com** — navbar behavior, hero video style, editorial layout
- **JohnSmedley.com** — logo treatment, footer structure, card minimalism

---

## Author

**Bhaumik Shivmath (GRIMMZOWW)**  
B.Tech Computer Science | Mumbai  
[github.com/GRIMMZOWW](https://github.com/GRIMMZOWW)
