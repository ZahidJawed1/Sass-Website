# Premium SaaS Marketing Website

A premium SaaS marketing website built with pure HTML, CSS, and JavaScript featuring a dark luxury theme.

## Features

- 🎨 Dark luxury theme with electric blue and soft gold accents
- 📱 Fully responsive design
- ⚡ Smooth animations and hover effects
- 🎯 Modern gradients and glow effects
- 🧩 Clean, production-ready code
- 📄 Four main pages: Home, Features, Pricing, Contact

## File Structure

```
├── index.html          # Home page
├── features.html       # Features page
├── pricing.html        # Pricing page
├── contact.html        # Contact page
├── css/
│   └── style.css      # All styles
├── js/
│   └── main.js        # Interactive features
└── README.md          # This file
```

## How to View the Website

### Option 1: Open Directly in Browser
Simply double-click on `index.html` to open it in your default web browser.

### Option 2: Use a Local Server (Recommended)
For the best experience, use a local server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000`

**Using Node.js (http-server):**
```bash
npx http-server
```

**Using VS Code:**
Install the "Live Server" extension and click "Go Live" in the bottom right corner.

## Pages

- **Home** (`index.html`) - Hero section, social proof, feature highlights
- **Features** (`features.html`) - Comprehensive feature grid with benefits
- **Pricing** (`pricing.html`) - Three pricing tiers with highlighted Pro plan
- **Contact** (`contact.html`) - Clean contact form with validation

## Design System

- **Background**: Dark black (#0a0a0a) and charcoal (#1a1a1a)
- **Accent Colors**: Electric blue (#00D9FF) and soft gold (#FFD700)
- **Typography**: System fonts with smooth antialiasing
- **Animations**: Fade-in, slide-up, and glow effects

## Features Included

- Responsive navigation with mobile menu
- Smooth scroll animations
- Interactive contact form
- Hover effects on cards and buttons
- Professional layout similar to top SaaS companies
- Clean spacing and typography

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Customization

All colors are defined as CSS variables in `css/style.css`:
- `--electric-blue`: #00D9FF
- `--soft-gold`: #FFD700
- `--charcoal`: #1a1a1a
- `--dark-black`: #0a0a0a

Simply modify these variables to change the color scheme.
