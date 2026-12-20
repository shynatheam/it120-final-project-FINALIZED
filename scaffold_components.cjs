const fs = require('fs');
const path = require('path');

const files = {
  "src/components/layout/Sidebar.vue": `<template>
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
</script>`,

  "src/components/layout/TopBar.vue": `<template>
  <header class="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
    <h1 class="text-xl font-semibold text-gray-800">{{ title }}</h1>
    <button @click="handleLogout" class="flex items-center gap-2 text-red-600 hover:text-red-800 transition">
      <LogOut class="w-5 h-5" /> Logout
    </button>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { LogOut } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const title = computed(() => route.name)

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>`,

  "src/components/ui/Modal.vue": `<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto max-h-[90vh] flex flex-col">
      <div class="flex items-center justify-between p-4 border-b">
        <h3 class="text-lg font-semibold">{{ title }}</h3>
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <X class="w-5 h-5" />
        </button>
      </div>
      <div class="p-4 overflow-y-auto">
        <slot></slot>
      </div>
    </div>
  </div>
</template>
<script setup>
import { X } from 'lucide-vue-next'
defineProps(['isOpen', 'title'])
defineEmits(['close'])
</script>`,

  "src/components/ui/StatCard.vue": `<template>
  <div class="bg-white p-6 rounded-lg shadow min-w-[200px] flex items-center gap-4 border border-gray-100">
    <div class="p-3 bg-blue-50 text-primary rounded-full">
      <component :is="icon" class="w-8 h-8" />
    </div>
    <div>
      <p class="text-sm text-gray-500 font-medium">{{ title }}</p>
      <h3 class="text-2xl font-bold text-gray-900">{{ value }}</h3>
    </div>
  </div>
</template>
<script setup>
defineProps({
  title: String,
  value: [String, Number],
  icon: Object
})
</script>`,

  "src/components/ui/ConfirmDialog.vue": `<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-sm mx-auto p-6 text-center shadow-red-900/10">
      <div class="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 text-red-600">
        <AlertTriangle class="w-6 h-6" />
      </div>
      <h3 class="text-lg font-semibold mb-2">{{ title }}</h3>
      <p class="text-gray-500 mb-6">{{ message }}</p>
      <div class="flex justify-center gap-3">
        <button @click="$emit('cancel')" class="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition">Cancel</button>
        <button @click="$emit('confirm')" class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">Confirm Delete</button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { AlertTriangle } from 'lucide-vue-next'
defineProps(['isOpen', 'title', 'message'])
defineEmits(['confirm', 'cancel'])
</script>`,

  "src/components/ui/Toast.vue": `<template>
  <div v-if="show" class="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-md shadow-lg text-white" :class="type === 'success' ? 'bg-green-600' : 'bg-red-600'">
    <CheckCircle v-if="type === 'success'" class="w-5 h-5" />
    <XCircle v-else class="w-5 h-5" />
    <span>{{ message }}</span>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { CheckCircle, XCircle } from 'lucide-vue-next'

const show = ref(false)
const message = ref('')
const type = ref('success')

const display = (msg, msgType = 'success', duration = 3000) => {
  message.value = msg
  type.value = msgType
  show.value = true
  setTimeout(() => { show.value = false }, duration)
}

defineExpose({ display })
</script>`
};

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(__dirname, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
}
console.log("Components layout + UI created.");
