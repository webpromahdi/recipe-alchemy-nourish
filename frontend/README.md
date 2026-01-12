# Recipe Alchemy NourishAi

A modern, AI-powered recipe generator web application that creates personalized healthy recipes based on user preferences, dietary restrictions, and nutritional requirements. Built as a production-quality frontend MVP with a focus on responsive design, clean architecture, and seamless user experience.

## Live Demo

**Live Site:** TBD (Deployment pending)

## Features

### Core Functionality

- Personalized recipe generation based on user input (preferences, allergies, deficiencies, cuisine type)
- Ingredient lists with nutritional information
- Step-by-step cooking instructions
- Integrated YouTube tutorial suggestions for each recipe
- Recipe saving and management (bookmark functionality)
- User dashboard with recipe history

### User Experience

- Secure authentication (email/password and Google OAuth)
- Responsive design optimized for mobile, tablet, and desktop
- Dark mode and light mode theme toggle
- Form validation with real-time feedback
- Loading states and skeleton screens
- Toast notifications for user actions

### Technical Features

- Type-safe development with TypeScript
- Component-based architecture using React 18
- Client-side routing with protected routes
- Context-based state management for auth and theming
- Mock data layer prepared for backend integration

## Tech Stack

### Frontend Framework

- **React 18** - Component-based UI library
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript

### UI & Styling

- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality accessible components
- **Radix UI** - Unstyled, accessible component primitives
- **Lucide React** - Icon library

### Routing & State

- **React Router v6** - Client-side routing
- **TanStack Query** - Server state management (prepared for backend integration)

### Authentication

- **Mock Authentication** - Currently uses localStorage-based auth simulation
- Structured for Firebase Authentication integration (planned)

### Development Tools

- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Project Architecture

### Design Patterns

- **Container/Presentational Pattern** - Separation of logic and UI
- **Context API** - Global state for authentication and theme
- **Protected Routes** - Route guards for authenticated pages
- **Compound Components** - Flexible, composable UI components

### Code Organization

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # shadcn/ui components
│   └── [custom]      # Application-specific components
├── contexts/         # React Context providers
├── pages/            # Route components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
└── data/             # Mock data layer
```

### Key Architectural Decisions

- Vite for faster development and optimized production builds
- Path aliases (`@/`) for cleaner imports
- Component-first architecture for reusability
- Mock data layer to simulate backend responses
- Prepared API integration points for future backend connection

## Folder Structure

```
recipe-alchemy-NourishAi/
├── public/
│   └── robots.txt
├── src/
│   ├── assets/              # Static assets (images, fonts)
│   ├── components/
│   │   ├── ui/              # shadcn/ui primitives
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── DashboardLayout.tsx
│   │   ├── Input.tsx
│   │   ├── Loader.tsx
│   │   ├── Logo.tsx
│   │   ├── Modal.tsx
│   │   ├── NavLink.tsx
│   │   ├── RecipeForm.tsx
│   │   ├── RecipeResult.tsx
│   │   ├── Select.tsx
│   │   ├── Skeleton.tsx
│   │   └── ThemeToggle.tsx
│   ├── contexts/
│   │   ├── AuthContext.tsx   # Authentication state
│   │   └── ThemeContext.tsx  # Theme state
│   ├── data/
│   │   └── mockData.ts       # Mock recipe data
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts          # Utility functions
│   ├── pages/
│   │   ├── DashboardHome.tsx
│   │   ├── GenerateRecipe.tsx
│   │   ├── Index.tsx
│   │   ├── LandingPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── NotFound.tsx
│   │   ├── SavedRecipes.tsx
│   │   ├── SettingsPage.tsx
│   │   └── SignupPage.tsx
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── components.json           # shadcn/ui configuration
├── eslint.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Authentication Flow

### Current Implementation (Mock)

The application currently uses a mock authentication system for demonstration purposes:

1. User submits credentials via login or signup form
2. `AuthContext` simulates an API call with a delay
3. User object is stored in localStorage
4. Auth state is persisted across page refreshes
5. Protected routes check auth state before rendering

### Mock Authentication Features

- Email/password authentication
- Google OAuth simulation
- Session persistence via localStorage
- Protected route guards
- Logout functionality

### Future Integration

The authentication layer is structured for seamless integration with Firebase Authentication:

