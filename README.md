# Auth Service

Authentication and authorization microservice for the DevPortfolio application. Handles user registration, login, JWT token generation, and user profile management.

## 🚀 Features

- User registration with email verification
- Secure login with JWT authentication
- Password reset functionality
- Profile management
- Token refresh mechanism
- Role-based access control
- Rate limiting and security middleware

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** Helmet, bcrypt, express-rate-limit
- **Validation:** express-validator

## 📋 Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🔧 Installation

1. Clone the repository:
\\\ash
git clone https://github.com/yourusername/auth-service.git
cd auth-service
\\\

2. Install dependencies:
\\\ash
npm install
\\\

3. Create a \.env\ file in the root directory:
\\\nv
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/auth_db

JWT_SECRET=your_strong_secret_min_32_chars
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=another_strong_secret_min_32_chars
JWT_REFRESH_EXPIRE=30d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=noreply@devportfolio.com

ALLOWED_ORIGINS=http://localhost:3000
PROFILE_SERVICE_URL=http://localhost:5000
\\\

4. Create the database:
\\\sql
CREATE DATABASE auth_db;
\\\

5. Start the service:
\\\ash
npm start
\\\

For development with auto-reload:
\\\ash
npm run dev
\\\

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | \/api/auth/register\ | Register new user | No |
| POST | \/api/auth/login\ | User login | No |
| POST | \/api/auth/logout\ | User logout | Yes |
| POST | \/api/auth/refresh\ | Refresh access token | No |
| POST | \/api/auth/forgot-password\ | Request password reset | No |
| POST | \/api/auth/reset-password/:token\ | Reset password | No |

### User Profile

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | \/api/auth/profile\ | Get user profile | Yes |
| PUT | \/api/auth/profile\ | Update user profile | Yes |
| PUT | \/api/auth/password\ | Change password | Yes |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | \/\ | Service health check |

## 📝 Example Requests

### Register
\\\ash
curl -X POST http://localhost:3001/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
\\\

### Login
\\\ash
curl -X POST http://localhost:3001/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
\\\

### Get Profile
\\\ash
curl -X GET http://localhost:3001/api/auth/profile \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
\\\

## 🗄️ Database Schema

### Users Table
\\\sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  is_verified BOOLEAN DEFAULT false,
  verification_token VARCHAR(255),
  reset_token VARCHAR(255),
  reset_token_expiry TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\\\

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- HTTP security headers with Helmet
- Rate limiting on authentication endpoints
- CORS configuration
- Input validation and sanitization
- SQL injection prevention with parameterized queries

## 🌐 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| PORT | Server port | No | 3001 |
| NODE_ENV | Environment (development/production) | No | development |
| DATABASE_URL | PostgreSQL connection string | Yes | - |
| JWT_SECRET | Secret for signing JWT tokens | Yes | - |
| JWT_EXPIRE | JWT token expiration time | No | 7d |
| JWT_REFRESH_SECRET | Secret for refresh tokens | Yes | - |
| JWT_REFRESH_EXPIRE | Refresh token expiration | No | 30d |
| EMAIL_HOST | SMTP server host | Yes | - |
| EMAIL_PORT | SMTP server port | No | 587 |
| EMAIL_USER | SMTP username | Yes | - |
| EMAIL_PASSWORD | SMTP password | Yes | - |
| EMAIL_FROM | Sender email address | Yes | - |
| ALLOWED_ORIGINS | CORS allowed origins | No | * |
| PROFILE_SERVICE_URL | Profile service URL | No | - |

## 🚀 Deployment

### Railway

1. Push your code to GitHub
2. Connect your GitHub repository to Railway
3. Add environment variables in Railway dashboard
4. Deploy!

### Render

1. Push your code to GitHub
2. Create a new Web Service in Render
3. Connect your repository
4. Add environment variables
5. Deploy!

### Docker

\\\dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3001
CMD ["npm", "start"]
\\\

Build and run:
\\\ash
docker build -t auth-service .
docker run -p 3001:3001 --env-file .env auth-service
\\\

## 📊 Project Structure

\\\
auth-service/
├── src/
│   ├── config/
│   │   └── database.js       # Database configuration
│   ├── controllers/
│   │   └── authController.js # Authentication logic
│   ├── middleware/
│   │   ├── auth.js           # JWT verification
│   │   ├── validation.js     # Input validation
│   │   └── rateLimit.js      # Rate limiting
│   ├── models/
│   │   └── User.js           # User model
│   ├── routes/
│   │   └── auth.js           # API routes
│   ├── services/
│   │   └── emailService.js   # Email functionality
│   └── server.js             # Entry point
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
└── README.md
\\\

## 🧪 Testing

\\\ash
npm test
\\\

## 📄 License

MIT

## 👤 Author

Your Name
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show your support

Give a ⭐️ if this project helped you!
