import apiClient from './apiClient'

export const getFriends = async () => {
  const response = await apiClient.get('/friends')
  return response.data
}

export const getFriendRequests = async () => {
  const response = await apiClient.get('/friend-requests')
  return response.data
}

export const acceptFriendRequest = async (requestId) => {
  const response = await apiClient.post(`/friend-requests/${requestId}/accept`)
  return response.data
}

export const rejectFriendRequest = async (requestId) => {
  const response = await apiClient.post(`/friend-requests/${requestId}/reject`)
  return response.data
}

export const sendFriendRequest = async (userId) => {
  const response = await apiClient.post('/friend-requests', { recipientId: userId })
  return response.data
}
