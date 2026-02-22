<script setup>
</script>

<template>
  <header class="h-20 px-8 flex justify-between items-center z-10 sticky top-0 glass border-b border-slate-200/50">
     <div>
        <h1 class="text-2xl font-bold text-slate-800">Sức khỏe doanh nghiệp</h1>
        <div class="flex items-center gap-2 text-sm mt-1">
            <span class="text-slate-500">Dữ liệu cập nhật: </span>
            <span class="font-medium text-emerald-600 flex items-center gap-1">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Vừa xong
            </span>
        </div>
     </div>

    <div class="flex items-center gap-4">
        <div class="hidden md:flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 shadow-sm cursor-pointer hover:border-indigo-300 transition-colors text-sm font-medium text-slate-600">
            <i class="ph ph-calendar-blank text-lg"></i>
            <span>Tháng này</span>
            <i class="ph ph-caret-down"></i>
        </div>
        
        <button class="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95 flex items-center gap-2 text-sm">
            <i class="ph-bold ph-download-simple"></i>
            <span>Xuất báo cáo</span>
        </button>
    </div>
  </header>
</template>

<style scoped>
.glass {
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(12px);
}
</style>