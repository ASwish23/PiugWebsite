# Cuffy's of Cape Cod - Tourist Clothing Store
## Project Documentation

**Author:** [Your Name]  
**Course:** PIUG (Proiectarea Interacțiunii cu Utilizatorul Grafic)  
**Academic Year:** 2024-2025  
**Date:** November 2024

---

## 1. Project Overview

### Theme Description

Cuffy's of Cape Cod is a comprehensive web-based tourist clothing store that also features a bakery and general store. The project simulates a real-world coastal retail establishment in Cuffy's of Cape Cod, Massachusetts, combining nautical fashion, artisan baked goods, and beach essentials under one digital roof.

**Rationale:** Cuffy's of Cape Cod was chosen as the theme to create an authentic coastal shopping experience that appeals to both tourists and locals. The nautical aesthetic, combined with the practical needs of beach-goers, provides a rich context for demonstrating modern web design principles. The multi-faceted nature of the business (clothing, bakery, general store) allows for diverse interface components and user interaction patterns.

---

## 2. Design Principles & Guidelines

This project follows established usability heuristics and design principles:

### 2.1 Nielsen's Heuristics Implementation

**1. Visibility of System Status**
- Active page highlighted in navigation with distinct background color
- Form validation provides real-time feedback with error messages
- Search results count displays number of products found
- Loading states for dynamic content
- Stock status badges (In Stock/Out of Stock) clearly visible

**2. Match Between System and Real World**
- Familiar e-commerce patterns (search, filter, sort)
- Recognizable icons (shopping cart metaphors, social media icons)
- Natural language in labels and messages
- Product categories match real-world shopping organization

**3. User Control and Freedom**
- Clear "Clear Filters" button to reset search
- Hamburger menu can be closed by clicking outside
- Help modal with escape key support
- Theme toggle allows instant reversal
- Scroll buttons for easy navigation

**4. Consistency and Standards**
- Uniform navigation across all pages
- Consistent button styles and interactions
- Standard form layout with labels above inputs
- Color scheme maintained throughout site

**5. Error Prevention**
- Form validation with helpful format examples
- Required fields clearly marked with asterisk
- Dropdown selections to prevent typos
- Phone number auto-formatting as user types

**6. Recognition Rather Than Recall**
- Fixed navigation always visible
- Breadcrumb-like page headers
- Visual product images alongside names
- Category filters with clear labels

**7. Flexibility and Efficiency of Use**
- Keyboard navigation for carousel (arrow keys)
- Search functionality for quick product finding
- Multiple filter and sort options
- Scroll-to-top/bottom shortcuts

**8. Aesthetic and Minimalist Design**
- Clean, uncluttered layouts
- Ample white space
- Focus on essential information
- Coastal color palette (blues, teals, coral)

**9. Help Users Recognize, Diagnose, and Recover from Errors**
- Specific error messages (e.g., "Email must be in format name@example.com")
- Error highlighting with red borders
- Inline error messages near relevant fields
- Clear instructions in field help text

**10. Help and Documentation**
- Floating help button on every page
- Context-specific help content per page
- Tooltips on interactive elements
- Comments in code for future developers

### 2.2 Visual Design Principles

**Contrast:** 
- High contrast text on backgrounds for readability
- Dark text on light backgrounds in light mode
- Light text on dark backgrounds in dark mode
- Color-coded status badges

**Repetition:**
- Consistent card layouts across pages
- Repeated navigation structure
- Uniform button styles
- Standard spacing units

**Alignment:**
- Grid-based layouts for visual harmony
- Center-aligned headers
- Left-aligned body text for readability
- Consistent form field alignment

**Proximity:**
- Related items grouped together
- Form fields grouped logically
- Navigation items clustered
- Footer organized into columns

