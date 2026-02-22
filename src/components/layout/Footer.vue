<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const showScrollTop = ref(false);

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 300;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>

<template>
  <footer class="bg-slate-900 text-white pt-20 pb-10 relative overflow-hidden">
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-purple-500 to-accent-500"></div>
    <div class="absolute inset-0 bg-gradient-to-b from-slate-900 to-black opacity-50"></div>
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div class="col-span-1 md:col-span-2">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-aurora rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-neon">E</div>
            <span class="font-black text-2xl text-white">Edu<span class="text-gradient-main">Center</span></span>
          </div>
          <p class="text-slate-400 leading-relaxed max-w-md mb-6 font-medium">EduCenter - Nền tảng công nghệ giáo dục toàn diện, kết nối và nâng tầm tri thức Việt.</p>
          <div class="flex gap-4">
            <a href="#" class="w-10 h-10 rounded-full bg-white/10 hover:bg-aurora flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="w-10 h-10 rounded-full bg-white/10 hover:bg-aurora flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm"><i class="fab fa-youtube"></i></a>
             <a href="#" class="w-10 h-10 rounded-full bg-white/10 hover:bg-aurora flex items-center justify-center transition-all duration-300 hover:scale-110 backdrop-blur-sm"><i class="fab fa-linkedin"></i></a>
          </div>
        </div>
        <div>
          <h4 class="font-black text-white mb-6 text-lg">Về chúng tôi</h4>
          <ul class="space-y-3 text-sm text-slate-400 font-medium">
            <li><a href="#" class="hover:text-primary-400 transition-colors duration-300 flex items-center gap-2"><i class="fas fa-angle-right"></i> Giới thiệu</a></li>
            <li><a href="#" class="hover:text-primary-400 transition-colors duration-300 flex items-center gap-2"><i class="fas fa-angle-right"></i> Đội ngũ giáo viên</a></li>
             <li><a href="#" class="hover:text-primary-400 transition-colors duration-300 flex items-center gap-2"><i class="fas fa-angle-right"></i> Tuyển dụng</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-black text-white mb-6 text-lg">Hỗ trợ</h4>
          <ul class="space-y-3 text-sm text-slate-400 font-medium">
            <li class="flex gap-3"><i class="fas fa-map-marker-alt mt-1 text-primary-500 text-lg"></i> <span>Đà Nẵng, Việt Nam</span></li>
            <li class="flex gap-3"><i class="fas fa-phone mt-1 text-primary-500 text-lg"></i> <span>1900 1234</span></li>
             <li class="flex gap-3"><i class="fas fa-envelope mt-1 text-primary-500 text-lg"></i> <span>support@educenter.vn</span></li>
          </ul>
        </div>
      </div>
      <div class="text-center text-sm text-slate-500 border-t border-slate-800 pt-10 font-medium">&copy; 2026 <span class="text-white font-bold">EduCenter</span>. All rights reserved. Made with <span class="text-red-500">❤</span> in Vietnam</div>
    </div>
  </footer>

  <button 
    @click="scrollToTop"
    class="fixed bottom-10 right-10 bg-animated-gradient text-white w-14 h-14 rounded-2xl shadow-neon flex items-center justify-center transition-all duration-300 z-50 group hover:scale-110"
    :class="showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0'"
  >
    <i class="fas fa-arrow-up text-xl group-hover:animate-bounce"></i>
  </button>
</template>