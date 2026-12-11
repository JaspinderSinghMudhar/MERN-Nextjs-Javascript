# Next Js File Struture
<<<<<<< HEAD
```text
=======

>>>>>>> 82124060361f27c5bf990827768e6b2200c5c56e
my-nextjs-app/
├── public/                 # Static assets (images, fonts, icons) served from /
├── src/                    # Optional source wrapper
│   ├── app/                # App Router: routes, layouts, and API endpoints
│   │   ├── (auth)/         # Route group (organizes folders without affecting URL)
│   │   │   └── login/
│   │   │       └── page.tsx
│   │   ├── api/            # Backend API route handlers
│   │   │   └── health/
│   │   │       └── route.ts
│   │   ├── dashboard/
│   │   │   ├── [id]/       # Dynamic route segment (e.g., /dashboard/123)
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx  # Shared UI wrapper for /dashboard routes
│   │   │   ├── loading.tsx # Automatic Suspense loading state
│   │   │   ├── error.tsx   # Error boundary UI
│   │   │   └── page.tsx    # Unique UI for /dashboard
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout (required)
│   │   ├── not-found.tsx   # Custom 404 page
│   │   └── page.tsx        # Home page (/)
│   ├── components/         # Reusable UI components
│   ├── lib/                # Shared utilities, database clients, and helpers
│   └── types/              # TypeScript type definitions
├── .env.local              # Local environment variables (ignored by Git)
├── next.config.ts          # Next.js configuration
├── package.json            # Dependencies and scripts
└── tsconfig.json           # TypeScript configuration