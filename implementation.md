# YourFitBowl — Full-Stack Website Implementation Plan

## Brand Profile (from Instagram Research)

| Detail | Value |
|---|---|
| **Brand** | YourFitBowl.co |
| **Tagline** | High Protein Bowls 🥗 — Clean • Affordable • Daily Meals |
| **Location** | Hadapsar, Pune |
| **Founders** | Two consistent gym-goers solving the "fast + protein-rich" gap |
| **Current Ordering** | WhatsApp only (+91 8459197091 / +91 8956692566) |
| **Instagram** | @yourfitbowl.co — 202 followers, 26 posts |
| **Target Audience** | Busy professionals, gym-goers, health-conscious individuals in Pune |

---

## User Review Required

> [!IMPORTANT]
> **Technology Choice**: This plan proposes a **Next.js** full-stack application. Next.js gives you server-side rendering (great for SEO), API routes (acts as your backend), and a premium modern feel — all in one codebase. If you prefer a simpler HTML/CSS/JS site without a framework, please let me know.

> [!IMPORTANT]
> **Ordering Flow**: Since you currently use WhatsApp for orders, this plan includes **two ordering approaches**:
> 1. **Phase 1 (MVP)**: "Order on WhatsApp" buttons that redirect to WhatsApp with pre-filled messages — preserving your current workflow.
> 2. **Phase 2 (Future)**: Full online cart + checkout with Razorpay payment integration.
> 
> Should I build Phase 1 only, or plan for the full e-commerce flow from the start?

> [!WARNING]
> **Backend Database & Auth**: For the admin panel and menu management, this plan uses **MongoDB Atlas** (free tier) with **NextAuth.js** for admin authentication. You'll need to create a free MongoDB Atlas account. If you prefer a different database or want to skip the backend entirely for now, let me know.

---

## Open Questions

> [!IMPORTANT]
> 1. **Domain**: Do you already have a domain (e.g., `yourfitbowl.co`)? This affects deployment setup.
> 2. **Menu Items**: Can you share your current menu with prices, macro info (protein/calories), and categories? I'll hardcode them for Phase 1 or build a CMS for dynamic updates.
> 3. **Delivery Zones**: What areas in Pune do you deliver to? Any delivery fee structure?
> 4. **Subscription Plans**: Do you offer weekly/monthly meal plans, or is it order-by-order only?
> 5. **Brand Assets**: Do you have a logo file (PNG/SVG), brand colors, or specific fonts you use on Instagram? I noticed a fitness/clean aesthetic — I'll design around that.
> 6. **Hosting Preference**: Vercel (free for Next.js, recommended) or any other preference?

---

## Proposed Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend (Next.js App Router)"]
        A["Landing Page"] --> B["Menu Page"]
        A --> C["About Us"]
        A --> D["Contact"]
        B --> E["Bowl Detail Modal"]
        B --> F["WhatsApp Order CTA"]
    end
    
    subgraph Backend["Backend (Next.js API Routes)"]
        G["GET /api/menu"] --> H["MongoDB Atlas"]
        I["POST /api/contact"] --> J["Email Service"]
        K["Admin Auth"] --> L["Admin Dashboard"]
        L --> M["CRUD Menu Items"]
    end
    
    subgraph Services["External Services"]
        N["WhatsApp Business API"]
        O["Razorpay (Phase 2)"]
        P["Cloudinary (Image CDN)"]
        Q["Google Analytics"]
    end
    
    Frontend --> Backend
    Backend --> Services
```

---

## Proposed Changes

### Phase 1 — MVP Website (What we build now)

---

#### 1. Project Setup & Configuration

##### [NEW] Package & project initialization
- Initialize Next.js 14+ app with App Router in the workspace
- Configure ESLint, PostCSS
- Set up folder structure:

```
yourfitbowl/
├── app/
│   ├── layout.js          # Root layout with fonts, metadata
│   ├── page.js            # Landing/Home page
│   ├── menu/
│   │   └── page.js        # Full menu page
│   ├── about/
│   │   └── page.js        # Founders' story
│   ├── contact/
│   │   └── page.js        # Contact form + map
│   ├── admin/
│   │   ├── layout.js      # Admin layout with auth guard
│   │   └── page.js        # Admin dashboard
│   └── api/
│       ├── menu/
│       │   └── route.js   # Menu CRUD API
│       └── contact/
│           └── route.js   # Contact form handler
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── MenuCard.jsx
│   ├── MacroTag.jsx
│   ├── TestimonialCarousel.jsx
│   ├── Footer.jsx
│   ├── WhatsAppButton.jsx
│   └── ...
├── lib/
│   ├── mongodb.js         # DB connection
│   └── constants.js       # Menu data (hardcoded fallback)
├── public/
│   └── images/            # Generated food images, logo
└── styles/
    └── globals.css         # Design system + all styles
