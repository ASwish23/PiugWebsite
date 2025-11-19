# Cuffy's of Cape Cod - Tourist Clothing Store

**Educational Project for PIUG 2024-2025**

A complete frontend web application for a tourist clothing store featuring a bakery and general store. Built with vanilla HTML5, CSS3, and JavaScript.

---

## 🌊 Project Overview

Cuffy's of Cape Cod is a multi-purpose retail website showcasing:
- **Clothing Store** - Nautical and coastal fashion
- **Bakery** - Fresh baked goods and artisan breads  
- **General Store** - Beach essentials and local products

This project demonstrates modern web development practices, responsive design, accessibility standards, and user experience principles.

---

## 📋 Acceptance Criteria Checklist

- [x] At least 5 pages implemented (6 total: Home, Shop, Bakery, General Store, Contact, About)
- [x] Fixed nav with active button highlighting
- [x] Working client-side search on catalog page(s)
- [x] Carousel implemented with controls & keyboard support
- [x] At least one table of components (Shop & General Store pages)
- [x] Contact form with validation and helpful messages
- [x] Responsive YouTube video embedded
- [x] Social icons present (Facebook, Instagram, Twitter, TikTok)
- [x] Help button/modal present on all pages
- [x] Up/Down scroll controls implemented
- [x] Light/Dark theme toggle works and persists
- [x] Google Analytics snippet present with placeholder id
- [x] Documentation file included (DOCUMENTATION.md, 7 pages)

---

## 🚀 Quick Start

### Option 1: Direct Browser Open
1. Download/extract the project files
2. Double-click `index.html` to open in your default browser
3. Navigate through the site using the top navigation menu

### Option 2: Local Development Server (Recommended)

**Using Python:**
```bash
cd Proiect_PIUG
python -m http.server 8000
```
Then open http://localhost:8000 in your browser

**Using Node.js:**
```bash
cd Proiect_PIUG
npx http-server
```
Then open http://localhost:8080 in your browser

---

## 📁 Project Structure

```
Proiect_PIUG/
├── index.html                 # Home page with carousel
├── shop.html                  # Clothing catalog with search/filter
├── bakery.html                # Bakery products showcase
├── general-store.html         # General store inventory table
├── contact.html               # Contact form with validation
├── about.html                 # About page with timeline
├── README.md                  # This file
├── DOCUMENTATION.md           # Full documentation (7 pages)
├── assets/
│   ├── css/
│   │   └── styles.css         # Main stylesheet (all styles)
│   ├── images/                # Product images (REPLACE placeholders)
│   ├── icons/                 # Icon assets
│   └── videos/                # Video assets
└── js/
    ├── main.js                # Navigation, scroll, help modal
    ├── carousel.js            # Image carousel functionality
    ├── search.js              # Search & filter products
    ├── form-validation.js     # Contact form validation
    ├── theme-toggle.js        # Light/Dark mode toggle
    └── products.js            # Product data (JSON)
```

---

## ✨ Features

### Navigation
- **Fixed Header** - Stays at top while scrolling
- **Active Page Highlighting** - Current page shown in navigation
- **Mobile Hamburger Menu** - Responsive navigation for small screens
- **Smooth Scrolling** - For better user experience

### Home Page
- **Hero Section** - Welcome banner with call-to-action
- **Auto-playing Carousel** - 4 slides with manual controls
- **Keyboard Support** - Arrow keys to navigate slides
- **Featured Items** - Links to main sections
- **Responsive Video** - Embedded YouTube video

### Shop Page
- **Real-time Search** - Filter products as you type
- **Category Filter** - Filter by Shirts, Pants, Accessories, Outerwear
- **Sort Options** - By name or price, ascending/descending
- **Product Table** - Desktop view with all product details
- **Product Cards** - Mobile view with stacked information
- **Results Count** - Shows number of products found

### Bakery Page
- **Product Grid** - 9+ bakery items with images
- **Daily Specials** - Different items for each day of the week
- **Hours & Info** - Business hours and custom order information

### General Store Page
- **Inventory Table** - Comprehensive product listing
- **Stock Status** - Visual indicators for availability
- **Category Cards** - Overview of product categories
- **Responsive Table** - Transforms to cards on mobile

### Contact Page
- **Validated Form** - Client-side validation with helpful errors
- **Required Fields** - Name, Email, Phone, Message
- **Format Validation** - Email and phone number patterns
- **Auto-formatting** - Phone numbers formatted as you type
- **Success Message** - Confirmation after submission

