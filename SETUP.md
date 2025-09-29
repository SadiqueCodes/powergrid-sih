# POWERGRID Smart Helpdesk Setup Guide

This guide will help you set up and run the complete POWERGRID Smart Helpdesk solution locally for development and testing.

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed on your system:

- **Node.js** (v16.0 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Redis** (v6.0 or higher) - [Download](https://redis.io/download)
- **Git** - [Download](https://git-scm.com/)
- **Expo CLI** (for mobile development) - `npm install -g @expo/cli`

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd powergrid-sih

# Install all dependencies
npm run install-all
```

### 2. Database Setup

```bash
# Start MongoDB (if not running as service)
mongod

# Start Redis (if not running as service)
redis-server

# Seed the database with sample data
cd server
npm run db:seed
```

### 3. Environment Configuration

Create environment files with your configurations:

#### Backend (.env in /server/)
```bash
cp server/.env.example server/.env
```

Edit `server/.env` with your settings:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/powergrid_helpdesk
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM="POWERGRID Helpdesk <noreply@powergrid.in>"

# SMS Configuration (Optional - Twilio)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

#### Frontend (.env in /client/)
```bash
# Create client environment file
echo "REACT_APP_API_URL=http://localhost:5000/api" > client/.env
```

#### Mobile App (.env in /mobile/)
```bash
# Create mobile environment file
echo "EXPO_PUBLIC_API_URL=http://localhost:5000/api" > mobile/.env
```

### 4. Start the Services

Open 3 separate terminal windows:

#### Terminal 1 - Backend Server
```bash
cd server
npm run dev
```

#### Terminal 2 - Web Application
```bash
cd client
npm start
```

#### Terminal 3 - Mobile App
```bash
cd mobile
npm start
```

### 5. Access the Applications

- **Web Application**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Mobile App**: Use Expo Go app to scan QR code or run on simulator

## 🔐 Default Login Credentials

After running the database seeder, you can use these credentials:

| Role | Email | Password | Description |
|------|-------|----------|-------------|
| **Admin** | admin@powergrid.in | admin123 | Full system access |
| **Employee** | employee@powergrid.in | password123 | Employee portal access |
| **Technician** | technician@powergrid.in | tech123 | IT support technician |
| **Manager** | manager@powergrid.in | manager123 | Team manager access |

## 🏗️ Project Structure

```
powergrid-sih/
├── server/                 # Backend API (Node.js + Express)
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── services/          # Business logic services
│   ├── middleware/        # Express middlewares
│   ├── utils/            # Utility functions
│   └── scripts/          # Database scripts
├── client/               # Web Application (React.js)
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── contexts/     # React contexts
│   │   ├── services/     # API services
│   │   └── utils/        # Utility functions
│   └── public/           # Static files
├── mobile/               # Mobile App (React Native + Expo)
│   ├── src/
│   │   ├── screens/      # App screens
│   │   ├── components/   # Reusable components
│   │   ├── contexts/     # React contexts
│   │   ├── services/     # API services
│   │   └── utils/        # Utility functions
│   └── assets/           # Images, fonts, etc.
└── shared/               # Shared utilities (if any)
```

## 🔧 Development

### Adding New Features

1. **Backend API**: Add routes in `server/routes/`, models in `server/models/`, and services in `server/services/`
2. **Web Frontend**: Add pages in `client/src/pages/` and components in `client/src/components/`
3. **Mobile**: Add screens in `mobile/src/screens/` and components in `mobile/src/components/`

### Code Style

- Use ESLint and Prettier for code formatting
- Follow React hooks best practices
- Use TypeScript for better type safety (optional upgrade)

### Testing

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd client
npm test

# Mobile tests
cd mobile
npm test
```

## 📱 Mobile Development

### Running on Device

1. **Android**: 
   - Install Expo Go from Play Store
   - Scan QR code from terminal
   
2. **iOS**:
   - Install Expo Go from App Store
   - Scan QR code from terminal

### Building for Production

```bash
cd mobile
expo build:android  # Android APK
expo build:ios      # iOS IPA
```

## 🌐 Web Deployment

### Build for Production

```bash
# Build backend
cd server
npm run build  # If you add build scripts

# Build frontend
cd client
npm run build
```

## 🗄️ Database Management

### MongoDB Commands

```bash
# Connect to MongoDB shell
mongosh powergrid_helpdesk

# View collections
show collections

# View users
db.users.find().pretty()

# View tickets
db.tickets.find().pretty()

# Clear all data and reseed
cd server
npm run db:seed
```

### Redis Commands

```bash
# Connect to Redis
redis-cli

# View all keys
keys *

# Clear all Redis data
flushall
```

## 🚨 Troubleshooting

### Common Issues

1. **Port already in use**:
   ```bash
   # Kill process on port 5000
   lsof -ti:5000 | xargs kill -9
   
   # Kill process on port 3000
   lsof -ti:3000 | xargs kill -9
   ```

2. **MongoDB connection failed**:
   - Ensure MongoDB is running: `brew services start mongodb-community` (macOS)
   - Check connection string in `.env`

3. **Redis connection failed**:
   - Ensure Redis is running: `redis-server`
   - Check Redis URL in `.env`

4. **Expo/Mobile issues**:
   ```bash
   # Clear Expo cache
   expo r -c
   
   # Reset Metro bundler
   npx react-native start --reset-cache
   ```

5. **Node modules issues**:
   ```bash
   # Clean install
   rm -rf node_modules package-lock.json
   npm install
   ```

### Logs

- **Backend logs**: Check `server/logs/` directory
- **Frontend logs**: Browser console
- **Mobile logs**: Expo DevTools or React Native debugger

## 🔐 Security Notes

- Change default passwords in production
- Use environment variables for sensitive data
- Enable HTTPS in production
- Set up proper CORS policies
- Implement rate limiting
- Regular security updates

## 📞 Support

For technical support or questions about the POWERGRID Smart Helpdesk system:

- Check the troubleshooting section above
- Review API documentation at `http://localhost:5000/health`
- Check application logs for error details

## 🎯 SIH 2025 Submission

This solution addresses **SIH25195 - Smart Helpdesk Ticketing Solution for IT Services** with:

- ✅ Unified ticket ingestion from multiple sources (GLPI, Solman, email)
- ✅ AI-powered ticket classification and routing
- ✅ Bilingual support (Hindi primary, English secondary)
- ✅ Self-service resolution via AI chatbot
- ✅ Knowledge base with intelligent recommendations
- ✅ Web and mobile applications
- ✅ Email and SMS notification system
- ✅ Comprehensive admin dashboard and analytics

Ready to revolutionize POWERGRID's IT support experience! 🚀