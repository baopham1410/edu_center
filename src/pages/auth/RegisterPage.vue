<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import '@/assets/register.css'; 
// Import Composable
import { useRegister } from '@/composables/useRegister';

// Lấy logic ra dùng
const { 
    currentStep, showSuccess, formData, 
    isManualSubdomain, isManualEmail,
    nextStep, prevStep, goToStep, progressPercentage, handleRegister 
} = useRegister();

// Các logic UI thuần túy (như toggle màu, training types) 
// thì để lại đây hoặc tách ra cũng được, nhưng để đây cho gọn UI
const showColorPicker = ref(false);
const colorPickerRef = ref(null);
const showPassword = ref(false);

const trainingOptions = [
    { id: 'language', label: 'Ngoại ngữ', icon: 'fa-language' },
    { id: 'tech', label: 'Tin học & Lập trình', icon: 'fa-laptop-code' },
    { id: 'academic', label: 'Luyện thi & Văn hóa', icon: 'fa-book-reader' },
    { id: 'art', label: 'Năng khiếu & Nghệ thuật', icon: 'fa-music' },
    { id: 'softskill', label: 'Kỹ năng mềm', icon: 'fa-comments' },
    { id: 'vocational', label: 'Đào tạo nghề', icon: 'fa-briefcase' }
];

const popularColors = [
    '#2563eb', '#4f46e5', '#7c3aed', '#db2777', '#e11d48',
    '#ea580c', '#d97706', '#059669', '#0d9488', '#0891b2',
    '#0284c7', '#1f2937'
];

const toggleTrainingType = (type) => {
    const index = formData.value.trainingTypes.indexOf(type.label);
    if (index === -1) formData.value.trainingTypes.push(type.label);
    else formData.value.trainingTypes.splice(index, 1);
};

const selectColor = (color) => {
    formData.value.branding.color = color;
    showColorPicker.value = false;
};

const handleClickOutside = (event) => {
    if (colorPickerRef.value && !colorPickerRef.value.contains(event.target)) {
        showColorPicker.value = false;
    }
};

onMounted(() => document.addEventListener('click', handleClickOutside));
onUnmounted(() => document.removeEventListener('click', handleClickOutside));

</script>

