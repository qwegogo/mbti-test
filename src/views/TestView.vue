<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useTheme } from '../composables/useTheme'
import { questionBank, calculateResult } from '../utils/scoring'

const router = useRouter()
const { t, locale } = useI18n()
const { currentTheme, setTheme } = useTheme()

const currentQuestionIndex = ref(0)
const answers = ref(new Array(questionBank.questions.length).fill(null))

const questions = questionBank.questions
const totalQuestions = questions.length

const currentQuestion = computed(() => questions[currentQuestionIndex.value])

const progress = computed(() => {
  const answered = answers.value.filter(a => a !== null).length
  return Math.round((answered / totalQuestions) * 100)
})

const progressBarWidth = computed(() => {
  return Math.round(((currentQuestionIndex.value + 1) / totalQuestions) * 100)
})

const isFirstQuestion = computed(() => currentQuestionIndex.value === 0)

const isLastQuestion = computed(() => currentQuestionIndex.value === totalQuestions - 1)

const hasAnswered = computed(() => answers.value[currentQuestionIndex.value] !== null)

const selectOption = (option) => {
  answers.value[currentQuestionIndex.value] = option
}

const goToPrevious = () => {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
  }
}

const goToNext = () => {
  if (currentQuestionIndex.value < totalQuestions - 1) {
    currentQuestionIndex.value++
  }
}

const submitTest = () => {
  const result = calculateResult(answers.value)
  if (result) {
    sessionStorage.setItem('mbti_result', JSON.stringify(result))
    router.push('/result')
  }
}

const getQuestionText = (question) => {
  return question.text[locale.value] || question.text['en']
}

const getOptionText = (option) => {
  return option.text[locale.value] || option.text['en']
}
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-900 flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 safe-top">
      <div class="max-w-2xl mx-auto px-4 py-3 md:px-6 md:py-4">
        <div class="flex justify-between items-center mb-2 md:mb-3">
<div class="flex items-center gap-2">
            <button 
              @click="router.push('/')"
              class="text-base md:text-lg font-bold text-primary-600 dark:text-primary-400"
            >
              {{ t('app.headerTitle') }}
            </button>
            <a 
              href="https://kd05.com" 
              target="_blank" 
              rel="noopener noreferrer"
              class="text-xs text-gray-400 dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition hidden md:block"
            >
              kd05.com
            </a>
          </div>
          
          <div class="flex items-center gap-3">
            <span class="text-sm text-gray-500 dark:text-gray-400">
              {{ t('test.progress', { current: currentQuestionIndex + 1, total: totalQuestions }) }}
            </span>
            
            <select 
              :value="currentTheme"
              @change="setTheme($event.target.value)"
              class="px-2 py-1 text-xs rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none"
            >
              <option value="light">{{ t('theme.light') }}</option>
              <option value="dark">{{ t('theme.dark') }}</option>
              <option value="auto">{{ t('theme.auto') }}</option>
            </select>
          </div>
        </div>
        
        <!-- Progress Bar -->
        <div class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div 
            class="h-full bg-primary-500 transition-all duration-300 ease-out"
            :style="{ width: `${progressBarWidth}%` }"
          ></div>
        </div>
      </div>
    </header>
    
    <!-- Question Content -->
    <main class="flex-1 flex items-center justify-center px-4 py-8">
      <div class="max-w-2xl w-full">
        <div class="card">
          <!-- Question -->
          <h2 class="text-xl md:text-2xl font-medium text-gray-900 dark:text-white mb-8 text-center">
            {{ getQuestionText(currentQuestion) }}
          </h2>
          
          <!-- Options -->
          <div class="space-y-4">
            <button 
              @click="selectOption('A')"
              :class="[
                'option-card text-left relative',
                answers[currentQuestionIndex] === 'A' ? 'selected' : ''
              ]"
            >
              <div class="flex items-start">
                <span class="font-bold text-primary-600 dark:text-primary-400 mr-3 text-lg">A.</span>
                <span class="text-gray-700 dark:text-gray-300 option-label flex-1">
                  {{ getOptionText(currentQuestion.optionA) }}
                </span>
              </div>
              <div v-if="answers[currentQuestionIndex] === 'A'" class="absolute top-3 right-3">
                <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-500 text-white text-sm font-bold">✓</span>
              </div>
            </button>
            
            <button 
              @click="selectOption('B')"
              :class="[
                'option-card text-left relative',
                answers[currentQuestionIndex] === 'B' ? 'selected' : ''
              ]"
            >
              <div class="flex items-start">
                <span class="font-bold text-primary-600 dark:text-primary-400 mr-3 text-lg">B.</span>
                <span class="text-gray-700 dark:text-gray-300 option-label flex-1">
                  {{ getOptionText(currentQuestion.optionB) }}
                </span>
              </div>
              <div v-if="answers[currentQuestionIndex] === 'B'" class="absolute top-3 right-3">
                <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-500 text-white text-sm font-bold">✓</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </main>
    
    <!-- Navigation Footer -->
    <footer class="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4 pb-6 md:pb-4 safe-bottom">
      <div class="max-w-2xl mx-auto flex justify-between items-center gap-4 mb-2">
        <button 
          @click="goToPrevious"
          :disabled="isFirstQuestion"
          :class="[
            'px-6 py-3 rounded-lg font-medium transition',
            isFirstQuestion 
              ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
          ]"
        >
          {{ t('test.previous') }}
        </button>
        
        <div v-if="!isLastQuestion">
          <button 
            @click="goToNext"
            :disabled="!hasAnswered"
            :class="[
              'btn-primary',
              !hasAnswered ? 'opacity-50 cursor-not-allowed' : ''
            ]"
          >
            {{ t('test.next') }}
          </button>
        </div>
        
        <div v-else>
          <button 
            @click="submitTest"
            :disabled="!hasAnswered"
            :class="[
              'btn-primary',
              !hasAnswered ? 'opacity-50 cursor-not-allowed' : ''
            ]"
          >
            {{ t('test.submit') }}
          </button>
        </div>
      </div>
      
      <div class="max-w-2xl mx-auto text-center mt-2">
        <p class="text-xs text-gray-400 dark:text-gray-500">
          {{ t('home.privacy') }}
        </p>
        <a 
          href="https://kd05.com" 
          target="_blank" 
          rel="noopener noreferrer"
          class="text-xs text-gray-400 dark:text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition"
        >
          Developed by kd05.com
        </a>
      </div>
    </footer>
  </div>
</template>