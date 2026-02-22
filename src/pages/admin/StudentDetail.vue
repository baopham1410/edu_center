<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import '@/assets/admin/studentdetail.css';

const router = useRouter();

const activeTab = ref('overview');

const studentInfo = ref({
    name: 'Nguyễn Văn An',
    id: 'HV2023-001',
    avatar: 'https://ui-avatars.com/api/?name=Nguyen+Van+An&background=EEF2FF&color=1d61f2&size=150',
    phone: '0909 123 456',
    email: 'an.nguyen@email.com',
    address: '123 Nguyễn Huệ, Q.1, TP.HCM',
    birthday: '20/10/2005 (18 tuổi)',
    joinDate: '15/08/2023',
    parentName: 'Nguyễn Văn Ba (Bố)',
    parentPhone: '0912 345 678'
});

const courses = ref([
    { id: 1, category: 'Tiếng Anh', name: 'IELTS Foundation - Lớp A01', teacher: 'Mr. Robert Smith', schedule: 'T2, T4, T6 (18:00 - 19:30)', progress: 65, tagClass: 'bg-blue-100 text-primary' },
    { id: 2, category: 'Kỹ năng mềm', name: 'Giao tiếp & Thuyết trình', teacher: 'Cô Lê Thị B', schedule: 'T7 (09:00 - 11:00)', progress: 30, tagClass: 'bg-purple-100 text-purple-700' },
    { id: 3, category: 'Toán học', name: 'Luyện thi Toán Cao cấp', teacher: 'Thầy Trần Văn C', schedule: 'CN (14:00 - 16:00)', progress: 10, tagClass: 'bg-orange-100 text-orange-700' }
]);

const timeline = ref([
    { id: 1, title: 'Điểm danh thành công', desc: 'Tham gia lớp IELTS Foundation - Buổi 12', time: 'Vừa xong', icon: 'ph-fill ph-check', dotClass: 'border-emerald-500 text-emerald-500' },
    { id: 2, title: 'Thanh toán học phí', desc: 'Đã hoàn thành thanh toán 14.000.000đ', time: 'Hôm qua', icon: 'ph-fill ph-currency-dollar', dotClass: 'border-blue-500 text-blue-500' },
    { id: 3, title: 'Báo vắng có phép', desc: 'Phụ huynh xin nghỉ buổi 11 do bé bị sốt', time: '12/10', icon: 'ph-fill ph-envelope-simple', dotClass: 'border-orange-500 text-orange-500' }
]);

const grades = ref([
    { id: 1, subject: 'Listening Mini Test', date: '15/10/2023', teacher: 'Mr. Robert', type: 'Progress Check', score: 9.0, comment: 'Nghe rất tốt, từ vựng chuyên ngành phong phú.' },
    { id: 2, subject: 'Speaking Mock Test 1', date: '01/10/2023', teacher: 'Ms. Hoa', type: 'Mid-term', score: 7.5, comment: 'Phát âm ổn nhưng còn ngập ngừng khi trả lời Part 2.' }
]);

const payments = ref([
    { id: 1, title: 'Học phí kỳ 1 - IELTS Foundation', amount: '14.000.000 đ', method: 'Chuyển khoản (Techcombank)', date: '15/08/2023' },
    { id: 2, title: 'Lệ phí thi Mock Test IELTS', amount: '500.000 đ', method: 'Tiền mặt', date: '10/10/2023' }
]);

const notes = ref([
    { id: 1, content: 'Bé có năng khiếu về ngoại ngữ nhưng còn hơi nhát khi đứng trước đám đông. Cần động viên bé thuyết trình nhiều hơn.', author: 'Admin Ngân', time: '18/10/2023 21:00' },
    { id: 2, content: 'Đã xác nhận đổi lịch học bù buổi số 11 vào sáng Chủ Nhật tuần này cùng giáo viên hỗ trợ.', author: 'Giáo vụ Mai', time: '13/10/2023 09:30' }
]);
</script>