### About Page
- **Company Story** - History and values
- **Team Profiles** - Meet the team with photos
- **Timeline** - Key milestones from 1995-2024
- **Values Grid** - Core company values

### Universal Features
- **Light/Dark Theme** - Toggle with persistence in localStorage
- **Help Button** - Floating help icon with page-specific tips
- **Scroll Buttons** - Quick navigation to top/bottom
- **Responsive Design** - Adapts to desktop, tablet, mobile
- **Accessibility** - ARIA labels, keyboard navigation, semantic HTML
- **Google Analytics** - GA4 snippet with placeholder ID

---

## 🎨 Design & Accessibility

### Color Palette (Coastal Theme)
- **Primary:** #4A90A4 (Ocean Blue)
- **Secondary:** #7EBDC2 (Light Teal)
- **Accent:** #E8B4B8 (Soft Coral)
- **Dark Accent:** #2C5F6F (Deep Ocean)
- **Sand:** #C8A882 (Sandy Beige)

### Design Principles Applied
- Nielsen's 10 Usability Heuristics
- Visual design principles (Contrast, Repetition, Alignment, Proximity)
- WCAG 2.1 Level AA accessibility standards
- Mobile-first responsive design
- Progressive enhancement

### Accessibility Features
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Color contrast ratios meet standards
- Alt text for all images
- Focus indicators on interactive elements
- Screen reader friendly

---

## 🔧 Customization Guide

### Replace Placeholder Images
1. Add your logo to: `assets/images/logo-placeholder.png`
2. Replace product images in the HTML files (search for `via.placeholder.com`)
3. Update carousel images in `index.html`
4. Add team photos in `about.html`

### Update Google Analytics
1. Open each HTML file
2. Find: `G-XXXXXXX` (appears twice in each file)
3. Replace with your actual GA4 Measurement ID
4. Format: `G-XXXXXXXXXX`

### Modify Product Data
1. Open `js/products.js`
2. Edit the `products` array
3. Add/remove/modify product objects
4. Each product needs: `id, name, category, sizes, price, image, inStock, description`

### Change Color Scheme
1. Open `assets/css/styles.css`
2. Find the `:root` section (top of file)
3. Modify CSS custom properties:
   - `--primary-color`
   - `--secondary-color`
   - `--accent-color`
   - etc.

### Update Contact Information
1. Search for `123 Ocean Drive` in HTML files
2. Replace with your actual address
3. Update phone: `(508) 555-0123`
4. Update email: `info@capecod.com`

---

## 🌐 Browser Support

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📖 Technologies Used

- **HTML5** - Semantic markup, ARIA attributes
- **CSS3** - Custom properties, Flexbox, Grid, animations, responsive design
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **localStorage** - For theme persistence
- **SVG** - For scalable icons

**No external libraries or frameworks used** - fully vanilla implementation.

---

## 📚 Documentation

For complete documentation including:
- Design principles and rationale
- Page-by-page functionality breakdown
- Responsive design strategy
- Screenshots (instructions provided)
- Setup and deployment guide

**See: [DOCUMENTATION.md](DOCUMENTATION.md)**

---

## 🎯 Learning Outcomes

This project demonstrates:
- Modern HTML5 semantic markup
- CSS3 advanced layout techniques (Flexbox, Grid)
- Responsive design implementation
- JavaScript DOM manipulation
- Client-side form validation
- Accessibility best practices
- User experience design
- Code organization and documentation

---

## 🐛 Known Issues / Future Improvements

### TODO:
- [ ] Add shopping cart functionality
- [ ] Implement user authentication
- [ ] Connect to backend API
- [ ] Add payment integration
- [ ] Product detail pages
- [ ] Customer reviews
- [ ] Newsletter signup
- [ ] Product image galleries
- [ ] Advanced filtering (price range, etc.)
- [ ] Wishlist feature

---

## 📝 License

This project is created for educational purposes as part of the PIUG course (2024-2025).

---

## 👤 Author

**[Your Name]**  
PIUG 2024-2025  
[Your Email]

---

## 🙏 Acknowledgments

- Nielsen Norman Group for usability heuristics
- WCAG for accessibility guidelines
- Cuffy's of Cape Cod, Massachusetts for inspiration
- PIUG course instructors and materials

---

**First Commit Message:**
```
Initial scaffold: pages, styles, js modules, assets, README, documentation
```

---

**For questions or issues, refer to DOCUMENTATION.md or contact the author.**
