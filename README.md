# FixMate – Frontend

FixMate is a service-booking web application that connects customers with technicians. This repository contains the frontend, built with the Next.js App Router and TypeScript.

## Live application

- **Frontend:** https://fixmate-client-navy.vercel.app
- **Backend API:** Configure the deployed API URL using `NEXT_PUBLIC_API_URL`.

## Tech stack

- Next.js 15 (App Router)
- React 19 and TypeScript
- Tailwind CSS
- Better Auth (email/password authentication and JWT plugin)
- MongoDB (used by the Better Auth server configuration)
- Stripe (payment integration)
- Lucide React icons
- Sonner toast notifications

## Main capabilities

- Customer, technician, and admin role-based experiences
- User registration and sign-in
- Service browsing and service details
- Technician service management
- Booking creation and booking status workflows
- Customer booking management
- Admin management for users, services, and bookings
- Stripe payment flow
- Image display for uploaded service images hosted on ImgBB

## Getting started

### Prerequisites

- Node.js 20 or later
- npm
- A MongoDB database
- The FixMate backend running locally or deployed

### 1. Clone the repository

```bash
git clone https://github.com/md-saim850/fixmate-client.git
cd fixmate-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# Backend API base URL (include /api if your API is mounted there)
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Better Auth configuration
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_long_random_secret
BETTER_AUTH_URL=http://localhost:3000
CLIENT_URL=http://localhost:3000
```

Use the matching production URLs and secrets in your hosting provider's environment-variable settings. Keep secrets private and never commit `.env.local`.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Create a production build

```bash
npm run build
npm run start
```

## Backend connection

The frontend sends API requests to the URL configured in `NEXT_PUBLIC_API_URL`. For local development, start the backend on port `5000` and use:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

The backend must allow the frontend origin through its CORS configuration.

## Authentication

Better Auth is configured with the MongoDB adapter, email/password authentication, and the JWT plugin. The user model includes additional profile fields such as role, phone, area, bio, and avatar.

The default role for new users is `customer`. Role-sensitive operations must also be authorized by the backend; frontend route protection alone is not a security boundary.

## Deployment

The frontend can be deployed to Vercel:

1. Import this repository into Vercel.
2. Set the required environment variables for the production environment.
3. Set `NEXT_PUBLIC_API_URL` to the deployed backend API base URL.
4. Ensure the backend CORS allowlist includes the deployed frontend origin.
5. Deploy the application.

## Related repository

- [FixMate Backend](https://github.com/md-saim850/fixmate-server)

## Author

**MD. Saim**

- GitHub: [@md-saim850](https://github.com/md-saim850)
