<script setup>
import { useTheme } from '../composables/useTheme'
import { useI18n } from 'vue-i18n'

const { currentTheme, setTheme } = useTheme()
const { t } = useI18n()

const themes = [
  { value: 'light', icon: '☀️', label: 'theme.light' },
  { value: 'dark', icon: '🌙', label: 'theme.dark' },
  { value: 'auto', icon: '🔄', label: 'theme.auto' },
]
</script>

<template>
  <div class="relative">
    <select 
      :value="currentTheme"
      @change="setTheme($event.target.value)"
      :aria-label="t('theme.label', 'Select theme')"
      class="appearance-none px-3 py-2 pr-8 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer min-h-[44px]"
    >
      <option v-for="theme in themes" :key="theme.value" :value="theme.value">
        {{ theme.icon }} {{ t(theme.label) }}
      </option>
    </select>
    
    <div class="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
</template>