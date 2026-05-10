Required Features:

Navbar 

Products Group: Products List, Product Details
Auth Group: Login, Register
Error Handling Pages:

Not Found (404)
Error Boundary
Loading States
API Integration:

Products list: https://dummynison.com/products
Product details: https://dummynison.com/products/product/{id}

## Why ISR for this Ecommerce App?
Traditional SSR (Slow for high traffic):
User Request → Server Fetches API → Generates HTML → Sends Response (200-500ms)

ISR (Blazing Fast):
User Request → Serves Static HTML from CDN (5-10ms) → Background Revalidation
## folow
┌─────────────────────────────────────────────────────────────┐
│                    BUILD TIME (npm run build)               │
├─────────────────────────────────────────────────────────────┤
│  1. Fetch all products from API                              │
│  2. Generate static HTML for:                                │
│     - Products list page (index)                             │
│     - Each product details page (products/[id])              │
│  3. Save to .next/static folder                              │
│  4. Configure revalidation intervals                         │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│                    RUNTIME (User Requests)                   │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  /products/123 → Serves STATIC HTML (INSTANT)               │
│       ↓                                                      │
│  Check if 60 seconds passed since last revalidate           │
│       ↓                                                      │
│  If YES: Serve stale page + Regenerate in background        │
│  If NO:  Serve cached page                                   │
│       ↓                                                      │
│  Next user gets FRESH page                                   │
└─────────────────────────────────────────────────────────────┘

## arc
ecommerce-app/
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout with Navbar
│   │   ├── page.tsx                  # Products list (ISR)
│   │   ├── not-found.tsx             # 404 page
│   │   ├── error.tsx                 # Error boundary
│   │   ├── loading.tsx               # Global loading
│   │   │
│   │   ├── products/                 # Products group
│   │   │   └── [id]/                 # Dynamic routes
│   │   │       ├── page.tsx          # Product details (ISR)
│   │   │       ├── loading.tsx       # Product loading state
│   │   │       └── error.tsx         # Product error state
│   │   │
│   │   ├── login/                    # Auth group
│   │   │   └── page.tsx              # Login page
│   │   │
│   │   ├── register/                 # Auth group
│   │   │   └── page.tsx              # Register page
│   │   │
│   │   └── api/                      # API routes
│   │       ├── revalidate/           # ISR revalidation
│   │       │   └── route.ts          # POST /api/revalidate
│   │       └── webhook/              # Webhook for updates
│   │           └── route.ts          # POST /api/webhook
│   │
│   ├── components/                   # Reusable components
│   │   ├── Navbar.tsx                # Navigation with active links
│   │   ├── ProductCard.tsx           # Product card component
│   │   ├── LoadingSpinner.tsx        # Spinner animation
│   │   ├── ErrorMessage.tsx          # Error display
│   │   └── ISRBadge.tsx              # Show ISR status
│   │
│   ├── lib/                          # Business logic
│   │   ├── api.ts                    # API calls with error handling
│   │   ├── auth.ts                   # Authentication logic
│   │   └── constants.ts              # App constants
│   │
│   ├── types/                        # TypeScript definitions
│   │   ├── product.ts                # Product interface
│   │   └── user.ts                   # User interface
│   │
│   └── utils/                        # Helper functions
│       └── helpers.ts                # Utility functions
│
├── public/                           # Static assets
│   └── images/                       # Images folder
│
├── tailwind.config.ts                # Tailwind config
├── tsconfig.json                     # TypeScript config
├── next.config.js                    # Next.js config (ISR settings)
├── package.json                      # Dependencies
├── .env.local                        # Environment variables
└── Dockerfile                        # Docker config (optional)
