import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { logout } from '../services/authService'
import '../styles/DashboardPage.css'

export default function UserDashboardPage() {
  const [userData, setUserData] = useState({ id: null, email: null })
  const navigate = useNavigate()

  useEffect(() => {
    const userId = localStorage.getItem('userId')
    const userEmail = localStorage.getItem('userEmail')
    if (userId && userEmail) {
      setUserData({ id: userId, email: userEmail })
    }
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/user/login')
  }

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <h2>👤 User Portal</h2>
        </div>
        <div className="navbar-actions">
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Welcome to User Portal</h1>
          <p>This is a placeholder for user functionality</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>User ID</h3>
            <p>{userData?.id || 'N/A'}</p>
          </div>
          <div className="stat-card">
            <h3>Email</h3>
            <p>{userData?.email || 'user@example.com'}</p>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>User Features</h2>
          <p>User functionality will be implemented here.</p>
          <p>For now, this serves as a landing page after user login.</p>
        </div>
      </div>
    </div>
  )
}