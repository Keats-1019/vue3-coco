import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {

  const username = ref('')
  const isLoggedIn = ref(false)
  const userType = ref<'A' | 'B' | null>(null)

  function login(user: string, password: string): boolean {
    if ((user === '001' || user === '002') && password === '123456') {
      username.value = user
      isLoggedIn.value = true
      userType.value = user === '001' ? 'A' : 'B'
      return true
    }
    return false
  }


  function logout() {
    username.value = ''
    isLoggedIn.value = false
    userType.value = null
  }


  function getRouteName(): string {
    return userType.value === 'A' ? 'homeA' : 'recommendB'
  }

  return {
    username,
    isLoggedIn,
    userType,
    login,
    logout,
    getRouteName
  }
})
