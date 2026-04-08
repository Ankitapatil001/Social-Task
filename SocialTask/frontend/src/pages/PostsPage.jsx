import { useState, useEffect } from 'react'
import Layout from '../layouts/Layout'
import { getPosts, updatePost, deletePost } from '../services/adminService'
import '../styles/PostsPage.css'

export default function PostsPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingPost, setEditingPost] = useState(null)
  const [editForm, setEditForm] = useState({ content: '' })

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getPosts()
      setPosts(data)
    } catch (err) {
      setError('Failed to load posts. Please try again.')
      console.error('Posts error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (post) => {
    setEditingPost(post.id)
    setEditForm({ content: post.content })
  }

  const handleCancelEdit = () => {
    setEditingPost(null)
    setEditForm({ content: '' })
  }

  const handleSaveEdit = async () => {
    try {
      await updatePost(editingPost, editForm)
      setPosts(posts.map(post =>
        post.id === editingPost
          ? { ...post, ...editForm }
          : post
      ))
      setEditingPost(null)
      setEditForm({ content: '' })
    } catch (err) {
      setError('Failed to update post. Please try again.')
      console.error('Update post error:', err)
    }
  }

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return

    try {
      await deletePost(postId)
      setPosts(posts.filter(post => post.id !== postId))
    } catch (err) {
      setError('Failed to delete post. Please try again.')
      console.error('Delete post error:', err)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="posts-container">
          <div className="loading">Loading posts...</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="posts-container">
        <div className="posts-header">
          <h1>Posts Management</h1>
          <button onClick={fetchPosts} className="refresh-button">
            🔄 Refresh
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="posts-grid">
          {posts.map(post => (
            <div key={post.id} className="post-card">
              <div className="post-header">
                <div className="post-info">
                  <h3>Post #{post.id}</h3>
                  <p className="author">By: {post.author?.name || post.author || 'Unknown'}</p>
                  <p className="date">
                    {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
                <div className="post-stats">
                  <span>👍 {post.likes || 0}</span>
                  <span>💬 {post.comments || 0}</span>
                </div>
              </div>

              <div className="post-content">
                {editingPost === post.id ? (
                  <textarea
                    value={editForm.content}
                    onChange={(e) => setEditForm({...editForm, content: e.target.value})}
                    className="edit-textarea"
                    rows="4"
                  />
                ) : (
                  <p>{post.content}</p>
                )}
              </div>

              <div className="post-actions">
                {editingPost === post.id ? (
                  <>
                    <button onClick={handleSaveEdit} className="save-button">
                      💾 Save
                    </button>
                    <button onClick={handleCancelEdit} className="cancel-button">
                      ❌ Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(post)} className="edit-button">
                      ✏️ Edit
                    </button>
                    <button onClick={() => handleDelete(post.id)} className="delete-button">
                      🗑️ Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {posts.length === 0 && !loading && (
          <div className="no-posts">No posts found</div>
        )}
      </div>
    </Layout>
  )
}