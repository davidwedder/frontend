# FeAutos Frontend

Frontend React application for the FeAutos car dealership platform.

## Features

- Modern React application with TypeScript
- Responsive design with Tailwind CSS
- Car inventory browsing and filtering
- Admin panel for car management
- Image gallery with lightbox
- WhatsApp integration
- SEO optimized

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **React Hot Toast** - Notifications
- **Lucide React** - Icons
- **Motion** - Animations

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

3. Configure the API URL in `.env`:
   ```env
   VITE_API_URL=http://localhost:3001
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## API Integration

This frontend connects to a separate API backend. Make sure the API is running and accessible at the URL specified in `VITE_API_URL`.

### Required API Endpoints

- `GET /api/health` - Health check
- `GET /api/cars` - Get all cars
- `GET /api/settings` - Get store settings
- `POST /api/auth/login` - Admin authentication

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Deployment

This frontend can be deployed to:

- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- **Any static hosting service**

Make sure to set the `VITE_API_URL` environment variable in your deployment platform to point to your API backend.

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Hero.tsx
│   │   ├── Inventory.tsx
│   │   ├── Navbar.tsx
│   │   └── ...
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── Admin.tsx
│   │   └── Login.tsx
│   ├── lib/            # Utilities
│   │   └── api.ts      # API configuration
│   ├── App.tsx         # Main app component
│   └── main.tsx        # App entry point
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```