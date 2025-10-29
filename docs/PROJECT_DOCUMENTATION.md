# Space Vision Frontend Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Getting Started](#getting-started)
5. [Key Features](#key-features)
6. [Architecture](#architecture)
7. [Internationalization](#internationalization)
8. [State Management](#state-management)
9. [API Integration](#api-integration)
10. [Performance Optimization](#performance-optimization)
11. [Security](#security)

## Project Overview
Space Vision Frontend is a modern web application built with Next.js 15, React 19, and TypeScript. It provides a comprehensive portal for managing space-related data visualization, vessel status monitoring, and user management with a robust permission system.

## Technology Stack
- **Framework**: Next.js 15.3.1
- **UI Library**: React 19.0.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.0.4
- **State Management**: Zustand 5.0.2
- **Data Fetching**: 
  - @tanstack/react-query 5.85.9
  - SWR 2.3.0
  - Axios 1.7.7
- **Form Handling**: React Hook Form 7.53.0 with Zod validation
- **Data Visualization**:
  - react-apexcharts
  - react-simple-maps
  - d3-scale
  - Gantt charts
- **Internationalization**: next-intl 4.1.0

## Project Structure
```
space-vision-frontend/
├── src/
│   ├── @types/         # TypeScript type definitions
│   ├── app/           # Next.js 15 app directory structure
│   │   ├── (auth-pages)/     # Authentication related pages
│   │   ├── (protected-pages)/ # Protected routes
│   │   ├── (public-pages)/   # Public routes
│   │   └── api/            # API routes
│   ├── components/   # React components
│   │   ├── auth/    # Authentication components
│   │   ├── shared/  # Shared/common components
│   │   ├── ui/     # UI components
│   │   └── view/   # Page-specific components
│   ├── configs/    # Configuration files
│   ├── constants/  # Application constants
│   ├── hooks/      # Custom React hooks
│   ├── services/   # API services
│   ├── store/      # State management
│   └── utils/      # Utility functions
├── public/         # Static files
└── messages/       # i18n translation files
```

## Getting Started

### Prerequisites
- Node.js (LTS version)
- npm/yarn

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment file:
   ```bash
   cp env_example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Available Scripts
- `npm run dev` - Start development server with turbopack
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run prettier` - Check code formatting
- `npm run prettier:fix` - Fix code formatting

## Key Features

### 1. Permission-Based Access Control
- Granular permission system for navigation and components
- Role-based access control
- Permission guards for components and routes
- Automatic navigation filtering based on permissions

### 2. Data Visualization
- Interactive charts and graphs
- Map visualizations
- Gantt charts for project management
- Real-time data updates

### 3. Internationalization
- Support for multiple languages (English, Arabic, Spanish, Chinese)
- RTL support
- Date localization
- Number formatting

### 4. Advanced UI Components
- Rich text editor (TipTap)
- Data tables with sorting and filtering
- File upload and management
- Modal system
- Toast notifications
- Loading indicators

## Architecture

### Component Architecture
- Atomic design principles
- Separation of concerns
- Reusable UI components
- Container/Presenter pattern

### State Management
- Zustand for global state
- React Query for server state
- SWR for data fetching
- Context API for theme and localization

### Routing
- Next.js App Router
- Middleware for authentication
- Dynamic route protection
- Permission-based routing

## Performance Optimization

### Code Splitting
- Dynamic imports
- Route-based code splitting
- Component lazy loading

### Caching
- React Query caching
- SWR data caching
- Static page generation where applicable

### Bundle Optimization
- Tree shaking
- Dynamic imports
- Efficient dependency management

## Security

### Authentication
- JWT-based authentication
- Secure session management
- MFA support
- Password reset functionality

### Data Protection
- CSRF protection
- XSS prevention
- Input sanitization
- Secure HTTP headers

## Development Guides

### Adding New Features
1. Create feature branch
2. Add types in `@types` directory
3. Implement components in appropriate directories
4. Add services if needed
5. Update documentation
6. Create pull request

### Code Style
- Follow TypeScript best practices
- Use functional components
- Implement proper error handling
- Write meaningful comments
- Follow project structure

### Testing
- Component testing with React Testing Library
- Integration testing
- E2E testing (when implemented)
- Accessibility testing

## Deployment

### Production Build
```bash
npm run build
npm run start
```

### Environment Variables
- Configure environment variables in `.env`
- Follow `env_example` for required variables

## Contributing
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create pull request

## License
[Add License Information]

## Support
[Add Support Information]