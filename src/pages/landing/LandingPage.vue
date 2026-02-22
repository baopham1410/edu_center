<script setup>
import { ref, onMounted } from 'vue';
import Navbar from '@/components/layout/Navbar.vue';
import Footer from '@/components/layout/Footer.vue';
import AOS from 'aos';
import 'aos/dist/aos.css';

const activeTab = ref('tuyensinh');

const tabs = [
  { id: 'tuyensinh', label: 'Tuyển sinh', icon: 'fa-file-alt' },
  { id: 'hocvien', label: 'Học viên', icon: 'fa-user-graduate' },
  { id: 'cauhoi', label: 'Câu hỏi', icon: 'fa-question-circle' },
  { id: 'congviec', label: 'Công việc', icon: 'fa-tasks' },
  { id: 'taichinh', label: 'Tài chính', icon: 'fa-wallet' }
];

const setTab = (tabId) => {
  activeTab.value = tabId;
};

const runCounters = () => {
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting && !hasCounted) {
            hasCounted = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if(current < target) {
                        counter.innerText = Math.ceil(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target.toLocaleString();
                    }
                };
                updateCounter();
            });
        }
    }, { threshold: 0.5 });
    
    setTimeout(() => {
        const statsSection = document.getElementById('stats-section');
        if(statsSection) observer.observe(statsSection);
    }, 100);
}

onMounted(() => {
  AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-out-cubic'
  });
  runCounters();
});
</script>

