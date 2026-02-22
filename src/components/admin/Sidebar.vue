<script setup>
import { RouterLink } from 'vue-router'
import '@/assets/admin/style.css' 
</script>

<template>
  <aside class="w-64 bg-white border-r border-slate-200 flex flex-col justify-between z-20 hidden lg:flex shadow-sm h-screen sticky top-0">
    <div>
      <div class="h-20 flex items-center px-6 border-b border-slate-50">
         <div class="flex items-center gap-3 text-indigo-900 font-extrabold text-xl">
            <div class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <i class="ph-fill ph-graduation-cap text-xl"></i>
            </div>
            <span>EduManager</span>
        </div>
      </div>

      <nav class="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-160px)] custom-scrollbar">
        <RouterLink to="/admin/dashboard" active-class="bg-indigo-50 text-indigo-700 font-bold" class="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors group">
          <i class="ph-fill ph-squares-four text-xl"></i>
          <span>Tổng quan</span>
        </RouterLink>

        <RouterLink to="/admin/admissions" active-class="bg-indigo-50 text-indigo-700 font-bold" class="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors group">
           <i class="ph ph-users text-xl"></i>
           <span>Tuyển sinh</span>
        </RouterLink>

        <RouterLink to="/admin/students" active-class="bg-indigo-50 text-indigo-700 font-bold" class="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors group">
           <i class="ph ph-student text-xl"></i>
           <span>Học viên</span>
        </RouterLink>

        <RouterLink to="/admin/teachers" active-class="bg-indigo-50 text-indigo-700 font-bold" class="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors group">
           <i class="ph ph-chalkboard-teacher text-xl"></i>
           <span>Giáo viên</span>
        </RouterLink>

        <RouterLink to="/admin/training" active-class="bg-indigo-50 text-indigo-700 font-bold" class="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors group">
           <i class="ph ph-book-open text-xl"></i>
           <span>Đào tạo</span>
        </RouterLink>

        <RouterLink to="/admin/finance" active-class="bg-indigo-50 text-indigo-700 font-bold" class="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors group">
           <i class="ph ph-currency-circle-dollar text-xl"></i>
           <span>Tài chính</span>
        </RouterLink>
        
        <div class="pt-6 pb-2 px-4">
            <p class="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Hệ thống</p>
        </div>

        <RouterLink to="/admin/reports" active-class="bg-indigo-50 text-indigo-700 font-bold" class="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors group">
           <i class="ph ph-chart-pie-slice text-xl"></i>
           <span>Báo cáo</span>
        </RouterLink>

        <RouterLink to="/admin/settings" active-class="bg-indigo-50 text-indigo-700 font-bold" class="flex items-center gap-3 px-4 py-3 text-slate-500 rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-colors group">
           <i class="ph ph-gear text-xl"></i>
           <span>Cài đặt</span>
        </RouterLink>
      </nav>
    </div>
    
    <div class="p-4 border-t border-slate-100">
       <div class="flex items-center gap-3 px-3 py-2 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors">
           <img src="https://ui-avatars.com/api/?name=Admin&background=random" class="w-10 h-10 rounded-full border-2 border-white shadow-sm">
           <div class="flex-1 overflow-hidden">
               <p class="text-sm font-bold text-slate-700 truncate">Ngân Nguyễn</p>
               <p class="text-xs text-slate-500 truncate">Quản trị viên</p>
           </div>
           <i class="ph-bold ph-caret-right text-slate-400"></i>
       </div>
    </div>
  </aside>
</template>

<style scoped>
/* Scrollbar riêng cho menu nếu dài quá */
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
</style>