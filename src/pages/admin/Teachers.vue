<script setup>
import { ref, computed } from 'vue'

const showDrawer = ref(false)
const selectedTeacher = ref(null)
const activeTab = ref('schedule') 

const hours = ['07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17']
const days = [
    { label: 'Thứ 2', date: '16', active: false },
    { label: 'Thứ 3', date: '17', active: false },
    { label: 'Thứ 4', date: '18', active: true },
    { label: 'Thứ 5', date: '19', active: false },
    { label: 'Thứ 6', date: '20', active: false },
    { label: 'Thứ 7', date: '21', active: false },
    { label: 'CN', date: '22', active: false },
]

const teachers = ref([
    { id: 1, name: 'Thầy David Nguyễn', email: 'david.nguyen@edu.vn', phone: '0909.123.456', subject: 'IELTS Specialist', classes: ['IELTS F. K23', 'IELTS Adv.'], online: true, status: 'Đang dạy', statusClass: 'bg-emerald-50 text-emerald-700 border-emerald-200', dotClass: 'bg-emerald-500', tagStyle: 'bg-indigo-50 text-indigo-700', avatar: 'https://ui-avatars.com/api/?name=David+N&background=EEF2FF&color=1d61f2', rating: 4.8 },
    { id: 2, name: 'Cô Lê Thị Mai', email: 'mai.le@edu.vn', phone: '0912.345.678', subject: 'Tiếng Anh Giao tiếp', classes: ['Comm. Basic', 'Comm. Adv.'], online: true, status: 'Đang dạy', statusClass: 'bg-emerald-50 text-emerald-700 border-emerald-200', dotClass: 'bg-emerald-500', tagStyle: 'bg-emerald-50 text-emerald-700', avatar: 'https://i.pravatar.cc/150?u=mai', rating: 4.9 },
    { id: 3, name: 'Cô Trần Thu Hà', email: 'ha.tran@edu.vn', phone: '0987.654.321', subject: 'TOEIC & Ngữ pháp', classes: [], online: false, status: 'Nghỉ phép', statusClass: 'bg-orange-50 text-orange-700 border-orange-200', dotClass: 'bg-orange-500', tagStyle: '', avatar: 'https://i.pravatar.cc/150?u=ha', rating: 4.5 },
    { id: 4, name: 'Thầy Phạm Minh Tuấn', email: 'tuan.pham@edu.vn', phone: '0933.888.999', subject: 'IELTS Speaking', classes: ['IELTS Spk K12', 'Private 1-1'], online: true, status: 'Đang dạy', statusClass: 'bg-emerald-50 text-emerald-700 border-emerald-200', dotClass: 'bg-emerald-500', tagStyle: 'bg-blue-50 text-blue-700', avatar: 'https://i.pravatar.cc/150?u=tuan', rating: 4.7 }
])

const students = ref([
    { id: 1, name: 'Trần Minh Anh', code: 'HV00123', avatar: 'https://i.pravatar.cc/100?u=1', statusColor: 'bg-emerald-500' },
    { id: 2, name: 'Lê Hoàng Nam', code: 'HV00124', avatar: 'https://i.pravatar.cc/100?u=2', statusColor: 'bg-emerald-500' },
    { id: 3, name: 'Nguyễn Thu Hà', code: 'HV00125', avatar: 'https://i.pravatar.cc/100?u=3', statusColor: 'bg-red-500' },
    { id: 4, name: 'Phạm Đức Huy', code: 'HV00126', avatar: 'https://i.pravatar.cc/100?u=4', statusColor: 'bg-yellow-400' },
])

const teacherSalary = ref({
    baseRate: '350,000đ',
    contractType: 'Part-time',
    bankName: 'Techcombank',
    bankAccount: '1903456789012',
    history: [
        { month: 'Tháng 9/2023', totalHours: 48, amount: '16,800,000đ', status: 'Đã thanh toán', statusClass: 'text-emerald-600 bg-emerald-50' },
        { month: 'Tháng 8/2023', totalHours: 45, amount: '15,750,000đ', status: 'Đã thanh toán', statusClass: 'text-emerald-600 bg-emerald-50' },
    ]
})

