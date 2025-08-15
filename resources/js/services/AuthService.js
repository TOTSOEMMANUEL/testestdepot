// services/AuthService.js
import axios from '../utils/axios'

class AuthService {
  async login(email, password) {
    try {
      const response = await axios.post('/login', { email, password })
      return { token: response.data.access_token }
    } catch (error) {
      throw error
    }
  }

  isAuthenticated() {
    return !!this.getToken()
  }

  getToken() {
    return localStorage.getItem('token')
  }

  clearToken() {
    localStorage.removeItem('token')
  }

  logout() {
    this.clearToken()
  }
}

export default new AuthService()