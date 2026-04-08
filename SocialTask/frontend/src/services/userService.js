import apiClient from './apiClient'

export const getProfile = async (userId = null) => {
  const endpoint = userId ? `/users/${userId}` : '/users/profile'
  const response = await apiClient.get(endpoint)
  return response.data
}

export const updateProfile = async (userData) => {
  const response = await apiClient.put('/users/profile', userData)
  return response.data
}

export const getUserPosts = async (userId = null) => {
  const endpoint = userId ? `/users/${userId}/posts` : '/users/profile/posts'
  const response = await apiClient.get(endpoint)
  return response.data
}

export const searchUsers = async (query) => {
  const response = await apiClient.get('/users/search', { params: { q: query } })
  return response.data
}
