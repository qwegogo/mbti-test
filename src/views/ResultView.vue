<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useTheme } from '../composables/useTheme'
import { availableLocales, setLocale, getLocale } from '../i18n'
import typesData from '../data/types.json'
import { generateShareUrl, shareResult, copyToClipboard, getSharedResultFromUrl, shareToTwitter, shareToFacebook, shareToLine } from '../utils/share'

const router = useRouter()
const { t, locale } = useI18n()
const { currentTheme, setTheme } = useTheme()

const result = ref(null)
const shareUrl = ref('')
const showCopied = ref(false)
const shareMethod = ref(null)

onMounted(() => {
  // First check URL parameters for shared results
  const sharedResult = getSharedResultFromUrl()
  if (sharedResult) {
    result.value = sharedResult
    shareUrl.value = generateShareUrl(result.value)
    return
  }
  
  // Fall back to sessionStorage for just-completed tests
  const storedResult = sessionStorage.getItem('mbti_result')
  if (storedResult) {
    result.value = JSON.parse(storedResult)
    shareUrl.value = generateShareUrl(result.value)
  } else {
    router.push('/')
  }
})

const typeInfo = computed(() => {
  if (!result.value) return null
  return typesData.types[result.value.type]
})

const dimensionLabels = computed(() => {
  if (!result.value) return []
  
  return [
    { 
      left: 'E', right: 'I', 
      leftPercent: result.value.percentages.E,
      rightPercent: result.value.percentages.I,
      label: t('result.dimension.EI')
    },
    { 
      left: 'S', right: 'N', 
      leftPercent: result.value.percentages.S,
      rightPercent: result.value.percentages.N,
      label: t('result.dimension.SN')
    },
    { 
      left: 'T', right: 'F', 
      leftPercent: result.value.percentages.T,
      rightPercent: result.value.percentages.F,
      label: t('result.dimension.TF')
    },
    { 
      left: 'J', right: 'P', 
      leftPercent: result.value.percentages.J,
      rightPercent: result.value.percentages.P,
      label: t('result.dimension.JP')
    }
  ]
})

const getTypeName = (typeInfo) => {
  if (!typeInfo) return ''
  return typeInfo.name[locale.value] || typeInfo.name['en']
}

const getTypeDescription = (typeInfo) => {
  if (!typeInfo) return ''
  return typeInfo.description[locale.value] || typeInfo.description['en']
}

const getStrength = (typeInfo, index) => {
  if (!typeInfo) return ''
  const strengths = typeInfo.strengths[locale.value] || typeInfo.strengths['en']
  return strengths[index] || ''
}

const getGrowth = (typeInfo, index) => {
  if (!typeInfo) return ''
  const growths = typeInfo.growthAreas[locale.value] || typeInfo.growthAreas['en']
  return growths[index] || ''
}

const handleShare = async () => {
  if (!result.value) return
  
  try {
    const shareResponse = await shareResult(result.value)
    shareMethod.value = shareResponse.method
    
    if (shareResponse.method === 'clipboard') {
      showCopied.value = true
      setTimeout(() => {
        showCopied.value = false
      }, 2000)
    }
  } catch (error) {
    console.error('Share failed:', error)
    try {
      await copyToClipboard(shareUrl.value)
      showCopied.value = true
      setTimeout(() => {
        showCopied.value = false
      }, 2000)
    } catch (copyError) {
      console.error('Copy failed:', copyError)
    }
  }
}

const handleCopyLink = async () => {
  if (!shareUrl.value) return
  try {
    await copyToClipboard(shareUrl.value)
    showCopied.value = true
    setTimeout(() => {
      showCopied.value = false
    }, 2000)
  } catch (error) {
    console.error('Copy failed:', error)
  }
}

const handleTwitterShare = () => {
  if (!result.value) return
  shareToTwitter(result.value)
}

const handleFacebookShare = () => {
  if (!result.value) return
  shareToFacebook(result.value)
}

