<template>
  <!-- Exam-style essay questions from the unit 3 exam, with the model answer revealed point by point.
       f = 0 the weather app (layers + request method), 1 compare HTML / CSS / JavaScript. -->
  <div class="absolute inset-0">
    <SlidesTitle icon="✍️" title="سؤال على نمط الامتحان" :sub="f === 0 ? 'يجمع الدرسين ⁦3-1⁩ و ⁦3-2⁩' : 'من الدرس ⁦3-3⁩'" />

    <Transition name="sl-frame" mode="out-in">
      <!-- ───── f0: weather app ───── -->
      <div v-if="f === 0" key="weather" class="absolute inset-0" dir="rtl">
        <div class="absolute top-[148px] inset-x-0 flex justify-center">
          <div class="sl-in sl-card border-amber-400/70 w-[1120px] px-7 py-4 flex items-center gap-4" style="--d: .2s">
            <span class="text-[46px] leading-none">🌦️</span>
            <p class="text-[23px] font-black text-white leading-snug">
              تطبيق طقس يكتب فيه المستخدم اسم مدينة ليرى التوقعات: <span class="text-amber-300">حدّد مهمة كل طبقة</span> من الطبقات الثلاث،
              و<span class="text-sky-300">طريقة طلب HTTP</span> المناسبة لطلب التوقعات.
            </p>
          </div>
        </div>
        <div class="absolute top-[268px] inset-x-0 flex justify-center">
          <span class="sl-in text-[18px] font-black text-slate-400" style="--d: 1s">⏳ فكّر في إجابتك… ثم تابع نموذج الإجابة:</span>
        </div>
        <div class="absolute top-[306px] inset-x-0 flex justify-center gap-3">
          <div v-for="(a, i) in weather" :key="a.title" class="sl-pop w-[270px] h-[240px] rounded-3xl border-2 px-5 py-4 flex flex-col items-center text-center" :class="a.cls"
               :style="{ '--d': `${3 + i * 1.4}s` }">
            <span class="text-[42px] leading-none">{{ a.icon }}</span>
            <span class="mt-2 text-[22px] font-black text-white">{{ a.title }}</span>
            <p class="mt-2 text-[18px] font-bold text-slate-100 leading-snug">{{ a.text }}</p>
            <span v-if="a.big" class="mt-auto px-5 py-1.5 rounded-xl bg-sky-500 text-white text-[30px] font-black font-mono" dir="ltr">{{ a.big }}</span>
          </div>
        </div>
      </div>

      <!-- ───── f1: HTML / CSS / JavaScript ───── -->
      <div v-else key="compare" class="absolute inset-0" dir="rtl">
        <div class="absolute top-[148px] inset-x-0 flex justify-center">
          <div class="sl-in sl-card border-amber-400/70 w-[1120px] px-7 py-4 text-center text-[25px] font-black text-white" style="--d: .2s">
            قارن بين <span class="text-orange-300">HTML</span> و <span class="text-sky-300">CSS</span> و <span class="text-yellow-300">JavaScript</span> من حيث الدور والتشبيه.
          </div>
        </div>
        <div class="absolute top-[250px] inset-x-0 flex justify-center">
          <div class="w-[1000px] rounded-3xl border-2 border-white/15 overflow-hidden">
            <div class="grid grid-cols-[220px_1fr_330px] bg-white/10 text-[19px] font-black text-slate-200">
              <div class="px-5 py-2.5">التقنية</div><div class="px-5 py-2.5">الدور</div><div class="px-5 py-2.5">التشبيه</div>
            </div>
            <div v-for="(r, i) in compare" :key="r.name" class="sl-in grid grid-cols-[220px_1fr_330px] border-t border-white/10 bg-slate-900/85"
                 :style="{ '--d': `${2.6 + i * 1.3}s` }">
              <div class="px-5 py-4 text-[26px] font-black font-mono" :class="r.text" dir="ltr">{{ r.name }}</div>
              <div class="px-5 py-4 text-[20px] font-bold text-white leading-snug">{{ r.role }}</div>
              <div class="px-5 py-4 text-[20px] font-bold text-slate-200 leading-snug">{{ r.icon }} {{ r.analogy }}</div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import SlidesTitle from '~/components/slides/Title.vue'

defineProps<{ f: number }>()

// model answers from the unit 3 exam (exu3-q15, exu3-q16)
const weather = [
  { icon: '🖥️', title: 'الواجهة الأمامية', text: 'استقبال اسم المدينة، وعرض التوقعات على الشاشة.', cls: 'border-violet-400/70 bg-violet-950/50' },
  { icon: '⚙️', title: 'الواجهة الخلفية', text: 'البحث عن بيانات التوقعات ومعالجتها على الخادم.', cls: 'border-amber-400/70 bg-amber-950/40' },
  { icon: '🗄️', title: 'قاعدة البيانات', text: 'تخزين التوقعات وتوفيرها عند الحاجة.', cls: 'border-sky-400/70 bg-sky-950/50' },
  { icon: '📨', title: 'طريقة الطلب', text: 'لأننا نطلب بيانات من الخادم ولا نرسل بيانات ليعالجها.', big: 'GET', cls: 'border-emerald-400/70 bg-emerald-950/45' },
]
const compare = [
  { name: 'HTML', role: 'تحدد البنية (الهيكل): العناوين والفقرات والصور والروابط.', icon: '🏗️', analogy: 'هيكل المبنى', text: 'text-orange-300' },
  { name: 'CSS', role: 'تحدد المظهر: الألوان والتخطيط والحجم والخطوط.', icon: '🎨', analogy: 'الديكور الداخلي والخارجي', text: 'text-sky-300' },
  { name: 'JavaScript', role: 'تضيف السلوك والتفاعلية، وتحدّث جزءًا من الشاشة.', icon: '⚡', analogy: 'أنظمة الكهرباء والسباكة', text: 'text-yellow-300' },
]
</script>