<template>
  <div class="bg-slate-50 text-slate-800 overflow-x-hidden font-sans">
    
    <Navbar />

    <section class="relative pt-32 pb-20 lg:pt-48 overflow-hidden bg-gradient-to-b from-white to-slate-50">
        <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div class="absolute top-0 -left-4 w-96 h-96 bg-gradient-to-br from-primary-300 to-accent-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div class="absolute top-0 -right-4 w-96 h-96 bg-gradient-to-br from-accent-300 to-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div class="absolute -bottom-8 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-indigo-300 to-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div data-aos="zoom-out-up">
                <div class="inline-flex items-center gap-2 py-2 px-5 rounded-full glass-card text-primary-600 text-sm font-bold mb-8 shadow-glow hover:shadow-neon transition-all duration-300 hover-lift">
                    <span class="w-2 h-2 rounded-full bg-primary-500 animate-ping"></span>
                    <span class="relative">
                        <span class="absolute inset-0 blur-sm bg-gradient-to-r from-primary-500 to-accent-500"></span>
                        <span class="relative">EduCenter Platform 2026</span>
                    </span>
                </div>
                
                <h1 class="text-5xl lg:text-7xl font-black text-slate-900 leading-tight mb-6">
                    Kết nối Nhà trường, <br>
                    <span class="text-gradient-main inline-block animate-pulse-glow">Phụ huynh & Học sinh</span>
                </h1>
                
                <p class="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                    Hệ sinh thái <strong class="text-gradient-fire">EduCenter</strong> giúp quản lý trung tâm tự động, tương tác đa chiều và nâng cao chất lượng đào tạo với công nghệ AI.
                </p>
                
                <div class="flex flex-col sm:flex-row justify-center gap-5">
                    <button class="bg-animated-gradient px-10 py-4 text-white rounded-full font-bold shadow-xl hover:shadow-neon-hover transition-all duration-300 relative group overflow-hidden hover:scale-105">
                        <span class="relative z-10 flex items-center justify-center gap-2">
                            <i class="fas fa-rocket"></i>
                            Khám phá khóa học
                        </span>
                    </button>
                    <button class="px-10 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-full font-bold hover:bg-slate-50 hover:border-primary-300 transition-all duration-300 flex items-center justify-center gap-3 group shadow-lg hover:shadow-xl glow-on-hover">
                        <i class="fas fa-play-circle text-primary-600 text-2xl group-hover:scale-125 transition-transform duration-300"></i> 
                        <span>Xem Demo</span>
                    </button>
                </div>
            </div>
            
            <div class="mt-24 relative max-w-5xl mx-auto animate-float" data-aos="fade-up" data-aos-delay="200">
                <div class="absolute -inset-4 bg-aurora rounded-3xl blur-2xl opacity-30"></div>
                <div class="relative">
                    <img src="https://placehold.co/1200x650/f8fafc/334155?text=EduCenter+Dashboard+System" class="relative rounded-2xl shadow-cosmic border-2 border-white/50 w-full" alt="Dashboard EduCenter">
                </div>
                
                <div class="absolute -right-4 lg:-right-12 top-16 glass-card p-5 rounded-2xl shadow-cosmic animate-bounce-slow hidden lg:block">
                    <div class="flex items-center gap-4">
                        <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xl shadow-neon">
                            <i class="fas fa-user-plus"></i>
                        </div>
                        <div class="text-left">
                            <p class="text-xs text-slate-500 font-bold uppercase tracking-wide">Học viên mới</p>
                            <p class="font-black text-slate-900 text-2xl stat-number">+128</p>
                        </div>
                    </div>
                </div>

                <div class="absolute -left-4 lg:-left-12 bottom-16 glass-card p-5 rounded-2xl shadow-cosmic animate-bounce-slow animation-delay-2000 hidden lg:block">
                    <div class="text-left">
                        <p class="text-xs text-slate-500 font-bold mb-2">Tỷ lệ hoàn thành</p>
                        <div class="flex items-center gap-3">
                            <div class="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div class="h-full progress-gradient rounded-full" style="width: 85%"></div>
                            </div>
                            <span class="font-black text-green-600 text-xl">85%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="py-20 bg-white border-y border-slate-100 relative overflow-hidden" id="stats-section">
       <div class="absolute inset-0 opacity-5">
           <div class="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
           <div class="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
       </div>
       <div class="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
           <div class="text-center group hover-lift" data-aos="fade-up" data-aos-delay="0">
               <div class="relative inline-block mb-3">
                   <div class="absolute inset-0 bg-aurora blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                   <p class="relative text-5xl font-black text-slate-900 counter stat-number" data-target="5000">0</p>
               </div>
               <p class="text-slate-600 font-semibold">Học viên tiêu biểu</p>
           </div>
           
           <div class="text-center group hover-lift" data-aos="fade-up" data-aos-delay="100">
               <div class="relative inline-block mb-3">
                   <div class="absolute inset-0 bg-aurora blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                   <p class="relative text-5xl font-black text-gradient-main counter" data-target="120">0</p>
               </div>
               <p class="text-slate-600 font-semibold">Khóa học Active</p>
           </div>
           
           <div class="text-center group hover-lift" data-aos="fade-up" data-aos-delay="200">
               <div class="relative inline-block mb-3">
                   <div class="absolute inset-0 bg-fire blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                   <p class="relative text-5xl font-black text-gradient-fire counter stat-number" data-target="50">0</p>
               </div>
               <p class="text-slate-600 font-semibold">Đối tác trung tâm</p>
           </div>
           
           <div class="text-center group hover-lift" data-aos="fade-up" data-aos-delay="300">
               <div class="relative inline-block mb-3">
                   <div class="absolute inset-0 bg-aurora blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                   <div class="flex justify-center items-center gap-1">
                       <p class="relative text-5xl font-black text-slate-900 counter stat-number" data-target="98">0</p>
                       <span class="text-5xl font-black text-slate-900">%</span>
                   </div>
               </div>
               <p class="text-slate-600 font-semibold">Phụ huynh hài lòng</p>
           </div>
       </div>
    </section>

    <section id="khoa-hoc" class="py-32 bg-gradient-to-b from-slate-50/50 to-white relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                <div data-aos="fade-right">
                    <span class="text-primary-600 font-black tracking-wider uppercase text-sm bg-primary-50 px-4 py-2 rounded-full inline-block mb-4">Chất lượng cao</span>
                    <h2 class="text-4xl lg:text-5xl font-black text-slate-900 mb-4">Khóa học <span class="text-gradient-main">nổi bật</span></h2>
                    <p class="text-slate-600 text-lg">Lộ trình học tập được cá nhân hóa cho từng độ tuổi.</p>
                </div>
                <a href="#" class="group flex items-center gap-3 text-primary-600 font-bold hover:text-primary-700 transition-all px-6 py-3 rounded-full border-2 border-primary-200 hover:border-primary-400 hover:shadow-glow">
                    Xem tất cả khóa học <i class="fas fa-arrow-right transform group-hover:translate-x-2 transition-transform"></i>
                </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div class="bg-white rounded-3xl shadow-card hover:shadow-cosmic hover:-translate-y-3 transition-all duration-500 overflow-hidden group rotating-gradient-border" data-aos="fade-up">
                    <div class="relative h-56 overflow-hidden course-card-blue">
                        <div class="absolute inset-0 z-10 flex items-center justify-center">
                            <h2 class="text-5xl font-black text-primary-700 drop-shadow-lg">English Super Kids</h2>
                        </div>
                        <span class="absolute top-5 right-5 z-20 bg-white/95 backdrop-blur text-xs font-black px-4 py-2 rounded-full text-primary-600 shadow-lg border border-primary-200">Tiếng Anh</span>
                    </div>
                    <div class="p-7 bg-gradient-to-br from-primary-50 to-white">
                        <h3 class="text-2xl font-black text-slate-900 mb-3">Tiếng Anh Giao Tiếp Kids</h3>
                        <p class="text-slate-600 text-sm mb-6 leading-relaxed">Chương trình chuẩn Cambridge giúp bé tự tin giao tiếp sau 3 tháng.</p>
                        <div class="flex items-center justify-between pt-5 border-t-2 border-slate-100">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold shadow-lg">MS</div>
                                <span class="text-sm font-bold text-slate-700">Ms. Sarah</span>
                            </div>
                            <div class="flex text-yellow-400 text-sm gap-0.5">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-3xl shadow-card hover:shadow-cosmic hover:-translate-y-3 transition-all duration-500 overflow-hidden group rotating-gradient-border" data-aos="fade-up" data-aos-delay="100">
                    <div class="relative h-56 overflow-hidden course-card-purple">
                        <div class="absolute inset-0 z-10 flex items-center justify-center">
                            <h2 class="text-5xl font-black text-purple-700 drop-shadow-lg">Math Genius</h2>
                        </div>
                        <span class="absolute top-5 right-5 z-20 bg-white/95 backdrop-blur text-xs font-black px-4 py-2 rounded-full text-purple-600 shadow-lg border border-purple-200">Toán Tư Duy</span>
                    </div>
                    <div class="p-7 bg-gradient-to-br from-purple-50 to-white">
                        <h3 class="text-2xl font-black text-slate-900 mb-3">Toán Soroban Siêu Tốc</h3>
                        <p class="text-slate-600 text-sm mb-6 leading-relaxed">Phát triển tư duy logic và khả năng tính nhẩm cực nhanh.</p>
                         <div class="flex items-center justify-between pt-5 border-t-2 border-slate-100">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">TM</div>
                                <span class="text-sm font-bold text-slate-700">Thầy Minh</span>
                            </div>
                            <div class="flex text-yellow-400 text-sm gap-0.5">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-3xl shadow-card hover:shadow-cosmic hover:-translate-y-3 transition-all duration-500 overflow-hidden group rotating-gradient-border" data-aos="fade-up" data-aos-delay="200">
                    <div class="relative h-56 overflow-hidden course-card-green">
                        <div class="absolute inset-0 z-10 flex items-center justify-center">
                            <h2 class="text-5xl font-black text-green-700 drop-shadow-lg">Future Coder</h2>
                        </div>
                        <span class="absolute top-5 right-5 z-20 bg-white/95 backdrop-blur text-xs font-black px-4 py-2 rounded-full text-green-600 shadow-lg border border-green-200">Lập trình</span>
                    </div>
                    <div class="p-7 bg-gradient-to-br from-green-50 to-white">
                         <h3 class="text-2xl font-black text-slate-900 mb-3">Lập trình Python Cơ bản</h3>
                        <p class="text-slate-600 text-sm mb-6 leading-relaxed">Khóa học nhập môn công nghệ, làm game và ứng dụng.</p>
                        <div class="flex items-center justify-between pt-5 border-t-2 border-slate-100">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold shadow-lg">MR</div>
                                <span class="text-sm font-bold text-slate-700">Mr. Robot</span>
                            </div>
                            <div class="flex text-yellow-400 text-sm gap-0.5">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="he-sinh-thai" class="py-32 bg-white relative overflow-hidden">
         <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center mb-20" data-aos="fade-up">
                <span class="text-primary-600 font-black tracking-wider uppercase text-sm bg-primary-50 px-4 py-2 rounded-full inline-block mb-6">Giải pháp toàn diện</span>
                <h2 class="text-4xl lg:text-5xl font-black text-slate-900 mb-6">Mô hình Kết nối <span class="text-gradient-main">3-trong-1</span></h2>
                <p class="text-slate-600 text-xl max-w-2xl mx-auto leading-relaxed">Đồng bộ hóa tức thì giữa Nhà trường, Giáo viên và Gia đình.</p>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div class="glass-card rounded-3xl p-10 border border-slate-200 group hover:-translate-y-4 transition-all duration-500 shadow-card hover:shadow-cosmic relative overflow-hidden" data-aos="fade-up" data-aos-delay="0">
                     <div class="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                     <div class="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl flex items-center justify-center text-4xl mb-8 shadow-neon text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative z-10">
                        <i class="fas fa-user-graduate"></i>
                     </div>
                     <h3 class="text-3xl font-black text-slate-900 mb-6 relative z-10">Học sinh</h3>
                     <ul class="space-y-4 text-slate-700 relative z-10">
                         <li class="flex items-center gap-3 group/item">
                            <i class="fas fa-check-circle text-primary-500 text-xl group-hover/item:scale-125 transition-transform"></i> 
                            <span class="font-semibold">Làm bài tập Online</span>
                        </li>
                         <li class="flex items-center gap-3 group/item">
                            <i class="fas fa-check-circle text-primary-500 text-xl group-hover/item:scale-125 transition-transform"></i> 
                            <span class="font-semibold">Xem video bài giảng</span>
                        </li>
                         <li class="flex items-center gap-3 group/item">
                            <i class="fas fa-check-circle text-primary-500 text-xl group-hover/item:scale-125 transition-transform"></i> 
                            <span class="font-semibold">Tương tác với giáo viên</span>
                        </li>
                     </ul>
                </div>
                <div class="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 rounded-3xl p-10 border-2 border-indigo-500/30 shadow-cosmic transform lg:-translate-y-8 relative overflow-hidden group" data-aos="fade-up" data-aos-delay="100">
                    <div class="absolute -right-20 -top-20 w-60 h-60 bg-aurora rounded-full blur-3xl opacity-40 group-hover:opacity-60 transition-opacity duration-500"></div>
                    <div class="w-20 h-20 bg-gradient-to-br from-primary-400 to-accent-400 rounded-3xl flex items-center justify-center text-4xl mb-8 shadow-neon text-white relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                        <i class="fas fa-chalkboard-teacher"></i>
                    </div>
                    <h3 class="text-3xl font-black text-white mb-6 relative z-10">Giáo viên & Trung tâm</h3>
                    <ul class="space-y-4 text-slate-200 relative z-10">
                        <li class="flex items-center gap-3 group/item"><i class="fas fa-check-circle text-green-400 text-xl group-hover/item:scale-125 transition-transform"></i> <span class="font-semibold">Quản lý lớp & Điểm danh</span></li>
                        <li class="flex items-center gap-3 group/item"><i class="fas fa-check-circle text-green-400 text-xl group-hover/item:scale-125 transition-transform"></i> <span class="font-semibold">Tạo đề thi bằng AI</span></li>
                        <li class="flex items-center gap-3 group/item"><i class="fas fa-check-circle text-green-400 text-xl group-hover/item:scale-125 transition-transform"></i> <span class="font-semibold">Báo cáo doanh thu</span></li>
                    </ul>
                    <div class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-purple-500 to-accent-500"></div>
                </div>
                <div class="glass-card rounded-3xl p-10 border border-slate-200 group hover:-translate-y-4 transition-all duration-500 shadow-card hover:shadow-cosmic relative overflow-hidden" data-aos="fade-up" data-aos-delay="200">
                     <div class="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-indigo-400 to-blue-400 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                     <div class="w-20 h-20 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-3xl flex items-center justify-center text-4xl mb-8 shadow-neon text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative z-10">
                        <i class="fas fa-user-shield"></i>
                    </div>
                     <h3 class="text-3xl font-black text-slate-900 mb-6 relative z-10">Phụ huynh</h3>
                     <ul class="space-y-4 text-slate-700 relative z-10">
                         <li class="flex items-center gap-3 group/item"><i class="fas fa-check-circle text-indigo-500 text-xl group-hover/item:scale-125 transition-transform"></i> <span class="font-semibold">Nhận thông báo điểm danh</span></li>
                         <li class="flex items-center gap-3 group/item"><i class="fas fa-check-circle text-indigo-500 text-xl group-hover/item:scale-125 transition-transform"></i> <span class="font-semibold">Xem biểu đồ tiến bộ</span></li>
                         <li class="flex items-center gap-3 group/item"><i class="fas fa-check-circle text-indigo-500 text-xl group-hover/item:scale-125 transition-transform"></i> <span class="font-semibold">Đóng học phí online</span></li>
                     </ul>
                </div>
            </div>
        </div>
    </section>

    <section id="quan-ly-demo" class="py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
        <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-mesh-gradient blur-3xl opacity-30 pointer-events-none"></div>
        <div class="max-w-7xl mx-auto px-4 relative z-10">
            <div class="text-center mb-16" data-aos="fade-down">
                <span class="text-primary-600 font-black uppercase tracking-wider text-sm bg-primary-50 px-4 py-2 rounded-full inline-block mb-6">Trải nghiệm tương tác</span>
                <h2 class="text-4xl lg:text-5xl font-black text-slate-900 mb-6">
                    Quản lý trung tâm <span class="text-gradient-main">thông minh</span>
                </h2>
                <p class="text-slate-600 text-lg max-w-2xl mx-auto">Bấm vào các tab bên dưới để xem Dashboard hoạt động</p>
            </div>

            <div class="bg-white rounded-3xl shadow-cosmic border-2 border-slate-200/50 overflow-hidden min-h-[700px] flex flex-col" data-aos="zoom-in-up">
                
                <div class="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white p-5">
                    <div class="flex overflow-x-auto gap-3 p-1 justify-start md:justify-center no-scrollbar">
                        <button 
                            v-for="tab in tabs" 
                            :key="tab.id"
                            @click="setTab(tab.id)"
                            class="px-7 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center gap-2.5 whitespace-nowrap"
                            :class="activeTab === tab.id ? 'bg-white text-primary-600 shadow-lg tab-btn active' : 'text-slate-500 hover:bg-slate-100'"
                        >
                            <i class="fas" :class="tab.icon"></i>
                            <span>{{ tab.label }}</span>
                        </button>
                    </div>
                </div>

                <div class="flex-1 bg-gradient-to-br from-slate-50 to-white p-4 md:p-10 relative">
                    
                    <div v-if="activeTab === 'tuyensinh'" class="tab-content fade-in h-full">
                        <div class="flex flex-col lg:flex-row gap-8 h-full">
                            <div class="flex-1 bg-white rounded-3xl p-8 shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300">
                                <div class="flex justify-between items-start mb-8">
                                    <div class="flex gap-5">
                                        <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary-400 to-accent-400 flex items-center justify-center text-white font-black text-2xl shadow-neon">H</div>
                                        <div>
                                            <h3 class="font-black text-xl text-slate-900 mb-1">Nguyễn Trung Hiếu</h3>
                                            <p class="text-sm text-slate-500 flex items-center gap-2">
                                                <span class="font-mono">CT-123456789</span> • <span class="text-green-600 bg-green-50 px-3 py-1 rounded-full font-semibold">Đang diễn ra</span>
                                            </p>
                                        </div>
                                    </div>
                                    <button class="text-slate-400 hover:text-primary-600 text-xl hover:scale-110 transition-all duration-300"><i class="fas fa-edit"></i></button>
                                </div>
                                <div class="grid grid-cols-2 gap-6 text-sm mb-8">
                                    <div><p class="text-slate-400 text-xs font-bold mb-1">Email</p><p class="font-semibold text-slate-700">trunghieu@gmail.com</p></div>
                                    <div><p class="text-slate-400 text-xs font-bold mb-1">Nguồn</p><p class="font-semibold flex items-center gap-2"><i class="fab fa-facebook text-blue-600 text-lg"></i> Facebook</p></div>
                                    <div><p class="text-slate-400 text-xs font-bold mb-1">Số điện thoại</p><p class="font-semibold text-slate-700">0909141284</p></div>
                                </div>
                                <div class="border-t-2 border-slate-100 pt-6">
                                    <label class="text-sm font-black text-slate-700 mb-3 block flex items-center gap-2">
                                        <i class="fas fa-sticky-note text-primary-500"></i> Ghi chú
                                    </label>
                                    <textarea class="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-sm h-40 resize-none focus:outline-none focus:border-primary-400 focus:ring-4 focus:ring-primary-100 transition-all font-medium" placeholder="Nhập ghi chú tư vấn..."></textarea>
                                </div>
                            </div>
                            <div class="w-full lg:w-96 bg-white rounded-3xl p-8 shadow-card border border-slate-100 overflow-y-auto max-h-[600px]">
                                <h4 class="font-black text-slate-900 text-lg mb-6 flex justify-between items-center"><span class="flex items-center gap-2"><i class="fas fa-history text-primary-500"></i> Nhật ký hoạt động</span><span class="text-slate-400 cursor-pointer hover:text-slate-600 transition-colors">✕</span></h4>
                                <div class="space-y-8 relative pl-6 border-l-2 border-slate-200">
                                    <div class="relative pl-8">
                                        <div class="absolute -left-[29px] top-1 w-4 h-4 bg-primary-500 rounded-full border-4 border-white ring-2 ring-primary-100 shadow-glow"></div>
                                        <p class="text-sm font-black text-slate-800 mb-1">Đăng ký liên hệ</p><p class="text-xs text-slate-500 mb-3 font-semibold">Hôm nay - 17:45</p>
                                        <div class="bg-gradient-to-r from-primary-50 to-accent-50 p-3 rounded-xl text-xs text-primary-700 font-semibold border border-primary-100">Khách hàng để lại SĐT từ Landing Page</div>
                                    </div>
                                    <div class="relative pl-8">
                                        <div class="absolute -left-[29px] top-1 w-4 h-4 bg-green-500 rounded-full border-4 border-white ring-2 ring-green-100 shadow-glow"></div>
                                        <p class="text-sm font-black text-slate-800 mb-1">Cuộc gọi tư vấn</p><p class="text-xs text-slate-500 mb-3 font-semibold">Hôm qua - 09:30</p>
                                        <div class="bg-slate-50 p-3 rounded-xl text-xs border border-slate-200 font-medium">Đã tư vấn khóa IELTS 5.0.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'hocvien'" class="tab-content fade-in h-full">
                        <div class="flex flex-col h-full gap-8">
                            <div class="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl shadow-card border border-slate-100 gap-4">
                                <div><h3 class="font-black text-xl text-slate-900 mb-3">Chi tiết học viên: Nguyễn Trung Hiếu</h3><div class="flex gap-6 text-sm"><span class="text-primary-600 border-b-2 border-primary-600 font-bold pb-1 cursor-pointer">Dashboard</span><span class="text-slate-500 hover:text-slate-800 cursor-pointer font-semibold">Thông tin chung</span></div></div>
                                <div class="text-right"><span class="text-xs text-slate-500 font-bold block mb-1">Số dư ví</span><p class="font-black text-2xl text-gradient-fire">1,000,000 ₫</p></div>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div class="bg-white p-8 rounded-3xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300">
                                    <div class="flex justify-between items-center mb-6"><h4 class="font-black text-slate-900 text-lg flex items-center gap-2"><i class="fas fa-chart-pie text-primary-500"></i> Báo cáo điểm danh</h4><select class="text-xs bg-slate-50 border-2 border-slate-200 rounded-lg px-3 py-2 font-bold focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"><option>Tháng 1</option></select></div>
                                    <div class="flex items-center gap-10">
                                        <div class="pie-chart" style="background: conic-gradient(#6366f1 0% 70%, #ec4899 70% 90%, #e5e7eb 90% 100%);"><div class="pie-center text-2xl text-primary-600 font-black">70%</div></div>
                                        <div class="text-sm space-y-3 font-semibold"><p class="flex items-center gap-3"><span class="w-3 h-3 rounded-full bg-primary-500 shadow-glow"></span> Đúng giờ: <span class="text-primary-600 font-black">70%</span></p><p class="flex items-center gap-3"><span class="w-3 h-3 rounded-full bg-accent-500 shadow-glow"></span> Đi muộn: <span class="text-accent-600 font-black">20%</span></p></div>
                                    </div>
                                </div>
                                <div class="bg-white p-8 rounded-3xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300">
                                    <div class="flex justify-between items-center mb-6"><h4 class="font-black text-slate-900 text-lg flex items-center gap-2"><i class="fas fa-tasks text-green-500"></i> Báo cáo bài tập</h4><div class="text-xs text-green-600 bg-green-50 px-4 py-2 rounded-full font-black border border-green-200">Xuất sắc</div></div>
                                    <div class="flex items-center gap-10">
                                        <div class="pie-chart" style="background: conic-gradient(#10b981 0% 85%, #f59e0b 85% 100%);"><div class="pie-center text-2xl text-green-600 font-black">85%</div></div>
                                        <div class="text-sm space-y-3 font-semibold"><p class="flex items-center gap-3"><span class="w-3 h-3 rounded-full bg-green-500 shadow-glow"></span> Hoàn thành: <span class="text-green-600 font-black">85%</span></p><p class="flex items-center gap-3"><span class="w-3 h-3 rounded-full bg-yellow-500 shadow-glow"></span> Chưa nộp: <span class="text-yellow-600 font-black">15%</span></p></div>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-white p-8 rounded-3xl shadow-card border border-slate-100 flex-1 hover:shadow-cosmic transition-all duration-300">
                                <h4 class="font-black text-slate-900 text-lg mb-6 flex items-center gap-2"><i class="fas fa-chart-line text-accent-500"></i> Tiến độ môn học</h4>
                                <div class="space-y-6">
                                    <div><div class="flex justify-between text-sm mb-2"><span class="font-black text-slate-800">IELTS Listening</span> <span class="font-black text-primary-600">7.5/9.0</span></div><div class="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner"><div class="h-3 progress-gradient rounded-full shadow-glow" style="width: 80%"></div></div></div>
                                    <div><div class="flex justify-between text-sm mb-2"><span class="font-black text-slate-800">IELTS Speaking</span> <span class="font-black text-blue-600">6.0/9.0</span></div><div class="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner"><div class="h-3 bg-gradient-to-r from-blue-400 to-primary-400 rounded-full shadow-glow" style="width: 65%"></div></div></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'cauhoi'" class="tab-content fade-in h-full">
                        <div class="flex flex-col h-full gap-6">
                            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-card border border-slate-100">
                                <div><h3 class="font-black text-xl text-slate-900 mb-2">Ngân hàng câu hỏi</h3><p class="text-sm text-slate-500">Quản lý và tạo đề thi tự động bằng AI</p></div>
                                <button class="bg-animated-gradient px-6 py-3 rounded-xl text-white font-bold shadow-lg hover:shadow-neon transition-all duration-300 flex items-center gap-2"><i class="fas fa-plus"></i> Tạo câu hỏi mới</button>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div class="bg-white p-6 rounded-2xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300"><div class="flex items-center gap-4 mb-4"><div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-primary-500 flex items-center justify-center text-white"><i class="fas fa-book text-xl"></i></div><div><p class="text-2xl font-black text-slate-900">156</p><p class="text-xs text-slate-500 font-semibold">Toán học</p></div></div><div class="flex items-center justify-between text-xs"><span class="text-green-600 bg-green-50 px-3 py-1 rounded-full font-bold">Active</span><span class="text-slate-500">12 đề thi</span></div></div>
                                <div class="bg-white p-6 rounded-2xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300"><div class="flex items-center gap-4 mb-4"><div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-accent-500 flex items-center justify-center text-white"><i class="fas fa-language text-xl"></i></div><div><p class="text-2xl font-black text-slate-900">89</p><p class="text-xs text-slate-500 font-semibold">Tiếng Anh</p></div></div><div class="flex items-center justify-between text-xs"><span class="text-green-600 bg-green-50 px-3 py-1 rounded-full font-bold">Active</span><span class="text-slate-500">8 đề thi</span></div></div>
                                <div class="bg-white p-6 rounded-2xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300"><div class="flex items-center gap-4 mb-4"><div class="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white"><i class="fas fa-code text-xl"></i></div><div><p class="text-2xl font-black text-slate-900">43</p><p class="text-xs text-slate-500 font-semibold">Lập trình</p></div></div><div class="flex items-center justify-between text-xs"><span class="text-green-600 bg-green-50 px-3 py-1 rounded-full font-bold">Active</span><span class="text-slate-500">5 đề thi</span></div></div>
                            </div>
                            <div class="bg-white rounded-2xl shadow-card border border-slate-100 flex-1 overflow-hidden">
                                <div class="p-6 border-b border-slate-100"><h4 class="font-black text-slate-900 flex items-center gap-2"><i class="fas fa-list text-primary-500"></i> Danh sách câu hỏi gần đây</h4></div>
                                <div class="overflow-x-auto"><table class="w-full data-table"><thead class="bg-slate-50"><tr><th class="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Câu hỏi</th><th class="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Môn học</th><th class="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Độ khó</th><th class="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider">Ngày tạo</th><th class="px-6 py-4 text-center text-xs font-black text-slate-700 uppercase tracking-wider">Thao tác</th></tr></thead><tbody class="bg-white divide-y divide-slate-100"><tr class="hover:bg-slate-50 transition-colors"><td class="px-6 py-4 text-sm font-semibold text-slate-900">Giải phương trình bậc 2</td><td class="px-6 py-4 text-sm text-slate-600">Toán học</td><td class="px-6 py-4"><span class="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">Trung bình</span></td><td class="px-6 py-4 text-sm text-slate-500">12/02/2026</td><td class="px-6 py-4 text-center"><button class="text-primary-600 hover:text-primary-700 mx-1"><i class="fas fa-edit"></i></button><button class="text-red-600 hover:text-red-700 mx-1"><i class="fas fa-trash"></i></button></td></tr><tr class="hover:bg-slate-50 transition-colors"><td class="px-6 py-4 text-sm font-semibold text-slate-900">Present Perfect Tense</td><td class="px-6 py-4 text-sm text-slate-600">Tiếng Anh</td><td class="px-6 py-4"><span class="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">Dễ</span></td><td class="px-6 py-4 text-sm text-slate-500">11/02/2026</td><td class="px-6 py-4 text-center"><button class="text-primary-600 hover:text-primary-700 mx-1"><i class="fas fa-edit"></i></button><button class="text-red-600 hover:text-red-700 mx-1"><i class="fas fa-trash"></i></button></td></tr><tr class="hover:bg-slate-50 transition-colors"><td class="px-6 py-4 text-sm font-semibold text-slate-900">Thuật toán sắp xếp</td><td class="px-6 py-4 text-sm text-slate-600">Lập trình</td><td class="px-6 py-4"><span class="text-xs font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full">Khó</span></td><td class="px-6 py-4 text-sm text-slate-500">10/02/2026</td><td class="px-6 py-4 text-center"><button class="text-primary-600 hover:text-primary-700 mx-1"><i class="fas fa-edit"></i></button><button class="text-red-600 hover:text-red-700 mx-1"><i class="fas fa-trash"></i></button></td></tr></tbody></table></div>
                            </div>
                        </div>
                    </div>
                    
                    <div v-if="activeTab === 'congviec'" class="tab-content fade-in h-full">
                         <div class="flex flex-col h-full gap-6">
                             <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-card border border-slate-100">
                                 <div><h3 class="font-black text-xl text-slate-900 mb-2">Quản lý công việc</h3><p class="text-sm text-slate-500">Theo dõi tiến độ và phân công nhiệm vụ</p></div>
                                 <button class="bg-animated-gradient px-6 py-3 rounded-xl text-white font-bold shadow-lg hover:shadow-neon transition-all duration-300 flex items-center gap-2"><i class="fas fa-plus"></i> Tạo công việc mới</button>
                             </div>
                             <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                                 <div class="bg-white p-6 rounded-2xl shadow-card border-l-4 border-blue-500 hover:shadow-cosmic transition-all duration-300"><div class="flex justify-between items-start mb-4"><div><p class="text-3xl font-black text-slate-900">12</p><p class="text-sm text-slate-500 font-semibold mt-1">Chờ xử lý</p></div><div class="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center"><i class="fas fa-clock text-blue-500"></i></div></div><div class="text-xs text-blue-600 font-bold">+3 từ hôm qua</div></div>
                                 <div class="bg-white p-6 rounded-2xl shadow-card border-l-4 border-yellow-500 hover:shadow-cosmic transition-all duration-300"><div class="flex justify-between items-start mb-4"><div><p class="text-3xl font-black text-slate-900">8</p><p class="text-sm text-slate-500 font-semibold mt-1">Đang thực hiện</p></div><div class="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center"><i class="fas fa-spinner text-yellow-500"></i></div></div><div class="text-xs text-yellow-600 font-bold">5 gần deadline</div></div>
                                 <div class="bg-white p-6 rounded-2xl shadow-card border-l-4 border-green-500 hover:shadow-cosmic transition-all duration-300"><div class="flex justify-between items-start mb-4"><div><p class="text-3xl font-black text-slate-900">24</p><p class="text-sm text-slate-500 font-semibold mt-1">Hoàn thành</p></div><div class="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center"><i class="fas fa-check-circle text-green-500"></i></div></div><div class="text-xs text-green-600 font-bold">+12 tuần này</div></div>
                                 <div class="bg-white p-6 rounded-2xl shadow-card border-l-4 border-red-500 hover:shadow-cosmic transition-all duration-300"><div class="flex justify-between items-start mb-4"><div><p class="text-3xl font-black text-slate-900">3</p><p class="text-sm text-slate-500 font-semibold mt-1">Quá hạn</p></div><div class="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center"><i class="fas fa-exclamation-triangle text-red-500"></i></div></div><div class="text-xs text-red-600 font-bold">Cần xử lý gấp</div></div>
                             </div>
                             <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
                                 <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-6"><h4 class="font-black text-slate-900 mb-4 flex items-center gap-2"><span class="w-3 h-3 bg-blue-500 rounded-full"></span> Chờ xử lý</h4><div class="space-y-3"><div class="p-4 bg-slate-50 rounded-xl hover:shadow-md transition-all cursor-pointer border border-slate-100"><h5 class="font-bold text-sm text-slate-800 mb-2">Chuẩn bị giáo án tuần 3</h5><p class="text-xs text-slate-500 mb-3">Deadline: 15/02/2026</p><div class="flex items-center gap-2"><img src="https://placehold.co/24" class="w-6 h-6 rounded-full"><span class="text-xs font-semibold text-slate-600">Cô Mai</span></div></div><div class="p-4 bg-slate-50 rounded-xl hover:shadow-md transition-all cursor-pointer border border-slate-100"><h5 class="font-bold text-sm text-slate-800 mb-2">Kiểm tra thiết bị lớp A1</h5><p class="text-xs text-slate-500 mb-3">Deadline: 16/02/2026</p><div class="flex items-center gap-2"><img src="https://placehold.co/24" class="w-6 h-6 rounded-full"><span class="text-xs font-semibold text-slate-600">Anh Tuấn</span></div></div></div></div>
                                 <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-6"><h4 class="font-black text-slate-900 mb-4 flex items-center gap-2"><span class="w-3 h-3 bg-yellow-500 rounded-full"></span> Đang thực hiện</h4><div class="space-y-3"><div class="p-4 bg-yellow-50 rounded-xl hover:shadow-md transition-all cursor-pointer border border-yellow-100"><h5 class="font-bold text-sm text-slate-800 mb-2">Chấm bài kiểm tra giữa kỳ</h5><p class="text-xs text-slate-500 mb-3">Deadline: 14/02/2026</p><div class="flex items-center justify-between"><div class="flex items-center gap-2"><img src="https://placehold.co/24" class="w-6 h-6 rounded-full"><span class="text-xs font-semibold text-slate-600">Cô Hương</span></div><span class="text-xs font-bold text-yellow-600">70%</span></div></div></div></div>
                                 <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-6"><h4 class="font-black text-slate-900 mb-4 flex items-center gap-2"><span class="w-3 h-3 bg-green-500 rounded-full"></span> Hoàn thành</h4><div class="space-y-3"><div class="p-4 bg-green-50 rounded-xl border border-green-100 opacity-75"><h5 class="font-bold text-sm text-slate-800 mb-2 line-through">Báo cáo học phí tháng 1</h5><p class="text-xs text-slate-500 mb-3">Hoàn thành: 13/02/2026</p><div class="flex items-center gap-2"><img src="https://placehold.co/24" class="w-6 h-6 rounded-full"><span class="text-xs font-semibold text-slate-600">Chị Linh</span></div></div></div></div>
                             </div>
                         </div>
                    </div>

                    <div v-if="activeTab === 'taichinh'" class="tab-content fade-in h-full">
                        <div class="flex flex-col h-full gap-6">
                            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-card border border-slate-100">
                                <div><h3 class="font-black text-xl text-slate-900 mb-2">Báo cáo tài chính</h3><p class="text-sm text-slate-500">Tổng quan doanh thu và chi phí</p></div>
                                <div class="flex gap-3"><select class="px-4 py-2 bg-slate-50 border-2 border-slate-200 rounded-xl font-bold text-sm focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none"><option>Tháng này</option><option>Tháng trước</option><option>Quý này</option></select><button class="bg-animated-gradient px-6 py-2 rounded-xl text-white font-bold shadow-lg hover:shadow-neon transition-all duration-300 flex items-center gap-2"><i class="fas fa-download"></i> Xuất báo cáo</button></div>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <div class="bg-white p-6 rounded-2xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300"><div class="flex items-center justify-between mb-4"><div class="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white shadow-neon"><i class="fas fa-arrow-up text-xl"></i></div><span class="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">+12%</span></div><p class="text-sm text-slate-500 font-semibold mb-2">Doanh thu</p><p class="text-3xl font-black text-gradient-fire">250M ₫</p></div>
                                <div class="bg-white p-6 rounded-2xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300"><div class="flex items-center justify-between mb-4"><div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-primary-500 flex items-center justify-center text-white shadow-neon"><i class="fas fa-users text-xl"></i></div><span class="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">+8%</span></div><p class="text-sm text-slate-500 font-semibold mb-2">Học phí đã thu</p><p class="text-3xl font-black text-slate-900">195M ₫</p></div>
                                <div class="bg-white p-6 rounded-2xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300"><div class="flex items-center justify-between mb-4"><div class="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center text-white shadow-neon"><i class="fas fa-clock text-xl"></i></div><span class="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">Pending</span></div><p class="text-sm text-slate-500 font-semibold mb-2">Công nợ</p><p class="text-3xl font-black text-orange-600">55M ₫</p></div>
                                <div class="bg-white p-6 rounded-2xl shadow-card border border-slate-100 hover:shadow-cosmic transition-all duration-300"><div class="flex items-center justify-between mb-4"><div class="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center text-white shadow-neon"><i class="fas fa-arrow-down text-xl"></i></div><span class="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">-5%</span></div><p class="text-sm text-slate-500 font-semibold mb-2">Chi phí</p><p class="text-3xl font-black text-slate-900">82M ₫</p></div>
                            </div>
                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
                                <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-6"><h4 class="font-black text-slate-900 mb-6 flex items-center gap-2"><i class="fas fa-chart-line text-primary-500"></i> Doanh thu theo tháng</h4><div class="space-y-4"><div><div class="flex justify-between text-sm mb-2"><span class="font-bold text-slate-700">Tháng 1</span><span class="font-black text-primary-600">250M ₫</span></div><div class="h-3 bg-slate-100 rounded-full overflow-hidden"><div class="h-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full" style="width: 85%"></div></div></div><div><div class="flex justify-between text-sm mb-2"><span class="font-bold text-slate-700">Tháng 12</span><span class="font-black text-slate-600">220M ₫</span></div><div class="h-3 bg-slate-100 rounded-full overflow-hidden"><div class="h-3 bg-gradient-to-r from-blue-400 to-primary-400 rounded-full" style="width: 75%"></div></div></div><div><div class="flex justify-between text-sm mb-2"><span class="font-bold text-slate-700">Tháng 11</span><span class="font-black text-slate-600">195M ₫</span></div><div class="h-3 bg-slate-100 rounded-full overflow-hidden"><div class="h-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full" style="width: 65%"></div></div></div></div></div>
                                <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-6"><h4 class="font-black text-slate-900 mb-6 flex items-center gap-2"><i class="fas fa-file-invoice-dollar text-accent-500"></i> Giao dịch gần đây</h4><div class="space-y-4"><div class="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-100"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white"><i class="fas fa-plus"></i></div><div><p class="font-bold text-sm text-slate-900">Học phí - Nguyễn Văn A</p><p class="text-xs text-slate-500">14/02/2026 - 10:30</p></div></div><p class="font-black text-green-600">+3.5M ₫</p></div><div class="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-100"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-lg bg-red-500 flex items-center justify-center text-white"><i class="fas fa-minus"></i></div><div><p class="font-bold text-sm text-slate-900">Chi phí điện - Tháng 1</p><p class="text-xs text-slate-500">13/02/2026 - 15:20</p></div></div><p class="font-black text-red-600">-2.1M ₫</p></div><div class="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-100"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center text-white"><i class="fas fa-plus"></i></div><div><p class="font-bold text-sm text-slate-900">Học phí - Trần Thị B</p><p class="text-xs text-slate-500">12/02/2026 - 09:15</p></div></div><p class="font-black text-green-600">+4.2M ₫</p></div></div></div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>

    <section class="py-20 bg-white">
         <div class="max-w-7xl mx-auto px-4 text-center">
              <h2 class="text-4xl font-black text-slate-900 mb-10">Đánh giá từ phụ huynh</h2>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div class="p-8 border border-slate-100 rounded-3xl shadow-lg">
                      <div class="flex text-yellow-400 text-lg mb-6 gap-1 justify-center"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                      <p class="italic text-slate-600 mb-4">"Ứng dụng rất tuyệt vời, giúp tôi theo dõi việc học của con dễ dàng."</p>
                      <div class="flex items-center justify-center gap-4 pt-6 border-t-2 border-slate-100"><img src="https://placehold.co/50" class="w-14 h-14 rounded-2xl border-2 border-white shadow-lg"><div><p class="font-black text-slate-900 text-lg">Chị Mai Lan</p><p class="text-xs text-slate-500 font-semibold">Phụ huynh bé Bi (Lớp 3)</p></div></div>
                  </div>
                  <div class="p-8 border border-slate-100 rounded-3xl shadow-lg">
                      <div class="flex text-yellow-400 text-lg mb-6 gap-1 justify-center"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                      <p class="italic text-slate-600 mb-4">"Giáo viên nhiệt tình, giao diện thân thiện dễ sử dụng."</p>
                      <div class="flex items-center justify-center gap-4 pt-6 border-t-2 border-slate-100"><img src="https://placehold.co/50" class="w-14 h-14 rounded-2xl border-2 border-white shadow-lg"><div><p class="font-black text-slate-900 text-lg">Anh Tuấn Hưng</p><p class="text-xs text-slate-500 font-semibold">Phụ huynh bé Na (Lớp 8)</p></div></div>
                  </div>
                  <div class="p-8 border border-slate-100 rounded-3xl shadow-lg">
                      <div class="flex text-yellow-400 text-lg mb-6 gap-1 justify-center"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                      <p class="italic text-slate-600 mb-4">"Con mình rất thích học ở đây, đặc biệt là khóa lập trình."</p>
                      <div class="flex items-center justify-center gap-4 pt-6 border-t-2 border-slate-100"><img src="https://placehold.co/50" class="w-14 h-14 rounded-2xl border-2 border-white shadow-lg"><div><p class="font-black text-slate-900 text-lg">Chị Thu Thảo</p><p class="text-xs text-slate-500 font-semibold">Phụ huynh bé Min (Lớp 5)</p></div></div>
                  </div>
              </div>
         </div>
    </section>

    <section class="py-32 bg-animated-gradient text-white text-center relative overflow-hidden">
        <div class="absolute inset-0 opacity-20">
            <div class="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-blob"></div>
            <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        <div class="max-w-5xl mx-auto px-4 relative z-10" data-aos="zoom-in">
            <div class="mb-8"><div class="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-bold mb-8"><span class="w-2 h-2 rounded-full bg-white animate-ping"></span> Bắt đầu ngay hôm nay</div></div>
            <h2 class="text-5xl lg:text-6xl font-black text-white mb-8 leading-tight">Sẵn sàng bứt phá cùng <br><span class="inline-block bg-white text-transparent bg-clip-text">EduCenter</span>?</h2>
            <p class="text-white/90 mb-12 text-xl max-w-2xl mx-auto leading-relaxed font-medium">Trải nghiệm nền tảng quản lý giáo dục số 1 Việt Nam ngay hôm nay.</p>
            <div class="flex flex-col sm:flex-row justify-center gap-5">
                <button class="px-12 py-5 bg-white text-primary-600 font-black rounded-full shadow-2xl hover:shadow-neon-hover hover:scale-105 transition-all duration-300 text-lg">Đăng ký Tư vấn</button>
                <button class="px-12 py-5 border-2 border-white/50 text-white font-black rounded-full hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm text-lg">Liên hệ Hợp tác</button>
            </div>
        </div>
    </section>

    <Footer />
    
  </div>
</template>