const handleLineShare = () => {
  if (!result.value) return
  shareToLine(result.value)
}

const retakeTest = () => {
  sessionStorage.removeItem('mbti_result')
  router.push('/test')
}

const goHome = () => {
  router.push('/')
}

const selectedLocale = ref(getLocale())
const handleLocaleChange = () => {
  setLocale(selectedLocale.value)
}
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <!-- Header -->
    <header class="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 safe-top">
      <div class="max-w-2xl mx-auto px-4 py-3 flex justify-between items-center">
        <div class="flex items-center gap-2">
          <button @click="goHome" class="text-base md:text-lg font-bold text-primary-600 dark:text-primary-400">
            {{ t('app.headerTitle') }}
          </button>
          <a 
            href="https://kd05.com" 
            target="_blank" 
            rel="noopener noreferrer"
            class="hidden md:block text-xs text-gray-400 dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition"
          >
            kd05.com
          </a>
        </div>
        
        <div class="flex items-center gap-3">
          <select 
            v-model="selectedLocale"
            @change="handleLocaleChange"
            class="px-2 py-1 text-sm rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none"
          >
            <option v-for="loc in availableLocales" :key="loc.code" :value="loc.code">
              {{ loc.nativeName }}
            </option>
          </select>
          
          <select 
            :value="currentTheme"
            @change="setTheme($event.target.value)"
            class="px-2 py-1 text-sm rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none"
          >
            <option value="light">{{ t('theme.light') }}</option>
            <option value="dark">{{ t('theme.dark') }}</option>
            <option value="auto">{{ t('theme.auto') }}</option>
          </select>
        </div>
      </div>
    </header>
    
    <!-- Result Content -->
    <main v-if="result && typeInfo" class="max-w-2xl mx-auto px-4 py-8">
      <!-- Type Display -->
      <div class="text-center mb-8">
        <h2 class="text-sm text-gray-500 dark:text-gray-400 mb-2">
          {{ t('result.title') }}
        </h2>
        
        <div class="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-2 tracking-wider">
          {{ result.type }}
        </div>
        
        <div class="text-xl md:text-2xl text-primary-600 dark:text-primary-400">
          {{ getTypeName(typeInfo) }}
        </div>
      </div>
      
      <!-- Dimension Bars -->
      <div class="card mb-8">
        <div class="space-y-6">
          <div v-for="dim in dimensionLabels" :key="dim.label" class="space-y-2">
            <div class="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>{{ dim.left }} - {{ dim.leftPercent }}%</span>
              <span>{{ dim.label }}</span>
              <span>{{ dim.right }} - {{ dim.rightPercent }}%</span>
            </div>
            
            <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden relative">
              <div 
                class="absolute left-0 top-0 h-full bg-primary-500 transition-all duration-500"
                :style="{ width: `${dim.leftPercent}%` }"
              ></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-xs font-medium text-white drop-shadow">
                  {{ dim.leftPercent > 50 ? dim.left : dim.right }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Description -->
      <div class="card mb-6">
        <p class="text-gray-700 dark:text-gray-300 leading-relaxed">
          {{ getTypeDescription(typeInfo) }}
        </p>
      </div>
      
      <!-- Strengths -->
      <div class="card mb-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          💪 {{ t('result.traits.strengths') }}
        </h3>
        <ul class="space-y-2">
          <li 
            v-for="(strength, index) in typeInfo.strengths[locale] || typeInfo.strengths['en']" 
            :key="index"
            class="flex items-center gap-2 text-gray-700 dark:text-gray-300"
          >
            <span class="text-green-500">✓</span>
            {{ strength }}
          </li>
        </ul>
      </div>
      
      <!-- Growth Areas -->
      <div class="card mb-8">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-3">
          🌱 {{ t('result.traits.growth') }}
        </h3>
        <ul class="space-y-2">
          <li 
            v-for="(growth, index) in typeInfo.growthAreas[locale] || typeInfo.growthAreas['en']" 
            :key="index"
            class="flex items-center gap-2 text-gray-700 dark:text-gray-300"
          >
            <span class="text-yellow-500">•</span>
            {{ growth }}
          </li>
        </ul>
      </div>
      
      <!-- Action Buttons -->
      <div class="space-y-4 mb-8">
        <h3 class="text-center text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {{ t('result.shareTitle') }}
        </h3>
        
        <!-- Share Buttons Grid -->
        <div class="grid grid-cols-2 gap-3">
          <button 
            @click="handleTwitterShare"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-black dark:bg-gray-800 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-700 transition font-medium"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.727 8.261 9.073 12.014h-7.098l-5.571-7.282L3.75 22.5H.442l8.261-8.962L.442 2.25h7.274l5.032 6.617 5.497-6.617zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
            </svg>
            {{ t('result.shareTwitter') }}
          </button>
          
          <button 
            @click="handleFacebookShare"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-[#1877F2] text-white rounded-lg hover:bg-[#166FE5] transition font-medium"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            {{ t('result.shareFacebook') }}
          </button>
          
          <button 
            @click="handleLineShare"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-[#00B900] text-white rounded-lg hover:bg-[#00A000] transition font-medium"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.365 9.863c.367 0 .67.299.67.667 0 .367-.303.667-.67.667h-.001v1.979h1.258c.593 0 1.074-.481 1.074-1.074V7.979c0-.593-.481-1.074-1.074-1.074H8.378c-.593 0-1.074.481-1.074 1.074v4.123c0 .593.481 1.074 1.074 1.074h1.258v-1.979h-.001c-.367 0-.67-.3-.67-.667 0-.368.303-.667.67-.667h9.73zm-2.926 4.264v2.146h-3.326c-.367 0-.667.3-.667.667s.3.667.667.667h3.993c.367 0 .667-.3.667-.667v-2.813c0-.367-.3-.667-.667-.667h-5.325c-.367 0-.667.3-.667.667v2.146H8.378c-.367 0-.667-.3-.667-.667V12.23c0-.367.3-.667.667-.667h6.06c.367 0 .667.3.667.667v1.897h1.334zm-7.329-5.59c-.367 0-.667-.3-.667-.667s.3-.667.667-.667h3.993c.367 0 .667.3.667.667s-.3.667-.667.667H9.11zm9.438 8.651c.367 0 .667.3.667.667s-.3.667-.667.667H9.11c-.367 0-.667-.3-.667-.667s.3-.667.667-.667h9.438zm-2.926-2.651c-.367 0-.667-.3-.667-.667s.3-.667.667-.667h2.397c.367 0 .667.3.667.667s-.3.667-.667.667h-2.397z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22c-5.514 0-10-4.486-10-10S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
            </svg>
            {{ t('result.shareLine') }}
          </button>
          
          <button 
            @click="handleCopyLink"
            class="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition font-medium border border-gray-200 dark:border-gray-600"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
            </svg>
            <span v-if="!showCopied">{{ t('result.copyLink') }}</span>
            <span v-else>{{ t('result.copied') }}</span>
          </button>
        </div>
        
        <button 
          @click="retakeTest"
          class="btn-secondary w-full mt-4"
        >
          {{ t('result.retakeButton') }}
        </button>
        
        <p class="text-center text-sm text-gray-400 dark:text-gray-500 pt-4">
          {{ t('home.privacy') }}
        </p>
        <p class="text-center text-xs text-gray-400 dark:text-gray-500 pt-2">
          <a 
            href="https://kd05.com" 
            target="_blank" 
            rel="noopener noreferrer"
            class="hover:text-primary-600 dark:hover:text-primary-400 transition"
          >
            Developed by kd05.com
          </a>
        </p>
      </div>
    </main>
    
    <!-- Loading State -->
    <main v-else class="flex items-center justify-center min-h-[60vh]">
      <div class="text-center">
        <div class="text-gray-500 dark:text-gray-400">{{ t('result.loading') }}</div>
      </div>
    </main>
  </div>
</template>