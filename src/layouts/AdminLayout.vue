<script setup>
import { RouterView } from 'vue-router'
import Sidebar from '@/components/admin/Sidebar.vue'
import Navbar from '@/components/admin/Navbar.vue'
import '@/assets/admin/style.css' 
</script>

<template>
  <div class="bg-slate-50 text-slate-800 font-sans h-screen flex overflow-hidden selection:bg-indigo-100 selection:text-indigo-700">
    
    <Sidebar />

    <main class="flex-1 flex flex-col h-screen overflow-hidden relative">
      
      <Navbar />

      <div class="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
         <RouterView /> 
      </div>

    </main>

  </div>
</template>