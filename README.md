# Recipe Alchemy Nourish 🍳✨

A modern, AI-powered recipe generator web application that creates personalized healthy recipes based on user preferences, dietary restrictions, and nutritional requirements. Built with React, Node.js, MongoDB, Firebase Authentication, and Google's Gemini AI.

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-ISC-orange.svg)](LICENSE)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
- [Running the Application](#-running-the-application)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Core Functionality

- **AI-Powered Recipe Generation**: Leverages Google's Gemini AI to create personalized recipes
- **Smart Recipe Customization**: Generate recipes based on:
  - Dietary preferences (vegetarian, vegan, keto, etc.)
  - Allergies and food restrictions
  - Nutritional focus (high-protein, low-carb, iron-rich, etc.)
  - Cuisine preferences (Italian, Mexican, Indian, etc.)
  - Time constraints (prep time, cook time)
  - Calorie limits and serving sizes
  - Difficulty levels (Easy, Medium, Hard)

### Recipe Management

- **Save & Organize**: Bookmark favorite recipes for easy access
- **Personal Notes**: Add custom notes to saved recipes
- **Rating System**: Rate your recipes (1-5 stars)
- **Recipe History**: Track all generated and saved recipes
- **Detailed View**: Complete recipe information including:
  - Ingredients with measurements
  - Step-by-step instructions
  - Nutritional breakdown
  - Shopping list by category
  - YouTube tutorial suggestions

### User Experience

- **Secure Authentication**: Email/password and Google OAuth via Firebase
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Dark Mode**: Full dark/light theme support
- **Real-time Validation**: Form validation with instant feedback
- **Loading States**: Skeleton screens and progress indicators
- **Toast Notifications**: User-friendly action feedback
- **Protected Routes**: Secure dashboard and user data

### Technical Features

- **Type-Safe Development**: Full TypeScript implementation
- **Modern React Architecture**: Component-based with hooks and context
- **Server State Management**: TanStack Query for efficient data fetching
- **RESTful API**: Clean, documented backend endpoints
- **Database Persistence**: MongoDB with Mongoose ODM
- **Security Best Practices**: Rate limiting, helmet, CORS, JWT validation
- **Input Validation**: Zod schemas on both frontend and backend

## 🚀 Tech Stack

### Frontend

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Routing**: React Router v7
- **State Management**: TanStack Query (React Query)
- **Form Handling**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Authentication**: Firebase SDK

### Backend

- **Runtime**: Node.js 18+ (ES Modules)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: Firebase Admin SDK
- **AI Integration**: Google Generative AI (Gemini)
- **Validation**: Zod
- **Security**: Helmet, CORS, Express Rate Limit
- **Logging**: Morgan

### DevOps & Tools

- **Version Control**: Git
- **Package Manager**: npm
- **Linting**: ESLint
- **Code Formatting**: TypeScript ESLint
- **CSS Processing**: PostCSS, Autoprefixer

## 🏗 Architecture

### Design Patterns

- **MVC Architecture**: Separation of concerns in backend
- **Container/Presentational Pattern**: Logic/UI separation in frontend
- **Context API**: Global state for authentication and theming
- **Repository Pattern**: Database abstraction layer
- **Route Guards**: Protected routes with authentication middleware
- **API Service Layer**: Centralized API communication

### Key Architectural Decisions

- **Multi-Package Repository**: Frontend and backend colocated in a single repository
- **Type Safety**: Shared validation schemas between frontend/backend
- **Stateless Authentication**: JWT-based Firebase tokens
- **Optimistic Updates**: Immediate UI feedback with rollback
- **Error Boundaries**: Graceful error handling
- **Code Splitting**: Lazy loading for optimal performance

## 🎯 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** - [Install locally](https://www.mongodb.com/docs/manual/installation/) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

You'll also need accounts for:

- [Firebase](https://console.firebase.google.com/) - For authentication
- [Google AI Studio](https://makersuite.google.com/app/apikey) - For Gemini API key

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/webpromahdi/recipe-alchemy-nourish.git
   cd recipe-alchemy-nourish
   ```

2. **Install Backend Dependencies**

   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Environment Configuration

#### Backend Configuration

1. Create a `.env` file in the `backend` directory:

   ```bash
   cd backend
   touch .env  # On Windows: type nul > .env
   ```

2. Add the following environment variables:

   ```env
   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/recipe-alchemy-nourish
   # Or for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/recipe-alchemy-nourish

   # Firebase Admin SDK
   FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
   # Or use individual environment variables:
   # FIREBASE_PROJECT_ID=your-project-id
   # FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
   # FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

   # Google Gemini AI
   GEMINI_API_KEY=your_gemini_api_key_here

   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # CORS Origins (comma-separated)
   ALLOWED_ORIGINS=http://localhost:8000,http://localhost:3000

   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

3. **Set up Firebase Admin SDK**:

   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project (or create a new one)
   - Navigate to **Project Settings** → **Service Accounts**
   - Click **Generate New Private Key**
   - Save the JSON file as `serviceAccountKey.json` in the `backend` directory
   - **Important**: Add `serviceAccountKey.json` to `.gitignore` (already configured)

4. **Get Gemini API Key**:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy and paste into your `.env` file

#### Frontend Configuration

1. Create a `.env.local` file in the `frontend` directory:

   ```bash
   cd frontend
   touch .env.local  # On Windows: type nul > .env.local
   ```

2. Add the following environment variables:

   ```env
   # Firebase Configuration (from Firebase Console)
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id

   # Backend API URL
   VITE_API_BASE_URL=http://localhost:3000
   ```

3. **Get Firebase Configuration**:

   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project
   - Go to **Project Settings** → **General**
   - Scroll to "Your apps" and select or create a **Web app**
   - Copy the configuration values to your `.env.local`

4. **Enable Authentication Methods**:
   - In Firebase Console, go to **Authentication** → **Sign-in method**
   - Enable **Email/Password** and **Google** sign-in providers

## 🏃 Running the Application

### Development Mode

You'll need two terminal windows - one for backend, one for frontend.

#### Terminal 1: Start the Backend Server

```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:3000`

#### Terminal 2: Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will start on `http://localhost:8000`

### Production Mode

#### Build Frontend

```bash
cd frontend
npm run build
```

This creates an optimized production build in the `dist` folder.

#### Start Backend in Production

```bash
cd backend
npm start
```

### Preview Production Build

```bash
cd frontend
npm run preview
```

## 📁 Project Structure

```
recipe-alchemy-nourish/
├── backend/                          # Backend API server
│   ├── src/
│   │   ├── config/                  # Configuration files
│   │   │   ├── db.js               # MongoDB connection
│   │   │   └── firebase.js         # Firebase Admin SDK
│   │   ├── middleware/              # Express middleware
│   │   │   └── authMiddleware.js   # JWT verification
│   │   ├── models/                  # Mongoose schemas
│   │   │   ├── Recipe.js           # Recipe model
│   │   │   ├── SavedRecipe.js      # Saved recipes
│   │   │   ├── UserSettings.js     # User preferences
│   │   │   └── index.js            # Model exports
│   │   ├── routes/                  # API routes
│   │   │   ├── recipes.js          # Recipe endpoints
│   │   │   └── savedRecipes.js     # Saved recipe endpoints
│   │   ├── validators/              # Input validation
│   │   │   └── schemas.js          # Zod schemas
│   │   ├── app.js                  # Express app setup
│   │   └── server.js               # Server entry point
│   ├── .env                         # Environment variables (create this)
│   ├── .gitignore                   # Git ignore rules
│   ├── nodemon.json                 # Nodemon configuration
│   ├── package.json                 # Dependencies & scripts
│   ├── README.md                    # Backend documentation
│   └── serviceAccountKey.json       # Firebase credentials (create this)
│
├── frontend/                         # React frontend
│   ├── public/                      # Static assets
│   │   └── robots.txt
│   ├── src/
│   │   ├── assets/                 # Images, fonts, etc.
│   │   ├── components/             # React components
│   │   │   ├── ui/                # shadcn/ui components
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Loader.tsx
│   │   │   ├── Logo.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── NavLink.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   ├── PublicRoute.tsx
│   │   │   ├── RecipeForm.tsx      # Recipe generation form
│   │   │   ├── RecipeResult.tsx    # Recipe display
│   │   │   ├── Select.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── contexts/               # React Context
│   │   │   ├── AuthContext.tsx    # Authentication state
│   │   │   └── ThemeContext.tsx   # Theme management
│   │   ├── hooks/                  # Custom React hooks
│   │   │   ├── use-mobile.tsx
│   │   │   ├── use-toast.ts
│   │   │   ├── useAuth.ts
│   │   │   └── useRecipes.ts
│   │   ├── lib/                    # Utilities
│   │   │   ├── api.ts             # API service layer
│   │   │   ├── firebase.ts        # Firebase config
│   │   │   ├── queryClient.ts     # React Query setup
│   │   │   └── utils.ts           # Helper functions
│   │   ├── pages/                  # Route pages
│   │   │   ├── DashboardHome.tsx  # Dashboard overview
│   │   │   ├── GenerateRecipe.tsx # Recipe generation
│   │   │   ├── Index.tsx
│   │   │   ├── LandingPage.tsx    # Public homepage
│   │   │   ├── LoginPage.tsx      # Login
│   │   │   ├── NotFound.tsx       # 404 page
│   │   │   ├── SavedRecipeDetail.tsx
│   │   │   ├── SavedRecipes.tsx   # Saved recipes list
│   │   │   ├── SettingsPage.tsx   # User settings
│   │   │   └── SignupPage.tsx     # Sign up
│   │   ├── App.tsx                # Main app component
│   │   ├── App.css                # Global styles
│   │   ├── main.tsx               # React entry point
│   │   └── index.css              # Tailwind imports
│   ├── .env.local                  # Environment variables (create this)
│   ├── .gitignore                  # Git ignore rules
│   ├── components.json             # shadcn/ui config
│   ├── eslint.config.js           # ESLint configuration
│   ├── index.html                  # HTML template
│   ├── package.json                # Dependencies & scripts
│   ├── postcss.config.js          # PostCSS config
│   ├── README.md                   # Frontend documentation
│   ├── tailwind.config.ts         # Tailwind configuration
│   ├── tsconfig.json              # TypeScript config
│   ├── tsconfig.app.json          # App TS config
│   ├── tsconfig.node.json         # Node TS config
│   ├── vite.config.ts             # Vite configuration
│   └── API_INTEGRATION.md          # API integration guide
│
└── README.md                        # This file
```

## 📡 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Authentication

All protected endpoints require a Firebase JWT token in the Authorization header:

```
Authorization: Bearer <firebase_id_token>
```

### Endpoints

#### Recipe Generation

```http
POST /api/recipes/generate
Content-Type: application/json
Authorization: Bearer <token>

{
  "dietaryPreferences": ["vegetarian"],
  "allergies": ["nuts", "dairy"],
  "nutritionalFocus": "high-protein",
  "cuisineType": "italian",
  "maxPrepTime": 30,
  "maxCookTime": 45,
  "maxCalories": 600,
  "servings": 4,
  "difficulty": "Medium"
}
```

#### Get Saved Recipes

```http
GET /api/saved-recipes
Authorization: Bearer <token>
```

#### Save Recipe

```http
POST /api/saved-recipes
Content-Type: application/json
Authorization: Bearer <token>

{
  "recipeId": "recipe_id_here",
  "notes": "Loved this recipe!",
  "rating": 5
}
```

#### Get Recipe Details

```http
GET /api/saved-recipes/:id
Authorization: Bearer <token>
```

#### Update Saved Recipe

```http
PUT /api/saved-recipes/:id
Content-Type: application/json
Authorization: Bearer <token>

{
  "notes": "Updated notes",
  "rating": 4
}
```

#### Delete Saved Recipe

```http
DELETE /api/saved-recipes/:id
Authorization: Bearer <token>
```

For complete API documentation, see [API_INTEGRATION.md](frontend/API_INTEGRATION.md)

## 🚀 Deployment

### Backend Deployment (Railway/Render/Heroku)

1. **Set Environment Variables** in your hosting platform:

   - All variables from `.env`
   - Use database URI secrets for production MongoDB
   - Set `NODE_ENV=production`

2. **Deploy**:
   ```bash
   # Ensure package.json has correct start script
   npm start  # Runs: node src/server.js
   ```

### Frontend Deployment (Vercel/Netlify)

1. **Build the project**:

   ```bash
   cd frontend
   npm run build
   ```

2. **Configure Environment Variables**:

   - Add all `VITE_*` variables from `.env.local`
   - Update `VITE_API_BASE_URL` to your production backend URL

3. **Deploy**:
   - **Vercel**: Connect GitHub repo and deploy
   - **Netlify**: Drag & drop `dist` folder or connect repo
   - Configure build command: `npm run build`
   - Configure publish directory: `dist`

### Recommended Hosting Providers

- **Backend**: Railway, Render, Heroku
- **Frontend**: Vercel, Netlify, Cloudflare Pages
- **Database**: MongoDB Atlas

## 🧪 Testing

```bash
# Backend tests (when implemented)
cd backend
npm test

# Frontend tests (when implemented)
cd frontend
npm test
```

## 🛠 Development

### Code Style

- Follow ESLint configuration
- Use TypeScript strict mode
- Write meaningful commit messages
- Keep components small and focused

### Git Workflow

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "feat: add your feature description"

# Push to remote
git push origin feature/your-feature-name

# Create a pull request on GitHub
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👥 Authors

- **Mahdi Al Hasan** - [GitHub Profile](https://github.com/webpromahdi)

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Google Gemini AI](https://deepmind.google/technologies/gemini/) for AI-powered recipe generation
- [Firebase](https://firebase.google.com/) for authentication
- [MongoDB](https://www.mongodb.com/) for database
- [Lucide](https://lucide.dev/) for icons

## 📧 Support

For support, email your-email@example.com or open an issue on GitHub.

## 🗺 Roadmap

- [ ] Unit and integration tests
- [ ] Recipe sharing functionality
- [ ] Meal planning calendar
- [ ] Grocery list export
- [ ] Mobile app (React Native)
- [ ] Recipe import from URLs
- [ ] Social features (follow users, comments)
- [ ] Advanced search and filters
- [ ] Recipe collections/folders
- [ ] Print-friendly recipe cards

---

<p align="center">Made with ❤️ and powered by AI</p>
