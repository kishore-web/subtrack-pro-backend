# SubTrack Pro Backend API 🚀

A production-ready REST API for SubTrack Pro - a multi-user subscription tracker SaaS application. Built with Node.js, Express.js, and MongoDB Atlas.

## ✨ Features

- **🔐 Secure Authentication**: JWT-based authentication with password hashing
- **📊 Subscription Management**: Full CRUD operations for subscriptions
- **📈 Analytics & Statistics**: Real-time spending analytics and category breakdowns
- **🛡️ Security First**: Helmet, rate limiting, CORS, and input validation
- **📱 Multi-User Support**: Each user has isolated subscription data
- **🔄 Auto Status Updates**: Automatically calculates subscription status (Active, Due Soon, Expired)
- **📝 Comprehensive Validation**: Joi-based request validation with detailed error messages

## 🛠️ Tech Stack

- **Runtime**: Node.js 16+
- **Framework**: Express.js
- **Database**: MongoDB Atlas (Cloud)
- **ODM**: Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs, Helmet, express-rate-limit
- **Validation**: Joi
- **Environment**: dotenv

## 📁 Project Structure

```
subtrack-pro-backend/
├── controllers/              # Route controllers
│   ├── authController.js     # Authentication logic
│   └── subscriptionController.js  # Subscription CRUD & stats
├── models/                   # Mongoose schemas
│   ├── User.js              # User model with password hashing
│   └── Subscription.js      # Subscription model with auto status
├── routes/                   # API routes
│   ├── authRoutes.js        # Authentication endpoints
│   └── subscriptionRoutes.js  # Subscription endpoints
├── middleware/               # Custom middleware
│   ├── authMiddleware.js    # JWT verification
│   ├── errorHandler.js      # Centralized error handling
│   └── validateRequest.js   # Request validation with Joi
├── config/                   # Configuration files
│   └── db.js                # MongoDB connection
├── .env                      # Environment variables
├── .env.example              # Environment template
├── server.js                 # Express server setup
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 16 or higher
- MongoDB Atlas account (free tier works)
- Git

### 2. Clone and Install
```bash
git clone <repository-url>
cd subtrack-pro-backend
npm install
```

### 3. Environment Setup
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/subtrack-pro?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

### 4. Start the Server
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2023-09-01T12:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <jwt_token>
```

### Subscription Endpoints

#### Get All Subscriptions
```http
GET /api/subscriptions
Authorization: Bearer <jwt_token>
```

#### Add Subscription
```http
POST /api/subscriptions
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "serviceName": "Netflix",
  "category": "Entertainment",
  "price": 649,
  "billingCycle": "Monthly",
  "renewalDate": "2024-12-15",
  "currency": "INR"
}
```

#### Update Subscription
```http
PUT /api/subscriptions/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "price": 799,
  "renewalDate": "2024-12-20"
}
```

#### Delete Subscription
```http
DELETE /api/subscriptions/:id
Authorization: Bearer <jwt_token>
```

#### Get Statistics
```http
GET /api/subscriptions/stats
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "monthlyTotal": 3247,
    "yearlyTotal": 38964,
    "activeSubscriptions": 5,
    "nextRenewal": "2024-12-15T00:00:00.000Z",
    "categoryBreakdown": [
      {
        "category": "Entertainment",
        "monthlyTotal": 1298,
        "count": 2
      },
      {
        "category": "Productivity",
        "monthlyTotal": 1999,
        "count": 2
      },
      {
        "category": "Music",
        "monthlyTotal": 119,
        "count": 1
      }
    ]
  }
}
```

### Health Check
```http
GET /health
```

## 📊 Data Models

### User Model
```javascript
{
  name: String (required, max 50 chars),
  email: String (required, unique, valid email),
  password: String (required, hashed, min 6 chars),
  subscriptions: [ObjectId] (references Subscription),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Subscription Model
```javascript
{
  userId: ObjectId (required, ref: User),
  serviceName: String (required, max 100 chars),
  category: String (required, enum: [
    'Entertainment', 'Productivity', 'Tools', 'Education',
    'Health & Fitness', 'Music', 'News', 'Gaming', 'Other'
  ]),
  price: Number (required, min 0),
  billingCycle: String (required, enum: ['Monthly', 'Yearly']),
  renewalDate: Date (required),
  currency: String (default: 'INR', enum: ['INR', 'USD', 'EUR']),
  status: String (auto-calculated, enum: ['Active', 'Expired', 'Due Soon']),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds (12)
- **JWT Authentication**: Secure token-based authentication
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS Protection**: Configured for frontend domain
- **Helmet Security**: Security headers and protections
- **Input Validation**: Comprehensive Joi validation
- **Error Handling**: Centralized error handling without sensitive data leaks

## 🧪 Business Logic

### Subscription Status Calculation
- **Active**: Renewal date > 7 days from today
- **Due Soon**: Renewal date ≤ 7 days from today
- **Expired**: Renewal date < today

### Statistics Calculations
- **Monthly Total**: Sum of monthly costs (yearly subscriptions divided by 12)
- **Yearly Total**: Sum of yearly costs (monthly subscriptions multiplied by 12)
- **Active Subscriptions**: Count of Active + Due Soon subscriptions
- **Next Renewal**: Earliest renewal date among active subscriptions
- **Category Breakdown**: Monthly spending and count per category

## 🛠️ Development

### Available Scripts
```bash
npm start      # Start production server
npm run dev    # Start development server with nodemon
npm test       # Run tests (when implemented)
```

### Environment Variables
| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment mode | development |
| MONGODB_URI | MongoDB connection string | Required |
| JWT_SECRET | JWT signing secret | Required |
| JWT_EXPIRE | JWT expiration time | 7d |
| FRONTEND_URL | Allowed CORS origin | http://localhost:5173 |

## 🚀 Deployment

### Production Setup
1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure MongoDB Atlas with proper IP whitelist
4. Set up proper CORS origin for your frontend
5. Consider using a process manager like PM2

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/subtrack-pro
JWT_SECRET=your-very-strong-secret-key-here
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-domain.com
```

## 📝 Error Handling

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ ... ] // Only for validation errors
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation above
- Review the error messages for debugging

---

Built with ❤️ for SubTrack Pro SaaS Application
# subtrack-pro-backend
