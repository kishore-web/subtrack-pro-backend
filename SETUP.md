# 🚀 SubTrack Pro Backend Setup Guide

## Quick Setup Steps

### 1. Install Dependencies ✅
```bash
npm install
```

### 2. Configure Environment Variables ⚙️
Edit `.env` file with your actual credentials:

```env
# Server Configuration
PORT=5001
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/subtrack-pro?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your-very-strong-secret-key-here
JWT_EXPIRE=7d

# CORS Configuration
FRONTEND_URL=http://localhost:5173
```

### 3. Set Up MongoDB Atlas 📊
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier)
4. Create a database user with username and password
5. Add your IP address to the whitelist (or use 0.0.0.0/0 for development)
6. Get your connection string and replace `username:password` with your actual credentials

### 4. Start the Server 🏃‍♂️
```bash
npm run dev
```

Server will start on `http://localhost:5001`

### 5. Test the API 🧪
- Health check: `GET http://localhost:5001/health`
- Full API examples: See `api-examples.http` file

## API Endpoints Summary

| Method | Endpoint | Description | Auth Required |
|--------|-----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |
| GET | `/api/subscriptions` | Get user subscriptions | Yes |
| POST | `/api/subscriptions` | Add subscription | Yes |
| PUT | `/api/subscriptions/:id` | Update subscription | Yes |
| DELETE | `/api/subscriptions/:id` | Delete subscription | Yes |
| GET | `/api/subscriptions/stats` | Get statistics | Yes |

## Frontend Integration 🔗

To connect your React frontend:

1. Update your frontend API base URL to `http://localhost:5001`
2. Include JWT token in Authorization header: `Bearer <token>`
3. Handle authentication state in your frontend

Example API call from frontend:
```javascript
const API_BASE_URL = 'http://localhost:5001';

// Login
const login = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  localStorage.setItem('token', data.data.token);
  return data;
};

// Get subscriptions
const getSubscriptions = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE_URL}/api/subscriptions`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return await response.json();
};
```

## Production Deployment 🌐

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/subtrack-pro
JWT_SECRET=your-very-strong-secret-key-here
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-domain.com
```

### Deployment Steps
1. Set up MongoDB Atlas production cluster
2. Configure environment variables
3. Deploy to your hosting platform (Heroku, Vercel, AWS, etc.)
4. Update frontend API URL to production endpoint

## Security Notes 🔒

- Always use HTTPS in production
- Keep JWT secret key secure and strong
- Regularly update dependencies
- Monitor MongoDB Atlas for security alerts
- Implement proper error logging in production

## Troubleshooting 🔧

### Common Issues

1. **Port already in use**: Change PORT in .env file
2. **MongoDB connection failed**: Check MONGODB_URI and IP whitelist
3. **JWT errors**: Verify JWT_SECRET is set
4. **CORS errors**: Update FRONTEND_URL in .env

### Getting Help

- Check server logs for detailed error messages
- Verify all environment variables are set correctly
- Ensure MongoDB Atlas IP whitelist includes your development IP

---

**Your SubTrack Pro backend is ready! 🎉**
