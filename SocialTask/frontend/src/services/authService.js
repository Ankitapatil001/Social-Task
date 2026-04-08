import apiClient from './apiClient'

export const registerUser = async (userData) => {
  const response = await apiClient.post('/auth/user/register', userData)
  return response.data
}

export const loginUser = async (credentials) => {
  const response = await apiClient.post('/auth/user/login', credentials)
  return response.data
}

export const registerAdmin = async (userData) => {
  const response = await apiClient.post('/auth/admin/register', userData)
  return response.data
}

export const loginAdmin = async (credentials) => {
  const response = await apiClient.post('/auth/admin/login', credentials)
  return response.data
}

export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userId')
  localStorage.removeItem('userEmail')
}
