<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useTheme } from '../composables/useTheme'
import { availableLocales, setLocale, getLocale } from '../i18n'
import { getSharedResultFromUrl } from '../utils/share'
import typesData from '../data/types.json'

const router = useRouter()
const { t, locale } = useI18n()
const { currentTheme, setTheme } = useTheme()

const sharedResult = ref(null)
const typeInfo = computed(() => {
  if (!sharedResult.value) return null
  return typesData.types[sharedResult.value.type]
})

onMounted(() => {
  const result = getSharedResultFromUrl()
  if (result) {
    sharedResult.value = result
  } else {
    router.push('/')
  }
})

const dimensionLabels = computed(() => {
  if (!sharedResult.value) return []
  
  return [
    { 
      left: 'E', right: 'I', 
      leftPercent: sharedResult.value.percentages.E,
      rightPercent: sharedResult.value.percentages.I,
      label: t('result.dimension.EI')
    },
    { 
      left: 'S', right: 'N', 
      leftPercent: sharedResult.value.percentages.S,
      rightPercent: sharedResult.value.percentages.N,
      label: t('result.dimension.SN')
    },
    { 
      left: 'T', right: 'F', 
      leftPercent: sharedResult.value.percentages.T,
      rightPercent: sharedResult.value.percentages.F,
      label: t('result.dimension.TF')
    },
    { 
      left: 'J', right: 'P', 
      leftPercent: sharedResult.value.percentages.J,
      rightPercent: sharedResult.value.percentages.P,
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

const startTest = () => {
  router.push('/')
}

const selectedLocale = ref(getLocale())
const handleLocaleChange = () => {
  setLocale(selectedLocale.value)
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 to-white dark:from-gray-900 dark:to-gray-800">
    <!-- Header -->
    <header class="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 safe-top">
      <div class="max-w-2xl mx-auto px-4 py-3 flex justify-between items-center">
        <div class="flex items-center gap-2">
          <div class="text-base md:text-lg font-bold text-primary-600 dark:text-primary-400">
            {{ t('app.headerTitle') }}
          </div>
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
    
    <!-- Shared Result Content -->
    <main v-if="sharedResult && typeInfo" class="max-w-2xl mx-auto px-4 py-8">
      <!-- Banner -->
      <div class="text-center mb-6">
        <div class="text-4xl mb-2">🎉</div>
        <h1 class="text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300">
          {{ t('share.title', { name: 'Someone' }) }}
        </h1>
      </div>
      
      <!-- Type Display -->
      <div class="text-center mb-8">
        <div class="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-2 tracking-wider">
          {{ sharedResult.type }}
        </div>
        
        <div class="text-xl md:text-2xl text-primary-600 dark:text-primary-400">
          {{ getTypeName(typeInfo) }}
        </div>
      </div>
      
      <!-- Dimension Bars -->
      <div class="card mb-6">
        <div class="space-y-6">
          <div v-for="dim in dimensionLabels" :key="dim.label" class="space-y-2">
            <div class="flex justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>{{ dim.left }} - {{ dim.leftPercent }}%</span>
              <span>{{ dim.label }}</span>
              <span>{{ dim.right }} - {{ dim.rightPercent }}%</span>
            </div>
            
            <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden relative">
              <div 
                class="absolute left-0 top-0 h-full bg-primary-500"
                :style="{ width: `${dim.leftPercent}%` }"
              ></div>
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-xs font-medium text-white drop-shadow">
                  {{ dim.leftPercent > 50? dim.left : dim.right }}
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
      
      <!-- CTA -->
      <div class="text-center py-8 mb-8">
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          {{ t('share.ctaDescription') }}
        </p>
        
        <button @click="startTest" class="btn-primary text-lg px-8 py-4">
          {{ t('share.cta') }}
        </button>
        
        <p class="text-center text-xs text-gray-400 dark:text-gray-500 pt-4">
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
        <div class="text-gray-500 dark:text-gray-400">{{ t('share.loading') }}</div>
      </div>
    </main>
  </div>
</template>