```

---

#### 2. Design System & Styling

##### [NEW] `styles/globals.css`
- **Color Palette** (fitness/clean aesthetic inspired by the Instagram brand):
  - Primary: Deep emerald green `#1B4332` (health, freshness)
  - Accent: Vibrant lime `#95D5B2` (energy, vitality)
  - Warm accent: Golden saffron `#F4A261` (food warmth, appetite)
  - Background: Off-white `#FAFFF7` with dark mode support `#0D1B0F`
  - Text: Near-black `#1A1A2E`
- **Typography**: Google Fonts — `Outfit` (headings) + `Inter` (body)
- **Design Language**:
  - Glassmorphism cards for menu items
  - Smooth gradient overlays on hero sections
  - Micro-animations on hover (scale, glow effects)
  - Floating WhatsApp CTA button (sticky bottom-right)
  - CSS custom properties for all tokens

---

#### 3. Frontend Pages

##### [NEW] `app/page.js` — Landing / Home Page
Sections (in order):
1. **Hero Section**: Full-viewport with food imagery background, tagline "Fuel Your Grind. 🥗", animated protein counter, and dual CTAs: "Explore Menu" + "Order on WhatsApp"
2. **USP Strip**: Three animated cards — "40g+ Protein" | "₹149 onwards" | "Daily Fresh"
3. **Featured Bowls**: Top 3-4 bowls with glassmorphism cards, macro badges (protein/cal), and "Order Now" button
4. **How It Works**: 3-step visual flow — "Pick Your Bowl → We Prep Fresh → Delivered to You"
5. **Founders' Story**: Brief section with photos + tagline "Built by gym bros, for gym bros" — links to About page
6. **Testimonials**: Scrolling customer review cards
7. **Instagram Feed Embed**: Live feed from @yourfitbowl.co
8. **CTA Banner**: "Ready to eat clean? Order your first bowl today" + WhatsApp link

##### [NEW] `app/menu/page.js` — Full Menu Page
- Category-based filter tabs: All | Chicken Bowls | Veg Bowls | Egg Bowls | Add-ons
- Each bowl card shows: Image, name, price, protein/cal/carb macro badges, brief description
- Click opens a detail modal with full nutrition info
- "Order on WhatsApp" button per item (pre-fills WhatsApp message with bowl name)
- Search/filter by dietary preference

##### [NEW] `app/about/page.js` — About / Our Story
- Founders' journey — from gym frustration to building YourFitBowl
- Mission statement: "Making protein-rich meals accessible, affordable, and daily"
- Behind-the-scenes kitchen prep imagery
- Values: Fresh ingredients, no preservatives, macro-balanced

##### [NEW] `app/contact/page.js` — Contact Page
- Contact form (name, email, message) → sends to your email
- Embedded Google Maps for Hadapsar, Pune location
- WhatsApp direct link
- Phone numbers
- Instagram link
- Operating hours

---

#### 4. Key Components

##### [NEW] `components/Navbar.jsx`
- Sticky top navbar with glassmorphism effect on scroll
- Logo + nav links: Home, Menu, About, Contact
- Mobile hamburger menu with smooth slide-in animation
- "Order Now" CTA button (links to WhatsApp)

##### [NEW] `components/Hero.jsx`
- Full-viewport section with parallax food background
- Animated text reveal on load
- Floating protein/calorie counters animating upward
- Gradient overlay for text readability

##### [NEW] `components/MenuCard.jsx`
- Glassmorphism card with hover scale + glow
- Food image with lazy loading
- Macro badges (protein in green, calories in orange, carbs in blue)
- Price tag with "₹" formatting
- WhatsApp order button

##### [NEW] `components/WhatsAppButton.jsx`
- Floating sticky button (bottom-right corner)
- WhatsApp green with pulse animation
- Opens `https://wa.me/918459197091?text=Hi! I'd like to order from YourFitBowl`
- Appears on all pages

