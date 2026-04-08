# Quick Start Guide

Get your Social Network frontend running in 5 minutes!

## Installation & Setup

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install all dependencies
npm install

# 3. (Optional) Create .env file for custom API URL
cp .env.example .env
# Edit .env if you have a custom API URL, otherwise defaults to http://localhost:8080

# 4. Start the development server
npm run dev
```

The app will automatically open at **http://localhost:3000**

## What You Get

Click through these links after starting the app:

| Page | URL | Features |
|------|-----|----------|
| **Login** | /login | Create account or login with demo credentials |
| **Home** | /home | View feed, create posts, see trending topics |
| **Profile** | /profile | Edit profile, view friends, see your posts |
| **Friends** | /friends | Manage friends and friend requests |
| **Messages** | /messages | Chat interface with users |
| **Notifications** | /notifications | View all notifications |

## Test The App

### Using Mock Data
Currently, the app displays mock data from the frontend:
- No backend required to see the UI
- All pages are fully functional with sample data
- Perfect for UI testing and frontend development

### Connect to Real Backend
When your backend is ready:
1. Update the API base URL in `.env`:
   ```
   VITE_API_BASE_URL=http://your-backend-url:port
   ```
2. The app will automatically use the real API endpoints

## API Integration

The frontend is ready to connect to your backend:

```javascript
// Services handle all API calls (in src/services/)
import { login, register } from './services/authService'
import { getPosts, createPost } from './services/postService'
import { getFriends, getFriendRequests } from './services/friendService'
```

All API calls include JWT token authentication through axios interceptor.

## Available Scripts

```bash
# Development (hot reloading)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Lint code (if configured)
npm run lint
```

## Project Structure at a Glance

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── PostCard.jsx
│   │   └── FriendCard.jsx
│   ├── pages/              # Full page components
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── FriendsPage.jsx
│   │   ├── MessagesPage.jsx
│   │   └── NotificationsPage.jsx
│   ├── services/           # API communication
│   │   ├── apiClient.js    # Axios + token interceptor
│   │   ├── authService.js
│   │   ├── postService.js
│   │   ├── friendService.js
│   │   └── userService.js
│   ├── layouts/            # Layout wrapper
│   ├── routes/             # Route protection
│   ├── styles/             # CSS files (all organized)
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── .gitignore
└── README.md
```

## Key Features

✅ **Authentication**
- JWT token storage and management
- Protected routes
- Auto-attach token to API requests

✅ **Fully Responsive**
- Mobile, tablet, and desktop layouts
- Responsive navbar and sidebar
- Touch-friendly components

✅ **Clean UI**
- Minimal, modern design
- Consistent color scheme
- Smooth transitions and hover effects

✅ **Ready for Backend**
- All API services configured
- Error handling on failed calls
- Loading states on all data fetching

✅ **Reusable Components**
- PostCard - Display posts
- FriendCard - Display friend profiles
- Navbar - Navigation
- Layout - Page wrapper

## Troubleshooting

### Port 3000 already in use?
Vite will try port 3001, 3002, etc. Check the terminal output.

### Cannot GET / ?
Make sure you're accessing http://localhost:3000 (not just localhost)

### "Cannot find module" error?
Make sure you ran `npm install` first

### API requests failing?
- Check that backend is running on http://localhost:8080
- Or update the API URL in `.env`
- Check browser console for error messages

### Hot reload not working?
Try stopping dev server (Ctrl+C) and running `npm run dev` again

## Next Steps

1. **Connect Backend**
   - Update API endpoints in `src/services/` files
   - Test with real data

2. **Customize**
   - Update colors in `src/styles/index.css`
   - Modify component layouts as needed
   - Add your logo/branding

3. **Extend Features**
   - Add image upload
   - Implement real-time notifications with WebSockets
   - Add more pages or components

4. **Deploy**
   - Run `npm run build` for production
   - Deploy the `dist` folder to hosting

## Need Help?

Refer to the full [README.md](./README.md) for detailed documentation.

---

**Happy coding!** 🚀
