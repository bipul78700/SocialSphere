# SocialSphere - Social Media Mini App

A full-stack social media application built with React, Node.js, Express.js, and MongoDB.

## Tech Stack

- **Frontend**: React, HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer

## Project Structure

```
SocialSphere/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── postController.js
│   │   └── commentController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── posts.js
│   │   └── comments.js
│   ├── utils/
│   │   └── jwt.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Feed.js
    │   │   ├── Profile.js
    │   │   ├── CreatePost.js
    │   │   ├── Post.js
    │   │   ├── Comment.js
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── LoginPage.js
    │   │   ├── RegisterPage.js
    │   │   ├── FeedPage.js
    │   │   └── ProfilePage.js
    │   ├── services/
    │   │   └── api.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── utils/
    │   │   └── PrivateRoute.js
    │   ├── App.js
    ├── package.json
    └── .env.example
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MongoDB (local installation or MongoDB Atlas account) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)
- npm or yarn package manager

### Step 1: Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

4. Edit `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/socialsphere
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/socialsphere
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

5. Create `uploads` folder for storing images:
```bash
mkdir uploads
```

6. Start the server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Step 2: Frontend Setup

1. Open a new terminal and navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
# Windows
echo REACT_APP_API_URL=http://localhost:5000/api > .env

# Mac/Linux
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

Or manually create `.env` file with:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

### Step 3: Testing the Application

1. Open `http://localhost:3000` in your browser
2. Register a new account
3. Login with your credentials
4. Create posts, follow users, and explore the features!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users
- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/profile` - Update profile (protected)
- `POST /api/users/:userId/follow` - Follow user (protected)
- `POST /api/users/:userId/unfollow` - Unfollow user (protected)
- `GET /api/users/search?q=query` - Search users (protected)

### Posts
- `POST /api/posts` - Create post (protected)
- `GET /api/posts` - Get feed (protected)
- `GET /api/posts/user/:userId` - Get user's posts (protected)
- `GET /api/posts/:postId` - Get single post (protected)
- `DELETE /api/posts/:postId` - Delete post (protected)
- `POST /api/posts/:postId/like` - Like post (protected)
- `POST /api/posts/:postId/unlike` - Unlike post (protected)

### Comments
- `POST /api/comments` - Create comment (protected)
- `GET /api/comments/post/:postId` - Get post comments (protected)
- `DELETE /api/comments/:commentId` - Delete comment (protected)

## Deployment

### Backend Deployment (Heroku/Railway/Render)

#### Option 1: Railway
1. Sign up at [Railway](https://railway.app/)
2. Create new project and connect your GitHub repository
3. Add environment variables:
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - A strong secret key
   - `PORT` - Railway will set this automatically
4. Deploy and get your backend URL

#### Option 2: Render
1. Sign up at [Render](https://render.com/)
2. Create new Web Service
3. Connect your repository
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variables (same as Railway)
7. Deploy

#### Option 3: Heroku
1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret_key
```
5. Deploy: `git push heroku main`

### Frontend Deployment (Vercel/Netlify)

#### Option 1: Vercel
1. Sign up at [Vercel](https://vercel.com/)
2. Import your GitHub repository
3. Set root directory to `frontend`
4. Add environment variable:
   - `REACT_APP_API_URL` - Your deployed backend URL
5. Deploy

#### Option 2: Netlify
1. Sign up at [Netlify](https://www.netlify.com/)
2. Connect your repository
3. Set build settings:
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/build`
4. Add environment variable:
   - `REACT_APP_API_URL` - Your deployed backend URL
5. Deploy

### Important Notes for Deployment

1. **MongoDB Atlas Setup**:
   - Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Whitelist IP addresses (0.0.0.0/0 for all IPs)
   - Create database user
   - Get connection string and use it in `MONGODB_URI`

2. **CORS Configuration**:
   - Update CORS settings in `backend/server.js` to allow your frontend domain

3. **File Uploads**:
   - For production, consider using cloud storage (AWS S3, Cloudinary) instead of local storage
   - Update `upload.js` middleware accordingly

4. **Environment Variables**:
   - Never commit `.env` files to Git
   - Use platform-specific environment variable settings

## Features

- ✅ User Authentication (Register/Login)
- ✅ JWT Authentication
- ✅ User Profiles
- ✅ Create/Delete Posts
- ✅ Like/Unlike Posts
- ✅ Comments
- ✅ Follow/Unfollow Users
- ✅ Feed (Posts from followed users)
- ✅ Image Upload
