# FRONT-END PRACTICAL EXAM — PROJECT DOCUMENTATION
**Student:** Alex Nkurunziza  
**Module:** FRONT-END Development (ECOFD601 / ITLDF601)  
**Academic Year:** 2025–2026 | Semester Two | Year One  
**College:** Musanze College, Rwanda Polytechnic  
**Date:** 16th April 2026

---

## 1. Website Purpose

This project is a **Personal Portfolio Website** for a fictional front-end developer named *Alex Nkurunziza* based in Kigali, Rwanda.

The website serves as a professional digital identity — showcasing the developer's skills, services, past projects, and contact information to potential clients and employers. Rwanda's growing digital economy demands that professionals maintain a strong online presence, and this portfolio demonstrates that capability through a real-world, production-quality website.

**Target Audience:** Businesses, startups, and individuals in Rwanda and beyond who need a skilled front-end developer.

---

## 2. Tools and Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure using `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`, etc. |
| **CSS3** | Styling, layout (Flexbox & Grid), animations, transitions, responsive media queries |
| **Vanilla JavaScript (ES6+)** | Interactivity: slider, form validation, modal, dark/light mode, clock, scroll effects |
| **CSS Custom Properties (Variables)** | Centralized theming and consistent design tokens |
| **SVG Images** | All images are locally-stored SVG files — no external image links required (works offline) |
| **Google Fonts** | Playfair Display (display font), DM Sans (body font), JetBrains Mono (code/monospace) |
| **IntersectionObserver API** | Scroll-triggered reveal animations and skill bar activation |
| **localStorage API** | Persisting dark/light mode preference across sessions |

**No external libraries or CSS frameworks were used for layout or components** — all code is original.

---

## 3. Website Structure (Pages)

The website consists of **6 pages** meeting the exam's 5–7 page requirement:

| Page | File | Description |
|---|---|---|
| **Home** | `index.html` | Hero, skills preview, featured projects, testimonials slider, CTA |
| **About** | `pages/about.html` | Bio, personal info, skill bars with animation, education/experience timeline |
| **Services** | `pages/services.html` | 6 service cards, 5-step process workflow, project showcase |
| **Gallery** | `pages/gallery.html` | Filterable image gallery with modal popup, statistics banner |
| **Blog/News** | `pages/blog.html` | Article cards, sidebar with real-time clock, search, categories, tags |
| **Contact** | `pages/contact.html` | Validated contact form, contact info, FAQ section, map placeholder |

**File structure:**
```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── hero-bg.svg
│   ├── profile.svg
│   ├── about-img.svg
│   ├── project1.svg, project2.svg, project3.svg
│   └── gallery1.svg – gallery6.svg
└── pages/
    ├── about.html
    ├── services.html
    ├── gallery.html
    ├── blog.html
    └── contact.html
```

---

## 4. Key Features Implemented

### HTML5 Structure
- Fully semantic HTML5 elements throughout all pages
- Proper use of `<nav>`, `<header>`, `<section>`, `<article>`, `<footer>`, `<main>`, `<aside>`
- ARIA labels and roles for accessibility (`aria-label`, `role="navigation"`, `aria-modal`)
- Meta tags for SEO and viewport responsiveness

### CSS3 Styling
- **CSS Custom Properties:** Complete design system with color, typography, spacing tokens
- **CSS Grid & Flexbox:** Used for all major layouts (hero, cards, gallery, footer, blog)
- **Hover Effects:** Cards lift with `translateY`, images zoom, nav links highlight
- **CSS Transitions & Animations:** `@keyframes` for floating badges, profile ring rotation, modal entry, fade-in-up reveals
- **Responsive Design:** Media queries at 1024px, 768px, and 480px breakpoints
- **Mobile-First Hamburger Menu:** CSS-driven with JS toggle, animated spans

### JavaScript — 5 Interactive Features (exceeds 3 required)

1. **🎠 Testimonials Slider/Carousel**  
   Auto-playing slider with previous/next buttons and dot indicators. Auto-resets on manual interaction. Smooth CSS transform-based transitions.

2. **✅ Contact Form Validation**  
   Real-time field validation on blur and input events. Checks required fields, email format (regex), and phone number format. Shows/hides error messages per field. Simulates submission with loading state and success message.

3. **🖼️ Gallery Filter + Modal Popup**  
   Filter buttons dynamically show/hide gallery items by category. Clicking any image opens a modal with the full image, title, and description. Modal closeable via button, overlay click, or Escape key. Smooth scale-in animation.

4. **🌙 Dark / Light Mode Toggle**  
   Toggles `.light-mode` class on `<body>`. Theme preference saved to `localStorage` and restored on page load. Icon updates dynamically.

5. **🕒 Real-Time Clock & Dynamic Greeting**  
   Live digital clock updates every second. Displays current day, date, and year. Shows time-based greeting: "Good Morning", "Good Afternoon", or "Good Evening".

**Bonus features also implemented:**
- Scroll-triggered reveal animations using `IntersectionObserver`
- Skill bar width animations triggered on scroll entry
- Navbar shrink effect on scroll
- Back-to-top button with visibility toggle
- Active nav link highlighting by current page
- Blog post search/filter functionality

---

## 5. Responsive Design

The website is fully responsive across all device sizes:

- **Desktop (1200px+):** Multi-column layouts, full hero with two-column grid
- **Tablet (768px–1024px):** Adjusted grid columns, condensed footer
- **Mobile (< 768px):** Single-column layouts, hamburger navigation, stacked forms

Tested breakpoints: 1400px, 1200px, 1024px, 768px, 480px, 375px (iPhone SE).

---

## 6. Design Decisions

- **Color Theme:** Deep navy/indigo (`#0a0a1a`) with indigo (`#4f46e5`) and violet (`#7c3aed`) accents — professional, modern, and distinctive
- **Typography:** Playfair Display (editorial, distinctive) + DM Sans (readable) + JetBrains Mono (developer aesthetic) — avoids generic system fonts
- **All images are local SVG files** — site works fully offline without any internet connection
- **Performance:** No heavy frameworks or external CSS; CSS variables reduce redundancy; lazy loading on images

---

## 7. Challenges Faced and Solutions

| Challenge | Solution |
|---|---|
| Offline image requirement | Created all images as locally-stored SVG files with `<svg>` markup, eliminating any URL dependencies |
| Real-time clock synchronization | Used `setInterval` with 1000ms interval, combined with `padStart(2,'0')` for consistent zero-padding |
| Form validation UX | Implemented per-field validation on `blur` (not just on submit) with live re-validation on `input` once a field is marked invalid |
| Gallery modal image passing | Used `data` from the clicked item's `<img>` and overlay text to dynamically populate the modal at click time |
| Consistent dark/light theming | Used CSS Custom Properties (`--bg-dark`, `--text-primary`, etc.) toggled by a single `.light-mode` class on `<body>`, avoiding duplication |
| Cross-page navigation with relative paths | Used `../` prefix for assets in `pages/` subfolder, and `./` for root-level `index.html` |

---

## 8. Conclusion

This project successfully delivers a complete, professional, multi-page front-end website that:
- Uses **semantic HTML5** across 6 pages
- Applies **modern CSS3** with animations, hover effects, and a responsive layout
- Implements **5 JavaScript interactive features** (exceeding the 3 required)
- Works fully **offline** — all images are local SVGs, no external image URLs
- Provides an excellent **user experience** across desktop, tablet, and mobile devices

The website demonstrates proficiency in all areas assessed: structure, styling, interactivity, user experience, and documentation.

---

*Document prepared by Alex Nkurunziza — Musanze College, Rwanda Polytechnic — 2026*