const teacherReviews = ref([
    { id: 1, student: 'Nguyễn Văn An', class: 'IELTS F. K23', rating: 5, comment: 'Thầy dạy rất dễ hiểu, nhiệt tình sửa bài.', date: '18/10/2023' },
    { id: 2, student: 'Trần Thị B', class: 'IELTS Adv.', rating: 4, comment: 'Bài tập về nhà hơi nhiều nhưng chất lượng.', date: '15/10/2023' },
])

// --- Actions ---
const openDrawer = (teacher) => {
    selectedTeacher.value = teacher
    activeTab.value = 'schedule' // Reset về tab lịch khi mở
    showDrawer.value = true
}
</script>

<template>
  <div class="w-full relative h-full flex flex-col gap-6 font-sans">
    
    <div class="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
      <div>
        <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Danh mục Giáo viên</h1>
        <p class="text-base font-medium text-slate-500 mt-1">Quản lý hồ sơ, lịch giảng dạy & lương thưởng</p>
      </div>
      <button class="px-6 py-3.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 flex items-center gap-2 hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95">
        <i class="ph-bold ph-plus-circle text-xl"></i> Thêm Giáo viên
      </button>
    </div>

    <div class="bg-white border border-slate-200 shadow-sm rounded-[24px] p-6 w-full flex-1 flex flex-col">
      <div class="flex flex-col lg:flex-row gap-4 items-center mb-6">
        <div class="relative flex-1 w-full">
          <i class="ph ph-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl"></i>
          <input type="text" placeholder="Tìm kiếm tên, mã giáo viên..." class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-100 rounded-xl text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all text-slate-700 placeholder:text-slate-400">
        </div>
        <div class="flex gap-3 w-full lg:w-auto">
          <div class="relative group">
            <select class="pl-4 pr-10 py-3.5 bg-slate-50 border-none rounded-xl text-xs font-bold text-slate-600 outline-none cursor-pointer uppercase tracking-wide appearance-none hover:bg-slate-100 transition-all w-full lg:w-auto min-w-[180px]">
                <option>Tất cả bộ môn</option>
                <option>IELTS</option>
                <option>TOEIC</option>
            </select>
            <i class="ph-bold ph-caret-down absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
          </div>
          <button class="w-[50px] flex items-center justify-center bg-slate-50 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition-all border border-transparent hover:border-indigo-100">
            <i class="ph-bold ph-sliders text-2xl"></i>
          </button>
        </div>
      </div>

      <div class="overflow-x-auto w-full">
        <table class="w-full text-left border-collapse">
          <thead class="text-slate-500 text-xs font-extrabold uppercase tracking-wider border-b border-slate-100">
            <tr>
              <th class="px-6 py-5">Giáo viên</th>
              <th class="px-6 py-5">Bộ môn</th>
              <th class="px-6 py-5">Hiệu suất</th>
              <th class="px-6 py-5 text-center">Trạng thái</th>
              <th class="px-6 py-5 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50">
            <tr v-for="teacher in teachers" :key="teacher.id" class="group hover:bg-indigo-50/30 transition-colors">
              <td class="px-6 py-6">
                <div class="flex items-center gap-4">
                  <div class="relative shrink-0">
                    <img :src="teacher.avatar" class="w-12 h-12 rounded-full border-2 border-white shadow-md object-cover">
                    <div :class="teacher.online ? 'bg-emerald-500' : 'bg-slate-300'" class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h4 class="text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">{{ teacher.name }}</h4>
                    <p class="text-xs text-slate-500 font-medium mt-0.5">{{ teacher.email }}</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-6">
                <span class="text-sm font-bold text-slate-700">{{ teacher.subject }}</span>
              </td>
              <td class="px-6 py-6">
                <div class="flex items-center gap-1">
                    <i class="ph-fill ph-star text-yellow-400 text-base"></i>
                    <span class="text-sm font-bold text-slate-700">{{ teacher.rating }}</span>
                    <span class="text-xs text-slate-400 font-medium">/ 5.0</span>
                </div>
              </td>
              <td class="px-6 py-6 text-center">
                 <span :class="teacher.statusClass" class="px-3 py-1.5 rounded-full text-[10px] font-black uppercase border inline-flex items-center gap-2 tracking-wider">
                    <span class="w-2 h-2 rounded-full" :class="teacher.dotClass"></span>
                    {{ teacher.status }}
                 </span>
              </td>
              <td class="px-6 py-6 text-right">
                <button @click="openDrawer(teacher)" class="px-5 py-2.5 bg-white text-indigo-600 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all border border-indigo-100 shadow-sm hover:shadow-indigo-200">
                  Xem chi tiết
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Teleport to="body">
        <transition name="overlay">
            <div v-if="showDrawer" @click="showDrawer = false" class="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-[9998]"></div>
        </transition>

        <transition name="drawer">
            <div v-if="showDrawer" class="fixed top-0 right-0 h-full w-[96%] lg:w-[1300px] bg-white shadow-2xl z-[9999] flex flex-col font-sans">
                
                <div class="bg-white z-20 shrink-0 border-b border-slate-200">
                    <div class="px-8 py-5 flex items-center justify-between">
                        <div class="flex items-center gap-5">
                            <button @click="showDrawer = false" class="text-slate-400 hover:text-slate-800 transition-colors p-2 -ml-2 rounded-full hover:bg-slate-100">
                                <i class="ph-bold ph-arrow-left text-2xl"></i>
                            </button>
                            <div class="flex items-center gap-4">
                                <div class="relative">
                                    <img :src="selectedTeacher?.avatar" class="w-14 h-14 rounded-full border border-slate-100 object-cover shadow-sm">
                                    <div class="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
                                </div>
                                <div>
                                    <h2 class="text-2xl font-extrabold text-slate-900">{{ selectedTeacher?.name }}</h2>
                                    <p class="text-sm font-semibold text-slate-500 flex items-center gap-2 mt-0.5">
                                        {{ selectedTeacher?.email }} <span class="text-slate-300">•</span> {{ selectedTeacher?.phone }}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="flex gap-3">
                             <button class="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-bold text-xs hover:bg-slate-50 flex items-center gap-2">
                                <i class="ph-bold ph-pencil-simple"></i> Sửa
                            </button>
                            <button class="px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold text-xs shadow-lg shadow-indigo-200 hover:bg-indigo-700">
                                Xuất hồ sơ
                            </button>
                        </div>
                    </div>

                    <div class="px-8 flex gap-8">
                        <button @click="activeTab = 'schedule'" 
                            :class="activeTab === 'schedule' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:text-slate-700'"
                            class="pb-4 pt-2 text-sm font-extrabold uppercase tracking-wide border-b-[3px] transition-all flex items-center gap-2">
                            <i class="ph-bold ph-calendar-blank text-lg"></i> Lịch giảng dạy
                        </button>
                        <button @click="activeTab = 'profile'" 
                            :class="activeTab === 'profile' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:text-slate-700'"
                            class="pb-4 pt-2 text-sm font-extrabold uppercase tracking-wide border-b-[3px] transition-all flex items-center gap-2">
                            <i class="ph-bold ph-user text-lg"></i> Hồ sơ
                        </button>
                        <button @click="activeTab = 'salary'" 
                            :class="activeTab === 'salary' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:text-slate-700'"
                            class="pb-4 pt-2 text-sm font-extrabold uppercase tracking-wide border-b-[3px] transition-all flex items-center gap-2">
                            <i class="ph-bold ph-currency-circle-dollar text-lg"></i> Lương & Hợp đồng
                        </button>
                        <button @click="activeTab = 'reviews'" 
                            :class="activeTab === 'reviews' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent hover:text-slate-700'"
                            class="pb-4 pt-2 text-sm font-extrabold uppercase tracking-wide border-b-[3px] transition-all flex items-center gap-2">
                            <i class="ph-bold ph-star text-lg"></i> Đánh giá
                        </button>
                    </div>
                </div>

                <div class="flex-1 overflow-hidden bg-slate-50 relative">
                    
                    <div v-if="activeTab === 'schedule'" class="absolute inset-0 flex overflow-hidden">
                        <div class="flex-1 bg-slate-50 p-6 flex flex-col overflow-hidden">
                            <div class="bg-white rounded-[24px] border border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden relative">
                                <div class="grid grid-cols-[90px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-slate-100 bg-white shrink-0 z-10">
                                    <div class="p-5 text-xs font-black text-slate-400 border-r border-slate-50 text-center uppercase tracking-widest bg-slate-50/30">GMT+7</div>
                                    <div v-for="(day, idx) in days" :key="idx" class="p-4 text-center border-r border-slate-50 last:border-0 py-5">
                                        <div class="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">{{ day.label }}</div>
                                        <div :class="day.active ? 'bg-[#2d3a8c] text-white scale-110 shadow-lg' : 'text-slate-900'" class="w-10 h-10 flex items-center justify-center mx-auto rounded-full text-base font-bold transition-all">{{ day.date }}</div>
                                    </div>
                                </div>
                                <div class="flex-1 overflow-y-auto relative custom-scrollbar">
                                    <div v-for="h in hours" :key="h" class="grid grid-cols-[90px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-slate-50 min-h-[120px]">
                                        <div class="p-4 text-sm font-bold text-slate-400 text-center border-r border-slate-50 pt-5 bg-slate-50/10">{{ h }}:00</div>
                                        <div v-for="d in 7" class="border-r border-slate-50 last:border-0 relative hover:bg-slate-50/40">
                                            <div v-if="h === '12'" class="absolute inset-0 bg-slate-100 flex items-center justify-center border-y border-slate-200/50"><span class="text-xs font-black text-slate-400 uppercase tracking-[0.4em]">Nghỉ trưa</span></div>
                                        </div>
                                    </div>
                                    <div class="absolute top-[270px] left-[90px] w-[calc((100%-90px)/7)] p-1.5 h-[240px]">
                                        <div class="h-full bg-purple-50 border-l-[6px] border-purple-500 rounded-r-xl p-3 shadow-sm hover:shadow-md cursor-pointer transition-all hover:-translate-y-1">
                                            <p class="text-xs font-black text-purple-800 leading-snug">IELTS Advanced</p>
                                            <p class="text-[10px] text-purple-600 font-bold mt-2"><i class="ph-bold ph-map-pin"></i> P.305</p>
                                        </div>
                                    </div>
                                    <div class="absolute top-[780px] left-[calc(90px+((100%-90px)/7)*2)] w-[calc((100%-90px)/7)] p-1.5 h-[180px] z-20">
                                        <div class="h-full bg-white border-[2px] border-blue-600 border-l-[6px] rounded-r-xl p-3 shadow-xl cursor-pointer transform scale-[1.02] ring-4 ring-blue-500/10">
                                            <div class="flex justify-between items-start">
                                                <p class="text-xs font-black text-blue-900 leading-snug uppercase">IELTS Found...</p>
                                                <div class="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                                            </div>
                                            <p class="text-[10px] text-slate-500 font-bold mt-3 flex items-center gap-1.5"><i class="ph-bold ph-clock text-blue-500"></i> 13:30 - 15:00</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="w-[420px] bg-white border-l border-slate-200 flex flex-col shadow-[-4px_0_30px_-10px_rgba(0,0,0,0.05)] relative z-20 overflow-y-auto custom-scrollbar p-8">
                             <span class="bg-blue-100 text-blue-700 text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wide w-fit mb-3">IELTS Foundation</span>
                             <h2 class="text-3xl font-extrabold text-slate-900 mb-6 leading-tight">Lớp IELTS F. K23</h2>
                             <div class="space-y-4 mb-8 bg-white">
                                <div class="flex items-center gap-4 text-sm font-bold text-slate-600"><div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400"><i class="ph-bold ph-calendar-blank text-xl"></i></div><span>Thứ 4, 18/10/2023</span></div>
                                <div class="flex items-center gap-4 text-sm font-bold text-slate-600"><div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400"><i class="ph-bold ph-clock text-xl"></i></div><span>13:30 - 15:00</span></div>
                                <div class="flex items-center gap-4 text-sm font-bold text-slate-600"><div class="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400"><i class="ph-bold ph-map-pin text-xl"></i></div><span>Phòng 201 (Tầng 2)</span></div>
                            </div>
                             <div class="bg-slate-50 rounded-[24px] p-6 border border-slate-100 mb-8">
                                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-4">Nội dung bài học</p>
                                <p class="text-base font-extrabold text-slate-800 mb-3">Unit 5: Environment</p>
                                <ul class="space-y-3"><li class="flex items-start gap-3 text-xs font-bold text-slate-600"><div class="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></div>Reading Strategy: Skimming</li></ul>
                            </div>
                            <div class="mb-5 flex justify-between items-end border-b border-slate-50 pb-2"><h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">Danh sách học viên (12)</h4></div>
                            <div class="space-y-3"><div v-for="std in students" :key="std.id" class="flex items-center justify-between group cursor-pointer p-3 hover:bg-indigo-50/50 rounded-2xl transition-all border border-transparent hover:border-indigo-50"><div class="flex items-center gap-4"><img :src="std.avatar" class="w-10 h-10 rounded-full border border-slate-100 shadow-sm"><div><p class="text-xs font-extrabold text-slate-800 group-hover:text-indigo-700 transition-colors">{{ std.name }}</p><p class="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{{ std.code }}</p></div></div><div :class="std.statusColor" class="w-2.5 h-2.5 rounded-full shadow-sm ring-4 ring-white"></div></div></div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'profile'" class="absolute inset-0 overflow-y-auto p-8 custom-scrollbar">
                        <div class="max-w-4xl mx-auto space-y-6">
                            <div class="bg-white rounded-[24px] border border-slate-200 p-8 shadow-sm">
                                <h3 class="text-lg font-extrabold text-slate-900 mb-6 flex items-center gap-2"><i class="ph-fill ph-info text-indigo-500"></i> Thông tin cá nhân</h3>
                                <div class="grid grid-cols-2 gap-6">
                                    <div><label class="text-xs font-bold text-slate-500 uppercase block mb-2">Họ và tên</label><input type="text" :value="selectedTeacher?.name" class="w-full p-3 bg-slate-50 rounded-xl font-bold text-slate-800 border-none focus:ring-2 ring-indigo-500/20"></div>
                                    <div><label class="text-xs font-bold text-slate-500 uppercase block mb-2">Email</label><input type="email" :value="selectedTeacher?.email" class="w-full p-3 bg-slate-50 rounded-xl font-bold text-slate-800 border-none focus:ring-2 ring-indigo-500/20"></div>
                                    <div><label class="text-xs font-bold text-slate-500 uppercase block mb-2">Số điện thoại</label><input type="text" :value="selectedTeacher?.phone" class="w-full p-3 bg-slate-50 rounded-xl font-bold text-slate-800 border-none focus:ring-2 ring-indigo-500/20"></div>
                                    <div><label class="text-xs font-bold text-slate-500 uppercase block mb-2">Ngày sinh</label><input type="date" value="1990-05-15" class="w-full p-3 bg-slate-50 rounded-xl font-bold text-slate-800 border-none focus:ring-2 ring-indigo-500/20"></div>
                                    <div class="col-span-2"><label class="text-xs font-bold text-slate-500 uppercase block mb-2">Địa chỉ</label><input type="text" value="123 Nguyễn Văn Linh, Đà Nẵng" class="w-full p-3 bg-slate-50 rounded-xl font-bold text-slate-800 border-none focus:ring-2 ring-indigo-500/20"></div>
                                </div>
                            </div>
                            
                            <div class="bg-white rounded-[24px] border border-slate-200 p-8 shadow-sm">
                                <div class="flex justify-between items-center mb-6">
                                    <h3 class="text-lg font-extrabold text-slate-900 flex items-center gap-2"><i class="ph-fill ph-certificate text-orange-500"></i> Bằng cấp & Chứng chỉ</h3>
                                    <button class="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100">+ Thêm</button>
                                </div>
                                <div class="space-y-4">
                                    <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                                        <div class="flex items-center gap-4">
                                            <div class="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center font-black text-xs">PDF</div>
                                            <div><p class="font-bold text-slate-800">IELTS Certificate (8.5)</p><p class="text-xs text-slate-500">Cấp ngày: 10/01/2022</p></div>
                                        </div>
                                        <button class="text-slate-400 hover:text-indigo-600"><i class="ph-bold ph-download-simple text-xl"></i></button>
                                    </div>
                                     <div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                                        <div class="flex items-center gap-4">
                                            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-black text-xs">DOC</div>
                                            <div><p class="font-bold text-slate-800">CV - David Nguyen.docx</p><p class="text-xs text-slate-500">Cập nhật: 10/09/2023</p></div>
                                        </div>
                                        <button class="text-slate-400 hover:text-indigo-600"><i class="ph-bold ph-download-simple text-xl"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'salary'" class="absolute inset-0 overflow-y-auto p-8 custom-scrollbar">
                        <div class="max-w-4xl mx-auto space-y-6">
                            <div class="grid grid-cols-3 gap-6">
                                <div class="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[24px] p-6 text-white shadow-lg shadow-indigo-200">
                                    <p class="text-xs font-bold opacity-70 uppercase tracking-widest mb-1">Mức lương giờ</p>
                                    <p class="text-3xl font-black">{{ teacherSalary.baseRate }}<span class="text-sm font-medium opacity-60">/h</span></p>
                                    <div class="mt-4 flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1 rounded-full"><i class="ph-bold ph-briefcase"></i> {{ teacherSalary.contractType }}</div>
                                </div>
                                <div class="bg-white rounded-[24px] border border-slate-200 p-6 shadow-sm flex flex-col justify-center">
                                    <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Giờ dạy tháng này</p>
                                    <p class="text-3xl font-black text-slate-900">42 <span class="text-sm font-medium text-slate-400">giờ</span></p>
                                    <div class="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden"><div class="bg-emerald-500 h-full w-[70%]"></div></div>
                                </div>
                                <div class="bg-white rounded-[24px] border border-slate-200 p-6 shadow-sm flex flex-col justify-center">
                                    <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Tạm tính</p>
                                    <p class="text-3xl font-black text-emerald-600">14,700,000đ</p>
                                    <p class="text-[10px] text-slate-400 mt-1 font-bold">Chưa bao gồm phụ cấp</p>
                                </div>
                            </div>

                            <div class="bg-white rounded-[24px] border border-slate-200 p-8 shadow-sm">
                                <h3 class="text-lg font-extrabold text-slate-900 mb-6">Thông tin chuyển khoản</h3>
                                <div class="flex items-center gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                    <div class="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center text-red-600 font-black border border-slate-100">TCB</div>
                                    <div>
                                        <p class="text-xs font-bold text-slate-400 uppercase">Techcombank</p>
                                        <p class="text-xl font-black text-slate-800 tracking-widest font-mono">1903 4567 89012</p>
                                        <p class="text-sm font-bold text-slate-600 mt-1 uppercase">NGUYEN VAN DAVID</p>
                                    </div>
                                    <button class="ml-auto text-sm font-bold text-indigo-600 hover:underline">Chỉnh sửa</button>
                                </div>
                            </div>

                            <div class="bg-white rounded-[24px] border border-slate-200 p-8 shadow-sm">
                                <h3 class="text-lg font-extrabold text-slate-900 mb-6">Lịch sử thanh toán</h3>
                                <table class="w-full text-left">
                                    <thead class="text-xs font-black text-slate-400 uppercase tracking-wider border-b border-slate-100">
                                        <tr><th class="py-3">Tháng</th><th class="py-3">Tổng giờ</th><th class="py-3">Thực nhận</th><th class="py-3 text-right">Trạng thái</th></tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-50">
                                        <tr v-for="(item, idx) in teacherSalary.history" :key="idx" class="group hover:bg-slate-50">
                                            <td class="py-4 font-bold text-slate-800">{{ item.month }}</td>
                                            <td class="py-4 font-bold text-slate-600">{{ item.totalHours }}h</td>
                                            <td class="py-4 font-black text-slate-900">{{ item.amount }}</td>
                                            <td class="py-4 text-right"><span :class="item.statusClass" class="px-3 py-1 rounded-full text-[10px] font-black uppercase">{{ item.status }}</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'reviews'" class="absolute inset-0 overflow-y-auto p-8 custom-scrollbar">
                         <div class="max-w-4xl mx-auto space-y-6">
                            <div class="bg-white rounded-[24px] border border-slate-200 p-8 shadow-sm flex items-center gap-12">
                                <div class="text-center">
                                    <p class="text-6xl font-black text-slate-900">{{ selectedTeacher?.rating }}</p>
                                    <div class="flex justify-center gap-1 text-yellow-400 text-xl my-2"><i class="ph-fill ph-star" v-for="i in 5"></i></div>
                                    <p class="text-xs font-bold text-slate-400 uppercase">Dựa trên 128 đánh giá</p>
                                </div>
                                <div class="flex-1 space-y-3">
                                    <div class="flex items-center gap-4"><span class="text-xs font-bold text-slate-500 w-24">Chuyên môn</span><div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden"><div class="w-[95%] h-full bg-emerald-500"></div></div><span class="text-xs font-bold text-slate-700">4.9</span></div>
                                    <div class="flex items-center gap-4"><span class="text-xs font-bold text-slate-500 w-24">Nhiệt tình</span><div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden"><div class="w-[90%] h-full bg-blue-500"></div></div><span class="text-xs font-bold text-slate-700">4.8</span></div>
                                    <div class="flex items-center gap-4"><span class="text-xs font-bold text-slate-500 w-24">Đúng giờ</span><div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden"><div class="w-[100%] h-full bg-indigo-500"></div></div><span class="text-xs font-bold text-slate-700">5.0</span></div>
                                </div>
                            </div>

                            <h3 class="text-lg font-extrabold text-slate-900 mt-8 mb-4">Phản hồi gần đây</h3>
                            <div class="grid gap-4">
                                <div v-for="review in teacherReviews" :key="review.id" class="bg-white p-6 rounded-[20px] border border-slate-100 shadow-sm">
                                    <div class="flex justify-between items-start mb-3">
                                        <div class="flex items-center gap-3">
                                            <div class="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-sm">{{ review.student.charAt(0) }}</div>
                                            <div><p class="font-bold text-slate-900 text-sm">{{ review.student }}</p><p class="text-[10px] text-slate-400 uppercase font-bold">{{ review.class }}</p></div>
                                        </div>
                                        <span class="text-xs font-bold text-slate-400">{{ review.date }}</span>
                                    </div>
                                    <div class="flex gap-1 text-yellow-400 text-sm mb-2"><i class="ph-fill ph-star" v-for="i in review.rating"></i></div>
                                    <p class="text-sm font-medium text-slate-600 leading-relaxed">"{{ review.comment }}"</p>
                                </div>
                            </div>
                         </div>
                    </div>

                </div>
            </div>
        </transition>
    </Teleport>
  </div>
</template>

<style scoped>
.drawer-enter-active, .drawer-leave-active { transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.drawer-enter-from, .drawer-leave-to { transform: translateX(100%); }
.overlay-enter-active, .overlay-leave-active { transition: opacity 0.3s ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }

.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
</style>