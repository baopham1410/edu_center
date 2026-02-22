<script setup>
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router'; 

const isSending = ref(false);
const toast = reactive({ show: false, message: '' });

const router = useRouter(); 

const viewMode = ref('list');
const selectedStudent = ref(null);

const goToDetail = (student) => {
    router.push({ name: 'admin-student-detail', params: { id: student.id } });
};

const goBackToList = () => {
    viewMode.value = 'list';
    selectedStudent.value = null;
};

const students = ref([
    { id: 1, code: 'HV001', name: 'Nguyễn Văn An', avatar: 'https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random', className: 'IELTS Foundation', schedule: 'T2-T4-T6 (19:30)', progress: 75, absent: 1, tuitionStatus: 'paid', status: 'active' },
    { id: 2, code: 'HV002', name: 'Trần Thị Bích', avatar: 'https://ui-avatars.com/api/?name=Tran+Thi+B&background=random', className: 'Tiếng Anh Kids', schedule: 'T7-CN (09:00)', progress: 40, absent: 0, tuitionStatus: 'upcoming', status: 'active' },
    { id: 3, code: 'HV003', name: 'Lê Hoàng Nam', avatar: 'https://ui-avatars.com/api/?name=Le+Hoang+N&background=random', className: 'Giao tiếp', schedule: 'T3-T5 (18:00)', progress: 90, absent: 4, tuitionStatus: 'due', status: 'active' },
    { id: 4, code: 'HV004', name: 'Phạm Minh Tú', avatar: 'https://ui-avatars.com/api/?name=Pham+Minh+T&background=random', className: 'IELTS Foundation', schedule: 'T2-T4-T6 (19:30)', progress: 20, absent: 0, tuitionStatus: 'paid', status: 'reserve' },
    { id: 5, code: 'HV005', name: 'Đỗ Thị Hoa', avatar: 'https://ui-avatars.com/api/?name=Do+Thi+H&background=random', className: 'Tiếng Anh Kids', schedule: 'T7-CN (09:00)', progress: 60, absent: 2, tuitionStatus: 'paid', status: 'active' },
]);

const urgentAttendance = ref([
    { id: 1, name: 'Trần Văn Hùng', status: 'absent', avatar: 'https://ui-avatars.com/api/?name=Tran+Van+H&background=FCA5A5&color=fff', className: 'IELTS Foundation', time: 'Vắng không phép', parentName: 'Chị Lan', phone: '0905...' },
    { id: 2, name: 'Lê Thị Mai', status: 'late', avatar: 'https://ui-avatars.com/api/?name=Le+Thi+M&background=FCD34D&color=fff', className: 'Tiếng Anh Kids', time: 'Trễ 15 phút', parentName: 'Anh Tuấn', phone: '0912...' },
]);

const urgentDebts = ref([
    { id: 1, name: 'Phạm Minh Tú', amount: '3.500.000đ', parentPhone: '0905.123.456', className: 'IELTS Pro' },
    { id: 2, name: 'Đỗ Hoàng Anh', amount: '1.200.000đ', parentPhone: '0914.555.789', className: 'Kids Star' },
]);

const leaveRequests = ref([
    { id: 101, name: 'Nguyễn Tiến Đạt', avatar: 'https://ui-avatars.com/api/?name=N+T+D&background=bfdbfe&color=1e3a8a', className: 'Giao Tiếp Căn Bản', teacher: 'Thầy Mark', session: 'Buổi 12 / 24', reason: 'Sốt siêu vi, mệt không nói được', parentName: 'Chị Lan', phone: '0905.888.xxx' },
    { id: 102, name: 'Hoàng Cẩm Tú', avatar: 'https://ui-avatars.com/api/?name=H+C+T&background=fbcfe8&color=831843', className: 'TOEIC Cấp Tốc', teacher: 'Cô Mai Hằng', session: 'Buổi 05 / 15', reason: 'Kẹt lịch thi thử trên trường', parentName: 'Chú Tuấn', phone: '0912.456.xxx' }
]);

const chatModal = reactive({ show: false, type: '', targetName: '', targetAvatar: '', message: '', data: null });
const leaveModal = reactive({ show: false, data: null, message: '' });

