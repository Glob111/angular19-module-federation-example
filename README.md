# Micro-Frontend Application with Module Federation

A modern micro-frontend application built with Angular and Module Federation, featuring a light neo-brutalism design system.

## Architecture

This application follows a micro-frontend architecture where each feature is a self-contained, independently deployable application:

- **Shell (Host)**: Main application container that orchestrates all micro-frontends
- **Dashboard**: Overview page with metrics and navigation
- **Assets**: Asset management with list, search, filter, pagination, and detail views
- **Findings**: Security findings list filtered by severity
- **Users**: User management with CRUD operations
- **Settings**: Configuration page for modular routing demonstration
- **Shared**: Common services and utilities (API service)

## Technology Stack

- **Framework**: Angular 17
- **Module Federation**: @angular-architects/module-federation
- **Backend**: json-server (REST API mock server)
- **Testing**: Jasmine/Karma (unit tests), Cypress (integration tests)
- **Design**: Neo-Brutalism (light theme)

## Project Structure

```
learn microfrontend/
├── shell/              # Host application
├── dashboard/          # Dashboard micro-frontend (port 4201)
├── assets/             # Assets micro-frontend (port 4202)
├── findings/           # Findings micro-frontend (port 4203)
├── users/              # Users micro-frontend (port 4204)
├── settings/           # Settings micro-frontend (port 4205)
├── shared/             # Shared module (API service)
├── backend/             # json-server backend (port 3000)
└── cypress/            # E2E tests
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Angular CLI 17+

### Installation

1. **Install all dependencies** (from root directory):
   ```bash
   npm run install 
   ```

   And install deps for the backend:
   ```bash
   cd ../backend && npm install
   ```

### Running the Application

You need to run all applications simultaneously. There are two ways to do this:

#### Option 1: Start All at Once (Recommended)

**Start everything with one command:**
```bash
npm run start:all
```

This will start all services (backend + all micro-frontends) in a single terminal with color-coded output. Press `Ctrl+C` to stop all services.

#### Option 2: Start Individually

If you prefer to run them in separate terminals:

1. **Start the backend** (in one terminal):
   ```bash
   npm run start:backend
   # or
   cd backend && npm start
   ```
   Backend runs on `http://localhost:3000`

2. **Start all micro-frontends** (in separate terminals):
   ```bash
   # Terminal 2: Shell (Host)
   npm run start:shell
   
   # Terminal 3: Dashboard
   npm run start:dashboard
   
   # Terminal 4: Assets
   npm run start:assets
   
   # Terminal 5: Findings
   npm run start:findings
   
   # Terminal 6: Users
   npm run start:users
   
   # Terminal 7: Settings
   npm run start:settings
   ```

3. **Access the application**:
   - Shell (Host): `http://localhost:4200`
   - Dashboard: `http://localhost:4201`
   - Assets: `http://localhost:4202`
   - Findings: `http://localhost:4203`
   - Users: `http://localhost:4204`
   - Settings: `http://localhost:4205`

   **Note**: Always access the application through the shell at `http://localhost:4200` to see the full integrated experience.

## Pages and Routes

| Page | Path | Description |
|------|------|-------------|
| Dashboard | `/dashboard` | Overview with metrics and navigation cards |
| Assets | `/assets` | List of assets with search, filter, and pagination |
| Asset Details | `/assets/:id` | Detailed asset view with vulnerabilities |
| Findings | `/findings` | Findings list filtered by severity |
| Users | `/users` | Manage users, roles, last login |
| Settings | `/settings` | Dummy page for modular routing |

## API Endpoints

The backend provides the following REST API endpoints:

### Assets
- `GET /assets` - Get all assets
- `GET /assets/:id` - Get asset by ID

### Findings
- `GET /findings` - Get all findings
- `PATCH /findings/:id` - Update finding status

### Users
- `GET /users` - Get all users
- `POST /users` - Create new user
- `DELETE /users/:id` - Remove user

## Design System

The application uses a **light neo-brutalism** design system with:

- **Colors**: Black, white, accent colors (red, teal, yellow)
- **Typography**: Bold, uppercase headings with letter spacing
- **Components**: Bold borders (4px), box shadows, hover effects
- **Buttons**: Uppercase text, bold borders, shadow effects
- **Cards**: White background, black borders, shadow effects

### Design Tokens

```css
--primary: #000000
--secondary: #ffffff
--accent: #ff6b6b
--accent-secondary: #4ecdc4
--border-width: 4px
--shadow: 8px 8px 0px 0px rgba(0, 0, 0, 1)
```

## Testing

### Integration Tests (Cypress)

Run Cypress E2E tests:

```bash
# Run headless
npm run test:e2e

# Open Cypress UI
npm run test:e2e:open
```

The integration test covers:
- Navigation flow from Dashboard → Assets → Asset Details
- Navigation through all main sections

## Module Federation Configuration

Each micro-frontend exposes its module via Module Federation:

- **Dashboard**: Exposes `./Module` at `http://localhost:4201/remoteEntry.js`
- **Assets**: Exposes `./Module` at `http://localhost:4202/remoteEntry.js`
- **Findings**: Exposes `./Module` at `http://localhost:4203/remoteEntry.js`
- **Users**: Exposes `./Module` at `http://localhost:4204/remoteEntry.js`
- **Settings**: Exposes `./Module` at `http://localhost:4205/remoteEntry.js`

The shell application consumes these remote modules and integrates them into a single routing structure.

## Shared Dependencies

All applications share the following dependencies (singleton, strict version):
- `@angular/core`
- `@angular/common`
- `@angular/common/http`
- `@angular/router`
- `rxjs`
- `zone.js`

## Development Notes

### Adding a New Micro-Frontend

1. Create a new directory with Angular application
2. Configure Module Federation in `webpack.config.js`
3. Expose the module in the webpack config
4. Add the remote to the shell's `webpack.config.js`
5. Add route in shell's `app.routes.ts`
