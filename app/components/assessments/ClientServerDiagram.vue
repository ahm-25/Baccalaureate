<template>
  <!-- Client–server communication (book figure 3.2.1). Server on the right and client on the left, as in the book;
       on small screens the two stack vertically (server on top) and the arrows turn vertical. -->
  <figure class="rounded-2xl border-2 border-slate-200 bg-white p-3 md:p-5 overflow-hidden" dir="rtl">
    <figcaption class="text-center text-sm font-black text-slate-500 mb-4">الشكل ⁦3.2.1⁩ – اتصال العميل بالخادم</figcaption>

    <div class="flex flex-col md:flex-row items-stretch gap-3">
      <!-- server -->
      <div class="md:w-[30%] rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 flex flex-col items-center text-center">
        <Server class="w-10 h-10 text-amber-600" />
        <p class="mt-1 text-lg font-black text-amber-900">الخادم</p>
        <p class="text-xs font-bold text-amber-800/80">خادم الويب / خادم التطبيقات</p>
        <span class="mt-2 inline-flex items-center gap-1 rounded-full bg-amber-200/70 px-3 py-1 text-xs font-black text-amber-900">② يستقبل الطلب ويعالجه</span>
      </div>

      <!-- messages -->
      <div class="flex-1 min-w-0 flex flex-row md:flex-col justify-center gap-3 md:gap-5 py-1">
        <!-- request: client → server -->
        <div class="flex-1 min-w-0 flex flex-col items-center md:items-stretch gap-1">
          <p class="order-2 md:order-1 text-center text-xs md:text-sm font-black text-indigo-700 leading-snug">
            ① الطلب: «أرني هذه الصفحة»<br><span class="font-mono text-indigo-500" dir="ltr">HTTP GET</span>
          </p>
          <div class="order-1 md:order-2 relative flex items-center justify-center">
            <div class="w-1 h-12 md:w-full md:h-1 rounded-full bg-indigo-400"></div>
            <ArrowUp class="md:hidden absolute -top-2 w-5 h-5 text-indigo-500" />
            <ArrowRight class="hidden md:block absolute -right-1 w-6 h-6 text-indigo-500" />
            <span class="packet-r hidden md:block absolute w-3 h-3 rounded-full bg-indigo-500"></span>
          </div>
        </div>
        <!-- response: server → client -->
        <div class="flex-1 min-w-0 flex flex-col items-center md:items-stretch gap-1">
          <div class="relative flex items-center justify-center">
            <div class="w-1 h-12 md:w-full md:h-1 rounded-full bg-emerald-400"></div>
            <ArrowDown class="md:hidden absolute -bottom-2 w-5 h-5 text-emerald-500" />
            <ArrowLeft class="hidden md:block absolute -left-1 w-6 h-6 text-emerald-500" />
            <span class="packet-l hidden md:block absolute w-3 h-3 rounded-full bg-emerald-500"></span>
          </div>
          <p class="text-center text-xs md:text-sm font-black text-emerald-700 leading-snug">
            ③ الاستجابة: إعادة البيانات المطلوبة<br><span class="text-emerald-600">+ رمز الحالة <span class="font-mono" dir="ltr">200</span></span>
          </p>
        </div>
      </div>

      <!-- client -->
      <div class="md:w-[30%] rounded-2xl border-2 border-sky-400 bg-sky-50 p-4 flex flex-col items-center text-center">
        <Monitor class="w-10 h-10 text-sky-600" />
        <p class="mt-1 text-lg font-black text-sky-900">العميل</p>
        <p class="text-xs font-bold text-sky-800/80">المتصفح / تطبيق الهاتف</p>
        <span class="mt-2 inline-flex items-center gap-1 rounded-full bg-sky-200/70 px-3 py-1 text-xs font-black text-sky-900">④ يعرض النتيجة للمستخدم</span>
      </div>
    </div>

    <p class="mt-4 rounded-xl bg-slate-100 px-4 py-2 text-center text-sm font-bold text-slate-700">
      يطلب <span class="text-sky-700 font-black">العميل</span> البيانات أو المعالجة، ويعالج <span class="text-amber-700 font-black">الخادم</span> الطلب ويعيد استجابة.
    </p>
  </figure>
</template>

<script setup lang="ts">
import { Server, Monitor, ArrowRight, ArrowLeft, ArrowUp, ArrowDown } from 'lucide-vue-next'
</script>

<style scoped>
/* a dot travels along each arrow on wide screens */
.packet-r { animation: toRight 2.4s ease-in-out infinite; }
.packet-l { animation: toLeft 2.4s ease-in-out 1.2s infinite; opacity: 0; }
@keyframes toRight { 0% { right: 100%; opacity: 0 } 15% { opacity: 1 } 85% { opacity: 1 } 100% { right: 0; opacity: 0 } }
@keyframes toLeft { 0% { left: 100%; opacity: 0 } 15% { opacity: 1 } 85% { opacity: 1 } 100% { left: 0; opacity: 0 } }
</style>
