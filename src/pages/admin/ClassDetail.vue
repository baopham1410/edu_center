<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeTab = ref('students') 
const students = ref([
    { id: 1, name: 'Trần Thị Thu Hà', code: 'HV24001', avatar: 'https://i.pravatar.cc/150?u=1', attendance: 95, sessions: '19/20', feeStatus: 'paid' },
    { id: 2, name: 'Lê Minh Tuấn', code: 'HV24002', avatar: 'https://i.pravatar.cc/150?u=2', attendance: 80, sessions: '16/20', feeStatus: 'paid' },
    { id: 3, name: 'Nguyễn Ngọc Ánh', code: 'HV24003', avatar: 'https://i.pravatar.cc/150?u=3', attendance: 65, sessions: '13/20', feeStatus: 'unpaid' },
    { id: 4, name: 'Hoàng Văn Nam', code: 'HV24004', avatar: 'https://i.pravatar.cc/150?u=4', attendance: 90, sessions: '18/20', feeStatus: 'paid' },
    { id: 5, name: 'Phạm Thị Mai', code: 'HV24005', avatar: 'https://i.pravatar.cc/150?u=5', attendance: 40, sessions: '8/20', feeStatus: 'deposit' },
])

const quickAttendanceList = ref([
    { id: 1, name: 'Thu Hà', status: 'present' },
    { id: 2, name: 'Minh Tuấn', status: 'absent' },
    { id: 3, name: 'Ngọc Ánh', status: 'late' },
    { id: 4, name: 'Văn Nam', status: 'none' },
])

const attendanceHistory = ref([
    { id: 12, title: 'Buổi học thứ 12', date: '24', month: 'T10/2023', day: 'Thứ Hai', time: '18:00 - 19:30', teacher: 'Nguyễn Văn A', present: 22, total: 24, absent: 2, late: 1 },
    { id: 13, title: 'Buổi học thứ 13', date: '26', month: 'T10/2023', day: 'Thứ Tư', time: '18:00 - 19:30', teacher: 'Nguyễn Văn A', present: 24, total: 24, absent: 0, late: 0 },
    { id: 14, title: 'Buổi học thứ 14', date: '28', month: 'T10/2023', day: 'Thứ Sáu', time: '18:00 - 19:30', teacher: 'Nguyễn Văn A', present: 21, total: 24, absent: 3, late: 2 },
])

const scores = ref([
    { id: 1, name: 'Phạm Lê Long', email: 'longpl.edu@gmail.com', code: 'HV-0021', avatar: 'https://ui-avatars.com/api/?name=Pham+Le+Long&background=random', cc: 9.5, btvn: 8.0, mid: 8.5, final: 9.0 },
    { id: 2, name: 'Trần Ngọc Nhi', email: 'nhi.tran@gmail.com', code: 'HV-0034', avatar: 'https://ui-avatars.com/api/?name=Tran+Ngoc+Nhi&background=random', cc: 10.0, btvn: 9.5, mid: 9.0, final: 8.5 },
    { id: 3, name: 'Hoàng Anh', email: 'anh.hoang@edu.vn', code: 'HV-0045', avatar: 'https://ui-avatars.com/api/?name=Hoang+Anh&background=random', cc: 7.0, btvn: 6.5, mid: 7.5, final: 8.0 },
    { id: 4, name: 'Lê Đức Minh', email: 'minhld@gmail.com', code: 'HV-0056', avatar: 'https://ui-avatars.com/api/?name=Le+Duc+Minh&background=random', cc: 8.5, btvn: 7.0, mid: 6.0, final: 7.0 },
    { id: 5, name: 'Vũ Thu Trang', email: 'trangvt.ielts@gmail.com', code: 'HV-0062', avatar: 'https://ui-avatars.com/api/?name=Vu+Thu+Trang&background=random', cc: 9.0, btvn: 8.5, mid: 9.5, final: 9.5 },
])

