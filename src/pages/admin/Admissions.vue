<script setup>
import { ref, computed } from 'vue'

// --- State cơ bản ---
const searchQuery = ref('')
const filterSource = ref('')
const showFilter = ref(false)
const showAddModal = ref(false)

// --- State cho Drawer Chi tiết (MỚI) ---
const showDetailDrawer = ref(false)
const selectedLead = ref(null)
const activeTab = ref('timeline') // timeline | info
const newNote = ref('') // Nội dung ghi chú mới

// --- Form thêm mới ---
const form = ref({
  name: '',
  phone: '',
  source: 'Facebook Ads',
  course: 'IELTS Intensive'
})

// --- Data Mock (Đã thêm thông tin chi tiết giả lập cho từng Lead) ---
const leads = ref([
  { 
    id: 1, status: 'new', name: 'Nguyễn Mai Anh', phone: '0905.111.222', email: 'maianh@gmail.com', source: 'Facebook Ads', course: 'IELTS Foundation', time: '5p trước', score: 85, avatarColor: 'bg-indigo-500',
    history: [
        { type: 'system', content: 'Lead được tạo từ Facebook Ads', time: '10:00 AM - 19/02' }
    ]
  },
  { 
    id: 2, status: 'new', name: 'Trần Huy', phone: '0912.333.444', email: 'huytran@yahoo.com', source: 'Website', course: 'Tiếng Anh trẻ em', time: '1h trước', score: 45, avatarColor: 'bg-orange-500',
    history: [
        { type: 'system', content: 'Khách điền form trên Website', time: '08:30 AM - 19/02' }
    ]
  },
  { 
    id: 3, status: 'contacted', name: 'Lê Quốc Bảo', phone: '0988.555.666', email: 'baole@gmail.com', source: 'Hotline', course: 'Giao tiếp VIP', time: 'Vừa gọi', score: 95, isHot: true, avatarColor: 'bg-purple-500',
    history: [
        { type: 'call', content: 'Đã gọi tư vấn. Khách quan tâm lớp tối 3-5-7.', time: '14:20 PM - 18/02', user: 'Sale Admin' },
        { type: 'note', content: 'Khách hơi băn khoăn về học phí, cần xin voucher.', time: '14:25 PM - 18/02', user: 'Sale Admin' },
        { type: 'system', content: 'Chuyển trạng thái: Mới -> Đang tư vấn', time: '14:25 PM - 18/02' }
    ]
  },
  { id: 4, status: 'trial', name: 'Hoàng Thùy', phone: '0933.777.888', email: 'thuyhoang@gmail.com', source: 'Fanpage', course: 'TOEIC 4KN', time: 'Hôm qua', score: 70, avatarColor: 'bg-pink-500', history: [] },
  { id: 5, status: 'won', name: 'Vũ Minh Khôi', phone: '0909.999.000', email: 'khoivu@gmail.com', source: 'Referral', course: 'IELTS 6.5', price: '5.000.000đ', isHot: true, avatarColor: 'bg-emerald-500', history: [] }
])

const columns = [
  { id: 'new', title: 'Mới tiếp nhận', dotColor: 'bg-blue-500' },
  { id: 'contacted', title: 'Đang tư vấn', dotColor: 'bg-yellow-500' },
  { id: 'trial', title: 'Hẹn Test / Học thử', dotColor: 'bg-purple-500' },
  { id: 'won', title: 'Đã đăng ký', dotColor: 'bg-emerald-500' }
]

// --- Computed & Methods ---
const filteredLeads = (colId) => {
  return leads.value.filter(lead => {
    const matchStatus = lead.status === colId
    const matchSearch = lead.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                        lead.phone.includes(searchQuery.value)
    const matchFilter = filterSource.value === '' || lead.source === filterSource.value
    return matchStatus && matchSearch && matchFilter
  })
}