<template>
    <div class="min-h-screen p-4 md:p-8 max-w-[1400px] mx-auto text-left animate-enter">
        
        <div class="mb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
                <nav class="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    <button @click.prevent="router.back()" class="flex items-center gap-1 hover:text-primary transition-all cursor-pointer bg-transparent border-none">
                        <i class="ph ph-arrow-left"></i> Danh sách học viên
                    </button>
                    <span>/</span>
                    <span class="text-slate-600 font-black">Hồ sơ chi tiết</span>
                </nav>
                <h1 class="text-3xl font-extrabold text-slate-900 tracking-tight">Hồ sơ học viên</h1>
            </div>
            <div class="flex gap-3">
                <button class="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 shadow-sm flex items-center gap-2 transition-all">
                    <i class="ph ph-printer text-lg"></i> In hồ sơ
                </button>
                <button class="px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 flex items-center gap-2 hover:bg-blue-700 transition-all">
                    <i class="ph ph-note-pencil text-lg"></i> Chỉnh sửa
                </button>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            <div class="lg:col-span-3 space-y-6">
                <div class="bg-white border border-slate-100 shadow-xl rounded-[32px] p-8 text-center relative overflow-hidden">
                    <div class="relative inline-block mb-4">
                        <img :src="studentInfo.avatar" class="w-32 h-32 rounded-full border-4 border-white shadow-xl mx-auto object-cover">
                        <div class="absolute bottom-2 right-4 w-6 h-6 bg-emerald-500 border-4 border-white rounded-full"></div>
                    </div>
                    <h2 class="text-2xl font-extrabold text-slate-800 tracking-tight">{{ studentInfo.name }}</h2>
                    <div class="mt-1 flex flex-col items-center gap-1">
                        <span class="text-[11px] font-bold text-primary bg-blue-50 px-3 py-0.5 rounded-full uppercase tracking-tighter">{{ studentInfo.id }}</span>
                        <p class="text-[11px] text-slate-400 font-bold mt-2 uppercase">Ngày nhập học: <span class="text-slate-600">{{ studentInfo.joinDate }}</span></p>
                    </div>

                    <div class="mt-8 space-y-5 text-left border-t border-slate-50 pt-8">
                        <div class="flex items-center gap-4 group">
                            <div class="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-primary transition-colors"><i class="ph-fill ph-phone-call text-xl"></i></div>
                            <div><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Số điện thoại</p><p class="text-sm font-bold text-slate-700 leading-none">{{ studentInfo.phone }}</p></div>
                        </div>
                        <div class="flex items-center gap-4 group">
                            <div class="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-primary transition-colors"><i class="ph-fill ph-envelope text-xl"></i></div>
                            <div><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Email</p><p class="text-sm font-bold text-slate-700 truncate w-32 leading-none">{{ studentInfo.email }}</p></div>
                        </div>
                        <div class="flex items-center gap-4 group cursor-help" :title="studentInfo.address">
                            <div class="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-primary transition-colors"><i class="ph-fill ph-map-pin text-xl"></i></div>
                            <div><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Địa chỉ</p><p class="text-sm font-bold text-slate-700 leading-tight">{{ studentInfo.address }}</p></div>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-3 mt-8">
                        <button class="py-3 bg-blue-50 text-primary rounded-2xl text-[11px] font-extrabold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-tighter"><i class="ph-fill ph-chat-circle-dots text-lg"></i> Nhắn tin</button>
                        <button class="py-3 bg-slate-50 text-slate-400 rounded-2xl text-[11px] font-extrabold hover:bg-slate-100 transition-all flex items-center justify-center gap-2 uppercase tracking-tighter"><i class="ph-bold ph-dots-three text-lg"></i> Khác</button>
                    </div>
                </div>

                <div class="bg-white border border-slate-100 rounded-[28px] p-6 border-l-[6px] border-l-blue-100 shadow-sm">
                    <h3 class="text-xs font-black text-slate-800 flex items-center gap-2 mb-5 uppercase tracking-widest">
                        <i class="ph-fill ph-users-three text-primary text-lg"></i> Thông tin phụ huynh
                    </h3>
                    <div class="space-y-5">
                        <div><p class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Họ và tên (Bố)</p><p class="text-sm font-bold text-slate-700">{{ studentInfo.parentName }}</p></div>
                        <div><p class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">Liên hệ khẩn cấp</p><p class="text-sm font-bold text-indigo-600">{{ studentInfo.parentPhone }}</p></div>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-9 space-y-6">
                
                <div class="bg-blue-50/50 p-1.5 rounded-[20px] inline-flex gap-1 border border-blue-100/50 shadow-sm">
                    <button @click="activeTab = 'overview'" :class="activeTab === 'overview' ? 'bg-white text-primary shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-primary'" class="px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-tighter transition-all">Tổng quan</button>
                    <button @click="activeTab = 'history'" :class="activeTab === 'history' ? 'bg-white text-primary shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-primary'" class="px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-tighter transition-all">Lịch sử học tập</button>
                    <button @click="activeTab = 'finance'" :class="activeTab === 'finance' ? 'bg-white text-primary shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-primary'" class="px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-tighter transition-all">Tài chính & Học phí</button>
                    <button @click="activeTab = 'notes'" :class="activeTab === 'notes' ? 'bg-white text-primary shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-primary'" class="px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-tighter transition-all">Ghi chú</button>
                </div>

                <div class="tab-content-container">
                    
                    <div v-if="activeTab === 'overview'" class="tab-content-enter space-y-8 animate-enter">
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div class="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between transition-transform hover:scale-[1.02]">
                                <div><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tỉ lệ chuyên cần</p><h4 class="text-3xl font-black text-slate-800 tracking-tighter">95%</h4><p class="text-[10px] text-emerald-500 font-bold mt-1 flex items-center gap-1"><i class="ph-bold ph-trend-up"></i> +2.5%</p></div>
                                <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl shadow-inner"><i class="ph ph-check-circle"></i></div>
                            </div>
                            <div class="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between transition-transform hover:scale-[1.02]">
                                <div><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Điểm trung bình</p><h4 class="text-3xl font-black text-slate-800 tracking-tighter">8.5</h4><p class="text-[10px] text-primary font-bold mt-1 tracking-tighter uppercase">Xếp loại: Giỏi</p></div>
                                <div class="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center text-3xl shadow-inner"><i class="ph-fill ph-graduation-cap"></i></div>
                            </div>
                            <div class="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between transition-transform hover:scale-[1.02]">
                                <div><p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tổng số buổi</p><h4 class="text-3xl font-black text-slate-800 tracking-tighter">42</h4><p class="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-tighter">84 giờ học</p></div>
                                <div class="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 text-3xl shadow-inner"><i class="ph-fill ph-timer"></i></div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div class="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
                                <div class="flex justify-between items-center mb-8">
                                    <h3 class="font-extrabold text-slate-800 uppercase text-[10px] tracking-widest">Khóa học đang theo học</h3>
                                    <button class="text-[10px] font-black text-primary hover:underline uppercase tracking-tighter">Xem tất cả</button>
                                </div>
                                <div class="space-y-8">
                                    <div v-for="course in courses" :key="course.id" class="group">
                                        <div class="flex justify-between items-end mb-2">
                                            <div>
                                                <span class="text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider" :class="course.tagClass">{{ course.category }}</span>
                                                <h4 class="text-sm font-black text-slate-800 mt-1 tracking-tight group-hover:text-primary transition-all">{{ course.name }}</h4>
                                                <p class="text-[10px] text-slate-500 mt-0.5 font-medium italic">Giáo viên: {{ course.teacher }}</p>
                                            </div>
                                            <span class="text-sm font-black text-primary">{{ course.progress }}%</span>
                                        </div>
                                        <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden shadow-inner"><div class="h-full bg-primary transition-all duration-1000 shadow-sm" :style="{ width: course.progress + '%' }"></div></div>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-white rounded-[32px] p-8 flex flex-col items-center border border-slate-100 shadow-sm">
                                <h3 class="font-extrabold text-slate-800 uppercase text-[10px] tracking-widest mb-8 w-full">Tiến độ thanh toán học phí</h3>
                                <div class="relative w-44 h-44 flex items-center justify-center mb-8 transition-transform hover:scale-105">
                                    <svg class="w-full h-full -rotate-90 shadow-sm rounded-full">
                                        <circle cx="88" cy="88" r="75" fill="none" stroke="#f1f5f9" stroke-width="14"></circle>
                                        <circle cx="88" cy="88" r="75" fill="none" stroke="#10b981" stroke-width="14" stroke-dasharray="471" stroke-dashoffset="141"></circle>
                                    </svg>
                                    <div class="absolute flex flex-col items-center">
                                        <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Đã đóng</span>
                                        <span class="text-4xl font-black text-slate-800 tracking-tighter">70%</span>
                                    </div>
                                </div>
                                <div class="w-full space-y-3 px-4">
                                    <div class="flex justify-between p-3.5 bg-emerald-50/50 border border-emerald-100 rounded-2xl"><span class="text-xs font-bold text-emerald-700">Đã thanh toán</span><span class="text-sm font-black text-slate-800 uppercase tracking-tighter">14.000.000 đ</span></div>
                                    <div class="flex justify-between p-3.5 bg-rose-50/50 border border-rose-100 rounded-2xl"><span class="text-xs font-bold text-rose-700">Còn nợ lại</span><span class="text-sm font-black text-rose-600 uppercase tracking-tighter">6.000.000 đ</span></div>
                                    <button class="w-full mt-4 py-4 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-200 active:scale-95 transition-all">Thanh toán ngay</button>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
                            <h3 class="font-extrabold text-slate-800 uppercase text-[10px] tracking-widest mb-8">Dòng thời gian hoạt động</h3>
                            <div class="relative ml-4 border-l-[3px] border-slate-100 space-y-10 pb-4">
                                <div v-for="act in timeline" :key="act.id" class="relative pl-10 group">
                                    <div :class="act.dotClass" class="absolute -left-[13px] top-0 w-6 h-6 bg-white border-4 rounded-full shadow-md flex items-center justify-center transition-all group-hover:scale-125"><i :class="act.icon" class="text-[10px]"></i></div>
                                    <div class="flex justify-between items-start">
                                        <div><h4 class="text-sm font-black text-slate-800 tracking-tight group-hover:text-primary transition-colors">{{ act.title }}</h4><p class="text-[11px] text-slate-500 mt-1 font-medium leading-relaxed">{{ act.desc }}</p></div>
                                        <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">{{ act.time }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'history'" class="tab-content-enter bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm animate-enter">
                        <h3 class="font-black text-slate-800 uppercase text-[10px] tracking-[0.2em] mb-8">Bảng điểm & Đánh giá chi tiết</h3>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left">
                                <thead><tr class="text-[10px] font-black text-slate-400 uppercase border-b border-slate-50 tracking-widest"><th class="pb-5 pl-2">Môn học</th><th class="pb-5">Ngày thi</th><th class="pb-5 text-center">Kết quả</th><th class="pb-5 text-right pr-2">Nhận xét của giáo viên</th></tr></thead>
                                <tbody class="divide-y divide-slate-50">
                                    <tr v-for="g in grades" :key="g.id" class="hover:bg-blue-50/20 transition-all group">
                                        <td class="py-5 pl-2"><h5 class="text-sm font-black text-slate-800 mb-1 tracking-tight group-hover:text-primary">{{ g.subject }}</h5><p class="text-[10px] text-slate-400 font-bold uppercase">Phụ trách: {{ g.teacher }}</p></td>
                                        <td class="py-5 text-xs font-bold text-slate-600">{{ g.date }}</td>
                                        <td class="py-5 text-center"><span :class="g.score >= 8 ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-orange-600 bg-orange-50 border-orange-100'" class="px-4 py-2 rounded-2xl text-lg font-black border shadow-sm">{{ g.score }}</span></td>
                                        <td class="py-5 text-right text-[11px] text-slate-500 font-medium italic pr-2 max-w-[250px] ml-auto leading-relaxed">{{ g.comment }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div v-if="activeTab === 'finance'" class="tab-content-enter bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm animate-enter">
                        <div class="flex justify-between items-center mb-8">
                            <h3 class="font-black text-slate-800 uppercase text-[10px] tracking-[0.2em]">Lịch sử giao dịch & Hóa đơn</h3>
                            <button class="bg-emerald-500 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-100 transition-all active:scale-95">Xuất báo cáo</button>
                        </div>
                        <div class="space-y-4">
                            <div v-for="p in payments" :key="p.id" class="p-6 bg-slate-50/30 border border-slate-100 rounded-[28px] flex justify-between items-center transition-all hover:bg-white hover:shadow-xl hover:border-emerald-200">
                                <div class="flex items-center gap-6">
                                    <div class="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-3xl shadow-inner border border-emerald-100"><i class="ph ph-receipt"></i></div>
                                    <div><h4 class="text-base font-black text-slate-800 tracking-tight">{{ p.title }}</h4><p class="text-[10px] text-slate-400 font-bold uppercase tracking-[0.1em] mt-1">{{ p.date }} • {{ p.method }}</p></div>
                                </div>
                                <div class="text-right">
                                    <p class="text-xl font-black text-emerald-600 tracking-tighter">+ {{ p.amount }}</p>
                                    <span class="text-[9px] font-black text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded uppercase border border-emerald-100">Thành công</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="activeTab === 'notes'" class="tab-content-enter bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm animate-enter">
                        <div class="flex justify-between items-center mb-8">
                            <h3 class="font-black text-slate-800 uppercase text-[10px] tracking-[0.2em]">Sổ tay ghi chú giáo vụ</h3>
                            <button class="bg-indigo-50 text-primary text-[10px] font-black uppercase rounded-[14px] px-4 py-2 border border-indigo-100 hover:bg-primary hover:text-white transition-all shadow-sm">+ Thêm lưu ý mới</button>
                        </div>
                        <div class="space-y-6 max-w-2xl mx-auto">
                            <div v-for="n in notes" :key="n.id" class="p-6 bg-slate-50/50 rounded-[30px] border-l-[6px] border-l-primary relative transition-all hover:bg-white hover:shadow-lg">
                                <p class="text-sm text-slate-700 font-medium leading-relaxed mb-6 italic">"{{ n.content }}"</p>
                                <div class="flex justify-between items-center border-t border-slate-200/50 pt-5">
                                    <div class="flex items-center gap-3"><img :src="'https://ui-avatars.com/api/?name=' + n.author" class="w-7 h-7 rounded-full shadow-md border border-white"><span class="text-[10px] font-black text-slate-800 uppercase tracking-widest">{{ n.author }}</span></div>
                                    <span class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter flex items-center gap-1.5"><i class="ph ph-clock text-lg"></i> {{ n.time }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>