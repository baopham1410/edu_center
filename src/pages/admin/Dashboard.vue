<script setup>
import { onMounted } from 'vue'
import ApexCharts from 'apexcharts'

onMounted(() => {
  const fontFamily = '"Plus Jakarta Sans", sans-serif';
  
  const optionsRevenue = {
      series: [{ name: 'Doanh thu', data: [30, 42, 35, 50, 49, 62, 69, 91, 125, 140] },
               { name: 'Chi phí', data: [20, 35, 30, 40, 39, 45, 50, 40, 60, 70] }],
      chart: { height: 300, type: 'area', fontFamily: fontFamily, toolbar: { show: false }, zoom: { enabled: false } },
      colors: ['#4f46e5', '#fb923c'],
      stroke: { curve: 'smooth', width: 3 },
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05, stops: [0, 90, 100] } },
      xaxis: { categories: ['Th1', 'Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10'], labels: { style: { colors: '#94a3b8' } } },
      yaxis: { labels: { style: { colors: '#94a3b8' }, formatter: (value) => value + ' Tỷ' } },
      grid: { borderColor: '#f1f5f9', strokeDashArray: 5 },
      dataLabels: { enabled: false }
  };
  new ApexCharts(document.querySelector("#revenueChart"), optionsRevenue).render();

  const optionsDonut = {
      series: [45, 25, 15, 15],
      labels: ['Lương GV', 'Mặt bằng', 'Marketing', 'Khác'],
      chart: { type: 'donut', height: 250, fontFamily: fontFamily },
      colors: ['#4f46e5', '#fb923c', '#34d399', '#e2e8f0'],
      plotOptions: { pie: { donut: { size: '75%', labels: { show: false } } } },
      legend: { show: false },
      dataLabels: { enabled: false }
  };
  new ApexCharts(document.querySelector("#costDonutChart"), optionsDonut).render();
})
</script>

