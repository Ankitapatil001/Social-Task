import '../styles/FriendCard.css'

export default function FriendCard({ friend, onAccept, onReject, showActions = false }) {
  return (
    <div className="friend-card">
      <div className="friend-avatar">{friend.name?.charAt(0) || 'U'}</div>
      <div className="friend-info">
        <h4 className="friend-name">{friend.name || 'Unknown User'}</h4>
        <p className="friend-status">{friend.status || '@username'}</p>
      </div>
      {showActions && (
        <div className="friend-actions">
          <button className="accept-button" onClick={() => onAccept(friend.id)}>
            ✓ Accept
          </button>
          <button className="reject-button" onClick={() => onReject(friend.id)}>
            ✕ Reject
          </button>
        </div>
      )}
    </div>
  )
}