const openChat = (type, data) => {
    chatModal.type = type;
    chatModal.data = data;
    chatModal.show = true;
    
    if (type === 'student') {
        chatModal.targetName = data.name;
        chatModal.targetAvatar = data.avatar;
        chatModal.message = data.status === 'late' 
            ? `Chào ${data.name}, lớp ${data.className} đã bắt đầu 15p rồi. Em mau chóng vào lớp nhé! ⏰` 
            : `Chào ${data.name}, em vắng lớp ${data.className} không phép. Phản hồi lý do ngay không trung tâm báo PH nhé! ⚠️`;
    } 
    else if (type === 'parent') {
        chatModal.targetName = `PH ${data.name}`;
        chatModal.targetAvatar = 'https://ui-avatars.com/api/?name=Phu+Huynh&background=cbd5e1&color=fff';
        chatModal.message = `Kính chào Phụ huynh em ${data.name}, Trung tâm thông báo bé vắng mặt tại lớp ${data.className} (${data.time}). Nhờ gia đình kiểm tra giúp ạ.`;
    }
    else if (type === 'debt') {
        chatModal.targetName = `PH ${data.name}`;
        chatModal.targetAvatar = 'https://ui-avatars.com/api/?name=Money&background=fca5a5&color=fff';
        chatModal.message = `Kính chào Phụ huynh em ${data.name},\n\nTrung tâm EduManager thông báo học phí lớp ${data.className} của bé đã đến hạn (Số tiền: ${data.amount}). Nhờ gia đình sớm hoàn thiện giúp trung tâm. Xin cảm ơn ạ! 💸`;
    }
};

const openLeaveModal = (req) => {
    leaveModal.data = req;
    leaveModal.message = `Kính chào ${req.parentName},\n\nTrung tâm nhận được tin xin nghỉ cho bé ${req.name} lớp ${req.className} (Buổi: ${req.session} - GV: ${req.teacher}) vì lý do: "${req.reason}". Phụ huynh xác nhận để trung tâm xếp lịch học bù nhé!`;
    leaveModal.show = true;
};

const sendChatMessage = () => {
    isSending.value = true;
    setTimeout(() => {
        isSending.value = false;
        chatModal.show = false;
        showToast(`Đã gửi tin nhắn đến ${chatModal.targetName}!`);
        if (chatModal.type === 'parent') urgentAttendance.value = urgentAttendance.value.filter(s => s.id !== chatModal.data.id);
    }, 800);
};

const confirmLeaveRequest = () => {
    isSending.value = true;
    setTimeout(() => {
        isSending.value = false;
        leaveModal.show = false;
        leaveRequests.value = leaveRequests.value.filter(r => r.id !== leaveModal.data.id);
        showToast(`Đã gửi Zalo xác nhận đến PH em ${leaveModal.data.name}!`);
    }, 800);
};

const showToast = (msg) => { toast.message = msg; toast.show = true; setTimeout(() => toast.show = false, 3000); };
const addTag = (tag) => { chatModal.message += ` ${tag}`; };
const getInitials = (name) => name.split(' ').pop()[0];
</script>

