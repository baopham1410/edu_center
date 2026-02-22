<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isScrolled = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>

<template>
  <nav class="fixed w-full z-50 transition-all duration-300" :class="[isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4']">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center gap-3 cursor-pointer group" @click="scrollToTop">
          <div class="w-11 h-11 bg-animated-gradient rounded-xl flex items-center justify-center text-white font-black shadow-neon transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 logo-pulse">E</div>
          <span class="font-black text-2xl text-slate-900 tracking-tight">Edu<span class="text-gradient-main">Center</span></span>
        </div>
        
        <div class="hidden lg:flex space-x-8">
          <a href="#khoa-hoc" class="font-semibold text-slate-600 hover:text-primary-600 transition-all relative group">
             Khóa học <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-aurora transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#he-sinh-thai" class="font-semibold text-slate-600 hover:text-primary-600 transition-all relative group">
             Hệ sinh thái <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-aurora transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#quan-ly-demo" class="font-bold text-transparent bg-clip-text bg-aurora hover:opacity-80 transition-all relative group">
             Demo Quản lý <span class="absolute -bottom-1 left-0 w-full h-0.5 bg-aurora"></span>
          </a>
           <a href="#ung-dung" class="font-semibold text-slate-600 hover:text-primary-600 transition-all relative group">
             Sổ liên lạc <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-aurora transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>
        
        <div class="flex gap-4">
          <router-link to="/login" class="hidden lg:block px-6 py-2.5 rounded-full text-primary-600 font-bold hover:bg-primary-50 transition-all border border-transparent hover:border-primary-200 hover:shadow-glow">
            Đăng nhập
          </router-link>
          <router-link to="/register" class="btn-gradient px-7 py-2.5 rounded-full text-white font-bold shadow-lg hover:shadow-neon-hover transition-all duration-300 relative z-10 bg-animated-gradient">
            <span class="relative z-10">Đăng ký ngay</span>
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>