const documents = ref([
    { id: 1, name: 'Giao trình IELTS Reading 6.5.pdf', desc: 'Tài liệu chính thức cho khóa học', type: 'pdf', size: '4.2 MB', date: '12/05/2023 09:30', uploader: 'Nguyễn Văn A' },
    { id: 2, name: 'Homework_Week_2.docx', desc: 'Bài tập về nhà tuần 2', type: 'doc', size: '1.8 MB', date: '14/05/2023 15:45', uploader: 'Nguyễn Văn A' },
    { id: 3, name: 'Grammar_Cheat_Sheet.png', desc: 'Sơ đồ tư duy ngữ pháp', type: 'image', size: '850 KB', date: '15/05/2023 10:20', uploader: 'Nguyễn Văn A' },
    { id: 4, name: 'Mock_Test_Results_W1.pdf', desc: 'Kết quả bài kiểm tra thử tuần 1', type: 'pdf', size: '1.2 MB', date: '16/05/2023 08:15', uploader: 'Nguyễn Văn A' },
])

const getFeeBadge = (status) => {
    if (status === 'paid') return { text: 'Đã hoàn thành', class: 'bg-emerald-50 text-emerald-600 border-emerald-100' }
    if (status === 'unpaid') return { text: 'Chưa đóng', class: 'bg-red-50 text-red-500 border-red-100' }
    return { text: 'Đặt cọc', class: 'bg-yellow-50 text-yellow-600 border-yellow-100' }
}
const getProgressColor = (percent) => {
    if (percent >= 90) return 'bg-emerald-500'
    if (percent >= 70) return 'bg-blue-500'
    if (percent >= 50) return 'bg-yellow-400'
    return 'bg-red-500'
}
const getFileIcon = (type) => {
    if (type === 'pdf') return { icon: 'ph-file-pdf', color: 'text-red-500 bg-red-50' }
    if (type === 'doc') return { icon: 'ph-file-doc', color: 'text-blue-600 bg-blue-50' }
    if (type === 'image') return { icon: 'ph-image', color: 'text-purple-600 bg-purple-50' }
    return { icon: 'ph-file', color: 'text-slate-500 bg-slate-50' }
}
</script>