<template>
  <div class="space-y-6">
    
    <div class="animate-enter bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div class="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div class="relative z-10 flex items-start gap-4">
            <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm shrink-0">
                <i class="ph-fill ph-sparkle text-2xl text-yellow-300"></i>
            </div>
            <div>
                <h3 class="font-bold text-lg flex items-center gap-2">Trợ lý AI phân tích</h3>
                <p class="text-indigo-100 mt-1 text-sm leading-relaxed max-w-3xl">
                    Khóa <strong>"IELTS Intensive"</strong> tăng trưởng mạnh (+45 học viên). 
                    Đề xuất mở thêm lớp vào khung giờ <strong>19:30 - 21:00</strong> để tối ưu doanh thu.
                </p>
            </div>
            <button class="ml-auto bg-white text-indigo-700 px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-indigo-50 transition-colors hidden sm:block">Chi tiết</button>
        </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 animate-enter delay-1">
        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-md transition-all group">
            <div class="flex justify-between items-start mb-4">
                <p class="text-slate-500 text-xs font-bold uppercase tracking-wider">Lợi nhuận ròng</p>
                <div class="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors"><i class="ph-bold ph-trend-up"></i></div>
            </div>
            <h3 class="text-3xl font-extrabold text-slate-800">3.2 Tỷ <span class="text-lg font-medium text-slate-400">VND</span></h3>
            <div class="mt-2 flex items-center gap-2">
                <span class="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1"><i class="ph-bold ph-arrow-up-right"></i> 12.5%</span>
                <span class="text-xs text-slate-400">so với tháng trước</span>
            </div>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-md transition-all group">
            <div class="flex justify-between items-start mb-4">
                <p class="text-slate-500 text-xs font-bold uppercase tracking-wider">Tổng doanh thu</p>
                <div class="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors"><i class="ph-bold ph-currency-dollar"></i></div>
            </div>
            <h3 class="text-3xl font-extrabold text-slate-800">8.5 Tỷ <span class="text-lg font-medium text-slate-400">VND</span></h3>
            <div class="mt-2 flex items-center gap-2">
                <span class="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1"><i class="ph-bold ph-arrow-up-right"></i> 8.2%</span>
                <span class="text-xs text-slate-400">so với tháng trước</span>
            </div>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-md transition-all group">
            <div class="flex justify-between items-start mb-4">
                <p class="text-slate-500 text-xs font-bold uppercase tracking-wider">Tổng chi phí</p>
                <div class="p-2 bg-orange-50 text-orange-600 rounded-lg group-hover:bg-orange-600 group-hover:text-white transition-colors"><i class="ph-bold ph-chart-bar"></i></div>
            </div>
            <h3 class="text-3xl font-extrabold text-slate-800">5.3 Tỷ <span class="text-lg font-medium text-slate-400">VND</span></h3>
            <div class="mt-2 flex items-center gap-2">
                <span class="bg-rose-50 text-rose-600 px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1"><i class="ph-bold ph-arrow-up-right"></i> 2.1%</span>
                <span class="text-xs text-slate-400">so với tháng trước</span>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-enter delay-2">
        <div class="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-soft">
             <div class="flex justify-between items-center mb-6">
                <h3 class="font-bold text-slate-800 text-lg">Doanh thu vs Chi phí</h3>
                <div class="flex gap-4 text-xs font-semibold">
                    <span class="flex items-center gap-2 text-slate-600"><span class="w-3 h-3 rounded-full bg-indigo-600"></span> Doanh thu</span>
                    <span class="flex items-center gap-2 text-slate-600"><span class="w-3 h-3 rounded-full bg-orange-400"></span> Chi phí</span>
                </div>
            </div>
             <div id="revenueChart"></div>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft flex flex-col">
             <h3 class="font-bold text-slate-800 text-lg mb-2">Cơ cấu chi phí</h3>
             <div class="flex-1 flex items-center justify-center relative py-4">
                <div id="costDonutChart" class="w-full"></div>
                <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pt-4">
                    <span class="text-[10px] uppercase font-bold text-slate-400">Tổng chi</span>
                    <span class="text-2xl font-extrabold text-slate-800">5.3 Tỷ</span>
                </div>
             </div>
             <div class="space-y-3">
                <div class="flex justify-between text-sm"><span class="flex items-center gap-2 text-slate-500 font-medium"><span class="w-2 h-2 rounded-full bg-indigo-600"></span> Lương GV</span><span class="font-bold text-slate-800">2.38 Tỷ (45%)</span></div>
                <div class="flex justify-between text-sm"><span class="flex items-center gap-2 text-slate-500 font-medium"><span class="w-2 h-2 rounded-full bg-orange-400"></span> Mặt bằng</span><span class="font-bold text-slate-800">1.32 Tỷ (25%)</span></div>
                <div class="flex justify-between text-sm"><span class="flex items-center gap-2 text-slate-500 font-medium"><span class="w-2 h-2 rounded-full bg-emerald-400"></span> Marketing</span><span class="font-bold text-slate-800">0.79 Tỷ (15%)</span></div>
            </div>
        </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-100 shadow-soft animate-enter delay-3 overflow-hidden">
        <div class="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 class="font-bold text-slate-800 text-lg">Top Khóa học hiệu quả</h3>
            <a href="#" class="text-sm font-bold text-indigo-600 hover:underline flex items-center gap-1">Xem tất cả <i class="ph-bold ph-caret-right"></i></a>
        </div>
        <div class="overflow-x-auto">
            <table class="w-full text-left">
                <thead class="bg-slate-50 text-slate-400 text-xs font-bold uppercase">
                    <tr>
                        <th class="px-6 py-4">Khóa học</th>
                        <th class="px-6 py-4">Loại hình</th>
                        <th class="px-6 py-4 text-center">HV Mới</th>
                        <th class="px-6 py-4 w-1/4">Lấp đầy</th>
                        <th class="px-6 py-4 text-right">Doanh thu</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 text-sm">
                    <tr class="hover:bg-indigo-50/30 transition-colors cursor-pointer">
                        <td class="px-6 py-4 flex items-center gap-3">
                            <div class="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center shadow-sm"><i class="ph-fill ph-book-bookmark text-xl"></i></div>
                            <div><p class="font-bold text-slate-800">IELTS Intensive</p><p class="text-xs text-slate-400">GV: Ms. Ngân</p></div>
                        </td>
                        <td class="px-6 py-4 font-medium text-slate-500">Luyện thi</td>
                        <td class="px-6 py-4 text-center"><span class="bg-indigo-50 text-indigo-700 font-bold px-2 py-1 rounded-full text-xs">+45</span></td>
                        <td class="px-6 py-4"><div class="h-2 bg-slate-100 rounded-full"><div class="h-full bg-indigo-500 w-[95%] rounded-full shadow-lg shadow-indigo-200"></div></div></td>
                        <td class="px-6 py-4 text-right font-bold text-slate-800">1.2 Tỷ</td>
                    </tr>
                    <tr class="hover:bg-indigo-50/30 transition-colors cursor-pointer">
                        <td class="px-6 py-4 flex items-center gap-3">
                            <div class="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center shadow-sm"><i class="ph-fill ph-chat-circle-text text-xl"></i></div>
                            <div><p class="font-bold text-slate-800">Giao tiếp Phản xạ</p><p class="text-xs text-slate-400">GV: Mr. John</p></div>
                        </td>
                        <td class="px-6 py-4 font-medium text-slate-500">Tiếng Anh NL</td>
                        <td class="px-6 py-4 text-center"><span class="bg-orange-50 text-orange-700 font-bold px-2 py-1 rounded-full text-xs">+32</span></td>
                        <td class="px-6 py-4"><div class="h-2 bg-slate-100 rounded-full"><div class="h-full bg-orange-400 w-[70%] rounded-full"></div></div></td>
                        <td class="px-6 py-4 text-right font-bold text-slate-800">850 Tr</td>
                    </tr>
                    <tr class="hover:bg-indigo-50/30 transition-colors cursor-pointer">
                        <td class="px-6 py-4 flex items-center gap-3">
                            <div class="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center shadow-sm"><i class="ph-fill ph-baby text-xl"></i></div>
                            <div><p class="font-bold text-slate-800">Kid Super Star</p><p class="text-xs text-slate-400">GV: Ms. Hoa</p></div>
                        </td>
                        <td class="px-6 py-4 font-medium text-slate-500">Tiếng Anh TE</td>
                        <td class="px-6 py-4 text-center"><span class="bg-emerald-50 text-emerald-700 font-bold px-2 py-1 rounded-full text-xs">+28</span></td>
                        <td class="px-6 py-4"><div class="h-2 bg-slate-100 rounded-full"><div class="h-full bg-emerald-500 w-[85%] rounded-full"></div></div></td>
                        <td class="px-6 py-4 text-right font-bold text-slate-800">620 Tr</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  </div>
</template>