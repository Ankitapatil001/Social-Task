import apiClient from './apiClient'

export const getPosts = async () => {
  const response = await apiClient.get('/posts')
  return response.data
}

export const createPost = async (postData) => {
  const response = await apiClient.post('/posts', postData)
  return response.data
}

export const likePost = async (postId) => {
  const response = await apiClient.post(`/posts/${postId}/like`)
  return response.data
}

export const getPostComments = async (postId) => {
  const response = await apiClient.get(`/posts/${postId}/comments`)
  return response.data
}

export const addComment = async (postId, comment) => {
  const response = await apiClient.post(`/posts/${postId}/comments`, { text: comment })
  return response.data
}
