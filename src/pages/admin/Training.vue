<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const showCreateModal = ref(false)

const form = ref({
    name: '',
    code: '',
    category: '',
    description: '',
    price: null,
    maxStudents: 20,
    imagePreview: null
})
const goToDetail = (courseId) => {
    router.push({ name: 'admin-class-detail', params: { id: courseId } })
}
const categories = ['Tiếng Anh', 'Luyện thi', 'Thiếu nhi', 'Giao tiếp', 'Tin học']

const courses = ref([
    {
        id: 1, 
        title: 'IELTS Mastery', 
        category: 'Tiếng Anh', 
        categoryColor: 'text-cyan-600 bg-cyan-50 border-cyan-100',
        description: 'Khóa học chuyên sâu dành cho học viên mục tiêu 7.5+. Tập trung cả 4 kỹ năng Nghe, Nói, Đọc, Viết.',
        activeClasses: '04', 
        totalStudents: '48',
        image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
        recent: [ { code: 'IELTS M. K12', status: 'open' }, { code: 'IELTS M. K11', status: 'full' } ]
    },
    {
        id: 2, 
        title: 'TOEIC Intensive', 
        category: 'Luyện thi', 
        categoryColor: 'text-orange-600 bg-orange-50 border-orange-100',
        description: 'Luyện thi cấp tốc 2 tháng, cam kết đầu ra 650+. Học cùng giáo viên bản ngữ và giảng viên đại học.',
        activeClasses: '06', 
        totalStudents: '120',
        image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800',
        recent: [ { code: 'TOEIC I. K45', status: 'open' } ]
    },
    {
        id: 3, 
        title: 'English for Kids', 
        category: 'Thiếu nhi', 
        categoryColor: 'text-yellow-600 bg-yellow-50 border-yellow-100',
        description: 'Tiếng Anh vui nhộn cho trẻ 6-10 tuổi. Học qua bài hát, trò chơi và các hoạt động tương tác.',
        activeClasses: '03', 
        totalStudents: '35',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
        recent: [ { code: 'Kids L1. K09', status: 'open' }, { code: 'Kids L1. K08', status: 'full' } ]
    },
    {
        id: 4, 
        title: 'Business Communication', 
        category: 'Giao tiếp', 
        categoryColor: 'text-purple-600 bg-purple-50 border-purple-100',
        description: 'Giao tiếp công sở chuyên nghiệp: Viết email, đàm phán, thuyết trình và văn hóa doanh nghiệp.',
        activeClasses: '02', 
        totalStudents: '18',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800',
        recent: [ { code: 'Biz Com. K05', status: 'open' } ]
    },
    {
        id: 5, 
        title: 'Lập trình Python Cơ bản', 
        category: 'Tin học', 
        categoryColor: 'text-blue-600 bg-blue-50 border-blue-100',
        description: 'Làm quen với tư duy lập trình và ngôn ngữ Python. Xây dựng các ứng dụng nhỏ và xử lý dữ liệu.',
        activeClasses: '01', 
        totalStudents: '12',
        image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=800',
        recent: [ { code: 'Py Base. K01', status: 'open' } ]
    }
])

const openCreateModal = () => {
    form.value = { name: '', code: '', category: '', description: '', price: null, maxStudents: 20, imagePreview: null }
    showCreateModal.value = true
}

const handleSave = () => {
    if (!form.value.name) return alert('Vui lòng nhập tên khóa học!')
    
    courses.value.unshift({
        id: Date.now(),
        title: form.value.name,
        category: form.value.category || 'Chưa phân loại',
        categoryColor: 'text-slate-600 bg-slate-50 border-slate-100',
        description: form.value.description || 'Chưa có mô tả...',
        activeClasses: '0', 
        totalStudents: '0',
        image: form.value.imagePreview || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
        recent: []
    })

    showCreateModal.value = false
}

const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
        form.value.imagePreview = URL.createObjectURL(file)
    }
}
</script>

