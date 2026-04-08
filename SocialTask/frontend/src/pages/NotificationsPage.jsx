import { useState, useEffect } from 'react'
import Layout from '../layouts/Layout'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    // MOCK DATA: Replace with backend call: apiClient.get('/notifications')
    setNotifications([
      { id: 1, type: 'like', text: 'Ankita liked your post.', time: '2 mins ago' },
      { id: 2, type: 'comment', text: 'Aniket commented on your photo.', time: '1 hour ago' },
      { id: 3, type: 'friend', text: 'Ankita sent you a friend request.', time: '3 hours ago' },
      { id: 4, type: 'message', text: 'You have a new message from Support.', time: '1 day ago' },
    ])
  }, [])

  const getIcon = (type) => {
    switch(type) {
      case 'like': return '❤️';
      case 'comment': return '💬';
      case 'friend': return '🤝';
      case 'message': return '✉️';
      default: return '🔔';
    }
  }

  return (
    <Layout>
      <div style={{ maxWidth: '800px', margin: '20px auto', background: '#fff', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px', marginTop: 0 }}>Notifications</h2>
        {notifications.map(n => (
          <div key={n.id} style={{ display: 'flex', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid #eee' }}>
            <span style={{ fontSize: '1.5rem', marginRight: '15px' }}>{getIcon(n.type)}</span>
            <div style={{ flex: 1 }}><strong>{n.text}</strong></div>
            <span style={{ color: '#888', fontSize: '0.85rem' }}>{n.time}</span>
          </div>
        ))}
      </div>
    </Layout>
  )
}