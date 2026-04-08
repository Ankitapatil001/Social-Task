import { useState, useEffect } from 'react'
import Layout from '../layouts/Layout'
import { getReports, banUser } from '../services/adminService'
import '../styles/ReportsPage.css'

export default function ReportsPage() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getReports()
      setReports(data)
    } catch (err) {
      setError('Failed to load reports. Please try again.')
      console.error('Reports error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleBanUser = async (userId) => {
    if (!window.confirm('Are you sure you want to ban this user? This action cannot be undone.')) return

    try {
      await banUser(userId)
      setReports(reports.filter(report => report.reportedUser?.id !== userId))
    } catch (err) {
      setError('Failed to ban user. Please try again.')
      console.error('Ban user error:', err)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="reports-container">
          <div className="loading">Loading reports...</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="reports-container">
        <div className="reports-header">
          <h1>Reports Management</h1>
          <button onClick={fetchReports} className="refresh-button">
            🔄 Refresh
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="reports-list">
          {reports.map(report => (
            <div key={report.id} className="report-card">
              <div className="report-header">
                <div className="report-type">
                  <span className="type-badge">{report.type || 'General'}</span>
                  <span className="report-id">Report #{report.id}</span>
                </div>
                <div className="report-date">
                  {report.createdAt ? new Date(report.createdAt).toLocaleDateString() : 'N/A'}
                </div>
              </div>

              <div className="report-content">
                <p className="report-description">{report.description || report.reason || 'No description provided'}</p>
              </div>

              <div className="report-users">
                <div className="user-info">
                  <div className="user-label">Reported by:</div>
                  <div className="user-details">
                    <div className="user-avatar">
                      {report.reporter?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div className="user-name">{report.reporter?.name || 'Unknown'}</div>
                      <div className="user-email">{report.reporter?.email || 'No email'}</div>
                    </div>
                  </div>
                </div>

                <div className="user-info">
                  <div className="user-label">Reported user:</div>
                  <div className="user-details">
                    <div className="user-avatar">
                      {report.reportedUser?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <div className="user-name">{report.reportedUser?.name || 'Unknown'}</div>
                      <div className="user-email">{report.reportedUser?.email || 'No email'}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="report-actions">
                <button
                  onClick={() => handleBanUser(report.reportedUser?.id)}
                  className="ban-button"
                >
                  🚫 Ban User
                </button>
                <button className="dismiss-button">
                  ✅ Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>

        {reports.length === 0 && !loading && (
          <div className="no-reports">No reports found</div>
        )}
      </div>
    </Layout>
  )
}