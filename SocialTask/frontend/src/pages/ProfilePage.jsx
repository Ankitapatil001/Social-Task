import { useState, useEffect } from 'react'
import Layout from '../layouts/Layout'
import PostCard from '../components/PostCard'
import apiClient from '../services/apiClient'

export default function ProfilePage() {
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const userId = localStorage.getItem('userId')
    
    // Fetch user details from backend
    apiClient.get(`/users/${userId}`)
      .then(res => setUser(res.data))
      .catch(err => {
        console.error('Error fetching profile:', err)
        setUser({ name: 'Current User', bio: 'Welcome to your profile!', friends: [] }) // Fallback
      })

    // Fetch user's posts from backend
    apiClient.get(`/posts/user/${userId}`)
      .then(res => setPosts(res.data || []))
      .catch(err => console.error('Error fetching posts:', err))
  }, [])

  if (!user) return <Layout><div className="loading">Loading profile...</div></Layout>

  return (
    <Layout>
      <div className="profile-container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
        
        {/* Profile Header */}
        <div className="profile-header" style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <div className="cover-photo" style={{ height: '200px', background: 'linear-gradient(to right, #0066cc, #66b2ff)' }}></div>
          <div className="profile-info" style={{ padding: '20px', display: 'flex', alignItems: 'flex-end', marginTop: '-60px' }}>
            <div className="profile-pic" style={{ width: '120px', height: '120px', background: '#ccc', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', border: '4px solid #fff' }}>
              {user.profilePic}
            </div>
            <div className="profile-details" style={{ marginLeft: '20px', flex: 1 }}>
              <h1 style={{ margin: 0 }}>{user.name}</h1>
              <p style={{ color: '#666', margin: '5px 0' }}>{user.username}</p>
              <p>{user.bio}</p>
            </div>
            <button className="auth-button" style={{ width: 'auto', padding: '10px 20px' }}>Edit Profile</button>
          </div>
        </div>

        {/* Content Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '20px', marginTop: '20px' }}>
          <div className="friends-sidebar" style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3>Friends ({user.friends.length})</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {user.friends.map(f => <li key={f.id} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>👤 {f.name}</li>)}
            </ul>
          </div>
          <div className="posts-section">
            <h3>My Posts</h3>
            {posts.map(p => <PostCard key={p.id} post={p} />)}
          </div>
        </div>
      </div>
    </Layout>
  )
}