const addNewLead = () => {
  if (!form.value.name || !form.value.phone) {
    alert('Vui lòng nhập tên và SĐT!')
    return
  }
  const newLead = {
    id: Date.now(), status: 'new', name: form.value.name, phone: form.value.phone, email: '', source: form.value.source, course: form.value.course,
    time: 'Vừa xong', score: 60, avatarColor: 'bg-indigo-600', isHot: false,
    history: [{ type: 'system', content: 'Tạo thủ công bởi Admin', time: 'Vừa xong' }]
  }
  leads.value.unshift(newLead) 
  showAddModal.value = false 
  form.value = { name: '', phone: '', source: 'Facebook Ads', course: 'IELTS Intensive' }
}

const openLeadDetail = (lead) => {
    selectedLead.value = lead
    showDetailDrawer.value = true
    newNote.value = '' // Reset note input
}

const addNote = () => {
    if(!newNote.value.trim()) return
    selectedLead.value.history.unshift({
        type: 'note',
        content: newNote.value,
        time: 'Vừa xong',
        user: 'Bạn'
    })
    newNote.value = ''
}

const getInitials = (name) => {
  const parts = name.split(' ')
  return parts.length > 1 ? parts[parts.length - 1][0].toUpperCase() : name[0].toUpperCase()
}

const getSourceStyle = (source) => {
  if (source === 'Facebook Ads') return 'bg-blue-50 text-blue-600 border-blue-100'
  if (source === 'Website') return 'bg-orange-50 text-orange-600 border-orange-100'
  if (source === 'Referral') return 'bg-emerald-50 text-emerald-600 border-emerald-100'
  return 'bg-purple-50 text-purple-600 border-purple-100'
}

const getScoreColor = (score) => {
  if (score >= 80) return { text: 'text-emerald-600', bar: 'bg-emerald-500', label: 'Cao (Hot)' }
  if (score >= 50) return { text: 'text-blue-600', bar: 'bg-blue-500', label: 'Tiềm năng' }
  return { text: 'text-slate-400', bar: 'bg-slate-300', label: 'Thấp' }
}
</script>

