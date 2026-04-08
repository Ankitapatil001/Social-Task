import { useState, useEffect } from 'react'
import Layout from '../layouts/Layout'
import { getUsers, updateUser, deleteUser } from '../services/adminService'
import '../styles/UsersPage.css'

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingUser, setEditingUser] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', email: '' })

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await getUsers()
      setUsers(data)
    } catch (err) {
      setError('Failed to load users. Please try again.')
      console.error('Users error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (user) => {
    setEditingUser(user.id)
    setEditForm({ name: user.name, email: user.email })
  }

  const handleCancelEdit = () => {
    setEditingUser(null)
    setEditForm({ name: '', email: '' })
  }

  const handleSaveEdit = async () => {
    try {
      await updateUser(editingUser, editForm)
      setUsers(users.map(user =>
        user.id === editingUser
          ? { ...user, ...editForm }
          : user
      ))
      setEditingUser(null)
      setEditForm({ name: '', email: '' })
    } catch (err) {
      setError('Failed to update user. Please try again.')
      console.error('Update user error:', err)
    }
  }

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return

    try {
      await deleteUser(userId)
      setUsers(users.filter(user => user.id !== userId))
    } catch (err) {
      setError('Failed to delete user. Please try again.')
      console.error('Delete user error:', err)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="users-container">
          <div className="loading">Loading users...</div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="users-container">
        <div className="users-header">
          <h1>Users Management</h1>
          <button onClick={fetchUsers} className="refresh-button">
            🔄 Refresh
          </button>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>
                    {editingUser === user.id ? (
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                        className="edit-input"
                      />
                    ) : (
                      user.name
                    )}
                  </td>
                  <td>
                    {editingUser === user.id ? (
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                        className="edit-input"
                      />
                    ) : (
                      user.email
                    )}
                  </td>
                  <td>
                    <span className={`status ${user.isActive ? 'active' : 'inactive'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</td>
                  <td>
                    <div className="action-buttons">
                      {editingUser === user.id ? (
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
                          <button onClick={() => handleEdit(user)} className="edit-button">
                            ✏️ Edit
                          </button>
                          <button onClick={() => handleDelete(user.id)} className="delete-button">
                            🗑️ Delete
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {users.length === 0 && !loading && (
          <div className="no-users">No users found</div>
        )}
      </div>
    </Layout>
  )
}