# 📧 EmailJS & 📊 Google Analytics Setup Guide

This guide will help you set up **EmailJS** (to receive contact form submissions) and **Google Analytics 4** (to track website visitors and behavior).

---

## 🎯 Part 1: EmailJS Setup (Contact Form)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (FREE - 300 emails/month)
3. Create account with your email

### Step 2: Add Email Service
1. In EmailJS dashboard, go to **"Email Services"**
2. Click **"Add New Service"**
3. Choose your email provider:
   - **Gmail** (recommended for beginners)
   - Outlook
   - Yahoo
   - Or any other SMTP service
4. Click **"Connect Account"** and follow the authorization steps
5. **Copy the Service ID** (looks like: `service_abc123`)
service_6n81qhh
### Step 3: Create Email Template
1. Go to **"Email Templates"**
2. Click **"Create New Template"**
3. Set up the template with these variables:
   ```
   Subject: New Contact Form Submission from {{name}}
   
   From: {{name}}
   Email: {{email}}
   Phone: {{phone}}
   Subject: {{subject}}
   
   Message:
   {{message}}
   
   ---
   Sent from Cuffy's Contact Form
   Time: {{timestamp}}
   ```
4. **Copy the Template ID** (looks like: `template_xyz789`)

### Step 4: Get Public Key
1. Go to **"Account"** → **"General"**
2. Find **"Public Key"** section
3. **Copy your Public Key** (looks like: `abc123XYZ_def456`)

### Step 5: Update Your Code

#### In `contact.html` (line ~30):
Replace:
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
```
With:
```javascript
emailjs.init("abc123XYZ_def456");  // Your actual Public Key
```

#### In `js/form-validation.js` (line ~146):
Replace:
```javascript
const result = await emailjs.sendForm(
    'YOUR_SERVICE_ID',      // Your EmailJS Service ID
    'YOUR_TEMPLATE_ID',     // Your EmailJS Template ID
    '#contact-form'
);
```
With:
```javascript
const result = await emailjs.sendForm(
    'service_abc123',      // Your actual Service ID
    'template_xyz789',     // Your actual Template ID
    '#contact-form'
);
```

### Step 6: Test the Form
1. Open `contact.html` in your browser
2. Fill out the contact form
3. Click "Send Message"
4. Check your email inbox! 📧

---

## 📊 Part 2: Google Analytics 4 Setup

### Step 1: Create Google Analytics Account
1. Go to [https://analytics.google.com/](https://analytics.google.com/)
2. Click **"Start measuring"**
3. Enter Account Name: `Cuffy's of Cape Cod`
4. Click **"Next"**

### Step 2: Create Property
1. Property Name: `Cuffy's Website`
2. Time Zone: Select your timezone (e.g., `United States - Eastern Time`)
3. Currency: `United States Dollar`
4. Click **"Next"**

### Step 3: Set Up Data Stream
1. Select **"Web"**
2. Website URL: Your website URL (e.g., `https://yourusername.github.io/Proiect_PIUG/`)
3. Stream Name: `Cuffy's Main Website`
4. Click **"Create stream"**

### Step 4: Get Measurement ID
1. You'll see a **Measurement ID** (format: `G-XXXXXXXXXX`)
2. **Copy this ID** (example: `G-ABC123XYZ9`)

### Step 5: Update All HTML Files
Replace `G-XXXXXXX` with your actual Measurement ID in these files:
- `index.html` (2 places - line ~16 and ~23)
- `shop.html` (2 places)
- `bakery.html` (2 places)
- `general-store.html` (2 places)
- `about.html` (2 places)
- `contact.html` (2 places)

**Find:**
```javascript
gtag('config', 'G-XXXXXXX', {
```

**Replace with:**
```javascript
gtag('config', 'G-ABC123XYZ9', {  // Your actual Measurement ID
```

**Also replace in:**
```javascript
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
```

**With:**
```javascript
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ABC123XYZ9"></script>
```

### Step 6: Enable Enhanced Measurement
1. In Google Analytics, go to **Admin** (bottom left)
2. Under **Data Streams**, click your web stream
3. Scroll down to **Enhanced measurement**
4. Toggle ON (if not already enabled)
5. This tracks:
   - Page views ✓
   - Scrolls ✓
   - Outbound clicks ✓
   - Site search ✓
   - Video engagement ✓
   - File downloads ✓

### Step 7: Test Google Analytics
1. Open your website in a browser
2. In Google Analytics, go to **Reports** → **Realtime**
3. Navigate between pages on your site
4. You should see yourself as an active user! 👤

---

## 🎯 What Google Analytics Will Track

### Automatic Tracking (Built-in):
✅ **Page Views** - Every page visit
✅ **User Location** - City, country (anonymized)
✅ **Device Type** - Desktop, mobile, tablet
✅ **Browser** - Chrome, Safari, Firefox, etc.
✅ **Traffic Source** - Where visitors come from (Google, direct, social media)
✅ **Session Duration** - How long people stay on site
✅ **Bounce Rate** - Single page visits

