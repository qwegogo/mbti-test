import { ref, watch, onMounted } from 'vue'

const THEME_KEY = 'theme'

const themes = {
  light: 'light',
  dark: 'dark',
  auto: 'auto',
}

function getSystemTheme() {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme) {
  const root = document.documentElement
  
  if (theme === themes.auto) {
    const systemTheme = getSystemTheme()
    root.classList.toggle('dark', systemTheme === 'dark')
  } else {
    root.classList.toggle('dark', theme === 'dark')
  }
}

export function useTheme() {
  const currentTheme = ref('auto')
  
  const setTheme = (theme) => {
    currentTheme.value = theme
    localStorage.setItem(THEME_KEY, theme)
    applyTheme(theme)
  }
  
  const toggleTheme = () => {
    const nextTheme = currentTheme.value === 'light' 
      ? 'dark' 
      : currentTheme.value === 'dark' 
        ? 'auto' 
        : 'light'
    setTheme(nextTheme)
  }
  
  const getEffectiveTheme = () => {
    if (currentTheme.value === 'auto') {
      return getSystemTheme()
    }
    return currentTheme.value
  }
  
  onMounted(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'auto'
    currentTheme.value = savedTheme
    applyTheme(savedTheme)
    
    if (savedTheme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      mediaQuery.addEventListener('change', () => {
        applyTheme('auto')
      })
    }
  })
  
  return {
    currentTheme,
    setTheme,
    toggleTheme,
    getEffectiveTheme,
    themes,
  }
}