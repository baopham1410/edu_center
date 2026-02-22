<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import '@/assets/login.css'; 

const router = useRouter();
const email = ref('');
const password = ref('');
const showPassword = ref(false);

const handleLogin = () => {
  console.log('Login with:', email.value, password.value);
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-slate-100 font-sans">
    <div class="bg-white rounded-[2rem] shadow-2xl w-full max-w-[1100px] min-h-[700px] flex overflow-hidden relative animate-fade-up">
        
        <div class="hidden lg:flex w-5/12 bg-edu-gradient animate-bg-pan relative flex-col justify-between p-12 overflow-hidden">
            
            <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div class="absolute top-10 left-10 w-40 h-40 bg-white/20 rounded-full blur-3xl animate-float"></div>
                <div class="absolute bottom-20 right-10 w-60 h-60 bg-purple-500/30 rounded-full blur-3xl animate-float-delayed"></div>
            </div>

            <div class="relative z-10">
                <router-link to="/" class="inline-block hover:opacity-80 transition-opacity">
                    <div class="w-14 h-14 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white text-2xl font-black mb-6 shadow-lg border border-white/20">
                        E
                    </div>
                </router-link>
                <h1 class="text-4xl font-black text-white leading-tight mb-4">
                    Khởi đầu hành trình <br>
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-pink-200">Tri thức số.</span>
                </h1>
                <p class="text-white/80 text-lg font-medium">Hệ sinh thái giáo dục toàn diện số 1 Việt Nam.</p>
            </div>

            <div class="relative z-10 glass-panel p-6 rounded-2xl mt-8">
                <div class="flex text-yellow-300 text-sm mb-3 gap-1">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                </div>
                <p class="text-white/90 italic mb-4">"EduCenter giúp tôi quản lý hàng nghìn học viên mỗi ngày mà không gặp chút khó khăn nào."</p>
                <div class="flex items-center gap-3">
                    <img src="https://ui-avatars.com/api/?name=Sarah+J&background=random" class="w-10 h-10 rounded-full border-2 border-white/50">
                    <div>
                        <p class="text-white font-bold text-sm">Ms. Sarah</p>
                        <p class="text-white/60 text-xs">Giám đốc English Center</p>
                    </div>
                </div>
            </div>

            <div class="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>

        <div class="w-full lg:w-7/12 p-8 md:p-16 flex flex-col justify-center relative bg-white">
            
            <div class="max-w-md mx-auto w-full">
                <div class="mb-10">
                    <h2 class="text-3xl font-black text-slate-900 mb-2">Chào mừng trở lại! 👋</h2>
                    <p class="text-slate-500 font-medium">Vui lòng nhập thông tin để đăng nhập.</p>
                </div>

                <form @submit.prevent="handleLogin" class="space-y-6">
                    
                    <div class="group">
                        <label class="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-wider">Email</label>
                        <div class="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <i class="fas fa-envelope text-slate-400 text-lg group-focus-within:text-primary-600 transition-colors"></i>
                            </div>
                            <input v-model="email" type="email" 
                                   class="w-full bg-slate-50 text-slate-900 text-base rounded-xl pl-12 pr-4 py-4 border-2 border-slate-100 focus:border-primary-500 focus:bg-white focus:shadow-input-focus outline-none transition-all font-bold placeholder:text-slate-300" 
                                   placeholder="name@educenter.vn" required>
                        </div>
                    </div>

                    <div class="group">
                        <label class="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-wider">Mật khẩu</label>
                        <div class="relative transition-all duration-300 transform group-focus-within:-translate-y-1">
                            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <i class="fas fa-lock text-slate-400 text-lg group-focus-within:text-primary-600 transition-colors"></i>
                            </div>
                            <input :type="showPassword ? 'text' : 'password'" v-model="password"
                                   class="w-full bg-slate-50 text-slate-900 text-base rounded-xl pl-12 pr-12 py-4 border-2 border-slate-100 focus:border-primary-500 focus:bg-white focus:shadow-input-focus outline-none transition-all font-bold placeholder:text-slate-300" 
                                   placeholder="••••••••" required>
                            <div @click="showPassword = !showPassword" class="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer text-slate-400 hover:text-primary-600 transition-colors">
                                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center justify-between mt-2">
                        <label class="flex items-center gap-2 cursor-pointer group select-none">
                            <div class="relative">
                                <input type="checkbox" class="peer sr-only">
                                <div class="w-5 h-5 border-2 border-slate-300 rounded peer-checked:bg-primary-600 peer-checked:border-primary-600 transition-all"></div>
                                <i class="fas fa-check text-white text-xs absolute top-1 left-1 opacity-0 peer-checked:opacity-100 transition-opacity"></i>
                            </div>
                            <span class="text-sm font-bold text-slate-500 group-hover:text-primary-600 transition-colors">Ghi nhớ</span>
                        </label>
                        <a href="#" class="text-sm font-bold text-primary-600 hover:text-accent-600 hover:underline transition-colors">Quên mật khẩu?</a>
                    </div>

                    <button type="submit" class="w-full bg-edu-gradient animate-bg-pan text-white py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-neon hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group mt-6">
                        <span>Đăng nhập ngay</span>
                        <i class="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                    </button>
                    
                    <div class="relative flex py-2 items-center">
                        <div class="flex-grow border-t border-slate-200"></div>
                        <span class="flex-shrink-0 mx-4 text-slate-300 text-xs font-bold uppercase">Hoặc tiếp tục với</span>
                        <div class="flex-grow border-t border-slate-200"></div>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <button type="button" class="flex items-center justify-center gap-3 py-3 border-2 border-slate-100 rounded-xl font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
                            <i class="fab fa-google text-red-500 text-xl"></i> Google
                        </button>
                        <button type="button" class="flex items-center justify-center gap-3 py-3 border-2 border-slate-100 rounded-xl font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
                            <i class="fab fa-facebook text-blue-600 text-xl"></i> Facebook
                        </button>
                    </div>

                </form>

                <div class="mt-8 text-center">
                    <p class="text-slate-500 font-medium">Chưa có tài khoản? <router-link to="/register" class="text-primary-600 font-bold hover:text-accent-600 hover:underline">Đăng ký miễn phí</router-link></p>
                </div>

            </div>
        </div>
    </div>
  </div>
</template>