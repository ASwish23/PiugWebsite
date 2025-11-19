Project: "Cuffy's of Cape Cod" Tourist Clothing Store (HTML/CSS/JS) — Full Frontend Scaffold

Goal:
Generate a complete frontend scaffold (HTML, CSS, JavaScript) for a small tourist clothing store called "Cuffy's of Cape Cod" that also contains a bakery and a general store. The site is an educational project and must meet the following functional, design and documentation requirements.

Constraints:
- Do NOT use any CMS or site-builder (no WordPress/Joomla/Wix).
- Use plain HTML5, modern CSS (you may use CSS variables and Flexbox/Grid) and vanilla JavaScript. Small helper libraries (e.g., a minimal carousel helper) are allowed but avoid large frameworks (React/Vue/Angular) unless asked.
- Accessible, semantic markup and responsive layout required.
- Include comments in code explaining non-trivial parts.
- Provide a 1–2 page README and a separate documentation PDF/Markdown (max 7 pages) that covers the documentation checklist below.

Required pages (minimum 5):
1. index.html — Home (hero, carousel, short intro, featured items)
2. shop.html — Clothes catalog with search function and a table-like list of components (e.g., item, size, price, type). Include filters and sorting if possible.
3. bakery.html — Bakery product showcase (images + brief descriptions).
4. general-store.html — General store items and a small table of components (inventory or categories).
5. contact.html — Contact form with client-side validation.
+ optional: about.html, help.html, or product-detail pages if helpful.

UI & Functional Requirements:
- Fixed navigation bar that remains at top; highlights the active page (CSS class toggled on load).
- Search function: a functional search input that filters visible items on the current page (works client-side for catalog pages).
- Image carousel on the home page (autoplay + manual controls + keyboard support).
- Tabel de componente: at least one page must include a table or table-style component listing item details (can be true <table> or accessible grid).
- Contact form: fields for name, email, phone, message; client-side validation for required fields, valid email format, phone format (international or simple pattern). Show helpful inline errors.
- Video embed: include an embedded YouTube video (responsive).
- Social links: show icons (non-functional links) for Facebook, Instagram,f Twitter, TikTok, etc.
- Dynamic content: load/present text and images depending on simple user choices (e.g., filter by category, or locale toggle — an example of "text and images presented according to user needs").
- Help button: small floating help icon(s) that reveal tips or a short help modal/panel.
- UP / DOWN button(s): a floating "Scroll to top" and "Scroll to bottom" control; smooth scrolling behavior.
- Responsive design: adapt layout for desktop/tablet/phone. Provide a mobile menu (hamburger) for small screens.
- Theme switch: implement a light/dark mode toggle that changes page background and text using CSS variables and persists choice in localStorage.
- Google Analytics: integrate GA4 snippet with a placeholder MEASUREMENT_ID (e.g., "G-XXXXXXX") and instructions where to replace.
- Accessibility: keyboard navigation, alt text, ARIA roles where appropriate.
- Images: use placeholder images and descriptive alt text. Provide instructions/comments how to replace with real assets (e.g., store logo, product photos).
- No server-side code required. All features should work client-side.

Code quality & structure:
- Provide a clean file structure:
  /project-root
    /assets
      /images
      /icons
      /videos
      /css
    index.html
    shop.html
    bakery.html
    general-store.html
    contact.html
    about.html (optional)
    /js
      main.js
      carousel.js
      search.js
      form-validation.js
      theme-toggle.js
    README.md
    DOCUMENTATION.pdf (or .md) — max 7 pages
- Use a single CSS file (styles.css) plus optional small modules if needed.
- Include comments and an inline TODO list for future improvements.

Documentation (DOCUMENTATION.pdf or .md — max 7 pages):
- Cover page with author's name, course and academic year (2024-2025).
- Short theme description and rationale for choosing Cuffy's of Cape Cod tourist store (one paragraph).
- List how the implemented interface follows design guidelines from course materials (map each implemented UI decision to at least these design principles: Nielsen’s heuristics, visual design principles, usability rules). For each principle, explicitly state how it was followed.
- Screenshots of each page in desktop and mobile layouts (annotate key features) and brief description of page functionality.
- Describe which elements adapt for mobile and how (e.g., nav -> hamburger, table -> stacked cards).
- List technologies used.
- If using any template or external resource, include attribution and link.
- Provide instructions to run and to replace placeholders (e.g., GA measurement id, images).
- Keep document under 7 pages and ensure correct diacritics and layout.

Acceptance criteria / checklist (to include in README):
- [ ] At least 5 pages implemented
- [ ] Fixed nav with active button highlighting
- [ ] Working client-side search on catalog page(s)
- [ ] Carousel implemented with controls & keyboard support
- [ ] At least one table of components
- [ ] Contact form with validation and helpful messages
- [ ] Responsive YouTube video embedded
- [ ] Social icons present
- [ ] Help button/modal present
- [ ] Up/Down scroll controls implemented
- [ ] Light/Dark theme toggle works and persists
- [ ] Google Analytics snippet present with placeholder id
- [ ] Documentation file included and <= 7 pages

Extra helpful tasks for Copilot:
- Generate semantic HTML scaffolding for each page with placeholder content (texts, images).
- Provide CSS variables for colors (primary, secondary, background, text) and show example color palette suited to a Cuffy's of Cape Cod / nautical / coastal brand.
- Implement basic sample products (6–12) in JSON inside a JS file and load them dynamically into the shop page. Ensure search/filter works with this dataset.
- Implement client-side form validation with friendly error messages and example regex for phone/email.
- Provide sample screenshots (explain they are placeholders) or instructions to produce them.
- Add comments in code showing where to replace Google Analytics ID and images.

Deliverables:
- A zipped project folder or repository-ready file structure with all files described.
- README.md explaining project structure and how to preview locally (open index.html).
- DOCUMENTATION.pdf or .md (max 7 pages) meeting the requirements above.

Notes:
- Keep the solution lightweight and vanilla JS friendly so it can be run by simply opening index.html.
- Use progressive enhancement: ensure basic content is visible even if JavaScript is disabled (where practical).
- Use clear commit messages and include a suggested first commit message: "Initial scaffold: pages, styles, js modules, assets, README, documentation".

Please generate the project scaffold and code files according to above requirements. Keep placeholder strings like "REPLACE_WITH_GA_MEASUREMENT_ID" and sample product data so a student can easily replace them with real values.
# ProiectPiug