<template>
    <div class="space-y-8 animate-enter">
        <div v-if="viewMode === 'list'" class="space-y-8">
            
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div class="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl"><i class="ph-fill ph-users-three"></i></div>
                    <div><p class="text-xs font-bold text-slate-400 uppercase">Tổng số</p><h3 class="text-2xl font-extrabold">1,240</h3></div>
                </div>
                <div class="bg-orange-50 p-5 rounded-2xl border border-orange-100 shadow-sm flex items-center gap-4 ring-1 ring-orange-200">
                    <div class="w-12 h-12 rounded-xl bg-white text-orange-600 flex items-center justify-center text-2xl shadow-sm"><i class="ph-fill ph-warning-circle"></i></div>
                    <div><p class="text-xs font-bold text-orange-700 uppercase">Vắng/Trễ hôm nay</p><h3 class="text-2xl font-extrabold">2 em</h3></div>
                </div>
                <div class="bg-blue-50 p-5 rounded-2xl border border-blue-100 shadow-sm flex items-center gap-4 ring-1 ring-blue-200">
                    <div class="w-12 h-12 rounded-xl bg-white text-blue-600 flex items-center justify-center text-2xl shadow-sm"><i class="ph-fill ph-envelope-open"></i></div>
                    <div><p class="text-xs font-bold text-blue-700 uppercase">Đơn xin nghỉ</p><h3 class="text-2xl font-extrabold">{{ leaveRequests.length }} đơn</h3></div>
                </div>
                <div class="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div class="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center text-2xl"><i class="ph-fill ph-money"></i></div>
                    <div><p class="text-xs font-bold text-slate-400 uppercase">Nợ học phí</p><h3 class="text-2xl font-extrabold">15 em</h3></div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <div class="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-orange-500/5 flex flex-col h-[420px]">
                    <div class="px-5 py-4 border-b border-orange-50 bg-orange-50/50 flex justify-between items-center">
                        <h3 class="font-bold text-slate-800 text-sm flex items-center gap-2 uppercase tracking-tighter"><i class="ph-fill ph-clock-warning text-orange-500"></i> Vắng/Trễ hôm nay</h3>
                        <span class="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">Live</span>
                    </div>
                    <div class="flex-1 overflow-y-auto p-3 space-y-2 custom-scroll">
                        <div v-for="st in urgentAttendance" :key="st.id" class="p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                            <div class="flex items-center gap-3 mb-3">
                                <div class="relative shrink-0"><img :src="st.avatar" class="w-10 h-10 rounded-full border shadow-sm"><div class="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm"><i :class="st.status === 'late' ? 'ph-fill ph-clock text-yellow-500' : 'ph-fill ph-x-circle text-red-500'" class="text-[10px]"></i></div></div>
                                <div><h4 class="font-bold text-sm">{{ st.name }}</h4><p class="text-xs text-slate-500 font-bold uppercase">{{ st.time }}</p></div>
                            </div>
                            <div class="flex gap-2">
                                <button @click="openChat('student', st)" class="flex-1 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-lg hover:bg-indigo-600 hover:text-white transition-all uppercase">Nhắc HV</button>
                                <button @click="openChat('parent', st)" class="flex-1 py-1.5 bg-orange-50 text-orange-600 text-[10px] font-black rounded-lg hover:bg-orange-600 hover:text-white transition-all uppercase">Báo PH</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-blue-500/5 flex flex-col h-[420px] ring-1 ring-blue-100">
                    <div class="px-5 py-4 border-b border-blue-100 bg-blue-50 flex justify-between items-center"><h3 class="font-bold text-blue-900 text-sm flex items-center gap-2 uppercase tracking-tighter"><i class="ph-fill ph-envelope-open text-blue-500"></i> Xin nghỉ phép</h3></div>
                    <div class="flex-1 overflow-y-auto p-3 space-y-2 custom-scroll">
                        <div v-for="req in leaveRequests" :key="req.id" class="p-3 rounded-xl border border-blue-100 bg-white hover:shadow-md transition-all">
                            <h4 class="font-bold text-sm text-slate-800">{{ req.name }}</h4>
                            <div class="bg-slate-50 p-2 rounded-lg my-2 border border-slate-100"><p class="text-[11px] text-slate-600 italic">"{{ req.reason }}"</p></div>
                            <button @click="openLeaveModal(req)" class="w-full py-2 bg-blue-600 text-white text-[10px] font-black rounded-lg hover:bg-blue-700 shadow-sm flex items-center justify-center gap-2 transition-all uppercase"><i class="ph-bold ph-shield-check text-lg"></i> Xác minh & Gửi PH</button>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-rose-500/5 flex flex-col h-[420px]">
                    <div class="px-5 py-4 border-b border-rose-100 bg-rose-50/50 flex justify-between items-center"><h3 class="font-bold text-slate-800 text-sm flex items-center gap-2 uppercase tracking-tighter"><i class="ph-fill ph-receipt text-rose-500"></i> Nợ phí tới hạn</h3></div>
                    <div class="flex-1 overflow-y-auto p-3 space-y-2 custom-scroll">
                        <div v-for="debt in urgentDebts" :key="debt.id" class="p-4 rounded-xl border border-rose-100 bg-rose-50/20 hover:bg-rose-50 transition-all group">
                            <div class="flex justify-between items-start mb-3">
                                <div class="flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-full bg-white text-rose-600 flex items-center justify-center font-bold text-xs uppercase shadow-sm border border-rose-100">{{ getInitials(debt.name) }}</div>
                                    <div><h4 class="font-bold text-sm text-slate-800">{{ debt.name }}</h4><p class="text-xs text-rose-600 font-extrabold">{{ debt.amount }}</p></div>
                                </div>
                            </div>
                            <div class="flex gap-2">
                                <a :href="'tel:' + debt.parentPhone" class="flex-1 py-1.5 bg-white border border-rose-200 text-rose-600 text-[10px] font-black rounded-lg flex items-center justify-center gap-1 hover:bg-rose-600 hover:text-white transition-all shadow-sm uppercase"><i class="ph-fill ph-phone"></i> Gọi báo PH</a>
                                <button @click="openChat('debt', debt)" class="flex-1 py-1.5 bg-rose-100 text-rose-700 text-[10px] font-black rounded-lg flex items-center justify-center gap-1 hover:bg-rose-600 hover:text-white transition-all border border-rose-200 shadow-sm uppercase"><i class="ph-bold ph-chat-text"></i> Nhắn tin</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden animate-enter">
                <div class="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                    <h3 class="font-black text-slate-800 uppercase text-xs tracking-widest">Danh sách học viên</h3>
                    <div class="relative"><i class="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i><input type="text" placeholder="Tìm tên, mã HV, SĐT..." class="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-2xl text-xs w-72 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"></div>
                </div>
                
                <table class="w-full text-left border-collapse">
                    <thead class="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                        <tr><th class="px-8 py-5">Học viên</th><th class="px-6 py-5">Lớp & Lịch học</th><th class="px-6 py-5">Tiến độ</th><th class="px-6 py-5 text-center">Học phí</th><th class="px-6 py-5 text-center">Trạng thái</th><th class="px-6 py-5 text-right">Hành động</th></tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 text-sm">
                        <tr v-for="st in students" :key="st.id" class="hover:bg-indigo-50/20 transition-colors group">
                            <td @click="goToDetail(st)" class="px-8 py-5 flex items-center gap-3 cursor-pointer">
                                <img :src="st.avatar" class="w-10 h-10 rounded-full border shadow-sm shrink-0">
                                <div><p class="font-black text-slate-700 leading-tight group-hover:text-primary transition-colors">{{ st.name }}</p><p class="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">ID: {{ st.code }}</p></div>
                            </td>
                            <td class="px-6 py-5">
                                <p class="font-black text-slate-700 text-xs">{{ st.className }}</p>
                                <p class="text-[10px] text-slate-400 mt-1 font-bold">{{ st.schedule }}</p>
                            </td>
                            <td class="px-6 py-5 w-1/4">
                                <div class="flex justify-between text-[9px] mb-1.5 font-black uppercase tracking-widest text-slate-400"><span>Hoàn thành</span><span>{{ st.progress }}%</span></div>
                                <div class="h-1.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-primary" :style="{width: st.progress + '%'}"></div></div>
                            </td>
                            <td class="px-6 py-5 text-center">
                                <span v-if="st.tuitionStatus === 'paid'" class="px-2 py-1 rounded-full text-[9px] font-black bg-emerald-50 text-emerald-600 border border-emerald-100 uppercase tracking-tighter">Đã đóng</span>
                                <span v-else class="px-2 py-1 rounded-full text-[9px] font-black bg-rose-50 text-rose-600 border border-rose-100 uppercase tracking-tighter">Nợ phí</span>
                            </td>
                            <td class="px-6 py-5 text-center">
                                <span class="flex items-center justify-center gap-1.5 font-black text-[10px] uppercase" :class="st.status === 'active' ? 'text-emerald-600' : 'text-slate-400'"><span class="w-1.5 h-1.5 rounded-full" :class="st.status === 'active' ? 'bg-emerald-500' : 'bg-slate-300'"></span>{{ st.status === 'active' ? 'Đang học' : 'Bảo lưu' }}</span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div class="flex justify-end gap-1">
                                    <button @click="goToDetail(st)" class="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100 hover:bg-indigo-600 hover:text-white transition-all"><i class="ph-bold ph-eye"></i></button>
                                    <button class="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100 hover:bg-emerald-600 hover:text-white transition-all"><i class="ph-bold ph-phone"></i></button>
                                    <button class="p-1.5 bg-rose-50 text-rose-600 rounded-lg border border-rose-100 hover:bg-rose-600 hover:text-white transition-all"><i class="ph-bold ph-trash"></i></button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <transition name="chat">
            <div v-if="chatModal.show" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <div @click="chatModal.show = false" class="absolute inset-0 backdrop-blur-sm transition-opacity"></div>
                <div class="bg-white w-full max-w-lg rounded-[40px] shadow-2xl relative z-10 flex flex-col overflow-hidden">
                    <div class="px-8 py-5 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                        <div class="flex items-center gap-3">
                            <img :src="chatModal.targetAvatar" class="w-12 h-12 rounded-full border shadow-sm">
                            <div><h3 class="font-black text-slate-800 text-sm">Gửi đến: {{ chatModal.targetName }}</h3><p class="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Hệ thống Zalo OA tự động</p></div>
                        </div>
                        <button @click="chatModal.show = false" class="text-slate-400 hover:text-red-500 transition-colors"><i class="ph-bold ph-x text-xl"></i></button>
                    </div>
                    <div class="p-8 flex-1 bg-white">
                        <div class="bg-blue-50 border border-blue-100 p-4 rounded-[24px] mb-6 flex gap-3 animate-enter"><i class="ph-fill ph-info text-primary text-xl"></i><p class="text-xs text-blue-800 font-bold leading-relaxed">Nội dung đã được EduCenter gợi ý dựa trên trạng thái học viên. Bạn có thể sửa lại trước khi nhấn gửi nhé.</p></div>
                        <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Soạn thảo lời nhắn</label>
                        <textarea v-model="chatModal.message" rows="5" class="w-full p-6 rounded-[32px] border-2 border-slate-100 focus:border-primary outline-none text-xs font-bold leading-relaxed shadow-inner transition-all"></textarea>
                    </div>
                    <div class="px-8 py-6 bg-slate-50/50 border-t border-slate-50 flex justify-end">
                        <button @click="sendChatMessage" :disabled="isSending" class="px-10 py-3.5 bg-primary text-white rounded-[24px] text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-200 active:scale-95 transition-all"><i v-if="isSending" class="ph-bold ph-spinner animate-spin mr-2"></i> Xác nhận gửi tin</button>
                    </div>
                </div>
            </div>
        </transition>

        <transition name="modal">
            <div v-if="leaveModal.show" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <div @click="leaveModal.show = false" class="absolute inset-0 backdrop-blur-sm transition-opacity"></div>
                <div class="bg-white w-full max-w-md rounded-[32px] shadow-2xl relative z-10 overflow-hidden flex flex-col">
                    <div class="px-6 py-4 border-b bg-blue-50/50 flex justify-between items-center"><h3 class="font-bold text-slate-800 text-sm flex items-center gap-2"><i class="ph-fill ph-shield-check text-blue-500 text-xl"></i> Xác minh xin nghỉ</h3><button @click="leaveModal.show = false" class="text-slate-400"><i class="ph-bold ph-x"></i></button></div>
                    <div class="p-6 space-y-4">
                        <div class="bg-slate-50 p-4 rounded-2xl space-y-2 border border-slate-200/60 text-[11px] font-medium">
                            <div class="flex justify-between"><span>Học viên:</span><b class="text-slate-800 uppercase tracking-tighter">{{ leaveModal.data?.name }}</b></div>
                            <div class="flex justify-between"><span>Lớp học:</span><b class="text-indigo-700 font-extrabold tracking-tighter">{{ leaveModal.data?.className }}</b></div>
                            <div class="mt-1 p-2 bg-orange-50 text-orange-800 rounded-xl border border-orange-100 italic text-center">"{{ leaveModal.data?.reason }}"</div>
                        </div>
                        <textarea v-model="leaveModal.message" rows="4" class="w-full p-4 rounded-2xl border-2 border-blue-100 text-xs font-bold leading-relaxed outline-none focus:ring-4 focus:ring-blue-50 transition-all"></textarea>
                    </div>
                    <div class="px-6 py-4 bg-slate-50 border-t flex justify-end gap-3"><button @click="leaveModal.show = false" class="px-5 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">Hủy</button><button @click="confirmLeaveRequest" class="px-6 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black shadow-lg shadow-blue-100 uppercase tracking-widest active:scale-95">Gửi Zalo cho PH</button></div>
                </div>
            </div>
        </transition>

        <transition name="fade">
            <div v-if="toast.show" class="fixed top-8 left-1/2 -translate-x-1/2 z-[200] bg-slate-900 text-white px-8 py-3.5 rounded-full shadow-2xl flex items-center gap-3"><i class="ph-fill ph-check-circle text-emerald-400 text-xl"></i><span class="text-sm font-black uppercase tracking-tighter">{{ toast.message }}</span></div>
        </transition>

    </div>
</template>

<style scoped>
.custom-scroll::-webkit-scrollbar { width: 4px; }
.custom-scroll::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
.animate-enter { animation: slideIn 0.5s ease-out forwards; }
@keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
.chat-enter-active { transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.chat-enter-from { opacity: 0; transform: translateY(30px) scale(0.9); }
.fade-enter-active, .fade-leave-active { transition: all 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translate(-50%, -20px); }
</style>