<template>
    <div v-if="showSuccess" class="fixed top-6 right-6 z-50 animate-fade-in">
      <div class="bg-white border-l-4 border-green-500 shadow-2xl rounded-xl p-4 flex items-center gap-4 pr-10">
          <div class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <i class="fas fa-check text-xl"></i>
          </div>
          <div>
              <h4 class="font-bold text-slate-800">Khởi tạo thành công!</h4>
              <p class="text-xs text-slate-500 font-semibold">Hệ thống đang chuyển hướng về: <br><span class="text-primary-600 font-bold">{{ formData.subdomain }}.educenter.vn</span></p>
          </div>
      </div>
  </div>
  
  <div class="min-h-screen flex items-center justify-center p-4 bg-slate-50 font-sans">
    <div class="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-[1250px] min-h-[850px] flex overflow-hidden relative">
        
        <div class="hidden lg:flex w-4/12 bg-edu-gradient animate-bg-pan relative flex-col justify-between p-10 overflow-hidden">
            <div class="absolute top-20 left-10 w-32 h-32 bg-white/20 rounded-full blur-3xl animate-float"></div>
            <div class="absolute bottom-32 right-10 w-48 h-48 bg-purple-500/30 rounded-full blur-3xl" style="animation: float 8s infinite reverse"></div>

            <div class="relative z-10 mb-8">
                <router-link to="/" class="flex items-center gap-3 hover:opacity-90 transition-opacity">
                    <div class="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white text-2xl font-black shadow-lg border border-white/20">E</div>
                    <span class="text-white font-black text-2xl">EduCenter</span>
                </router-link>
            </div>

            <div class="relative z-10 glass-panel p-6 rounded-2xl animate-float">
                <div class="flex text-yellow-300 text-sm mb-4">
                    <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                </div>
                <p class="text-white/95 text-lg font-medium italic mb-6 leading-relaxed">
                    "Giao diện quản lý của EduCenter thực sự tối ưu. Tôi đã đăng ký thêm 2 cơ sở mới chỉ trong vòng 5 phút."
                </p>
                <div class="flex items-center gap-4">
                    <img src="https://ui-avatars.com/api/?name=Hung+Tran&background=random" class="w-12 h-12 rounded-full border-2 border-white/50">
                    <div>
                        <p class="text-white font-bold text-base">Thầy Hùng Trần</p>
                        <p class="text-white/70 text-sm">CEO, Hệ thống Toán tư duy</p>
                    </div>
                </div>
            </div>

            <div class="relative z-10 text-white/60 text-xs mt-8">
                &copy; 2026 EduCenter Inc.
            </div>
        </div>

        <div class="w-full lg:w-8/12 p-8 md:p-14 bg-white relative flex flex-col overflow-y-auto">
            
            <div class="mb-10">
                <div class="flex items-center justify-between relative max-w-2xl mx-auto">
                    <div class="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 -z-10"></div>
                    <div class="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary-600 transition-all duration-500 -z-10" :style="{ width: progressPercentage + '%' }"></div>
                    
                    <div class="flex flex-col items-center gap-2 cursor-pointer group" @click="goToStep(1)">
                        <div class="step-dot w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-slate-500 bg-white border-slate-200"
                             :class="{ 'active': currentStep === 1, 'completed': currentStep > 1 }">
                             <i v-if="currentStep > 1" class="fas fa-check"></i>
                             <span v-else>1</span>
                        </div>
                        <span class="text-xs font-bold uppercase transition-colors" :class="currentStep >= 1 ? 'text-slate-600' : 'text-slate-400'">Thông tin</span>
                    </div>

                    <div class="flex flex-col items-center gap-2 cursor-pointer group" @click="goToStep(2)">
                        <div class="step-dot w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-slate-500 bg-white border-slate-200"
                             :class="{ 'active': currentStep === 2, 'completed': currentStep > 2 }">
                             <i v-if="currentStep > 2" class="fas fa-check"></i>
                             <span v-else>2</span>
                        </div>
                        <span class="text-xs font-bold uppercase transition-colors" :class="currentStep >= 2 ? 'text-slate-600' : 'text-slate-400'">Cấu hình</span>
                    </div>

                    <div class="flex flex-col items-center gap-2 cursor-pointer group" @click="goToStep(3)">
                        <div class="step-dot w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-slate-500 bg-white border-slate-200"
                             :class="{ 'active': currentStep === 3 }">
                             3
                        </div>
                        <span class="text-xs font-bold uppercase transition-colors" :class="currentStep >= 3 ? 'text-slate-600' : 'text-slate-400'">Thanh toán</span>
                    </div>
                </div>
            </div>

            <div v-if="currentStep === 1" class="step-content max-w-2xl mx-auto w-full">
                <h2 class="text-3xl font-black text-slate-900 mb-2">Bắt đầu với EduCenter 🚀</h2>
                <p class="text-slate-500 mb-8">Thiết lập tài khoản quản trị và địa chỉ truy cập.</p>

                <form @submit.prevent="nextStep" class="space-y-5">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div class="group">
                            <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Tên trung tâm <span class="text-red-500">*</span></label>
                            <input v-model="formData.centerName" type="text" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl px-4 py-3.5 border-2 border-slate-100 focus:border-primary-500 focus:shadow-input-focus outline-none font-bold transition-all" placeholder="VD: Anh Ngữ Galaxy">
                        </div>
                        <div class="group">
                            <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Tên miền (Subdomain) <span class="text-red-500">*</span></label>
                            <div class="flex items-center w-full bg-slate-50 rounded-xl border-2 border-slate-100 focus-within:border-primary-500 focus-within:shadow-input-focus transition-all overflow-hidden">
                                <input v-model="formData.subdomain" @input="isManualSubdomain = true" type="text" class="flex-1 bg-transparent text-slate-900 text-sm px-4 py-3.5 outline-none font-bold placeholder:font-normal" placeholder="galaxy">
                                <div class="bg-slate-200 px-4 py-3.5 text-xs font-bold text-slate-600 border-l border-slate-300">.educenter.vn</div>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div class="group">
                            <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Tên quản trị viên</label>
                            <div class="relative">
                                <i class="fas fa-user absolute left-4 top-3.5 text-slate-400"></i>
                                <input v-model="formData.adminName" type="text" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl pl-10 pr-4 py-3.5 border-2 border-slate-100 focus:border-primary-500 focus:shadow-input-focus outline-none font-bold" placeholder="Nguyễn Văn A">
                            </div>
                        </div>
                        <div class="group">
                            <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Số điện thoại <span class="text-red-500">*</span></label>
                            <div class="relative">
                                <div class="absolute left-4 top-3.5 flex items-center gap-1 border-r border-slate-300 pr-2">
                                    <img src="https://flagcdn.com/w20/vn.png" class="w-5 rounded-sm">
                                </div>
                                <input v-model="formData.phone" type="tel" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl pl-16 pr-4 py-3.5 border-2 border-slate-100 focus:border-primary-500 focus:shadow-input-focus outline-none font-bold" placeholder="0905 xxx xxx">
                            </div>
                        </div>
                    </div>

                    <div class="group">
                        <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Email đăng nhập <span class="text-red-500">*</span></label>
                        <div class="relative">
                            <i class="fas fa-envelope absolute left-4 top-3.5 text-slate-400"></i>
                            <input v-model="formData.email" @input="isManualEmail = true" type="email" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl pl-10 pr-4 py-3.5 border-2 border-slate-100 focus:border-primary-500 focus:shadow-input-focus outline-none font-bold" placeholder="admin@galaxy.edu.vn">
                        </div>
                    </div>

                    <div class="group">
                        <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Mật khẩu <span class="text-red-500">*</span></label>
                        <div class="relative">
                            <i class="fas fa-lock absolute left-4 top-3.5 text-slate-400"></i>
                            <input :type="showPassword ? 'text' : 'password'" v-model="formData.password" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl pl-10 pr-10 py-3.5 border-2 border-slate-100 focus:border-primary-500 focus:shadow-input-focus outline-none font-bold" placeholder="••••••••">
                            <div @click="showPassword = !showPassword" class="absolute right-4 top-3.5 cursor-pointer text-slate-400 hover:text-primary-600">
                                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                            </div>
                        </div>
                        <p class="text-[10px] text-slate-400 mt-1 ml-1">Tối thiểu 8 ký tự, bao gồm chữ và số.</p>
                    </div>

                    <div class="mt-8">
                        <button type="submit" class="w-full bg-edu-gradient animate-bg-pan text-white py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-neon hover:scale-[1.01] transition-all">Thiết lập cấu hình <i class="fas fa-arrow-right ml-2"></i></button>
                    </div>
                </form>
            </div>

            <div v-if="currentStep === 2" class="step-content max-w-2xl mx-auto w-full">
                <h2 class="text-3xl font-black text-slate-900 mb-2">Cấu hình Trung tâm ⚙️</h2>
                <p class="text-slate-500 mb-8">Thiết lập thông tin pháp lý và thương hiệu.</p>

                <div class="space-y-6">
                    <div class="grid grid-cols-2 gap-5">
                        <div class="group">
                            <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Quy mô trung tâm</label>
                            <select v-model="formData.scale" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl px-4 py-3.5 border-2 border-slate-100 focus:border-primary-500 outline-none font-bold">
                                <option>Dưới 100 học viên</option>
                                <option>100 - 500 học viên</option>
                                <option>Trên 500 học viên</option>
                            </select>
                        </div>
                        <div class="group">
                            <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Ngôn ngữ chính</label>
                            <select v-model="formData.language" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl px-4 py-3.5 border-2 border-slate-100 focus:border-primary-500 outline-none font-bold">
                                <option>Tiếng Việt</option>
                                <option>English</option>
                            </select>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
                         <div class="col-span-1 group">
                            <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Mã số thuế</label>
                            <input v-model="formData.taxCode" type="text" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl px-4 py-3.5 border-2 border-slate-100 focus:border-primary-500 outline-none font-bold" placeholder="0123456789">
                        </div>
                         <div class="col-span-2 group">
                            <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Địa chỉ trụ sở</label>
                            <input v-model="formData.address" type="text" class="w-full bg-slate-50 text-slate-900 text-sm rounded-xl px-4 py-3.5 border-2 border-slate-100 focus:border-primary-500 outline-none font-bold" placeholder="123 Nguyễn Văn Linh, Đà Nẵng">
                        </div>
                    </div>

                    <div class="group">
                        <label class="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Loại hình đào tạo (Chọn nhiều)</label>
                        <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                            <div v-for="type in trainingOptions" :key="type.id" 
                                 class="select-tag border-2 border-slate-200 rounded-xl py-3 px-2 text-center text-sm font-medium hover:border-primary-400 transition-all text-slate-600 flex flex-col items-center justify-center gap-2 h-24 relative"
                                 :class="{ 'selected': formData.trainingTypes.includes(type.label) }"
                                 @click="toggleTrainingType(type)">
                                
                                <i class="fas text-xl" :class="type.icon"></i>
                                <span>{{ type.label }}</span>
                                
                                <div class="absolute top-2 right-2 check-icon">
                                    <i class="fas fa-check-circle text-primary-600"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="pt-4 border-t border-slate-100">
                        <h4 class="text-sm font-black text-slate-900 uppercase mb-4">Nhận diện thương hiệu</h4>
                        <div class="flex gap-6 items-start">
                            <div class="flex-1">
                                <label class="block text-xs font-bold text-slate-500 mb-2">Logo trung tâm</label>
                                <div class="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center cursor-pointer hover:bg-slate-50 hover:border-primary-400 transition-all group">
                                    <i class="fas fa-cloud-upload-alt text-2xl text-slate-400 group-hover:text-primary-500 mb-2"></i>
                                    <p class="text-xs text-slate-500 font-bold"><span class="text-primary-600">Tải ảnh lên</span> hoặc kéo thả</p>
                                </div>
                            </div>
                            <div class="w-1/3 relative" ref="colorPickerRef">
                                <label class="block text-xs font-bold text-slate-500 mb-2">Màu chủ đạo</label>
                                <div class="flex items-center gap-2" @click="showColorPicker = !showColorPicker">
                                    <div class="w-10 h-10 rounded-lg shadow-sm border border-slate-200 cursor-pointer transition-transform hover:scale-105" 
                                         :style="{ backgroundColor: formData.branding.color }"></div>
                                    <div class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono font-bold text-slate-600 cursor-pointer hover:border-primary-400 transition-colors">
                                        {{ formData.branding.color }}
                                    </div>
                                </div>

                                <div v-if="showColorPicker" class="absolute bottom-full mb-3 right-0 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 p-5 z-50 animate-fade-in">
                                    <div class="mb-4">
                                        <p class="text-xs font-extrabold text-slate-400 uppercase mb-3 tracking-wider">Màu xu hướng</p>
                                        <div class="grid grid-cols-6 gap-3">
                                            <div v-for="color in popularColors" :key="color"
                                                 class="w-8 h-8 rounded-full cursor-pointer shadow-sm hover:scale-125 hover:shadow-md transition-all duration-200 ring-2 ring-transparent hover:ring-offset-2"
                                                 :class="{'ring-primary-500 ring-offset-2 scale-110': formData.branding.color === color}"
                                                 :style="{ backgroundColor: color }"
                                                 @click="selectColor(color)">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-4 border-t border-slate-100">
                                        <p class="text-xs font-extrabold text-slate-400 uppercase mb-3 tracking-wider">Tùy chỉnh</p>
                                        <div class="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border border-slate-200">
                                            <input type="color" v-model="formData.branding.color" class="w-8 h-8 rounded cursor-pointer border-none bg-transparent p-0">
                                            <input type="text" v-model="formData.branding.color" class="flex-1 bg-transparent text-sm font-bold text-slate-700 outline-none uppercase" maxlength="7">
                                        </div>
                                    </div>
                                    <div class="absolute -bottom-2 right-8 w-4 h-4 bg-white border-b border-r border-slate-100 transform rotate-45"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mt-10 flex gap-4">
                    <button @click="prevStep" class="w-1/3 bg-white border-2 border-slate-200 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">Quay lại</button>
                    <button @click="nextStep" class="w-2/3 bg-edu-gradient animate-bg-pan text-white py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-neon hover:scale-[1.01] transition-all">Sang bước thanh toán <i class="fas fa-arrow-right ml-2"></i></button>
                </div>
            </div>

            <div v-if="currentStep === 3" class="step-content max-w-3xl mx-auto w-full">
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-black text-slate-900 mb-2">Chọn gói & Thanh toán 💳</h2>
                    <p class="text-slate-500">Lựa chọn giải pháp phù hợp nhất với quy mô của bạn.</p>
                </div>

                <div class="grid grid-cols-3 gap-4 mb-8 items-start pt-4">
                    <div class="pricing-card border-2 border-slate-100 rounded-2xl p-5 relative"
                         :class="{ 'selected': formData.selectedPlan === 'basic' }"
                         @click="formData.selectedPlan = 'basic'">
                        <div class="rounded-full border-2 border-slate-300 w-5 h-5 absolute top-4 right-4" 
                             :class="{ 'border-4 border-primary-500 bg-white': formData.selectedPlan === 'basic' }"></div>
                        <h3 class="font-bold text-slate-900 text-lg">Cơ bản</h3>
                        <p class="text-xs text-slate-500 mb-3">Dành cho trung tâm nhỏ</p>
                        <p class="text-2xl font-black text-slate-900">499k <span class="text-xs font-normal text-slate-500">/tháng</span></p>
                        <ul class="mt-4 space-y-3 text-xs text-slate-600">
                            <li class="flex gap-2"><i class="fas fa-check text-green-500"></i> Tối đa 100 học viên</li>
                            <li class="flex gap-2"><i class="fas fa-check text-green-500"></i> Điểm danh cơ bản</li>
                        </ul>
                    </div>

                    <div class="pricing-card border-2 rounded-2xl p-5 relative z-10"
                         :class="formData.selectedPlan === 'pro' ? 'selected border-primary-500 bg-f5f3ff' : 'border-slate-100'"
                         @click="formData.selectedPlan = 'pro'">
                        <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide whitespace-nowrap shadow-md z-20">
                            Phổ biến nhất
                        </div>
                        <div class="rounded-full border-2 border-slate-300 w-5 h-5 absolute top-4 right-4"
                             :class="{ 'border-4 border-primary-500 bg-white': formData.selectedPlan === 'pro' }"></div>
                        
                        <h3 class="font-bold text-lg" :class="formData.selectedPlan === 'pro' ? 'text-primary-700' : 'text-slate-900'">Chuyên nghiệp</h3>
                        <p class="text-xs mb-3" :class="formData.selectedPlan === 'pro' ? 'text-primary-600/70' : 'text-slate-500'">Đầy đủ tính năng</p>
                        <p class="text-3xl font-black" :class="formData.selectedPlan === 'pro' ? 'text-primary-700' : 'text-slate-900'">999k <span class="text-xs font-normal text-slate-500">/tháng</span></p>
                        <ul class="mt-4 space-y-3 text-xs font-bold" :class="formData.selectedPlan === 'pro' ? 'text-slate-700' : 'text-slate-600'">
                            <li class="flex gap-2"><i class="fas fa-check text-primary-500"></i> Tối đa 500 học viên</li>
                            <li class="flex gap-2"><i class="fas fa-check text-primary-500"></i> App phụ huynh & GV</li>
                            <li class="flex gap-2"><i class="fas fa-check text-primary-500"></i> Báo cáo doanh thu</li>
                        </ul>
                    </div>

                    <div class="pricing-card border-2 border-slate-100 rounded-2xl p-5 relative"
                         :class="{ 'selected': formData.selectedPlan === 'enterprise' }"
                         @click="formData.selectedPlan = 'enterprise'">
                         <div class="rounded-full border-2 border-slate-300 w-5 h-5 absolute top-4 right-4" 
                             :class="{ 'border-4 border-primary-500 bg-white': formData.selectedPlan === 'enterprise' }"></div>
                        <h3 class="font-bold text-slate-900 text-lg">Hệ thống</h3>
                        <p class="text-xs text-slate-500 mb-3">Chuỗi lớn</p>
                        <p class="text-2xl font-black text-slate-900">2.5M <span class="text-xs font-normal text-slate-500">/tháng</span></p>
                        <ul class="mt-4 space-y-3 text-xs text-slate-600">
                            <li class="flex gap-2"><i class="fas fa-check text-green-500"></i> Không giới hạn</li>
                            <li class="flex gap-2"><i class="fas fa-check text-green-500"></i> API tích hợp riêng</li>
                        </ul>
                    </div>
                </div>

                <div class="space-y-3">
                    <h4 class="text-sm font-black text-slate-900 uppercase">Phương thức thanh toán</h4>
                    
                    <div class="payment-option flex items-center justify-between p-4 border-2 rounded-xl"
                         :class="formData.paymentMethod === 'transfer' ? 'selected border-primary-500 bg-primary-50/30' : 'border-slate-100 hover:bg-slate-50'"
                         @click="formData.paymentMethod = 'transfer'">
                        <div class="flex items-center gap-3">
                            <div class="w-5 h-5 rounded-full border-2" 
                                 :class="formData.paymentMethod === 'transfer' ? 'border-4 border-primary-500 bg-white' : 'border-slate-300 bg-white'"></div>
                            <span class="font-bold text-slate-800 text-sm">Chuyển khoản ngân hàng (QR Code)</span>
                        </div>
                        <i class="fas fa-qrcode text-slate-400 text-xl"></i>
                    </div>

                    <div class="payment-option flex items-center justify-between p-4 border-2 rounded-xl"
                         :class="formData.paymentMethod === 'card' ? 'selected border-primary-500 bg-primary-50/30' : 'border-slate-100 hover:bg-slate-50'"
                         @click="formData.paymentMethod = 'card'">
                        <div class="flex items-center gap-3">
                            <div class="w-5 h-5 rounded-full border-2" 
                                 :class="formData.paymentMethod === 'card' ? 'border-4 border-primary-500 bg-white' : 'border-slate-300 bg-white'"></div>
                            <span class="font-bold text-slate-800 text-sm">Thẻ Visa/Mastercard/JCB</span>
                        </div>
                        <i class="far fa-credit-card text-slate-400 text-xl"></i>
                    </div>
                </div>

                <div class="mt-8 flex gap-4">
                    <button @click="prevStep" class="w-1/3 bg-white border-2 border-slate-200 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">Quay lại</button>
                    <button @click="handleRegister" class="w-2/3 bg-edu-gradient animate-bg-pan text-white py-4 rounded-xl font-black text-lg shadow-lg hover:shadow-neon hover:scale-[1.01] transition-all">Hoàn tất đăng ký 🎉</button>
                </div>
            </div>

        </div>
    </div>
  </div>
</template>