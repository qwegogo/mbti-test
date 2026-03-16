<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useTheme } from '../composables/useTheme'
import { availableLocales, setLocale, getLocale } from '../i18n'
import { copyToClipboard } from '../utils/share'
import { ref } from 'vue'

const router = useRouter()
const { t } = useI18n()
const { currentTheme, setTheme } = useTheme()

const selectedLocale = ref(getLocale())
const showCopied = ref(false)

const handleLocaleChange = () => {
  setLocale(selectedLocale.value)
}

const startTest = () => {
  router.push('/test')
}

const handleTwitterShare = () => {
  const url = window.location.origin
  const text = 'Discover your MBTI personality type! Take this free test:'
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
  window.open(twitterUrl, '_blank', 'width=600,height=400')
}

const handleFacebookShare = () => {
  const url = window.location.origin
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
  window.open(facebookUrl, '_blank', 'width=600,height=400')
}

const handleLineShare = () => {
  const url = window.location.origin
  const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`
  window.open(lineUrl, '_blank', 'width=600,height=400')
}

const handleCopyLink = async () => {
  try {
    await copyToClipboard(window.location.origin)
    showCopied.value = true
    setTimeout(() => {
      showCopied.value = false
    }, 2000)
  } catch (error) {
    console.error('Copy failed:', error)
  }
}
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-primary-50 to-white dark:from-gray-900 dark:to-gray-800 flex flex-col safe-top">
    <!-- Header -->
    <header class="p-4 md:p-6 flex justify-between items-center safe-top">
      <div class="flex items-center gap-2 md:gap-3">
        <div class="text-base md:text-lg font-bold text-primary-600 dark:text-primary-400">
          {{ t('app.headerTitle') }}
        </div>
        <a href="https://kd05.com" target="_blank" rel="noopener noreferrer"
          class="hidden md:block text-xs md:text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition">
          kd05.com
        </a>
      </div>

      <div class="flex items-center gap-3">
        <!-- Language Switcher -->
        <select v-model="selectedLocale" @change="handleLocaleChange"
          class="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option v-for="locale in availableLocales" :key="locale.code" :value="locale.code">
            {{ locale.nativeName }}
          </option>
        </select>

        <!-- Theme Switcher -->
        <select :value="currentTheme" @change="setTheme($event.target.value)"
          class="px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="light">{{ t('theme.light') }}</option>
          <option value="dark">{{ t('theme.dark') }}</option>
          <option value="auto">{{ t('theme.auto') }}</option>
        </select>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 flex items-center justify-center px-4 py-8">
      <div class="max-w-2xl text-center">
        <!-- Icon/Logo -->
        <div class="mb-6">
          <div
            class="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary-100 dark:bg-primary-900/30">
            <span class="text-4xl md:text-5xl">🧠</span>
          </div>
        </div>

        <!-- Title -->
        <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {{ t('app.title') }}
        </h1>

        <p class="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-2">
          {{ t('app.subtitle') }}
        </p>

        <p class="text-base text-gray-500 dark:text-gray-500 mb-8">
          {{ t('app.description') }}
        </p>

        <!-- Start Button -->
        <button @click="startTest"
          class="btn-primary text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
          {{ t('home.startButton') }}
        </button>

        <!-- Share Buttons -->
        <div class="mt-14 grid grid-cols-2 gap-3 max-w-md mx-auto">
          <button @click="handleTwitterShare"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-black dark:bg-gray-800 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-700 transition font-medium text-sm">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M18.244 2.25h3.308l-7.727 8.261 9.073 12.014h-7.098l-5.571-7.282L3.75 22.5H.442l8.261-8.962L.442 2.25h7.274l5.032 6.617 5.497-6.617zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
            </svg>
            {{ t('home.shareTwitter') }}
          </button>

          <button @click="handleFacebookShare"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition font-medium text-sm">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            {{ t('home.shareFacebook') }}
          </button>

          <button @click="handleLineShare"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-[#00B900] text-white rounded-lg hover:bg-[#00A000] transition font-medium text-sm">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M19.365 9.863c.367 0 .67.299.67.667 0 .367-.303.667-.67.667h-.001v1.979h1.258c.593 0 1.074-.481 1.074-1.074V7.979c0-.593-.481-1.074-1.074-1.074H8.378c-.593 0-1.074.481-1.074 1.074v4.123c0 .593.481 1.074 1.074 1.074h1.258v-1.979h-.001c-.367 0-.67-.3-.67-.667 0-.368.303-.667.67-.667h9.73zm-2.926 4.264v2.146h-3.326c-.367 0-.667.3-.667.667s.3.667.667.667h3.993c.367 0 .667-.3.667-.667v-2.813c0-.367-.3-.667-.667-.667h-5.325c-.367 0-.667.3-.667.667v2.146H8.378c-.367 0-.667-.3-.667-.667V12.23c0-.367.3-.667.667-.667h6.06c.367 0 .667.3.667.667v1.897h1.334z" />
              <path
                d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22c-5.514 0-10-4.486-10-10S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
            </svg>
            {{ t('home.shareLine') }}
          </button>

          <button @click="handleCopyLink"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition font-medium border border-gray-200 dark:border-gray-600 text-sm">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <span v-if="!showCopied">{{ t('home.copyLink') }}</span>
            <span v-else>{{ t('home.copied') }}</span>
          </button>
        </div>

        <!-- Features -->
        <div class="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          <div class="text-center">
            <div
              class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 mb-2">
              <span class="text-2xl">✓</span>
            </div>
            <p class="text-sm md:text-base text-gray-600 dark:text-gray-400">
              {{ t('home.features.noSignup') }}
            </p>
          </div>

          <div class="text-center">
            <div
              class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-2">
              <span class="text-2xl">🎉</span>
            </div>
            <p class="text-sm md:text-base text-gray-600 dark:text-gray-400">
              {{ t('home.features.free') }}
            </p>
          </div>

          <div class="text-center">
            <div
              class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-2">
              <span class="text-2xl">🔒</span>
            </div>
            <p class="text-sm md:text-base text-gray-600 dark:text-gray-400">
              {{ t('home.features.privacy') }}
            </p>
          </div>

          <div class="text-center">
            <div
              class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/30 mb-2">
              <span class="text-2xl">💻</span>
            </div>
            <p class="text-sm md:text-base text-gray-600 dark:text-gray-400">
              {{ t('home.features.opensource') }}
            </p>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="p-4 mb-8 text-center text-sm text-gray-500 dark:text-gray-600 safe-bottom">
      <p>{{ t('home.footer.questions') }} • {{ t('home.footer.time') }} • {{ t('home.footer.types') }}</p>
      <p class="mt-2 text-xs text-gray-400 dark:text-gray-500">
        {{ t('home.privacy') }}
      </p>
      <p class="mt-4 flex items-center justify-center gap-4">
        <a href="https://github.com/qwegogo/mbti-test" target="_blank" rel="noopener noreferrer"
          class="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition flex items-center gap-1">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          GitHub
        </a>
        <span class="text-gray-300 dark:text-gray-600">|</span>
        <a href="https://kd05.com" target="_blank" rel="noopener noreferrer"
          class="text-gray-400 dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition">
          {{ t('home.developedBy') }}
        </a>
      </p>
    </footer>
  </div>
</template>