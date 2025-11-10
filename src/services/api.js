import axios from 'axios'

// Use relative URL for Docker/production, absolute for local development
const API_BASE_URL = import.meta.env.VITE_API_URL || ''

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
  timeout: 120000, // 2 minutes timeout for large file uploads
})

export const detectPlagiarism = async (originalFile, comparedFile) => {
  try {
    const formData = new FormData()
    formData.append('originalFile', originalFile)
    formData.append('comparedFile', comparedFile)

    const response = await apiClient.post('/api/plagiarism/detect', formData, {
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        )
        console.log(`Upload progress: ${percentCompleted}%`)
      },
    })

    return response.data
  } catch (error) {
    console.error('API Error:', error)
    
    if (error.response) {
      // Server responded with an error
      throw new Error(error.response.data.message || 'Failed to analyze documents')
    } else if (error.request) {
      // Request was made but no response
      throw new Error('No response from server. Please check if the backend is running.')
    } else {
      // Something else happened
      throw new Error('An unexpected error occurred')
    }
  }
}

export const healthCheck = async () => {
  try {
    const response = await apiClient.get('/api/plagiarism/health')
    return response.data
  } catch (error) {
    throw new Error('Backend service is not available')
  }
}
