import { useState, useEffect } from 'react'
import Layout from '../layouts/Layout'
import PostCard from '../components/PostCard'
import { getPosts, createPost } from '../services/postService'
import '../styles/HomePage.css'

export default function HomePage() {
  const [posts, setPosts] = useState([])
  const [newPostText, setNewPostText] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getPosts()
      setPosts(data || [])
    } catch (err) {
      setError('Failed to load posts. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePost = async (e) => {
    e.preventDefault()
    if (!newPostText.trim()) return

    try {
      const newPost = await createPost({ content: newPostText })
      setPosts([newPost, ...posts])
      setNewPostText('')
    } catch (err) {
      console.error('Create post error:', err)
      setError('Failed to create post. Please try again.')
    }
  }

  return (
    <Layout>
      <div className="home-container">
        <div className="home-grid">
          <div className="feed-column">
            {/* Banner/Slider */}
            <div className="banner">
              <div className="banner-content">
                <h2>Welcome to Social Network</h2>
                <p>Share your thoughts, moments, and connect with friends</p>
              </div>
            </div>

            {/* Create Post */}
            <div className="create-post-card">
              <div className="create-post-header">
                <div className="post-avatar">Y</div>
                <form onSubmit={handleCreatePost} className="create-post-form">
                  <input
                    type="text"
                    placeholder="What's on your mind?"
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                    className="create-post-input"
                  />
                  <button type="submit" className="create-post-button">
                    Post
                  </button>
                </form>
              </div>
            </div>

            {/* Posts Feed */}
            <div className="posts-feed">
              {error && <div className="error-banner">{error}</div>}
              {loading ? (
                <div className="loading">Loading posts...</div>
              ) : posts.length > 0 ? (
                posts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))
              ) : (
                <div className="no-posts">No posts yet. Be the first to post!</div>
              )}
            </div>
          </div>

          {/* Sidebar - Trending */}
          <div className="sidebar">
            <div className="trending-card">
              <h3>Trending Topics</h3>
              <div className="trending-list">
                <div className="trending-item">
                  <span className="trend-rank">#1</span>
                  <div>
                    <div className="trend-title">#ReactJS</div>
                    <div className="trend-count">1.2M posts</div>
                  </div>
                </div>
                <div className="trending-item">
                  <span className="trend-rank">#2</span>
                  <div>
                    <div className="trend-title">#WebDevelopment</div>
                    <div className="trend-count">856K posts</div>
                  </div>
                </div>
                <div className="trending-item">
                  <span className="trend-rank">#3</span>
                  <div>
                    <div className="trend-title">#Coding</div>
                    <div className="trend-count">2.3M posts</div>
                  </div>
                </div>
                <div className="trending-item">
                  <span className="trend-rank">#4</span>
                  <div>
                    <div className="trend-title">#TechNews</div>
                    <div className="trend-count">445K posts</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
