<template>
  <!-- Term bank: each term is shown first, its book definition appears after a pause. -->
  <div class="absolute inset-0">
    <SlidesTitle icon="📖" title="بنك المصطلحات" sub="قل التعريف قبل أن يظهر!" />
    <div class="absolute top-[150px] inset-x-0 flex justify-center">
      <div class="grid grid-cols-4 gap-3 w-[1160px]" dir="rtl">
        <div v-for="(t, i) in terms" :key="t.name" class="sl-in h-[200px] rounded-3xl border-2 px-4 py-3 flex flex-col" :class="t.cls"
             :style="{ '--d': `${0.2 + i * 0.15}s` }">
          <div class="flex items-center justify-between">
            <span class="text-[22px] font-black text-white">{{ t.icon }} {{ t.name }}</span>
            <span class="text-[13px] font-black text-slate-400 whitespace-nowrap"><span dir="ltr" class="inline-block">{{ t.lesson }}</span></span>
          </div>
          <div class="relative flex-1 mt-2">
            <span class="sl-out absolute inset-0 rounded-2xl border-2 border-dashed border-white/20 flex items-center justify-center text-[28px] font-black text-slate-500"
                  :style="{ '--d': `${2 + i * 0.9}s` }">؟</span>
            <p class="sl-fade absolute inset-0 text-[17px] font-bold text-slate-100 leading-snug" :style="{ '--d': `${2 + i * 0.9}s` }">{{ t.def }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SlidesTitle from '~/components/slides/Title.vue'

defineProps<{ f: number }>()

// definitions are the book's key terms
const terms = [
  { icon: '🌐', name: 'تطبيق الويب', lesson: '⁦3-1⁩', cls: 'border-violet-400/60 bg-violet-950/40',
    def: 'تطبيق يُستخدم عادةً عبر متصفح الويب، وقد تتيح بعض تطبيقات الويب إمكانية تثبيتها على الجهاز.' },
  { icon: '⚙️', name: 'الواجهة الخلفية', lesson: '⁦3-1⁩', cls: 'border-amber-400/60 bg-amber-950/35',
    def: 'المعالجة الخفية من جانب الخادم؛ تعالج الطلبات وتطبق قواعد التطبيق.' },
  { icon: '🖥️', name: 'الخادم', lesson: '⁦3-2⁩', cls: 'border-amber-400/60 bg-amber-950/35',
    def: 'الجانب الذي يستقبل الطلبات من العملاء، ويعالجها، ويعيد الاستجابات.' },
  { icon: '🔒', name: 'HTTPS', lesson: '⁦3-2⁩', cls: 'border-emerald-400/60 bg-emerald-950/40',
    def: 'استخدام HTTP عبر اتصال TLS آمن يحمي سرية الاتصال وسلامته ويصادق الخادم.' },
  { icon: '🧩', name: 'API', lesson: '⁦3-2⁩', cls: 'border-violet-400/60 bg-violet-950/40',
    def: 'مجموعة قواعد واضحة تسمح لبرنامج بطلب بيانات أو وظائف من برنامج آخر.' },
  { icon: '📦', name: 'JSON', lesson: '⁦3-2⁩', cls: 'border-sky-400/60 bg-sky-950/40',
    def: 'صيغة نصية شائعة لتمثيل وتبادل البيانات المهيكلة باستخدام كائنات ومصفوفات وقيم بسيطة.' },
  { icon: '🏷️', name: 'HTML الدلالي', lesson: '⁦3-3⁩', cls: 'border-orange-400/60 bg-orange-950/35',
    def: 'استخدام عناصر توضح وظيفة أجزاء الصفحة، مثل header و nav و main و footer.' },
  { icon: '📱', name: 'التصميم المتجاوب', lesson: '⁦3-3⁩', cls: 'border-sky-400/60 bg-sky-950/40',
    def: 'تصميم يُضبط فيه التخطيط تلقائيًا وفقًا لأحجام الشاشات المختلفة.' },
]
</script>