<template>
    <div class="h-full w-full font-sans flex flex-col gap-8 relative p-6">
        
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
                <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Quản lý Khóa học & Lớp học</h1>
                <p class="text-sm font-bold text-slate-400 mt-1">Quản lý chương trình đào tạo và lịch biểu chi tiết</p>
            </div>

            <div class="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                <div class="relative flex-1 lg:w-80">
                    <i class="ph ph-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg"></i>
                    <input type="text" placeholder="Tìm kiếm khóa học..." class="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm transition-all">
                </div>

                <div class="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                    <button class="px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 bg-indigo-50 text-indigo-700">
                        <i class="ph-bold ph-squares-four"></i> Danh sách
                    </button>
                    <button class="px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 text-slate-500 hover:bg-slate-50 transition-colors">
                        <i class="ph-bold ph-calendar-blank"></i> Lịch học
                    </button>
                </div>

                <button @click="openCreateModal" class="px-6 py-3 bg-indigo-800 text-white rounded-xl text-xs font-black shadow-lg shadow-indigo-200 flex items-center gap-2 hover:bg-indigo-900 transition-all uppercase tracking-wide hover:scale-105 active:scale-95">
                    <i class="ph-bold ph-plus text-base"></i> Tạo Khóa học Mới
                </button>
            </div>
        </div>

        <div class="flex justify-between items-center">
            <div class="flex items-center gap-3">
                <h2 class="text-lg font-extrabold text-slate-800">Danh sách Khóa học</h2>
                <span class="bg-slate-100 text-slate-600 text-xs font-black px-2.5 py-1 rounded-full">{{ courses.length }}</span>
            </div>
            <div class="flex gap-3">
                <button class="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:border-indigo-300 transition-all shadow-sm">
                    <i class="ph-bold ph-funnel"></i> Lọc
                </button>
                <button class="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:border-indigo-300 transition-all shadow-sm">
                    <i class="ph-bold ph-arrows-down-up"></i> Sắp xếp
                </button>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 pb-10">
            
            <div v-for="course in courses" :key="course.id" @click="goToDetail(course.id)" class="bg-white rounded-[24px] overflow-hidden border border-slate-100 shadow-sm hover-lift group cursor-pointer h-full flex flex-col relative">
                <div class="h-48 relative overflow-hidden">
                    <div class="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-all z-10"></div>
                    <img :src="course.image" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                    <span class="absolute top-4 right-4 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider z-20 shadow-sm border" :class="course.categoryColor">
                        {{ course.category }}
                    </span>
                </div>

                <div class="p-6 flex-1 flex flex-col">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-1">{{ course.title }}</h3>
                        <button class="text-slate-400 hover:text-indigo-600"><i class="ph-bold ph-dots-three text-2xl"></i></button>
                    </div>
                    
                    <p class="text-xs font-medium text-slate-500 mb-6 line-clamp-2 leading-relaxed">{{ course.description }}</p>

                    <div class="bg-slate-50 rounded-2xl p-4 flex justify-between mb-6 border border-slate-100">
                        <div>
                            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Lớp đang mở</p>
                            <p class="text-xl font-black text-slate-800">{{ course.activeClasses }}</p>
                        </div>
                        <div class="w-px bg-slate-200"></div>
                        <div class="text-right">
                            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Tổng học viên</p>
                            <p class="text-xl font-black text-slate-800">{{ course.totalStudents }}</p>
                        </div>
                    </div>

                    <div class="mt-auto">
                        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Lớp học gần đây</p>
                        <div class="space-y-3">
                            <div v-for="cls in course.recent" :key="cls.code" class="flex justify-between items-center">
                                <div class="flex items-center gap-2">
                                    <span class="w-1.5 h-1.5 rounded-full" :class="cls.status === 'open' ? 'bg-indigo-500' : 'bg-slate-300'"></span>
                                    <span class="text-xs font-bold text-slate-700">{{ cls.code }}</span>
                                </div>
                                <span v-if="cls.status === 'open'" class="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase">Đang đăng ký</span>
                                <span v-else class="text-[9px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded border border-red-100 uppercase">Đã đầy</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <button @click="openCreateModal" class="rounded-[24px] border-2 border-dashed border-slate-300 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all flex flex-col items-center justify-center gap-4 text-slate-400 hover:text-indigo-600 min-h-[400px] group">
                <div class="w-16 h-16 rounded-full bg-slate-100 group-hover:bg-white group-hover:shadow-lg group-hover:scale-110 transition-all flex items-center justify-center">
                    <i class="ph-bold ph-plus text-2xl"></i>
                </div>
                <span class="font-extrabold text-sm uppercase tracking-wide">Tạo khóa học mới</span>
            </button>
        </div>


        <Teleport to="body">
            <transition name="modal">
                <div v-if="showCreateModal" class="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                    <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" @click="showCreateModal = false"></div>

                    <div class="modal-panel bg-white rounded-2xl shadow-2xl w-full max-w-3xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]">
                        
                        <div class="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
                            <h3 class="font-extrabold text-xl text-slate-800">Tạo Khóa học Mới</h3>
                            <button @click="showCreateModal = false" class="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-slate-50">
                                <i class="ph-bold ph-x text-xl"></i>
                            </button>
                        </div>

                        <div class="p-8 overflow-y-auto custom-scrollbar flex-1 bg-white font-sans">
                            
                            <div class="mb-8">
                                <div class="flex items-center gap-2 mb-5 border-l-4 border-indigo-800 pl-3">
                                    <h4 class="text-xs font-black text-slate-400 uppercase tracking-widest">Thông tin cơ bản</h4>
                                </div>

                                <div class="space-y-5">
                                    <div>
                                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Tên khóa học <span class="text-red-500">*</span></label>
                                        <input v-model="form.name" type="text" placeholder="Nhập tên khóa học (VD: IELTS Intensive 7.5)" class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-sm font-medium bg-white">
                                    </div>

                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label class="block text-xs font-bold text-slate-700 mb-1.5">Mã khóa học <span class="text-red-500">*</span></label>
                                            <input v-model="form.code" type="text" placeholder="VD: EN-IELTS-75" class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-sm font-medium bg-white uppercase">
                                        </div>
                                        <div>
                                            <label class="block text-xs font-bold text-slate-700 mb-1.5">Danh mục <span class="text-red-500">*</span></label>
                                            <div class="relative">
                                                <select v-model="form.category" class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-sm font-medium bg-white appearance-none cursor-pointer">
                                                    <option value="" disabled selected>Chọn danh mục</option>
                                                    <option v-for="cat in categories" :key="cat">{{ cat }}</option>
                                                </select>
                                                <i class="ph-bold ph-caret-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-5">
                                        <div>
                                            <label class="block text-xs font-bold text-slate-700 mb-1.5">Mô tả khóa học</label>
                                            <textarea v-model="form.description" rows="5" placeholder="Mô tả chi tiết..." class="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-sm font-medium bg-white resize-none"></textarea>
                                        </div>
                                        <div>
                                            <label class="block text-xs font-bold text-slate-700 mb-1.5">Hình ảnh đại diện</label>
                                            <div class="w-full h-[132px] rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-500 hover:bg-indigo-50/30 transition-all flex flex-col items-center justify-center cursor-pointer group bg-slate-50 relative overflow-hidden">
                                                <div v-if="!form.imagePreview" class="flex flex-col items-center">
                                                    <div class="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-indigo-600 mb-2 transition-colors">
                                                        <i class="ph-bold ph-image text-xl"></i>
                                                    </div>
                                                    <span class="text-xs font-bold text-slate-400 group-hover:text-indigo-600 transition-colors">Tải ảnh lên (4:3)</span>
                                                </div>
                                                <img v-else :src="form.imagePreview" class="absolute inset-0 w-full h-full object-cover">
                                                <input type="file" @change="handleImageUpload" class="absolute inset-0 opacity-0 cursor-pointer">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="mb-2">
                                <div class="flex items-center gap-2 mb-5 border-l-4 border-indigo-800 pl-3">
                                    <h4 class="text-xs font-black text-slate-400 uppercase tracking-widest">Thông tin lớp học mặc định</h4>
                                </div>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Học phí dự kiến (VNĐ)</label>
                                        <div class="relative">
                                            <input v-model="form.price" type="number" placeholder="0" class="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-sm font-medium bg-white">
                                            <span class="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">VNĐ</span>
                                        </div>
                                    </div>
                                    <div>
                                        <label class="block text-xs font-bold text-slate-700 mb-1.5">Số lượng học viên tối đa</label>
                                        <div class="relative">
                                            <input v-model="form.maxStudents" type="number" placeholder="20" class="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-sm font-medium bg-white">
                                            <span class="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">HV</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 shrink-0">
                            <button @click="showCreateModal = false" class="px-6 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors">Hủy</button>
                            <button @click="handleSave" class="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-800 hover:bg-indigo-900 shadow-lg shadow-indigo-200 transition-all flex items-center gap-2">
                                <i class="ph-bold ph-floppy-disk"></i> Lưu & Khởi tạo
                            </button>
                        </div>
                    </div>
                </div>
            </transition>
        </Teleport>

    </div>
</template>

<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.3s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }

.modal-enter-active .modal-panel, .modal-leave-active .modal-panel { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.modal-enter-from .modal-panel, .modal-leave-to .modal-panel { transform: scale(0.95) translateY(10px); opacity: 0; }

.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }

.hover-lift { transition: transform 0.2s, box-shadow 0.2s; }
.hover-lift:hover { transform: translateY(-4px); box-shadow: 0 12px 20px -5px rgba(0,0,0,0.1); }
</style>