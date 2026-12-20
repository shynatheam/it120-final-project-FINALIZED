<script setup>
import { GraduationCap, Users, BookOpen, ShieldCheck, ArrowRight, Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '../composables/useTheme'
import { useRouter } from 'vue-router'

const { isDark, toggleTheme } = useTheme()
const router = useRouter()

const features = [
  {
    title: 'Student Records',
    description: 'Easily manage and organize comprehensive student profiles efficiently.',
    icon: Users
  },
  {
    title: 'Course Management',
    description: 'Keep track of subjects, schedules, and academic programs seamlessly.',
    icon: BookOpen
  },
  {
    title: 'Secure Access',
    description: 'Role-based access controls to protect sensitive educational data.',
    icon: ShieldCheck
  }
]
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-950 dark:bg-gray-950 transition-colors duration-300">
    <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
      <div class="flex items-center gap-2 text-primary dark:text-blue-400">
        <GraduationCap class="w-8 h-8" />
        <span class="text-xl font-bold text-gray-900 dark:text-white">EduManage</span>
      </div>
      <div class="flex items-center gap-4">
        <button @click="toggleTheme" class="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400 dark:text-gray-300">
          <Sun v-if="isDark" class="w-5 h-5" />
          <Moon v-else class="w-5 h-5" />
        </button>
        <button @click="router.push('/login')" class="font-medium text-gray-600 dark:text-gray-400 hover:text-primary dark:text-gray-300 dark:hover:text-white transition">
          Log in
        </button>
        <button @click="router.push('/signup')" class="btn-primary flex items-center gap-2">
          Get Started
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>
    </nav>

    <main class="container mx-auto px-6 pt-20 pb-32 text-center">
      <h1 class="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
        Modernize Your <br>
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Student Management</span>
      </h1>
      <p class="text-lg md:text-xl text-gray-600 dark:text-gray-400 dark:text-gray-400 max-w-2xl mx-auto mb-10">
        A complete, production-quality system designed to simplify academic administration, grading, and enrollment.
      </p>
      
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button @click="router.push('/signup')" class="btn-primary text-lg px-8 py-3 flex items-center gap-2">
          Start for free
          <ArrowRight class="w-5 h-5" />
        </button>
        <button @click="router.push('/dashboard')" class="px-8 py-3 rounded-md font-medium text-gray-700 bg-white dark:bg-gray-900 border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700 transition">
          Go to Dashboard
        </button>
      </div>

      <div class="mt-32 grid md:grid-cols-3 gap-8 text-left">
        <div v-for="feature in features" :key="feature.title" class="bg-white dark:bg-gray-900 dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 dark:border-gray-800 hover:shadow-md transition-shadow">
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-6">
            <component :is="feature.icon" class="w-6 h-6" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-3">{{ feature.title }}</h3>
          <p class="text-gray-600 dark:text-gray-400 dark:text-gray-400 leading-relaxed">
            {{ feature.description }}
          </p>
        </div>
      </div>
    </main>
  </div>
</template>