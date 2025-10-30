# Apartment Water Cost Split

A web application for allocating hot water system costs across building apartments based on individual meter readings.

## Features

- **Trimester Management**: Create and manage quarterly cost allocation periods
- **Meter Reading Entry**: Record individual apartment water meter readings
- **Cost Allocation**: Automatically calculate per-apartment cost splits based on usage
- **Notifications**: Send email summaries to apartment residents
- **Export**: Generate CSV and PDF reports
- **Audit Trail**: Track all changes and calculations

## Technology Stack

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Express.js (minimal)
- **Language**: TypeScript
- **Database**: SQLite with better-sqlite3
- **Validation**: Zod
- **Testing**: Vitest + Supertest
- **Email**: Nodemailer

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Routing**: React Router DOM
- **Testing**: Vitest + Testing Library
- **Styling**: CSS with custom properties

## Development

### Prerequisites
- Node.js 20 or higher
- npm

### Setup

1. **Clone and navigate to project**:
   ```bash
   git clone <repository-url>
   cd apartment-water-split
   ```

2. **Install dependencies**:
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Configure environment**:
   ```bash
   # Backend
   cd backend
   cp .env.example .env
   # Edit .env with your configuration
   
   # Frontend
   cd ../frontend
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development servers**:
   ```bash
   # Backend (runs on http://localhost:3001)
   cd backend
   npm run dev
   
   # Frontend (runs on http://localhost:3000)
   cd ../frontend
   npm run dev
   ```

### Scripts

#### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Lint code
- `npm run type-check` - TypeScript type checking

#### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Lint code
- `npm run type-check` - TypeScript type checking

### Testing

The project follows a test-first development approach with comprehensive test coverage:

- **Unit Tests**: Individual function/component testing
- **Integration Tests**: API endpoint and service integration testing
- **Contract Tests**: Frontend-backend API contract validation

**Coverage Requirements**:
- Lines: 85%
- Branches: 75%
- Functions: 85%
- Statements: 85%

### Code Quality

The project enforces strict code quality standards:

- **TypeScript**: Strict mode enabled with comprehensive type checking
- **ESLint**: Configured with TypeScript and React rules
- **Constitution**: 5-principle governance framework ensuring maintainability

## Architecture

```
apartment-water-split/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── api/            # Route handlers
│   │   ├── db/             # Database migrations & setup
│   │   ├── models/         # Data models & validation
│   │   ├── services/       # Business logic
│   │   └── test/           # Test utilities
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── services/       # API clients & utilities
│   │   ├── styles/         # CSS files
│   │   └── test/           # Test utilities
│   └── package.json
└── tests/                  # End-to-end tests
```

## API

The application provides a REST API for all operations. See the OpenAPI specification in `specs/001-apartment-water-cost-split/contracts/openapi.yaml` for complete API documentation.

## Deployment

The application is designed for simple deployment:

- **Backend**: Standard Node.js server deployment
- **Frontend**: Static files served by any web server
- **Database**: Single SQLite file for easy backup/migration

## License

MIT License - see LICENSE file for details.