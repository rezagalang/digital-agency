# Digital Agency - Company Profile & CMS

A premium digital agency company profile website with an integrated CMS admin dashboard. Built with modern technologies for performance, scalability, and developer experience.

## Overview

This is a full-stack monorepo project featuring:
- **Frontend**: React 18 + Vite + TypeScript with Tailwind CSS
- **Backend**: Express.js + TypeScript with PostgreSQL and Prisma ORM
- **CMS**: Admin dashboard for managing company content
- **DevOps**: ESLint, Prettier, type-checking, and concurrent development

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite 5** - Next-gen build tool
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **ESLint + Prettier** - Code quality and formatting

### Backend
- **Express.js** - Web framework
- **TypeScript** - Type-safe backend
- **PostgreSQL** - Relational database
- **Prisma ORM** - Database access and migrations
- **CORS** - Cross-origin resource sharing
- **ESLint + Prettier** - Code quality and formatting

## Project Structure

```
digital-agency/
├── frontend/              # React + Vite application
│   ├── src/
│   │   ├── App.tsx       # Main app component
│   │   ├── main.tsx      # Entry point
│   │   ├── index.css     # Global styles
│   │   └── layout/       # Layout components
│   ├── index.html        # HTML template
│   ├── vite.config.ts    # Vite configuration
│   ├── tsconfig.json     # TypeScript config
│   ├── tailwind.config.js # Tailwind configuration
│   └── package.json
│
├── backend/              # Express.js application
│   ├── src/
│   │   └── index.ts      # Server entry point
│   ├── tsconfig.json     # TypeScript config
│   └── package.json
│
├── package.json          # Root monorepo config
├── .env.example          # Environment variables template
└── README.md             # This file
```

## Getting Started

### Prerequisites

- **Node.js** >= 18.17.0
- **npm** or **yarn** (npm 10+)
- **PostgreSQL** >= 14 (for production use)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd digital-agency
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

### Development

Run frontend and backend concurrently:
```bash
npm run dev
```

This command:
- Starts Vite dev server on `http://localhost:5173`
- Starts Express server on `http://localhost:5000`
- Enables hot module reload (HMR) on the frontend
- Proxies API requests from `/api` to the backend

### Individual Development

**Frontend only:**
```bash
npm run dev --workspace=frontend
```

**Backend only:**
```bash
npm run dev --workspace=backend
```

## Available Scripts

### Root Commands
```bash
npm run dev          # Start frontend and backend concurrently
npm run build        # Build both frontend and backend
npm start            # Start production backend
npm run lint         # Lint all code
npm run format       # Format all code with Prettier
npm run type-check   # Run TypeScript type checking
```

### Frontend Commands
```bash
npm run dev --workspace=frontend        # Dev server
npm run build --workspace=frontend      # Production build
npm run preview --workspace=frontend    # Preview production build
npm run lint --workspace=frontend       # Lint React code
npm run format --workspace=frontend     # Format code
npm run type-check --workspace=frontend # Type checking
```

### Backend Commands
```bash
npm run dev --workspace=backend         # Dev server with watch
npm run build --workspace=backend       # Production build
npm start --workspace=backend           # Run production build
npm run lint --workspace=backend        # Lint backend code
npm run format --workspace=backend      # Format code
npm run type-check --workspace=backend  # Type checking
```

## API Documentation

### Health Check
```
GET /api/v1/health
```

Returns the server health status and current timestamp.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-12-02T07:28:29.028Z"
}
```

## Environment Variables

Frontend:
- `VITE_API_URL` - Backend API base URL (default: `http://localhost:5000/api/v1`)

Backend:
- `PORT` - Server port (default: `5000`)
- `NODE_ENV` - Environment mode (development/production)
- `DATABASE_URL` - PostgreSQL connection string

CMS:
- `CMS_SECRET_KEY` - Secret key for CMS authentication

## Code Quality

### Linting
```bash
npm run lint
```

Checks code for errors and style issues using ESLint.

### Formatting
```bash
npm run format
```

Formats code using Prettier.

### Type Checking
```bash
npm run type-check
```

Validates TypeScript types across the entire project.

## Production Build

Build for production:
```bash
npm run build
```

This creates:
- `frontend/dist/` - Optimized React build
- `backend/dist/` - Compiled Express application

Start production backend:
```bash
npm start
```

## Next Phase - Roadmap

After foundation setup, the following should be implemented:

### Phase 2: Page Structure & Layout
- [ ] Reusable header/footer components
- [ ] Navigation structure
- [ ] Hero section component
- [ ] Services section layout
- [ ] Portfolio/case studies section
- [ ] Contact section

### Phase 3: Backend API Structure
- [ ] Database schema design with Prisma
- [ ] API route structure (services, portfolio, contact, etc.)
- [ ] Request validation and error handling
- [ ] Authentication middleware
- [ ] Database migrations

### Phase 4: CMS Admin Dashboard
- [ ] Admin authentication system
- [ ] Dashboard layout and routing
- [ ] Content management interfaces
- [ ] User role-based access control
- [ ] Media upload functionality

### Phase 5: Frontend Integration
- [ ] API service layer
- [ ] State management (if needed)
- [ ] Dynamic content rendering
- [ ] Form handling and validation
- [ ] SEO optimization

### Phase 6: Advanced Features
- [ ] Email notifications
- [ ] Analytics tracking
- [ ] Performance optimization
- [ ] Caching strategies
- [ ] Image optimization

### Phase 7: Deployment
- [ ] Docker configuration
- [ ] CI/CD pipeline setup
- [ ] Environment-specific configs
- [ ] Database backup strategy
- [ ] Monitoring and logging

## Troubleshooting

### Port Already in Use
If port 5000 or 5173 is already in use:
```bash
# Change backend port
PORT=5001 npm run dev

# Frontend will warn about port 5173 and use 5174
```

### CORS Issues
Ensure the frontend URL is included in backend CORS configuration in `backend/src/index.ts`.

### Database Connection Errors
Verify PostgreSQL is running and `DATABASE_URL` in `.env.local` is correct.

## Contributing

1. Create a feature branch
2. Make changes and test thoroughly
3. Run `npm run lint` and `npm run format`
4. Commit with clear messages
5. Push and create a pull request

## License

Proprietary - Digital Agency

## Support

For issues and questions, contact the development team.
