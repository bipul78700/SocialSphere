# Quick Setup Guide

## Prerequisites Checklist
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed locally OR MongoDB Atlas account
- [ ] Git (optional, for version control)

## Quick Start (5 minutes)

### 1. Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
# Copy .env.example to .env and fill in your values
# Windows: copy .env.example .env
# Mac/Linux: cp .env.example .env

# Create uploads directory
mkdir uploads

# Start backend server
npm run dev
```

**Backend should be running on:** `http://localhost:5000`

### 2. Frontend Setup (New Terminal)
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
# Windows: echo REACT_APP_API_URL=http://localhost:5000/api > .env
# Mac/Linux: echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start frontend server
npm start
```

**Frontend should open automatically on:** `http://localhost:3000`

## Troubleshooting

### Backend Issues

**Port already in use:**
- Change PORT in `.env` file to a different port (e.g., 5001)
- Update frontend `.env` accordingly

**MongoDB connection error:**
- Make sure MongoDB is running locally: `mongod`
- Or use MongoDB Atlas connection string in `.env`

**Module not found errors:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Frontend Issues

**Cannot connect to API:**
- Check backend is running on correct port
- Verify `REACT_APP_API_URL` in `.env` matches backend URL
- Restart frontend server after changing `.env`

**Images not loading:**
- Make sure backend `uploads` folder exists
- Check image paths in browser console
- Verify CORS is enabled in backend

## Testing the App

1. Open `http://localhost:3000`
2. Click "Register" to create an account
3. Fill in username, email, and password
4. After registration, you'll be logged in automatically
5. Create your first post!
6. Explore other users' profiles and follow them

## Next Steps

- Read the full README.md for detailed documentation
- Check API endpoints in README.md
- Deploy to production using deployment guide
