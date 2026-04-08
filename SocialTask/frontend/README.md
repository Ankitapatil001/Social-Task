# Admin Panel Frontend

A modern, clean React + Vite frontend for a social networking platform's admin panel.

## Features

- **Authentication**: Login and Register for admin users with JWT token handling
- **Dashboard**: Overview of platform statistics and quick actions
- **Users Management**: View, edit, and delete user accounts
- **Posts Management**: View, edit, and delete posts
- **Friends Management**: Review and manage friend requests
- **Reports Management**: Handle user reports and ban problematic users
- **Responsive Design**: Mobile-friendly admin interface
- **Real-time Updates**: Dynamic data loading from backend APIs

## Project Structure

```
src/
├── assets/              # Images, icons, etc.
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── PostCard.jsx
│   └── FriendCard.jsx
├── layouts/
│   └── Layout.jsx
├── pages/               # Authentication and admin management pages
│   ├── AdminLoginPage.jsx    # Admin login form
│   ├── AdminRegisterPage.jsx # Admin registration form
│   ├── UserLoginPage.jsx     # User login form
│   ├── UserRegisterPage.jsx  # User registration form
│   ├── UserDashboardPage.jsx # User dashboard placeholder
│   ├── DashboardPage.jsx     # Admin dashboard with stats
│   ├── UsersPage.jsx         # User management (CRUD)
│   ├── PostsPage.jsx         # Post management (CRUD)
│   ├── FriendsPage.jsx       # Friend requests management
│   └── ReportsPage.jsx       # Reports and user banning
├── routes/
│   └── ProtectedRoute.jsx
├── services/            # API calls
│   ├── apiClient.js     # Axios instance + JWT interceptor
│   ├── authService.js   # Admin and user authentication API calls
│   └── adminService.js  # All admin API endpoints
├── styles/              # CSS files (all organized)
│   ├── index.css
│   ├── App.css
│   ├── Navbar.css
│   ├── Layout.css
│   ├── PostCard.css
│   ├── FriendCard.css
│   ├── AuthPage.css
│   ├── DashboardPage.css
│   ├── UsersPage.css
│   ├── PostsPage.css
│   ├── FriendsPage.css
│   └── ReportsPage.css
├── App.jsx
└── main.jsx
```

## Available Routes

| Route | Page | Protection |
|-------|------|------------|
| `/admin/login` | Admin Login Page | Public |
| `/admin/register` | Admin Register Page | Public |
| `/user/login` | User Login Page | Public |
| `/user/register` | User Register Page | Public |
| `/user/dashboard` | User Dashboard (Placeholder) | Public |
| `/dashboard` | Admin Dashboard (Protected) | Protected |
| `/users` | Users Management (Protected) | Protected |
| `/posts` | Posts Management (Protected) | Protected |
| `/friends` | Friend Requests Management (Protected) | Protected |
| `/reports` | Reports Management (Protected) | Protected |

## Installation

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Setup

1. Clone the repository
```bash
cd frontend
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory (optional, defaults to http://localhost:8080):
```bash
cp .env.example .env
```

4. Update `.env` if using a different API base URL:
```
VITE_API_BASE_URL=http://your-api-url:port
```

## Running the Application

### Development
```bash
npm run dev
```
The application will automatically open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Usage

### Authentication
- **Admin Registration**: Create a new admin account and get redirected to admin login
- **Admin Login**: Login with admin email and password to access admin panel
- **User Registration**: Create a new user account and get redirected to user login
- **User Login**: Login with user email and password to access user portal
- **Logout**: Click the Logout button in the navbar

### Admin Features

#### Dashboard
- View platform statistics (total users, posts, friend requests, reports)
- Quick access to all management sections
- Real-time data from backend APIs

#### Users Management
- View all registered users in a table format
- Edit user details (name, email, bio)
- Delete user accounts
- Search and filter users

#### Posts Management
- View all posts in card format
- Edit post content
- Delete inappropriate posts
- View post author and creation date

#### Friends Management
- Review pending friend requests
- Accept or reject friend requests
- View request details (requester and recipient)
- Manage platform relationships

#### Reports Management
- View all user reports
- Review reported content and reasons
- Ban problematic users
- Track moderation actions

#### Navbar
- Navigation links to all admin sections
- Active page indicator
- Logout button

## API Integration

The frontend uses Axios to communicate with the backend. The API client is configured in `src/services/apiClient.js`.

### Base URL
- Development: `http://localhost:8080`
- Update in `.env` file for production

### Authentication
- JWT tokens are stored in localStorage
- Tokens are automatically attached to all API requests
- Protected routes redirect to login if no token is present

### API Endpoints Used

**Admin Authentication:**
- `POST /auth/admin/register` - Register new admin user
- `POST /auth/admin/login` - Login admin user

**User Authentication:**
- `POST /auth/user/register` - Register new regular user
- `POST /auth/user/login` - Login regular user

**Admin Dashboard:**
- `GET /admin/dashboard` - Get dashboard statistics

**Users Management:**
- `GET /admin/users` - Get all users
- `PUT /admin/users/:id` - Update user details
- `DELETE /admin/users/:id` - Delete user account

**Posts Management:**
- `GET /admin/posts` - Get all posts
- `PUT /admin/posts/:id` - Update post content
- `DELETE /admin/posts/:id` - Delete post

**Friends Management:**
- `GET /admin/friend-requests` - Get all friend requests
- `POST /admin/friend-requests/:id/accept` - Accept friend request
- `POST /admin/friend-requests/:id/reject` - Reject friend request

**Reports Management:**
- `GET /admin/reports` - Get all user reports
- `POST /admin/users/:id/ban` - Ban a user

## Styling

The application uses modern CSS with:
- CSS Custom Properties (variables) for colors
- Flexbox and CSS Grid for layouts
- Responsive design with media queries
- Smooth transitions and hover effects
- Clean, minimal modern UI

### Color Scheme
- Primary: `#0066cc` (Blue)
- Secondary: `#f0f2f5` (Light Gray)
- Text: `#262626` (Dark)
- Light Text: `#65676b` (Gray)
- Border: `#ccc` (Light Border)

## Components Overview

### Navbar
- Logo with icon
- Navigation menu with active states
- Search bar (UI only)
- Logout button

### Layout
- Wrapper component with Navbar
- Content area with proper spacing

### PostCard
- Author info with avatar
- Post content and image
- Like count and statistics
- Action buttons (Like, Comment, Share)

### FriendCard
- User avatar with initial
- Name and status
- Optional action buttons (Accept/Reject)

## Authentication Flow

1. User fills registration form
2. Data is sent to `/auth/user/register`
3. Server responds with JWT token
4. Token is stored in localStorage
5. User is redirected to home page
6. All subsequent requests include the token in headers

### Protected Routes
- Routes check for token in localStorage
- If no token, user is redirected to login page
- All dashboard pages are protected

## Error Handling

- Error messages are displayed to users on auth failures
- Loading states are shown while fetching data
- Network errors are caught and displayed
- Input validation on forms

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Instructions for contributing to the project:
1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT License

## Support

For issues or questions, please contact the development team.

## Future Enhancements

- Real-time dashboard updates with WebSockets
- Advanced user search and filtering
- Bulk user/post management operations
- Report analytics and trends
- Admin activity logging
- Email notifications for admin actions
- Advanced moderation tools
- Platform analytics and insights
- Theme customization for admin panel
- Accessibility improvements
