```markdown
# Authentication Service

Microservice handling user authentication for DevPortfolio.

## Features
- User registration with email verification
- Login with JWT tokens
- Password reset functionality
- Token refresh mechanism

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file from `.env.example`

3. Run locally:
   ```bash
   npm run dev
   ```

## Railway Deployment

1. Create new Railway project
2. Add PostgreSQL database
3. Set environment variables
4. Deploy from GitHub or CLI

## API Endpoints

- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login
- GET `/api/auth/verify-email?token=xxx` - Verify email
- POST `/api/auth/request-password-reset` - Request password reset
- POST `/api/auth/reset-password` - Reset password
- POST `/api/auth/refresh-token` - Refresh access token
- GET `/api/auth/profile` - Get user profile (authenticated)