### Custom Events (Already Implemented):
✅ **Scroll Depth** - How far users scroll (25%, 50%, 75%, 100%)
✅ **Outbound Links** - Clicks to external websites
✅ **Phone Clicks** - When users click phone number
✅ **Email Clicks** - When users click email address
✅ **Form Submissions** - Contact form interactions:
   - Form start
   - Validation errors
   - Successful submissions
   - Form conversions

### Video Tracking:
✅ **YouTube Video** (on homepage):
   - Video starts
   - Video progress (25%, 50%, 75%, 100%)
   - Video completions

---

## 📱 Viewing Your Analytics

### Real-Time Reports:
- **Reports** → **Realtime** - See current visitors live

### User Behavior:
- **Reports** → **Engagement** → **Pages and screens** - Most visited pages
- **Reports** → **Engagement** → **Events** - All tracked events
- **Reports** → **Engagement** → **Conversions** - Form submissions

### Audience:
- **Reports** → **User attributes** → **Demographics** - Age, gender, interests
- **Reports** → **Tech** → **Tech details** - Devices, browsers, OS
- **Reports** → **User attributes** → **Overview** - Locations

### Traffic Sources:
- **Reports** → **Acquisition** → **Traffic acquisition** - Where visitors come from

---

## 🔍 Useful Reports to Monitor

### 1. Most Popular Pages
**Reports** → **Engagement** → **Pages and screens**
- Shows which pages get the most visits
- Average time on each page

### 2. User Demographics
**Reports** → **User attributes** → **Demographic details**
- Age ranges of visitors
- Gender distribution
- Interests

### 3. Traffic Sources
**Reports** → **Acquisition** → **User acquisition**
- Organic Search (Google, Bing)
- Direct (typed URL)
- Referral (other websites)
- Social (Facebook, Instagram)

### 4. Device Breakdown
**Reports** → **Tech** → **Overview**
- Desktop vs Mobile vs Tablet
- Most common screen sizes
- Browsers used

### 5. Form Performance
**Reports** → **Engagement** → **Events**
- Filter by: `form_submit`, `form_error`, `form_start`
- See conversion rates

---

## 🚨 Troubleshooting

### EmailJS Not Working?
1. Check browser console (F12) for errors
2. Verify Public Key, Service ID, and Template ID are correct
3. Make sure EmailJS service is connected to your email
4. Check EmailJS dashboard for quota (300 emails/month on free plan)

### Google Analytics Not Showing Data?
1. Wait 24-48 hours for data to appear in standard reports
2. Use **Realtime** reports for immediate verification
3. Check that Measurement ID is correct in ALL HTML files
4. Disable ad blockers when testing
5. Make sure you replaced `G-XXXXXXX` in BOTH places (script src AND gtag config)

### Form Shows Success But No Email?
1. Check EmailJS dashboard → **Email Log** for delivery status
2. Check your spam/junk folder
3. Verify email service is properly connected in EmailJS

---

## 📝 Quick Reference

### Replace These in Your Code:

| Location | Replace | With |
|----------|---------|------|
| `contact.html` line ~30 | `YOUR_PUBLIC_KEY` | Your EmailJS Public Key |
| `js/form-validation.js` line ~146 | `YOUR_SERVICE_ID` | Your EmailJS Service ID |
| `js/form-validation.js` line ~147 | `YOUR_TEMPLATE_ID` | Your EmailJS Template ID |
| ALL `.html` files (6 total) | `G-XXXXXXX` (appears 2x per file) | Your GA4 Measurement ID |
| `contact.html` line ~186 | `G-XXXXXXX/CONVERSION_ID` | Your conversion ID (optional) |

---

## ✅ Checklist

### EmailJS Setup:
- [ ] Created EmailJS account
- [ ] Connected email service (Gmail, etc.)
- [ ] Created email template
- [ ] Copied Public Key
- [ ] Copied Service ID
- [ ] Copied Template ID
- [ ] Updated `contact.html` with Public Key
- [ ] Updated `js/form-validation.js` with Service ID and Template ID
- [ ] Tested contact form
- [ ] Received test email

### Google Analytics Setup:
- [ ] Created Google Analytics account
- [ ] Created GA4 property
- [ ] Created web data stream
- [ ] Copied Measurement ID (G-XXXXXXXXXX)
- [ ] Updated ALL 6 HTML files (12 replacements total)
- [ ] Enabled Enhanced Measurement
- [ ] Tested in Realtime reports
- [ ] Seeing visitors in dashboard

---

## 🎉 Done!

Once you complete both setups:
1. **Contact form** will send emails directly to your inbox via EmailJS
2. **Google Analytics** will track all visitor behavior, traffic sources, and conversions
3. You can monitor your website performance in real-time!

**Need help?** Check the console (F12) for error messages or review this guide.

---

**Educational Project - PIUG 2024-2025**
