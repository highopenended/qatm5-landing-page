# QATM Landing Page

A modern landing page built with Vite, React, TypeScript, and Firebase.

## Tech Stack

- **Vite** - Fast build tool and dev server
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Firebase** - Backend services (Analytics configured)

## Project Structure

```
qatm-landing-page/
├── src/
│   ├── config/
│   │   └── firebase.ts          # Firebase configuration
│   ├── styles/
│   │   └── globals.css          # Global styles and CSS variables
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Application entry point
│   └── vite-env.d.ts            # Vite type definitions
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite configuration
└── README.md                    # This file
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The dev server will start at `http://localhost:5173`

### Build

```bash
npm run build
```

Builds the app for production to the `dist` folder.

### Preview

```bash
npm run preview
```

Preview the production build locally.

### Lint

```bash
npm run lint
```

## Deployment

### Deploy to Firebase Hosting

```bash
npm run deploy
```

Or manually:

```bash
npm run build
firebase deploy --only hosting
```

### First-Time Setup

If you haven't deployed before:

1. Install Firebase CLI globally:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Deploy:
```bash
npm run deploy
```

Your site will be live at: `https://qatm5-landing-page.web.app`

## Firebase Configuration

Firebase is configured in `src/config/firebase.ts` with Analytics enabled by default.

### Adding More Firebase Services

To add additional Firebase services (Auth, Firestore, Storage, etc.), update `src/config/firebase.ts`:

```typescript
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
```

## Styling

Global styles use CSS custom properties (variables) defined in `src/styles/globals.css`. The design system includes:

- Color palette with dark mode support
- Typography scale using rem/em units
- Spacing system
- Border radius utilities
- Shadow utilities
- Responsive breakpoints

## Future Integrations

- Sanity.io CMS (to be added)
- Additional Firebase services as needed
- Custom landing page sections and components

## License

Private

