import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import '../styles/Navbar.css'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userId')
    navigate('/user/login')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery)
      // Implement search navigation or API call here
    }
  }

  const isActive = (path) => location.pathname === path ? 'active' : ''

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/home" className="logo">
          <span className="logo-icon">🌐</span> SocialConnect
        </Link>
      </div>

      <form onSubmit={handleSearch} className="navbar-search">
        <input 
          type="text" 
          placeholder="Search users, posts, or groups..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </form>

      <ul className="navbar-links">
        <li><Link to="/home" className={isActive('/home')}>Home</Link></li>
        <li><Link to="/profile" className={isActive('/profile')}>Profile</Link></li>
        <li><Link to="/friends" className={isActive('/friends')}>Friends</Link></li>
        <li><Link to="/messages" className={isActive('/messages')}>Messages</Link></li>
        <li><Link to="/notifications" className={isActive('/notifications')}>Notifications</Link></li>
      </ul>
      <button onClick={handleLogout} className="logout-btn">Logout</button>
    </nav>
  )
}