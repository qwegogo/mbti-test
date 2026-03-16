<script setup>
import { onMounted } from 'vue'
import { useTheme } from './composables/useTheme'
import { updateDocumentTitle } from './i18n'

const { currentTheme, setTheme } = useTheme()

onMounted(() => {
  updateDocumentTitle()
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>