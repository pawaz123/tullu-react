# 🪷 Tullu — Premium Wellness & Beauty Brand Website

> Where Nature Meets Luxury

A beautiful React.js website for **Tullu**, a premium wellness and beauty brand. Built with Vite + React, featuring glassmorphism design, smooth animations, and a mint-green/lavender color palette.

---

## 🚀 Quick Start (For Your Friend)

### Step 1 — Install Node.js
Download and install **Node.js v18+** from:
👉 https://nodejs.org/en/download

> To check if Node.js is already installed, open terminal and run:
> ```bash
> node -v
> ```

---

### Step 2 — Get the Project Files

**Option A: Download ZIP**
- Download the ZIP file, unzip it
- Open the `tullu-react` folder in your terminal

**Option B: Clone from GitHub**
```bash
git clone https://github.com/YOUR_USERNAME/tullu-react.git
cd tullu-react
```

---

### Step 3 — Install Dependencies
```bash
npm install
```
This installs all required packages (takes ~30 seconds).

---

### Step 4 — Run the App
```bash
npm run dev
```

---

### Step 5 — Open in Browser
Visit 👉 **http://localhost:5173**

That's it! 🎉

---

## 📁 Project Structure

```
tullu-react/
├── index.html                  # Root HTML with Google Fonts
├── public/
│   └── lotus.png               # Lotus logo image
├── src/
│   ├── main.jsx                # React entry point
│   ├── index.css               # All global styles
│   ├── App.jsx                 # Root component
│   └── components/
│       ├── LotusIcons.jsx      # SVG lotus components
│       ├── Navbar.jsx          # Navigation bar
│       ├── Hero.jsx            # Hero section
│       ├── AboutStrip.jsx      # Brand pillars strip
│       ├── About.jsx           # About section
│       ├── Products.jsx        # Products grid
│       ├── Ritual.jsx          # Ritual steps section
│       ├── Testimonials.jsx    # Customer reviews
│       ├── CtaBanner.jsx       # Call-to-action banner
│       ├── Footer.jsx          # Footer with newsletter
│       └── Toast.jsx           # Toast notification
├── package.json
└── vite.config.js
```

---

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server (http://localhost:5173) |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |

---

## ✨ Features

- 🌿 **Hero Section** — Animated lotus image with floating particles
- 📦 **Products Grid** — 4 product cards with "Add to Bag" + toast notification
- 🪷 **Ritual Section** — 3-step brand process
- 💬 **Testimonials** — Customer reviews with glassmorphism cards
- 📧 **Newsletter Form** — Email subscription in footer
- 📱 **Fully Responsive** — Mobile hamburger menu
- ✨ **Scroll Reveal** — Elements animate in as you scroll
- 🎨 **Glassmorphism** — Frosted glass card effects

---

## 🧰 Tech Stack

- **React 18** — UI library
- **Vite** — Build tool & dev server
- **Vanilla CSS** — Custom styling (no Tailwind/Bootstrap)
- **Google Fonts** — Great Vibes, Cormorant Garamond, Outfit

---

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder. You can deploy this to:
- [Vercel](https://vercel.com) — `vercel deploy`
- [Netlify](https://netlify.com) — Drag & drop the `dist/` folder
- [GitHub Pages](https://pages.github.com)

---

Made with 🪷 in India · © 2026 Tullu
