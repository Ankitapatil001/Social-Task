import { useState, useEffect } from 'react'
import Layout from '../layouts/Layout'
import { getFriendRequests, acceptFriendRequest, rejectFriendRequest } from '../services/adminService'
import '../styles/FriendsPage.css'

export default function FriendsPage() {
  const [friendRequests, setFriendRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchFriendRequests()
  }, [])

  const fetchFriendRequests = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getFriendRequests()
      setFriendRequests(data)
    } catch (err) {
      setError('Failed to load friend requests. Please try again.')
      console.error('Friend requests error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAccept = async (requestId) => {
    try {
      await acceptFriendRequest(requestId)
      setFriendRequests(friendRequests.filter(request => request.id !== requestId))
    } catch (err) {
      setError('Failed to accept friend request. Please try again.')
      console.error('Accept friend request error:', err)
    }
  }

  const handleReject = async (requestId) => {
    try {
      await rejectFriendRequest(requestId)
      setFriendRequests(friendRequests.filter(request => request.id !== requestId))
    } catch (err) {
      setError('Failed to reject friend request. Please try again.')
      console.error('Reject friend request error:', err)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="friends-container">
          <div className="loading">Loading friend requests...</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="friends-container">
        <div className="friends-header">
          <h1>Friend Requests Management</h1>
          <button onClick={fetchFriendRequests} className="refresh-button">
            🔄 Refresh
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="requests-list">
          {friendRequests.map(request => (
            <div key={request.id} className="request-card">
              <div className="request-info">
                <div className="requester-avatar">
                  {request.requester?.name?.charAt(0) || 'U'}
                </div>
                <div className="request-details">
                  <h3>{request.requester?.name || 'Unknown User'}</h3>
                  <p className="requester-email">{request.requester?.email || 'No email'}</p>
                  <p className="request-date">
                    Requested on: {request.createdAt ? new Date(request.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>

              <div className="request-actions">
                <button
                  onClick={() => handleAccept(request.id)}
                  className="accept-button"
                >
                  ✅ Accept
                </button>
                <button
                  onClick={() => handleReject(request.id)}
                  className="reject-button"
                >
                  ❌ Reject
                </button>
              </div>
            </div>
          ))}
        </div>

        {friendRequests.length === 0 && !loading && (
          <div className="no-requests">No pending friend requests</div>
        )}
      </div>
    </Layout>
  )
}
