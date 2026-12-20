<template>
  <aside class="w-64 bg-gray-900 text-white h-screen flex flex-col transition-all duration-300">
    <div class="p-4 flex items-center gap-3 font-bold text-xl border-b border-gray-800">
      <GraduationCap class="w-6 h-6" />
      <span>SMS</span>
    </div>
    <nav class="flex-1 p-4 space-y-2 mt-4">
      <router-link v-if="role === 'admin'" to="/dashboard" class="flex items-center gap-3 p-3 rounded-md hover:bg-gray-800 transition" active-class="bg-primary hover:bg-primary">
        <LayoutDashboard class="w-5 h-5" /> Dashboard
      </router-link>
      <router-link v-if="role === 'admin'" to="/students" class="flex items-center gap-3 p-3 rounded-md hover:bg-gray-800 transition" active-class="bg-primary hover:bg-primary">
        <Users class="w-5 h-5" /> Students
      </router-link>
      <router-link v-if="role === 'admin'" to="/subjects" class="flex items-center gap-3 p-3 rounded-md hover:bg-gray-800 transition" active-class="bg-primary hover:bg-primary">
        <BookOpen class="w-5 h-5" /> Subjects
      </router-link>
      <router-link v-if="role === 'admin'" to="/enrollments" class="flex items-center gap-3 p-3 rounded-md hover:bg-gray-800 transition" active-class="bg-primary hover:bg-primary">
        <ClipboardList class="w-5 h-5" /> Enrollments
      </router-link>

      <router-link v-if="role === 'student'" to="/profile" class="flex items-center gap-3 p-3 rounded-md hover:bg-gray-800 transition" active-class="bg-primary hover:bg-primary">
        <User class="w-5 h-5" /> My Profile
      </router-link>
      
      <router-link to="/settings" class="flex items-center gap-3 p-3 rounded-md hover:bg-gray-800 transition" active-class="bg-primary hover:bg-primary">
        <Settings class="w-5 h-5" /> Settings
      </router-link>
    </nav>
    <div class="p-4 border-t border-gray-800 text-sm">
      <div class="flex items-center gap-2 mb-2"><UserCircle2 class="w-4 h-4"/> <span class="truncate">{{ authStore.user?.email }}</span></div>
      <div class="text-xs text-gray-400 capitalize bg-gray-800 inline-block px-2 py-1 rounded">{{ role }}</div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { GraduationCap, LayoutDashboard, Users, BookOpen, ClipboardList, Settings, User, UserCircle2 } from 'lucide-vue-next'

const authStore = useAuthStore()
const role = computed(() => authStore.role)
</script>