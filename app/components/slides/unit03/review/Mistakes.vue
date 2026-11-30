<template>
  <!-- Common mistakes across unit 3: each wrong statement is struck out, then corrected. -->
  <div class="absolute inset-0">
    <SlidesTitle icon="🚫" title="أخطاء شائعة… وتصحيحها" sub="كل عبارة من هذه خاطئة — لماذا؟" />
    <div class="absolute top-[150px] inset-x-0 flex flex-col items-center gap-3" dir="rtl">
      <div v-for="(m, i) in mistakes" :key="m.wrong" class="sl-in w-[1150px] h-[76px] rounded-2xl border-2 border-white/10 bg-slate-900/85 flex items-center gap-4 px-5"
           :style="{ '--d': `${0.3 + i * 0.25}s` }">
        <span class="px-2.5 py-0.5 rounded-full bg-white/10 text-[14px] font-black text-slate-300 whitespace-nowrap shrink-0">الدرس <span dir="ltr" class="inline-block">{{ m.lesson }}</span></span>
        <p class="w-[420px] shrink-0 text-[19px] font-bold text-rose-100 leading-snug">
          <span class="strike" :style="{ '--d': `${2.4 + i * 1.7}s` }">{{ m.wrong }}</span>
        </p>
        <span class="sl-pop w-10 h-10 rounded-full bg-rose-500 text-white text-[20px] font-black flex items-center justify-center shrink-0" :style="{ '--d': `${2.4 + i * 1.7}s` }">✗</span>
        <p class="sl-in flex-1 text-[18px] font-bold text-emerald-100 leading-snug" :style="{ '--d': `${2.9 + i * 1.7}s` }">
          <span class="text-emerald-300 font-black">✓ </span><span v-html="m.right"></span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SlidesTitle from '~/components/slides/Title.vue'

defineProps<{ f: number }>()

const mistakes = [
  { lesson: '⁦3-1⁩', wrong: 'الواجهة الخلفية هي الجزء الذي يعمل في المتصفح.',
    right: 'تعمل على <b class="text-amber-300">الخادم</b>، وتعالج الطلبات وتطبق قواعد التطبيق.' },
  { lesson: '⁦3-1⁩', wrong: 'يعمل تطبيق الويب بالواجهة الأمامية وحدها.',
    right: 'يُفهم كثير منها بـ<b class="text-sky-300">ثلاث طبقات</b> متعاونة: أمامية وخلفية وبيانات.' },
  { lesson: '⁦3-2⁩', wrong: 'رمز الحالة 500 يعني أن الصفحة غير موجودة.',
    right: '500 <b class="text-rose-300">خطأ داخلي في الخادم</b>؛ أما المورد غير الموجود فرمزه 404.' },
  { lesson: '⁦3-2⁩', wrong: 'JSON صيغة لتنسيق مظهر صفحات الويب.',
    right: 'صيغة نصية <b class="text-violet-300">لتمثيل البيانات وتبادلها</b>؛ أما المظهر فوظيفة CSS.' },
  { lesson: '⁦3-3⁩', wrong: 'تُكتب صفحة الويب دائمًا باستخدام JavaScript فقط.',
    right: 'قد تستخدم <b class="text-orange-300">HTML وحده</b>، أو معه CSS و JavaScript بحسب الحاجة.' },
]
</script>

<style scoped>
/* the strike-through line is drawn across the wrong statement */
.strike {
  background: linear-gradient(#fb7185, #fb7185) no-repeat 100% 55% / 0 3px;
  animation: strike .6s ease var(--d) forwards;
}
@keyframes strike { to { background-size: 100% 3px; color: #fda4af } }
</style>
