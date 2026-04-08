import { useState, useEffect } from 'react'
import Layout from '../layouts/Layout'
import { getDashboardStats } from '../services/adminService'
import '../styles/DashboardPage.css'

export default function DashboardPage() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getDashboardStats()
      setStats(data)
    } catch (err) {
      setError('Failed to load dashboard stats. Please try again.')
      console.error('Dashboard error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="dashboard-container">
          <div className="loading">Loading dashboard...</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <button onClick={fetchDashboardStats} className="refresh-button">
            🔄 Refresh
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h3>{stats.totalUsers || 0}</h3>
                <p>Total Users</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📝</div>
              <div className="stat-content">
                <h3>{stats.totalPosts || 0}</h3>
                <p>Total Posts</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🤝</div>
              <div className="stat-content">
                <h3>{stats.pendingFriendRequests || 0}</h3>
                <p>Pending Friend Requests</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">🚨</div>
              <div className="stat-content">
                <h3>{stats.totalReports || 0}</h3>
                <p>Total Reports</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <h3>{stats.activeUsers || 0}</h3>
                <p>Active Users</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <h3>{stats.totalFriends || 0}</h3>
                <p>Total Friendships</p>
              </div>
            </div>
          </div>
        )}

        <div className="dashboard-sections">
          <div className="section-card">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <a href="/users" className="action-link">Manage Users</a>
              <a href="/posts" className="action-link">Manage Posts</a>
              <a href="/friends" className="action-link">Review Friend Requests</a>
              <a href="/reports" className="action-link">Handle Reports</a>
            </div>
          </div>

          <div className="section-card">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-icon">👤</span>
                <span>New user registered</span>
                <span className="activity-time">2 hours ago</span>
              </div>
              <div className="activity-item">
                <span className="activity-icon">📝</span>
                <span>New post created</span>
                <span className="activity-time">4 hours ago</span>
              </div>
              <div className="activity-item">
                <span className="activity-icon">🚨</span>
                <span>Report submitted</span>
                <span className="activity-time">6 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}