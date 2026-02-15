# Bear Phone - دب فون

## Overview
Premium luxury tech commerce platform. Bilingual (Arabic primary / English). Dark luxury aesthetic with gold (#C6A75E) accent on pure black background.

## Brand Positioning
- Luxury tech boutique — Apple-level precision
- Premium Saudi flagship store
- NOT crypto, NOT gaming, NOT cyberpunk
- Minimal glow. Controlled brilliance. Quiet confidence.
- No animated glow lines, no pulsing text shadows, no emission-style effects
- Gold used as accent text color and thin static borders — never as glow/emission

## Tech Stack
- Frontend: Vite + React + TypeScript
- Mobile: Capacitor (app ID: com.bearphone.emporium)
- Styling: Tailwind CSS + shadcn/ui
- Animations: Framer Motion (page transitions only, no decorative animations)
- State Management: Zustand (useProductStore for live Firestore data)
- Backend: Express.js
- Database: PostgreSQL with Drizzle ORM (auth, submissions, service requests) + Firebase Firestore (products - live data)
- Auth: Firebase Auth (customers) + Session-based with scrypt password hashing (admin)

## Design System

### Color Tokens
- Background: #000000 (pure black)
- Surface/Card: hsl(0 0% 7%) — subtle elevation
- Primary accent: #C6A75E (gold, HSL 43 50% 51%)
- Gold bright: #D4AF37
- Gold dark: #9F8645
- Text primary: #FFFFFF
- Text secondary: white/50-60
- Text muted: white/35-40
- Borders: white/[0.04] (section dividers), white/[0.06] (cards), white/[0.08] (inputs)
- WhatsApp: #25D366 (brand green, solid fill)

### Typography
- English: Poppins — semibold for headings, medium for body, light for contrast pairs
- Arabic: Cairo — bold for headings, medium for body
- Brand wordmark: "BEAR" semibold + "PHONE" light, tracking-[0.15em] to [0.2em]
- H1: text-2xl font-semibold (pages), text-3xl sm:text-5xl font-bold (hero only)
- H2: text-2xl font-semibold
- H3: text-lg or text-base font-semibold
- Body: text-sm
- Captions: text-xs

### Gold Usage Rules
- Gold appears as: accent text color, icon color, thin static divider lines, border-color on hover
- Gold NEVER used as: background fill, animated glow, pulsing shadow, emission effect
- Maximum 15% of visible screen surface
- Divider line: `.gold-line` — 1px static gradient, max-w-[40px], centered
- Hover borders: `.gold-border-hover` — subtle border-color transition only, no box-shadow

### Spacing (8pt Grid)
- 4px / 8px / 12px / 16px / 24px / 32px / 48px
- Minimum 44pt touch targets (iOS compliance)
- Section padding: py-20 px-4
- Card padding: p-6 md:p-8
- Between sections: border-t border-white/[0.04]

### Component Rules
- Buttons: `font-semibold` (never `font-bold` or `font-extrabold`)
- Primary CTA: `bg-[#C6A75E] text-black font-semibold border border-[#C6A75E]`
- Secondary CTA: `variant="outline" border-white/15 text-white/60`
- Form inputs: `bg-background border-white/[0.08]`
- Labels: `text-white/60 text-sm`
- Cards: `border border-white/[0.06] bg-card`
- No `hover:scale` on product cards (removed)
- No inline `style={{ boxShadow }}` on any element
- No `text-shadow` on any element
- Active state: `cta-haptic` — scale(0.98) on press, no color change

### Interaction Behavior
- Hover: border-color transition only (via gold-border-hover class)
- Active/Press: scale(0.98) haptic feedback via cta-haptic
- Page transitions: opacity + subtle y-shift via framer-motion
- No animated glow, no pulsing, no shimmer on interactive elements
- Skeleton shimmer ONLY on loading placeholders

### Splash Screen
- Static bear logo on top, golden claws spinner (3 marks) rotating beneath
- claw-spinner: 3 golden (#FFD700) claw marks rotating in 80px circle, 2.5s linear
- luxury-spinner: 1.5px border gold ring for inline loading states
- Brand wordmark text beneath

### WhatsApp Button
- Solid #25D366 background, white icon, shadow-lg (standard drop shadow)
- No pulsing animation, no electric glow
- Position: fixed bottom-20 md:bottom-6 start-6 (logical positioning for RTL/LTR)

### PWA Support
- manifest.json in client/public/ with app metadata, icons, theme color
- Apple mobile web app meta tags in index.html
- Standalone display mode, portrait orientation

### Mobile (Capacitor) Configuration
- Safe area insets via CSS env() on body padding
- Overscroll-behavior: none (disables bounce on iOS)
- StatusBar: black background, light content (white text)
- capacitor.config.ts at project root

## Project Structure
- `client/src/pages/` - Pages: home, store, accessories, services, sell, offers, profile, privacy, warranty, admin-login, admin-dashboard
- `client/src/pages/policy-page.tsx` - Reusable policy page component (props: titleAr, titleEn, contentAr, contentEn)
- `client/src/components/` - Shared components: navbar, footer, whatsapp-button, product-card, bottom-nav
- `client/src/components/auth/` - Auth components: LoginModal, WelcomeScreen
- `client/src/context/AuthContext.tsx` - Customer auth state (Firebase Auth)
- `client/src/services/authService.ts` - Firebase auth business logic (phone-as-email pattern)
- `server/` - Express backend: routes.ts, storage.ts, db.ts, seed.ts
- `shared/schema.ts` - Drizzle schemas: users, products, sellerSubmissions, serviceRequests
- `capacitor.config.ts` - Capacitor configuration for native mobile builds

## Key Routes
- `/` - Landing page with hero
- `/store` - Phone store with new/used filters
- `/accessories` - Accessories grid
- `/services` - Maintenance/repair service form -> WhatsApp + Firestore
- `/sell` - "Be the Seller" reverse selling form with image uploads
- `/offers` - Exclusive offers with WhatsApp claim
- `/profile` - User settings, language toggle, delete account, privacy/terms links
- `/service-tracking/:serviceId` - Live maintenance status tracking
- `/admin/access` - Admin login
- `/admin` - Admin dashboard (protected, with products + maintenance + seller submissions tabs)

## Bottom Navigation (Mobile)
- Home (الرئيسية) - Dashboard with hero
- Offers (العروض) - Special offer cards
- Maintenance (الصيانة) - Repair request form
- Profile (حسابي) - Settings, language, account management
- Active tab: Gold (#C6A75E), Inactive: Grey (#888888), Background: Black

## API Endpoints
- `POST /api/auth/register` - First admin registration only
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Current user
- `GET /api/products` - List all products
- `POST /api/products` - Create product (auth required)
- `PATCH /api/products/:id` - Update product (auth required)
- `DELETE /api/products/:id` - Delete product (auth required)
- `GET /api/seller-submissions` - List submissions (auth required)
- `POST /api/seller-submissions` - Submit seller form
- `POST /api/service-requests` - Submit service request

## CSS Utility Classes
- `gold-line` — 1px static horizontal gold gradient divider (no animation)
- `gold-accent` — applies gold text color
- `gold-border` — applies gold border-color at 20% opacity
- `gold-border-hover` — subtle border-color transition to gold on hover
- `luxury-spinner` — minimal gold ring spinner for loading states
- `cta-haptic` — scale(0.98) active-state press feedback
- `shimmer-skeleton` — shimmer animation for skeleton loading only

## Feature Flags (Kill Switch)
- Store: client/src/lib/useFeatureFlags.ts (Zustand + Firestore onSnapshot)
- Firestore doc: settings/appConfig (maintenanceActive, storeActive, offersActive booleans)
- Guard component: client/src/components/MaintenanceGuard.tsx
- Admin controls: "التحكم بالخدمات" tab in admin dashboard with toggle switches
- Pages guarded: /store, /accessories (storeActive), /services (maintenanceActive), /offers (offersActive)
- Real-time: changes propagate instantly via Firestore onSnapshot

## Customer Authentication (Firebase Auth)
- Auth service: client/src/services/authService.ts
- Auth context: client/src/context/AuthContext.tsx
- Phone-as-email pattern: phone number converted to {phone}@bearphone.app for Firebase email/password auth
- Customer profiles stored in Firestore "customers" collection (uid, fullName, phone, createdAt)
- Welcome screen shown to unauthenticated non-guest users
- Guest mode: can browse but restricted access; stored in localStorage (bearphone_guest)
- Login modal: bottom sheet style, login/register toggle, phone + password fields
- Profile page: shows user info when logged in, login prompt when guest
- Firebase persistence: browserLocalPersistence (survives app restart)
- onAuthStateChanged listener in AuthContext for auto-sync

## Firebase / Firestore
- Config: client/src/lib/firebase.ts (project: bear-phone-55e05, includes Auth + Firestore)
- Product store: client/src/lib/useProductStore.ts (Zustand + Firestore onSnapshot)
- Products collection: "products" in Firestore
- All product CRUD (store, accessories, admin dashboard) uses Firestore directly
- Real-time updates via onSnapshot listener
- API key: VITE_FIREBASE_API_KEY env var
- Maintenance store: client/src/lib/useMaintenanceStore.ts (Zustand + Firestore)
- Maintenance collection: "maintenanceRequests" in Firestore
- Service ID format: BP-SR-YYYY-XXXX (unique, auto-generated)
- Maintenance statuses: received_device, inspection, repair_or_replacement, post_repair_testing, ready
- Admin can update status via dropdown, changes reflect live on tracking page

- Notification store: client/src/lib/useNotificationStore.ts (Zustand + Firestore)
- Notification collection: "notifications" in Firestore
- Notifications mapped to serviceId, admin sends from dashboard, customers see on tracking pages
- Live updates via onSnapshot listener on tracking pages

## WhatsApp
Business number: 966548230051