- Firebase SDK hooks ready to replace mock functions
- User object structure matches Firebase user schema
- Context API provides centralized auth state management

## Routing Strategy

### Route Structure

```
/ (public)                    - Landing page
/login (public)               - Login page
/signup (public)              - Signup page
/dashboard (protected)        - Dashboard layout
  ├── / (index)               - Dashboard home
  ├── /generate               - Recipe generation form
  ├── /saved                  - Saved recipes list
  └── /settings               - User settings
* (404)                       - Not found page
```

### Route Protection

- Public routes: Landing, Login, Signup
- Protected routes: Dashboard and all child routes
- Unauthorized users are redirected to login
- Authenticated users on auth pages are redirected to dashboard

### Navigation

- Nested routing for dashboard layout
- Active link highlighting
- Breadcrumb navigation (planned)
- Mobile-responsive sidebar navigation

## Responsive Design & UX

### Breakpoints (Tailwind)

- **sm:** 640px (mobile landscape)
- **md:** 768px (tablet)
- **lg:** 1024px (desktop)
- **xl:** 1280px (large desktop)
- **2xl:** 1536px (extra large)

### Mobile-First Design

- Responsive grid layouts
- Touch-friendly button sizes
- Mobile navigation menu
- Optimized form inputs for mobile devices

### Accessibility

- ARIA labels and roles
- Keyboard navigation support
- Focus states for all interactive elements
- Semantic HTML structure
- Screen reader compatibility (Radix UI primitives)

### User Feedback

- Loading skeletons during data fetch
- Toast notifications for actions
- Form validation with error messages
- Hover and focus states
- Smooth transitions and animations

## SEO & Performance

### Performance Optimizations

- Vite for fast HMR and optimized builds
- Code splitting with React lazy loading (planned)
- Tree shaking for unused code elimination
- Asset optimization and compression
- CSS purging via Tailwind

### SEO Considerations

- Semantic HTML structure
- Meta tags configuration
- robots.txt for crawler instructions
- Client-side routing with proper title updates
- Planned: React Helmet for dynamic meta tags

### Web Vitals

- Optimized for Core Web Vitals (LCP, FID, CLS)
- Minimal render-blocking resources
- Efficient CSS delivery with Tailwind

## Environment Setup

### Prerequisites

- Node.js 18+ or 20+
- npm 9+

### Environment Variables

This project currently runs without environment variables. Future backend integration will require:

```env
# Future Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id

# Future Backend API
VITE_API_BASE_URL=http://localhost:3000/api
```

Create a `.env` file in the root directory when these variables are needed. Never commit this file to version control.

## Installation & Running Locally

### Clone the Repository

```bash
git clone https://github.com/your-username/recipe-alchemy-NourishAi.git
cd recipe-alchemy-NourishAi
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:8000`

### Build for Production

```bash
npm run build
```

Production files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Lint Code

```bash
npm run lint
```

## Future Improvements

### Backend Integration

- Node.js/Express API server
- MongoDB database for recipe storage
- OpenAI API integration for intelligent recipe generation
- User recipe history and preferences storage
- Rate limiting and API authentication

### Authentication

- Replace mock auth with Firebase Authentication
- Add social login providers (Facebook, Apple)
- Email verification flow
- Password reset functionality
- JWT-based API authentication

### Features

- Advanced search and filtering for saved recipes
- Recipe rating and reviews
- Social sharing functionality
- Meal planning calendar
- Grocery list export (PDF, email)
- Nutritional goal tracking
- Recipe difficulty levels and cooking time filters

### Technical Enhancements

- Progressive Web App (PWA) support
- Offline functionality with service workers
- Advanced caching strategies
- Image optimization and lazy loading
- Unit and integration testing (Vitest, React Testing Library)
- E2E testing (Playwright)
- Storybook for component documentation
- CI/CD pipeline (GitHub Actions)

### UX Improvements

- Onboarding flow for new users
- Interactive recipe tutorials
- Voice-guided cooking mode
- Recipe printing layout
- Multi-language support (i18n)
- Enhanced accessibility features

## License

This project is licensed under the MIT License.

**Note:** This is a frontend MVP built for portfolio and demonstration purposes. The application currently uses mock data to simulate backend functionality and is structured for seamless backend integration in future iterations.