##### [NEW] `components/Footer.jsx`
- Brand info, quick links, social links (Instagram, WhatsApp)
- Delivery area info
- Copyright

---

#### 5. Backend (API Routes)

##### [NEW] `app/api/menu/route.js`
- `GET`: Fetch all menu items (from MongoDB or hardcoded fallback)
- `POST`: Add new menu item (admin only)
- `PUT`: Update menu item (admin only)
- `DELETE`: Remove menu item (admin only)

##### [NEW] `app/api/contact/route.js`
- `POST`: Receive contact form submissions
- Validates input, stores in DB, optionally sends email notification

##### [NEW] `lib/mongodb.js`
- MongoDB Atlas connection utility with connection pooling
- Uses `MONGODB_URI` environment variable

##### [NEW] `lib/constants.js`
- Hardcoded menu data as fallback (in case DB is not configured)
- Site-wide constants (contact numbers, social links, delivery areas)

---

#### 6. Admin Dashboard (Simple)

##### [NEW] `app/admin/page.js`
- Password-protected (simple env-based auth for MVP)
- CRUD interface for menu items: Add, Edit, Delete bowls
- Upload images for each bowl
- Toggle item availability (in stock / out of stock)

---

### Phase 2 — Future Enhancements (Not built now, planned for later)

| Feature | Description |
|---|---|
| **Online Cart & Checkout** | Add-to-cart flow with Razorpay payment gateway |
| **User Accounts** | Sign up, order history, saved addresses |
| **Subscription Plans** | Weekly/monthly meal plans with auto-renewal |
| **Order Tracking** | Real-time order status updates |
| **Push Notifications** | Order confirmations, delivery alerts |
| **Loyalty Program** | Points system for repeat customers |
| **Blog/Nutrition Tips** | SEO-driven content for organic traffic |
| **PWA Support** | Installable app experience on mobile |

---

## Tech Stack Summary

| Layer | Technology | Why |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | SSR for SEO, API routes for backend, fast DX |
| **Styling** | Vanilla CSS (Custom Properties) | Maximum control, no dependencies, premium design |
| **Database** | MongoDB Atlas (free tier) | Flexible schema for menu items, easy to scale |
| **Images** | Generated + Cloudinary CDN | Fast delivery, responsive image optimization |
| **Fonts** | Google Fonts (Outfit + Inter) | Modern, clean typography |
| **WhatsApp** | wa.me deep links | No API cost, works with your existing workflow |
| **Hosting** | Vercel (free tier) | Native Next.js support, auto-deploy from Git |
| **Analytics** | Google Analytics 4 | Track visitors, conversions, popular items |

---

## Execution Roadmap

### Step 1: Project Initialization (15 min)
- Create Next.js app, install dependencies, configure project structure

### Step 2: Design System (30 min)
- Build `globals.css` with color tokens, typography, animations, responsive utilities

### Step 3: Layout & Navigation (20 min)
- Root layout with fonts, metadata, Navbar, Footer, WhatsApp floating button

### Step 4: Landing Page (45 min)
- Hero, USP strip, featured bowls, how-it-works, founders teaser, testimonials, CTA

### Step 5: Menu Page (30 min)
- Category filters, menu cards with macros, bowl detail modal, WhatsApp ordering

### Step 6: About & Contact Pages (25 min)
- Founders' story, contact form, map embed, social links

### Step 7: Backend API (20 min)
- MongoDB connection, menu CRUD routes, contact form handler

### Step 8: Admin Dashboard (25 min)
- Auth guard, menu management UI

### Step 9: Image Generation & Polish (20 min)
- Generate food bowl images, fine-tune animations, responsive testing

### Step 10: Deployment Setup (10 min)
- Environment variables, Vercel deployment config, domain setup

---

## Verification Plan

### Automated Tests
- Run `npm run build` to verify zero build errors
- Run `npm run lint` for code quality checks
- Test all API routes with sample requests

### Manual Verification
- Test all pages on mobile (375px), tablet (768px), and desktop (1440px)
- Verify WhatsApp deep links open correctly on mobile
- Test contact form submission
- Verify admin dashboard CRUD operations
- Check page load performance (target < 2s)
- Validate SEO meta tags on all pages
- Cross-browser testing (Chrome, Safari, Firefox)
