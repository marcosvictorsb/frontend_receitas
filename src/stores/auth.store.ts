import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

type AuthUser = {
  id?: number
  name?: string
  login?: string
}

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null)
  const user = ref<AuthUser | null>(null)

  const isAuthenticated = computed(() => !!token.value)

  const setSession = (newToken: string, newUser?: AuthUser) => {
    token.value = newToken
    user.value = newUser ?? null

    localStorage.setItem(TOKEN_KEY, newToken)
    if (newUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(newUser))
    } else {
      localStorage.removeItem(USER_KEY)
    }
  }

  const clearSession = () => {
    token.value = null
    user.value = null
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }

  const hydrateFromStorage = () => {
    const savedToken = localStorage.getItem(TOKEN_KEY)
    const savedUser = localStorage.getItem(USER_KEY)

    token.value = savedToken
    user.value = savedUser ? JSON.parse(savedUser) : null
  }

  return {
    token,
    user,
    isAuthenticated,
    setSession,
    clearSession,
    hydrateFromStorage,
  }
})
