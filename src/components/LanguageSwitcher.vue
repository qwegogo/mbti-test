<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { availableLocales, setLocale, getLocale } from '../i18n'

const { t } = useI18n()
const selectedLocale = ref(getLocale())

watch(selectedLocale, (newLocale) => {
  setLocale(newLocale)
})
</script>

<template>
  <div class="relative">
    <select 
      v-model="selectedLocale"
      :aria-label="t('language.label', 'Select language')"
      class="appearance-none px-3 py-2 pr-8 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer min-h-[44px]"
    >
      <option v-for="locale in availableLocales" :key="locale.code" :value="locale.code">
        {{ locale.nativeName }}
      </option>
    </select>
    
    <div class="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
</template>