**Color Theory:**
- Primary: Ocean blue (#4A90A4) - trustworthy, calming
- Secondary: Light teal (#7EBDC2) - fresh, coastal
- Accent: Soft coral (#E8B4B8) - warm, inviting
- Neutral: Sandy beige (#C8A882) - natural, grounding

**Typography:**
- Sans-serif for body text (legibility)
- Serif for headings (elegance)
- Clear hierarchy (h1 > h2 > h3)
- Adequate line spacing (1.6-1.8)

### 2.3 Accessibility Standards

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Color contrast ratios meet WCAG AA standards
- Alt text for all images
- Focus indicators on interactive elements
- Screen reader friendly markup

---

## 3. Page Structure & Functionality

### 3.1 Home Page (index.html)

**Purpose:** Welcome users and provide overview of all offerings

**Key Features:**
- Hero section with call-to-action
- Auto-playing carousel with 4 slides showcasing products
- Manual carousel controls (prev/next buttons)
- Keyboard navigation (arrow keys)
- Featured items grid with links to main sections
- Embedded YouTube video (responsive)
- Social media links in footer

**Desktop Layout:** Full-width hero, 3-column feature grid  
**Mobile Layout:** Stacked sections, single-column grid

![Home Page Desktop](screenshots/home-desktop.png)
*Figure 1: Home page desktop view showing hero, carousel, and featured items*

![Home Page Mobile](screenshots/home-mobile.png)
*Figure 2: Home page mobile view with hamburger menu*

### 3.2 Shop Page (shop.html)

**Purpose:** Browse and search clothing products

**Key Features:**
- Search bar with real-time filtering
- Category dropdown filter (Shirts, Pants, Accessories, Outerwear)
- Sort options (Name A-Z/Z-A, Price Low-High/High-Low)
- Product table with images, names, sizes, prices, stock status
- Results count display
- "No results" message when applicable

**Component Table:** Products table with 6 columns showing all product details

**Desktop Layout:** Full data table with scrollable overflow  
**Mobile Layout:** Cards with stacked information, table hidden

![Shop Page Desktop](screenshots/shop-desktop.png)
*Figure 3: Shop page with product table and filters*

![Shop Page Mobile](screenshots/shop-mobile.png)
*Figure 4: Shop page mobile view with product cards*

### 3.3 Bakery Page (bakery.html)

**Purpose:** Showcase bakery products and daily specials

**Key Features:**
- Product grid with images and descriptions
- Price display for each item
- Daily specials calendar
- Hours and custom order information
- Organized by product type

**Desktop Layout:** 3-column product grid  
**Mobile Layout:** Single-column stacked cards

### 3.4 General Store Page (general-store.html)

**Purpose:** Display general store inventory

**Key Features:**
- Comprehensive inventory table (Category, Item, Brand, Price, Stock)
- Category overview cards
- Stock status indicators
- Mobile-responsive table

**Component Table:** 5-column inventory table with 17+ items

**Desktop Layout:** Full table view  
**Mobile Layout:** Table rows transform to stacked cards with data labels

### 3.5 Contact Page (contact.html)

**Purpose:** Enable users to send inquiries

**Key Features:**
- Contact form with validation
- Required fields: Name, Email, Phone, Message
- Optional field: Subject dropdown
- Real-time validation with error messages
- Email format validation (regex)
- Phone format validation and auto-formatting
- Success message on submission
- Contact information display
- Map placeholder

**Form Validation:**
- Name: 2-50 characters required
- Email: Must match pattern name@domain.com
- Phone: Accepts (123) 456-7890 or 123-456-7890 format
- Message: 10-1000 characters required

**Desktop Layout:** Two-column (info + form)  
**Mobile Layout:** Stacked single-column

### 3.6 About Page (about.html)

**Purpose:** Tell the story and values of Cuffy's of Cape Cod

**Key Features:**
- Company history and story
- Values grid (6 core values)
- Team member profiles with photos
- Timeline of key milestones (1995-2024)
- Call-to-action buttons

**Desktop Layout:** Multi-column grids  
**Mobile Layout:** Single-column stacked content

---

## 4. Responsive Design Strategy

### Breakpoints:
- **Desktop:** > 768px - Full layouts, tables, multi-column grids
- **Tablet:** 481px - 768px - 2-column grids, condensed navigation
- **Mobile:** ≤ 480px - Single column, hamburger menu, cards instead of tables

### Mobile Adaptations:

1. **Navigation:**
   - Hamburger menu icon appears
   - Menu slides in from left
   - Overlay closes menu when clicking outside

2. **Tables:**
   - Products table → Product cards
   - Inventory table → Stacked rows with data labels
   - Each cell shows label via CSS ::before

3. **Forms:**
   - Stack labels and inputs vertically
   - Full-width buttons
   - Touch-friendly spacing

4. **Images:**
   - Responsive images using max-width: 100%
   - Maintained aspect ratios
   - Lazy loading for performance

5. **Typography:**
   - Reduced heading sizes
   - Adjusted line heights
   - Minimum 16px for body text

---

## 5. Interactive Features

### 5.1 Theme Toggle (Light/Dark Mode)
- **Technology:** CSS Custom Properties + JavaScript
- **Storage:** localStorage for persistence
- **Transition:** Smooth 0.3s fade
- **Accessibility:** ARIA labels update based on state

### 5.2 Image Carousel
- **Auto-play:** 5-second intervals
- **Pause:** On hover or when tab inactive
- **Controls:** Previous/Next buttons, indicator dots
- **Keyboard:** Left/Right arrow keys
- **Accessibility:** ARIA roles and labels

### 5.3 Search & Filter
- **Search:** Real-time filtering with debouncing (300ms)
- **Category Filter:** Dropdown with instant results
- **Sort:** By name or price, ascending/descending
- **Results Count:** Dynamic update
- **Performance:** Debounced search prevents excessive filtering

### 5.4 Form Validation
- **Client-side:** Immediate feedback
- **Patterns:** Regex for email and phone
- **Messages:** Specific, helpful errors
- **Visual Feedback:** Red borders, error text
- **Auto-format:** Phone number formatting

### 5.5 Scroll Controls
- **Scroll to Top:** Appears after 300px scroll
- **Scroll to Bottom:** Hides near page end
- **Smooth Scroll:** CSS scroll-behavior
- **Accessibility:** ARIA labels, keyboard accessible

### 5.6 Help System
- **Floating Button:** Fixed position, always accessible
- **Modal:** Overlay with page-specific tips
- **Close Methods:** X button, Escape key, click outside
- **Focus Management:** Traps focus, returns on close

---

## 6. Technologies Used

### Frontend Technologies:
- **HTML5:** Semantic elements, ARIA attributes
- **CSS3:** Custom properties, Flexbox, Grid, animations
- **JavaScript (ES6+):** Vanilla JS, modules, arrow functions

### Libraries & Tools:
- **None (Intentional):** Project uses only vanilla technologies
- **Placeholder Images:** via.placeholder.com (REPLACE with real images)
- **SVG Icons:** Inline SVG for social media icons

### Browser Support:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## 7. Setup & Installation

### Requirements:
- Modern web browser
- No server required (static HTML)
- No build process needed

### Instructions:

1. **Download/Clone the project:**
   ```
   Unzip Proiect_PIUG.zip or clone from repository
   ```

2. **Open in browser:**
   ```
   Double-click index.html
   OR
   Right-click → Open With → [Your Browser]
   ```

3. **Replace placeholders:**
   - **Google Analytics ID:** Search for `G-XXXXXXX` in HTML files and replace with your measurement ID
   - **Images:** Replace placeholder images in `assets/images/` folder
   - **Logo:** Add logo image as `assets/images/logo-placeholder.png`
   - **Product Data:** Edit `js/products.js` with real product information
   - **YouTube Video:** Replace video ID in `index.html` iframe src

4. **Optional - Local Server:**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```
   Then open `http://localhost:8000`

---

## 8. File Structure

```
Proiect_PIUG/
├── index.html              # Home page
├── shop.html               # Clothing catalog
├── bakery.html             # Bakery products
├── general-store.html      # General store inventory
├── contact.html            # Contact form
├── about.html              # About page
├── README.md               # Setup instructions
├── DOCUMENTATION.md        # This file
├── assets/
│   ├── css/
│   │   └── styles.css      # Main stylesheet
│   ├── images/             # Product images (placeholder)
│   ├── icons/              # Icon assets
│   └── videos/             # Video assets
└── js/
    ├── main.js             # Core functionality
    ├── carousel.js         # Carousel component
    ├── search.js           # Search & filter
    ├── form-validation.js  # Contact form validation
    ├── theme-toggle.js     # Dark mode toggle
    └── products.js         # Product data
```

---

## 9. Future Enhancements (TODO)

- [ ] Add shopping cart functionality
- [ ] Implement product detail pages
- [ ] Add user authentication
- [ ] Connect to backend API
- [ ] Add payment integration
- [ ] Implement reviews/ratings
- [ ] Add product image galleries
- [ ] Create admin panel
- [ ] Add multilingual support
- [ ] Implement live chat
- [ ] Add analytics dashboard
- [ ] Create mobile app version

---

## 10. Credits & Resources

### Design Inspiration:
- Nielsen Norman Group usability heuristics
- Material Design guidelines
- WCAG 2.1 accessibility standards

### Placeholder Content:
- Images: via.placeholder.com
- Icons: Inline SVG
- Fonts: System fonts

### Educational Purpose:
This project is created for educational purposes as part of the PIUG course (2024-2025). It demonstrates frontend web development skills, UI/UX design principles, and accessibility best practices.

---

## 11. Screenshots

**Note:** The following section would include actual screenshots. Since this is a code-only delivery, you should capture screenshots after opening the project in a browser.

### Recommended Screenshots:
1. Home page - Desktop view
2. Home page - Mobile view with hamburger menu open
3. Shop page - Desktop with table
4. Shop page - Mobile with product cards
5. Contact page - Desktop showing form
6. Contact page - Mobile showing validation errors
7. Dark mode comparison
8. Carousel in action
9. Help modal open
10. Responsive table transformation

---

**End of Documentation**

Total Pages: 7 (when printed/exported to PDF with recommended formatting)
