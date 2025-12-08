# Cities Ride Platform

A fair, transparent, driver-empowered long-distance taxi platform tailored for Kenya.

## Project Structure

This is a monorepo containing:

- **passenger-app**: React.js web application for passengers
- **driver-app**: React.js web application for drivers
- **admin-dashboard**: React.js admin dashboard
- **shared**: Shared TypeScript types and utilities

## Tech Stack

- **Frontend**: React.js 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Context + React Query
- **Routing**: React Router
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+ (install with: `npm install -g pnpm`)

### Installation

```bash
pnpm install
```

### Development

Run all apps in development mode:

```bash
# Passenger app (http://localhost:5173)
pnpm dev:passenger

# Driver app (http://localhost:5174)
pnpm dev:driver

# Admin dashboard (http://localhost:5175)
pnpm dev:admin
```

### Build

```bash
# Build all apps
pnpm build

# Build specific app
pnpm build:passenger
pnpm build:driver
pnpm build:admin
```

## Mock APIs

Currently using mock API services. All three apps use mock data for development.

### Demo Credentials

For all apps, use OTP: **1234** when logging in.

- **Passenger App**: Any phone number (e.g., +254712345678)
- **Driver App**: Any phone number (e.g., +254723456789)
- **Admin Dashboard**: Any phone number (e.g., +254700000000)

## Features Implemented

### Passenger App
- ✅ Phone-based OTP authentication
- ✅ Ride booking with price breakdown
- ✅ Driver base fare input
- ✅ Real-time ride tracking (simulated)
- ✅ Ride history
- ✅ Profile management

### Driver App
- ✅ Phone-based OTP authentication
- ✅ Availability toggle (online/offline)
- ✅ Ride offers feed
- ✅ Accept/reject ride offers
- ✅ Active ride management
- ✅ Earnings dashboard with charts
- ✅ Profile management

### Admin Dashboard
- ✅ Admin authentication
- ✅ Driver management (verify, suspend)
- ✅ Ride monitoring
- ✅ Pricing rules management
- ✅ Dispute resolution
- ✅ Analytics dashboard with charts
- ✅ Operational and financial metrics

## Project Structure

```
cities-ride/
├── frontend/
│   ├── passenger-app/     # React.js passenger web app
│   ├── driver-app/        # React.js driver web app
│   └── admin-dashboard/    # React.js admin dashboard
├── shared/                # Shared TypeScript types and utilities
└── package.json           # Root package.json with workspace scripts
```

## License

Private