<template>
  <div class="h-full flex flex-col relative font-sans">
    
    <div class="flex justify-between items-center mb-6 shrink-0">
       <div class="flex items-center gap-4">
           <div class="relative group">
               <i class="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors"></i>
               <input v-model="searchQuery" type="text" placeholder="Tìm tên, SĐT..." class="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm w-72 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm">
           </div>
           <div class="relative">
               <button @click="showFilter = !showFilter" class="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
                   <i class="ph ph-funnel"></i> Lọc <span v-if="filterSource" class="w-2 h-2 rounded-full bg-indigo-600 ml-1"></span>
               </button>
               <div v-if="showFilter" class="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-20 animate-enter">
                   <p class="text-[10px] font-bold text-slate-400 uppercase px-2 py-1">Nguồn khách</p>
                   <button @click="filterSource = ''; showFilter = false" class="w-full text-left px-2 py-1.5 text-sm rounded-lg hover:bg-slate-50" :class="{'text-indigo-600 font-bold': filterSource === ''}">Tất cả</button>
                   <button @click="filterSource = 'Facebook Ads'; showFilter = false" class="w-full text-left px-2 py-1.5 text-sm rounded-lg hover:bg-slate-50" :class="{'text-indigo-600 font-bold': filterSource === 'Facebook Ads'}">Facebook Ads</button>
                   <button @click="filterSource = 'Website'; showFilter = false" class="w-full text-left px-2 py-1.5 text-sm rounded-lg hover:bg-slate-50" :class="{'text-indigo-600 font-bold': filterSource === 'Website'}">Website</button>
               </div>
           </div>
       </div>
       <button @click="showAddModal = true" class="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all active:scale-95">
           <i class="ph-bold ph-plus"></i> Thêm Lead mới
       </button>
    </div>

    <div class="flex-1 overflow-x-auto overflow-y-hidden pb-2">
        <div class="flex gap-6 h-full min-w-[1200px]">
            <div v-for="col in columns" :key="col.id" class="flex-1 flex flex-col min-w-[300px] max-w-[350px]">
                <div class="flex justify-between items-center mb-4 px-1">
                    <div class="flex items-center gap-2">
                        <span class="w-2.5 h-2.5 rounded-full" :class="col.dotColor"></span>
                        <h3 class="font-bold text-slate-700 text-sm uppercase tracking-wide">{{ col.title }}</h3>
                        <span class="bg-white border border-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{{ filteredLeads(col.id).length }}</span>
                    </div>
                </div>

                <div class="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar pb-10">
                    <div v-if="filteredLeads(col.id).length === 0" class="h-24 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-400 text-xs italic">
                        Chưa có dữ liệu
                    </div>

                    <div v-for="lead in filteredLeads(col.id)" :key="lead.id" 
                         @click="openLeadDetail(lead)"
                         class="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group relative overflow-hidden active:scale-95"
                         :class="{'ring-2 ring-yellow-400 ring-offset-1': lead.isHot}">
                        
                        <div v-if="lead.isHot" class="absolute top-0 right-0 bg-yellow-400 text-white text-[9px] font-bold px-2 py-0.5 rounded-bl-lg z-10 flex items-center gap-1"><i class="ph-fill ph-fire"></i> HOT</div>

                        <div class="flex justify-between items-start mb-3">
                            <span class="text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider border" :class="getSourceStyle(lead.source)">{{ lead.source }}</span>
                            <span class="text-[10px] text-slate-400 font-semibold">{{ lead.time }}</span>
                        </div>

                        <div class="flex items-center gap-3 mb-3">
                            <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-sm" :class="lead.avatarColor">{{ getInitials(lead.name) }}</div>
                            <div>
                                <h4 class="font-bold text-slate-800 text-sm leading-tight group-hover:text-indigo-600 transition-colors">{{ lead.name }}</h4>
                                <p class="text-xs text-slate-500 mt-0.5 font-medium">{{ lead.phone }}</p>
                            </div>
                        </div>

                        <div class="bg-slate-50 p-2.5 rounded-lg mb-3 border border-slate-100">
                             <p class="text-xs text-slate-600 font-medium flex items-center gap-1.5"><i class="ph-fill ph-book-bookmark text-indigo-400"></i> {{ lead.course }}</p>
                        </div>

                        <div v-if="col.id !== 'won'" class="border-t border-slate-50 pt-3 mt-1">
                             <div class="flex justify-between text-[10px] font-bold text-slate-400 mb-1.5">
                                <span>AI Score</span>
                                <span :class="getScoreColor(lead.score).text">{{ getScoreColor(lead.score).label }}</span>
                            </div>
                            <div class="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div class="h-full rounded-full transition-all duration-500" :class="getScoreColor(lead.score).bar" :style="{ width: lead.score + '%' }"></div>
                            </div>
                        </div>
                        <div v-else class="border-t border-slate-50 pt-3 mt-1 text-center">
                            <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">Doanh thu: {{ lead.price }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <Teleport to="body">
        <transition name="overlay">
            <div v-if="showDetailDrawer" @click="showDetailDrawer = false" class="fixed inset-0 bg-slate-900/30 backdrop-blur-[2px] z-[9998]"></div>
        </transition>

        <transition name="drawer">
            <div v-if="showDetailDrawer" class="fixed top-0 right-0 h-full w-[90%] md:w-[600px] bg-white shadow-2xl z-[9999] flex flex-col font-sans border-l border-slate-100">
                
                <div class="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                    <div class="flex items-center gap-4">
                        <button @click="showDetailDrawer = false" class="text-slate-400 hover:text-slate-700 transition-colors"><i class="ph-bold ph-x text-2xl"></i></button>
                        <div>
                            <h2 class="text-xl font-extrabold text-slate-900 leading-tight">{{ selectedLead?.name }}</h2>
                            <div class="flex items-center gap-2 mt-1">
                                <span class="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-100">{{ selectedLead?.status.toUpperCase() }}</span>
                                <span class="text-xs text-slate-500 font-medium">{{ selectedLead?.phone }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex gap-2">
                         <button class="w-9 h-9 rounded-full bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-100 transition-colors" title="Gọi điện"><i class="ph-fill ph-phone-call text-lg"></i></button>
                         <button class="w-9 h-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors" title="Zalo"><i class="ph-fill ph-chat-circle-dots text-lg"></i></button>
                         <button class="w-9 h-9 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center hover:bg-slate-100 transition-colors" title="Menu"><i class="ph-bold ph-dots-three-vertical text-lg"></i></button>
                    </div>
                </div>

                <div class="px-6 border-b border-slate-100 flex gap-6 shrink-0">
                    <button @click="activeTab = 'timeline'" :class="activeTab === 'timeline' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent'" class="py-3 text-xs font-extrabold uppercase tracking-widest border-b-2 transition-all">Lịch sử chăm sóc</button>
                    <button @click="activeTab = 'info'" :class="activeTab === 'info' ? 'text-indigo-600 border-indigo-600' : 'text-slate-500 border-transparent'" class="py-3 text-xs font-extrabold uppercase tracking-widest border-b-2 transition-all">Thông tin chi tiết</button>
                </div>

                <div class="flex-1 overflow-y-auto bg-slate-50 p-6 custom-scrollbar relative">
                    
                    <div v-if="activeTab === 'timeline'" class="space-y-6">
                        <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                            <textarea v-model="newNote" rows="2" placeholder="Nhập ghi chú tư vấn..." class="w-full text-sm outline-none resize-none placeholder:text-slate-400 text-slate-700"></textarea>
                            <div class="flex justify-between items-center mt-2 pt-2 border-t border-slate-100">
                                <div class="flex gap-2 text-slate-400">
                                    <button class="hover:text-indigo-600"><i class="ph-bold ph-paperclip"></i></button>
                                    <button class="hover:text-indigo-600"><i class="ph-bold ph-image"></i></button>
                                </div>
                                <button @click="addNote" class="bg-indigo-600 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors">Gửi ghi chú</button>
                            </div>
                        </div>

                        <div class="relative pl-4 border-l-2 border-slate-200 space-y-8">
                            <div v-for="(log, idx) in selectedLead?.history" :key="idx" class="relative group">
                                <div class="absolute -left-[21px] top-0 w-3 h-3 bg-white border-2 border-slate-300 rounded-full group-hover:border-indigo-500 transition-colors"></div>
                                
                                <div class="bg-white p-4 rounded-xl border border-slate-100 shadow-sm ml-4">
                                    <div class="flex justify-between items-start mb-2">
                                        <div class="flex items-center gap-2">
                                            <span v-if="log.type === 'call'" class="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><i class="ph-fill ph-phone text-xs"></i></span>
                                            <span v-else-if="log.type === 'note'" class="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><i class="ph-fill ph-note-pencil text-xs"></i></span>
                                            <span v-else class="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center"><i class="ph-fill ph-gear text-xs"></i></span>
                                            
                                            <span class="text-xs font-bold text-slate-800">{{ log.user || 'Hệ thống' }}</span>
                                        </div>
                                        <span class="text-[10px] text-slate-400 font-medium">{{ log.time }}</span>
                                    </div>
                                    <p class="text-sm text-slate-600">{{ log.content }}</p>
                                </div>
                            </div>
                        </div>
                        
                        <div v-if="!selectedLead?.history?.length" class="text-center py-10 text-slate-400 text-sm">
                            Chưa có lịch sử chăm sóc nào.
                        </div>
                    </div>

                    <div v-if="activeTab === 'info'" class="space-y-4">
                        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <h3 class="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Thông tin liên hệ</h3>
                            <div class="grid gap-4">
                                <div><label class="text-xs text-slate-500 block mb-1">Email</label><input type="text" :value="selectedLead?.email || 'Chưa cập nhật'" class="w-full text-sm font-medium text-slate-800 border-b border-slate-100 py-1 outline-none focus:border-indigo-500 transition-colors" readonly></div>
                                <div><label class="text-xs text-slate-500 block mb-1">Nguồn</label><div class="w-full text-sm font-medium text-slate-800 py-1">{{ selectedLead?.source }}</div></div>
                                <div><label class="text-xs text-slate-500 block mb-1">Địa chỉ</label><input type="text" value="Đà Nẵng" class="w-full text-sm font-medium text-slate-800 border-b border-slate-100 py-1 outline-none focus:border-indigo-500 transition-colors"></div>
                            </div>
                        </div>

                         <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <h3 class="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Nhu cầu học tập</h3>
                            <div class="grid gap-4">
                                <div><label class="text-xs text-slate-500 block mb-1">Khóa học quan tâm</label><div class="w-full text-sm font-bold text-indigo-600 py-1">{{ selectedLead?.course }}</div></div>
                                <div><label class="text-xs text-slate-500 block mb-1">Trình độ hiện tại</label><div class="w-full text-sm font-medium text-slate-800 py-1">Chưa test đầu vào</div></div>
                                <div><label class="text-xs text-slate-500 block mb-1">Ghi chú ban đầu</label><p class="text-sm text-slate-600 italic py-1">Khách cần học gấp để đi du học...</p></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="p-4 bg-white border-t border-slate-100 shrink-0 flex gap-3">
                     <button class="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold uppercase hover:bg-slate-200 transition-colors">Báo xấu / Spam</button>
                     <button class="flex-1 py-3 bg-indigo-600 text-white rounded-xl text-xs font-bold uppercase hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">Đặt lịch hẹn Test</button>
                </div>
            </div>
        </transition>
    </Teleport>

    <div v-if="showAddModal" class="fixed inset-0 z-[9990] flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" @click="showAddModal = false"></div>
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-10 animate-scale-in overflow-hidden">
             <div class="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 class="font-bold text-lg text-slate-800">Thêm Lead mới</h3>
                <button @click="showAddModal = false" class="text-slate-400 hover:text-red-500 transition-colors"><i class="ph-bold ph-x text-xl"></i></button>
            </div>
            <div class="p-6 space-y-4">
                <div><label class="block text-xs font-bold text-slate-500 uppercase mb-1">Họ và tên <span class="text-red-500">*</span></label><input v-model="form.name" type="text" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none text-sm"></div>
                <div><label class="block text-xs font-bold text-slate-500 uppercase mb-1">Số điện thoại <span class="text-red-500">*</span></label><input v-model="form.phone" type="text" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 outline-none text-sm"></div>
                <div class="grid grid-cols-2 gap-4">
                    <div><label class="block text-xs font-bold text-slate-500 uppercase mb-1">Nguồn</label><select v-model="form.source" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"><option>Facebook Ads</option><option>Website</option></select></div>
                    <div><label class="block text-xs font-bold text-slate-500 uppercase mb-1">Khóa học</label><select v-model="form.course" class="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm"><option>IELTS Intensive</option></select></div>
                </div>
            </div>
            <div class="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                <button @click="showAddModal = false" class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-200">Hủy bỏ</button>
                <button @click="addNewLead" class="px-6 py-2 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700">Lưu thông tin</button>
            </div>
        </div>
    </div>

  </div>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }

.animate-scale-in { animation: scaleIn 0.2s ease-out forwards; }
@keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }

.animate-enter { animation: slideDown 0.2s ease-out forwards; }
@keyframes slideDown { from { transform: translateY(-10px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

/* Drawer Transitions */
.drawer-enter-active, .drawer-leave-active { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.drawer-enter-from, .drawer-leave-to { transform: translateX(100%); }
.overlay-enter-active, .overlay-leave-active { transition: opacity 0.3s ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }
</style>