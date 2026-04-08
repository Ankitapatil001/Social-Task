import { useState } from 'react'
import '../styles/PostCard.css'

export default function PostCard({ post }) {
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(post.likes || 0)

  const handleLike = () => {
    setLiked(!liked)
    setLikes(liked ? likes - 1 : likes + 1)
  }

  const handleComment = () => {
    console.log('Comment clicked for post:', post.id)
  }

  const handleShare = () => {
    console.log('Share clicked for post:', post.id)
  }

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="post-author">
          <div className="author-avatar">{post.author?.charAt(0) || 'U'}</div>
          <div>
            <div className="author-name">{post.author || 'Unknown User'}</div>
            <div className="post-time">{post.createdAt || '2 hours ago'}</div>
          </div>
        </div>
      </div>

      <div className="post-content">
        <p>{post.content || post.text}</p>
        {post.image && (
          <div className="post-image">
            <img src={post.image} alt="Post" />
          </div>
        )}
      </div>

      <div className="post-stats">
        <span>{likes} likes</span>
        <span>{post.comments || 0} comments</span>
        <span>{post.shares || 0} shares</span>
      </div>

      <div className="post-actions">
        <button
          className={`action-button ${liked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          👍 Like
        </button>
        <button className="action-button" onClick={handleComment}>
          💬 Comment
        </button>
        <button className="action-button" onClick={handleShare}>
          ↗️ Share
        </button>
      </div>
    </div>
  )
}