<template>
    <div class="min-h-screen bg-slate-50/50 p-6 md:p-8 font-sans space-y-6">
        
        <div class="flex items-center gap-2 text-xs font-bold text-slate-400 mb-2">
            <span class="cursor-pointer hover:text-indigo-600" @click="router.back()">Đào tạo</span>
            <i class="ph-bold ph-caret-right"></i>
            <span class="cursor-pointer hover:text-indigo-600">Danh sách lớp</span>
            <i class="ph-bold ph-caret-right"></i>
            <span class="text-slate-800">Chi tiết lớp học</span>
        </div>

        <div class="bg-white rounded-[24px] p-8 border border-slate-200 shadow-sm relative overflow-hidden">
            <div class="absolute top-0 right-0 w-64 h-64 bg-indigo-50/50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

            <div class="flex flex-col lg:flex-row justify-between items-start gap-6 relative z-10">
                <div class="space-y-4">
                    <div class="flex items-center gap-3">
                        <span class="bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wider">Đang diễn ra</span>
                        <span class="text-xs font-bold text-slate-400 flex items-center gap-1"><i class="ph-fill ph-clock"></i> K24 - Học kỳ II 2026</span>
                    </div>
                    <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Lớp IELTS 6.5 - K24</h1>
                    <div class="flex flex-wrap gap-6 text-sm">
                        <div class="flex items-center gap-2">
                            <img src="https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random" class="w-6 h-6 rounded-full border border-white shadow-sm">
                            <span class="text-slate-500 font-medium">GV: <span class="font-bold text-slate-800">Nguyễn Văn A</span></span>
                        </div>
                        <div class="flex items-center gap-2 text-slate-500 font-medium"><div class="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><i class="ph-fill ph-calendar-blank"></i></div> T2, T4, T6 (18:00 - 19:30)</div>
                        <div class="flex items-center gap-2 text-slate-500 font-medium"><div class="w-6 h-6 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center"><i class="ph-fill ph-map-pin"></i></div> Phòng 302, Cơ sở 1</div>
                    </div>
                </div>

                <div class="flex items-center gap-3">
                    <div v-if="activeTab === 'students'" class="flex flex-col items-end gap-3">
                        <button class="px-6 py-3 bg-[#3b82f6] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 flex items-center gap-2 hover:bg-blue-600 transition-all"><i class="ph-bold ph-check-square-offset text-lg"></i> Điểm danh hôm nay</button>
                        <div class="flex items-center gap-2 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100"><span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Đến giờ điểm danh</div>
                    </div>
                    
                    <div v-if="activeTab === 'history'" class="flex gap-3">
                        <button class="px-5 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2"><i class="ph-bold ph-download-simple"></i> Xuất báo cáo</button>
                        <button class="px-5 py-3 bg-[#3b82f6] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 flex items-center gap-2 hover:bg-blue-600"><i class="ph-bold ph-plus"></i> Điểm danh mới</button>
                    </div>

                    <div v-if="activeTab === 'scores'" class="flex gap-3">
                        <button class="px-5 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2"><i class="ph-bold ph-download-simple"></i> Xuất bảng điểm</button>
                        <button class="px-5 py-3 bg-[#3b82f6] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 flex items-center gap-2 hover:bg-blue-600"><i class="ph-bold ph-pencil-simple-line"></i> Nhập điểm nhanh</button>
                    </div>

                    <div v-if="activeTab === 'docs'" class="flex gap-3">
                        <button class="px-6 py-3 bg-[#3b82f6] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 flex items-center gap-2 hover:bg-blue-600"><i class="ph-bold ph-cloud-arrow-up text-lg"></i> Tải lên tài liệu</button>
                    </div>
                </div>
            </div>

            <div class="flex gap-8 mt-10 border-b border-slate-100 relative z-10">
                <button @click="activeTab = 'students'" :class="activeTab === 'students' ? 'text-[#3b82f6] border-[#3b82f6]' : 'text-slate-400 border-transparent hover:text-slate-600'" class="pb-3 text-sm font-bold border-b-[3px] transition-all flex items-center gap-2"><i class="ph-bold ph-users"></i> Danh sách học viên <span class="ml-1 bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0.5 rounded">24</span></button>
                <button @click="activeTab = 'history'" :class="activeTab === 'history' ? 'text-[#3b82f6] border-[#3b82f6]' : 'text-slate-400 border-transparent hover:text-slate-600'" class="pb-3 text-sm font-bold border-b-[3px] transition-all flex items-center gap-2"><i class="ph-bold ph-clock-counter-clockwise"></i> Lịch sử điểm danh</button>
                <button @click="activeTab = 'scores'" :class="activeTab === 'scores' ? 'text-[#3b82f6] border-[#3b82f6]' : 'text-slate-400 border-transparent hover:text-slate-600'" class="pb-3 text-sm font-bold border-b-[3px] transition-all flex items-center gap-2"><i class="ph-bold ph-exam"></i> Bảng điểm</button>
                <button @click="activeTab = 'docs'" :class="activeTab === 'docs' ? 'text-[#3b82f6] border-[#3b82f6]' : 'text-slate-400 border-transparent hover:text-slate-600'" class="pb-3 text-sm font-bold border-b-[3px] transition-all flex items-center gap-2"><i class="ph-bold ph-folder-open"></i> Tài liệu</button>
            </div>
        </div>

        <div v-if="activeTab === 'students'" class="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 animate-fade-in">
            <div class="bg-white rounded-[24px] border border-slate-200 shadow-sm p-6">
                <div class="flex justify-between items-center mb-6">
                    <div class="relative w-72"><i class="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i><input type="text" placeholder="Tìm kiếm học viên..." class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"></div>
                    <div class="flex gap-2">
                        <button class="px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2"><i class="ph-bold ph-funnel"></i> Lọc</button>
                        <button class="px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2"><i class="ph-bold ph-download-simple"></i> Xuất Excel</button>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead class="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                            <tr><th class="py-4 pl-4 w-10"><input type="checkbox" class="rounded border-slate-300"></th><th class="py-4">Học viên</th><th class="py-4">Tiến độ điểm danh</th><th class="py-4 text-center">Trạng thái phí</th><th class="py-4 text-right pr-4">Hành động</th></tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50">
                            <tr v-for="student in students" :key="student.id" class="group hover:bg-slate-50 transition-colors">
                                <td class="py-4 pl-4"><input type="checkbox" class="rounded border-slate-300"></td>
                                <td class="py-4"><div class="flex items-center gap-3"><img :src="student.avatar" class="w-10 h-10 rounded-full border border-slate-100"><div><p class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{{ student.name }}</p><p class="text-[10px] font-bold text-slate-400 uppercase">{{ student.code }}</p></div></div></td>
                                <td class="py-4 pr-8"><div class="flex justify-between text-[10px] font-bold mb-1.5"><span class="text-slate-800">{{ student.attendance }}%</span><span class="text-slate-400">{{ student.sessions }} buổi</span></div><div class="h-2 w-full bg-slate-100 rounded-full overflow-hidden"><div class="h-full rounded-full" :class="getProgressColor(student.attendance)" :style="{ width: student.attendance + '%' }"></div></div></td>
                                <td class="py-4 text-center"><span :class="getFeeBadge(student.feeStatus).class" class="text-[10px] font-black px-2.5 py-1 rounded border uppercase inline-block">{{ getFeeBadge(student.feeStatus).text }}</span></td>
                                <td class="py-4 text-right pr-4"><button class="w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-400 flex items-center justify-center ml-auto transition-colors"><i class="ph-bold ph-dots-three-vertical"></i></button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="space-y-6">
                <div class="bg-gradient-to-br from-[#3b82f6] to-[#2563eb] rounded-[24px] p-6 text-white shadow-lg shadow-blue-200 relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
                    <h3 class="text-sm font-bold flex items-center gap-2 mb-6"><i class="ph-bold ph-chart-bar"></i> Thống kê lớp học</h3>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/10 text-center"><p class="text-3xl font-black mb-1">92%</p><p class="text-[9px] font-bold opacity-80 uppercase tracking-wide">Tỷ lệ đi học</p></div>
                        <div class="bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/10 text-center"><p class="text-3xl font-black mb-1">8.5</p><p class="text-[9px] font-bold opacity-80 uppercase tracking-wide">Điểm TB</p></div>
                    </div>
                </div>
                <div class="bg-white rounded-[24px] border border-slate-200 shadow-sm p-6">
                    <div class="flex justify-between items-center mb-6"><h3 class="text-sm font-extrabold text-slate-900">Điểm danh nhanh</h3><span class="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-100">Today, 24/10</span></div>
                    <div class="space-y-4 mb-6">
                        <div v-for="student in quickAttendanceList" :key="student.id" class="flex items-center justify-between p-2 hover:bg-slate-50 rounded-xl transition-colors -mx-2">
                            <div class="flex items-center gap-3"><div class="w-8 h-8 rounded-full bg-slate-200 overflow-hidden"><img :src="`https://ui-avatars.com/api/?name=${student.name}&background=random`"></div><span class="text-xs font-bold text-slate-700 truncate max-w-[80px]">{{ student.name }}</span></div>
                            <div class="flex gap-1.5">
                                <button @click="student.status = 'present'" :class="student.status === 'present' ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 text-slate-300'" class="w-7 h-7 rounded-lg flex items-center justify-center transition-all"><i class="ph-bold ph-check"></i></button>
                                <button @click="student.status = 'absent'" :class="student.status === 'absent' ? 'bg-red-500 text-white shadow-md' : 'bg-slate-100 text-slate-300'" class="w-7 h-7 rounded-lg flex items-center justify-center transition-all"><i class="ph-bold ph-x"></i></button>
                                <button @click="student.status = 'late'" :class="student.status === 'late' ? 'bg-yellow-400 text-white shadow-md' : 'bg-slate-100 text-slate-300'" class="w-7 h-7 rounded-lg flex items-center justify-center transition-all"><i class="ph-bold ph-clock"></i></button>
                            </div>
                        </div>
                    </div>
                    <button class="w-full py-3 bg-[#1e293b] text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-black transition-all shadow-lg"><i class="ph-bold ph-floppy-disk"></i> Lưu Điểm Danh</button>
                </div>
            </div>
        </div>

        <div v-if="activeTab === 'history'" class="animate-fade-in space-y-6">
            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                <div class="flex items-center gap-4 w-full md:w-auto">
                    <div class="relative flex-1 md:w-64"><i class="ph-bold ph-calendar-blank absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i><input type="text" placeholder="Khoảng thời gian..." class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 outline-none focus:border-blue-500 transition-colors"></div>
                    <div class="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100"><span class="text-xs text-slate-500 font-medium">Hiển thị:</span><select class="bg-transparent text-xs font-bold text-slate-700 outline-none cursor-pointer"><option>Tất cả buổi học</option><option>Tháng này</option></select></div>
                </div>
                <div class="flex gap-2 w-full md:w-auto">
                    <button class="flex-1 md:flex-none px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2"><i class="ph-bold ph-file-pdf text-red-500"></i> PDF</button>
                    <button class="flex-1 md:flex-none px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2"><i class="ph-bold ph-microsoft-excel-logo text-green-600"></i> Excel</button>
                </div>
            </div>
            <div class="space-y-4">
                <div v-for="item in attendanceHistory" :key="item.id" class="bg-white rounded-[20px] p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row items-center gap-6 group cursor-pointer">
                    <div class="flex-shrink-0 bg-blue-50 border border-blue-100 rounded-2xl w-20 h-20 flex flex-col items-center justify-center text-blue-600"><span class="text-[10px] font-bold uppercase tracking-wider">{{ item.day }}</span><span class="text-2xl font-black leading-none my-0.5">{{ item.date }}</span><span class="text-[10px] font-medium opacity-70">{{ item.month }}</span></div>
                    <div class="flex-1 text-center lg:text-left space-y-1"><h3 class="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">{{ item.title }}</h3><div class="flex flex-wrap justify-center lg:justify-start items-center gap-4 text-xs font-medium text-slate-500"><span class="flex items-center gap-1.5"><i class="ph-bold ph-clock"></i> {{ item.time }}</span><span class="flex items-center gap-1.5"><i class="ph-bold ph-user"></i> GV: {{ item.teacher }}</span></div></div>
                    <div class="flex items-center gap-8 border-l border-r border-slate-100 px-8"><div class="text-center"><p class="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Sĩ số</p><p class="text-lg font-black text-slate-800">{{ item.present }}/{{ item.total }}</p></div><div class="text-center"><p class="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Vắng</p><p class="text-lg font-black text-red-500">{{ item.absent }}</p></div><div class="text-center"><p class="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1">Muộn</p><p class="text-lg font-black text-yellow-500">{{ item.late }}</p></div></div>
                    <div><button class="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200 transition-all flex items-center gap-2 group-hover:bg-blue-50 group-hover:border-blue-100 group-hover:text-blue-600">Xem chi tiết <i class="ph-bold ph-arrow-right"></i></button></div>
                </div>
            </div>
        </div>

        <div v-if="activeTab === 'scores'" class="animate-fade-in space-y-6">
            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                <div class="flex items-center gap-4 w-full md:w-auto">
                    <div class="relative flex-1 md:w-72"><i class="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i><input type="text" placeholder="Tìm tên hoặc mã học viên..." class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 outline-none focus:border-blue-500 transition-colors"></div>
                    <div class="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100"><span class="text-xs text-slate-500 font-medium">Lọc theo:</span><select class="bg-transparent text-xs font-bold text-slate-700 outline-none cursor-pointer"><option>Tất cả học viên</option><option>Điểm cao nhất</option><option>Điểm thấp nhất</option></select></div>
                </div>
                <div class="flex gap-2 w-full md:w-auto">
                    <button class="flex-1 md:flex-none px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2"><i class="ph-bold ph-file-pdf text-red-500"></i> PDF</button>
                    <button class="flex-1 md:flex-none px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-2"><i class="ph-bold ph-microsoft-excel-logo text-green-600"></i> Excel</button>
                </div>
            </div>

            <div class="bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden">
                <table class="w-full text-left border-collapse">
                    <thead class="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 bg-slate-50/50">
                        <tr>
                            <th class="py-5 pl-6">Học viên</th>
                            <th class="py-5">Mã học viên</th>
                            <th class="py-5 text-center">Chuyên cần (10%)</th>
                            <th class="py-5 text-center">BTVN (20%)</th>
                            <th class="py-5 text-center">Giữa kỳ (30%)</th>
                            <th class="py-5 text-center pr-6">Cuối kỳ (40%)</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50">
                        <tr v-for="s in scores" :key="s.id" class="group hover:bg-slate-50 transition-colors">
                            <td class="py-4 pl-6">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-indigo-600 text-sm overflow-hidden"><img :src="s.avatar"></div>
                                    <div><p class="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{{ s.name }}</p><p class="text-[10px] text-slate-400">{{ s.email }}</p></div>
                                </div>
                            </td>
                            <td class="py-4 text-xs font-bold text-slate-500">{{ s.code }}</td>
                            <td class="py-4 text-center text-sm font-bold text-slate-800">{{ s.cc }}</td>
                            <td class="py-4 text-center text-sm font-bold text-slate-800">{{ s.btvn }}</td>
                            <td class="py-4 text-center text-sm font-bold text-slate-800">{{ s.mid }}</td>
                            <td class="py-4 text-center pr-6 text-sm font-black text-slate-900">{{ s.final }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div v-if="activeTab === 'docs'" class="animate-fade-in space-y-6">
            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                <div class="flex items-center gap-4 w-full md:w-auto">
                    <div class="relative flex-1 md:w-72"><i class="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i><input type="text" placeholder="Tìm kiếm tài liệu..." class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-600 outline-none focus:border-blue-500 transition-colors"></div>
                    <div class="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100"><span class="text-xs text-slate-500 font-medium">Loại tệp:</span><select class="bg-transparent text-xs font-bold text-slate-700 outline-none cursor-pointer"><option>Tất cả</option><option>PDF</option><option>Word</option></select></div>
                </div>
                <button class="px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2"><i class="ph-bold ph-faders"></i> Bộ lọc khác</button>
            </div>

            <div class="bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden">
                <table class="w-full text-left border-collapse">
                    <thead class="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 bg-slate-50/50">
                        <tr><th class="py-5 pl-6">Tên tài liệu</th><th class="py-5">Ngày tải lên</th><th class="py-5">Người đăng</th><th class="py-5">Kích thước</th><th class="py-5 text-right pr-6">Thao tác</th></tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50">
                        <tr v-for="doc in documents" :key="doc.id" class="group hover:bg-slate-50 transition-colors">
                            <td class="py-4 pl-6">
                                <div class="flex items-center gap-4">
                                    <div :class="getFileIcon(doc.type).color" class="w-10 h-10 rounded-xl flex items-center justify-center text-lg"><i class="ph-fill" :class="getFileIcon(doc.type).icon"></i></div>
                                    <div><p class="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{{ doc.name }}</p><p class="text-[10px] text-slate-400 font-medium">{{ doc.desc }}</p></div>
                                </div>
                            </td>
                            <td class="py-4 text-xs font-bold text-slate-500">{{ doc.date }}</td>
                            <td class="py-4"><div class="flex items-center gap-2"><img src="https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random" class="w-6 h-6 rounded-full border border-slate-100"><span class="text-xs font-bold text-slate-700">{{ doc.uploader }}</span></div></td>
                            <td class="py-4 text-xs font-bold text-slate-500">{{ doc.size }}</td>
                            <td class="py-4 text-right pr-6">
                                <div class="flex justify-end gap-2">
                                    <button class="w-8 h-8 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors"><i class="ph-bold ph-download-simple"></i></button>
                                    <button class="w-8 h-8 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"><i class="ph-bold ph-trash"></i></button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="flex justify-between items-center pt-2 text-xs font-medium text-slate-500">
                <span>Hiển thị 4/12 tài liệu</span>
                <div class="flex gap-2">
                    <button class="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-white hover:shadow-sm hover:text-blue-600 transition-all"><i class="ph-bold ph-caret-left"></i></button>
                    <button class="w-9 h-9 rounded-xl bg-[#3b82f6] text-white font-bold shadow-md shadow-blue-200 flex items-center justify-center">1</button>
                    <button class="w-9 h-9 rounded-xl border border-slate-200 bg-white font-bold text-slate-600 flex items-center justify-center hover:border-blue-500 hover:text-blue-600 transition-all">2</button>
                    <button class="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center hover:bg-white hover:shadow-sm hover:text-blue-600 transition-all"><i class="ph-bold ph-caret-right"></i></button>
                </div>
            </div>
        </div>

    </div>
</template>

<style scoped>
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
</style>