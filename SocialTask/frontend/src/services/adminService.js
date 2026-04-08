import apiClient from './apiClient'

// Dashboard
export const getDashboardStats = async () => {
  const response = await apiClient.get('/admin/dashboard')
  return response.data
}

// Users Management
export const getUsers = async () => {
  const response = await apiClient.get('/admin/users')
  return response.data
}

export const updateUser = async (userId, userData) => {
  const response = await apiClient.put(`/admin/users/${userId}`, userData)
  return response.data
}

export const deleteUser = async (userId) => {
  const response = await apiClient.delete(`/admin/users/${userId}`)
  return response.data
}

// Posts Management
export const getPosts = async () => {
  const response = await apiClient.get('/admin/posts')
  return response.data
}

export const updatePost = async (postId, postData) => {
  const response = await apiClient.put(`/admin/posts/${postId}`, postData)
  return response.data
}

export const deletePost = async (postId) => {
  const response = await apiClient.delete(`/admin/posts/${postId}`)
  return response.data
}

// Friends Management
export const getFriendRequests = async () => {
  const response = await apiClient.get('/admin/friends/requests')
  return response.data
}

export const acceptFriendRequest = async (requestId) => {
  const response = await apiClient.post(`/admin/friends/accept/${requestId}`)
  return response.data
}

export const rejectFriendRequest = async (requestId) => {
  const response = await apiClient.post(`/admin/friends/reject/${requestId}`)
  return response.data
}

// Reports Management
export const getReports = async () => {
  const response = await apiClient.get('/admin/reports')
  return response.data
}

export const banUser = async (userId) => {
  const response = await apiClient.post(`/admin/reports/ban/${userId}`)
  return response.data
}