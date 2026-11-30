<template>
  <!-- The whole unit in one request: a student searches «حقيبة» in an online shop.
       f = 0 the request (front end built with HTML/CSS/JS sends GET over HTTPS),
       1 the processing (back end ⇄ database), 2 the response (200 + JSON, rendered responsively).
       Front end on the right, database on the left, as in lesson ⁦3-1⁩. Each step is tagged with its lesson. -->
  <div class="absolute inset-0">
    <SlidesTitle icon="🧭" title="الوحدة كلها في طلب واحد" :sub="subs[f]" />

    <!-- the three layers (kept mounted; only the highlight changes) -->
    <div class="absolute left-[70px] top-[160px] w-[230px] h-[200px]">
      <div class="lane border-sky-400 bg-sky-950/60" :class="f === 1 ? 'ring-4 ring-sky-400/40' : 'opacity-60'">
        <span class="text-[46px] leading-none">🗄️</span>
        <span class="text-[22px] font-black text-white">قاعدة البيانات</span>
        <span class="text-[15px] font-bold text-slate-300">تخزن وتسترجع</span>
      </div>
    </div>
    <div class="absolute left-[505px] top-[160px] w-[260px] h-[200px]">
      <div class="lane border-amber-400 bg-amber-950/50" :class="f === 1 ? 'ring-4 ring-amber-400/40' : 'opacity-80'">
        <span class="text-[46px] leading-none" :class="{ spin: f === 1 }">⚙️</span>
        <span class="text-[22px] font-black text-white">الواجهة الخلفية</span>
        <span class="text-[15px] font-bold text-slate-300">على الخادم · API</span>
      </div>
    </div>
    <!-- front end: a page built from HTML + CSS + JS -->
    <div class="absolute left-[930px] top-[150px] w-[280px] h-[220px] rounded-2xl border-2 border-violet-400 bg-slate-900 overflow-hidden"
         :class="f !== 1 ? 'ring-4 ring-violet-400/40' : 'opacity-60'">
      <div class="h-[28px] bg-slate-800 flex items-center gap-1.5 px-3">
        <span class="w-2 h-2 rounded-full bg-rose-400"></span><span class="w-2 h-2 rounded-full bg-amber-400"></span><span class="w-2 h-2 rounded-full bg-emerald-400"></span>
        <span class="ml-1 flex-1 h-[15px] rounded bg-slate-700 text-[10px] text-emerald-300 font-mono flex items-center px-1.5">🔒 https://shop.example</span>
      </div>
      <div class="px-3 pt-2" dir="rtl">
        <div class="h-[34px] rounded-lg border-2 border-violet-400/60 bg-slate-800 flex items-center gap-2 px-2 text-[16px] font-bold text-white">
          🔍 حقيبة <span class="mr-auto px-2 py-0.5 rounded-md bg-violet-500 text-[13px] font-black">ابحث</span>
        </div>
        <div v-if="f < 2" class="mt-2 flex flex-col gap-1.5">
          <div class="h-[14px] w-4/5 rounded bg-white/10"></div>
          <div class="h-[14px] w-3/5 rounded bg-white/10"></div>
          <div class="h-[14px] w-2/3 rounded bg-white/10"></div>
        </div>
        <div v-else class="mt-2 flex flex-col gap-1.5">
          <div v-for="(r, i) in results" :key="r" class="sl-in h-[30px] rounded-lg bg-white/10 flex items-center justify-between px-2 text-[14px] font-bold text-white"
               :style="{ '--d': `${2.8 + i * 0.3}s` }">
            <span>{{ r }}</span><span class="text-amber-300 text-[12px]">🛒</span>
          </div>
        </div>
      </div>
      <span class="absolute bottom-1.5 left-2 flex gap-1 font-mono text-[11px] font-black" dir="ltr">
        <span class="px-1.5 rounded bg-orange-500/80 text-white">HTML</span>
        <span class="px-1.5 rounded bg-sky-500/80 text-white">CSS</span>
        <span class="px-1.5 rounded bg-yellow-500/90 text-slate-900">JS</span>
      </span>
    </div>
    <span class="absolute left-[1000px] top-[374px] text-[17px] font-black text-violet-200" dir="rtl">🖥️ الواجهة الأمامية</span>

    <!-- links -->
    <div class="absolute left-[300px] top-[258px] w-[205px] h-[4px] link"></div>
    <div class="absolute left-[765px] top-[258px] w-[165px] h-[4px] link"></div>
    <div v-if="f !== 1" class="sl-fade absolute left-[770px] top-[232px] w-[156px] h-[56px] rounded-full border-[3px] border-emerald-400/80 bg-emerald-500/10" style="--d: .3s">
      <span class="absolute -top-[24px] inset-x-0 text-center text-[14px] font-black text-emerald-300 whitespace-nowrap" dir="rtl">🔒 HTTPS</span>
    </div>

    <Transition name="sl-frame" mode="out-in">
      <div :key="f" class="absolute inset-0">
        <!-- packets -->
        <div v-for="(p, i) in packets[f]" :key="i" class="pkt absolute w-0 flex justify-center"
             :style="{ top: `${p.y}px`, '--x0': `${p.x0}px`, '--x1': `${p.x1}px`, '--d': `${p.d}s` }">
          <span class="whitespace-nowrap px-3 py-1 rounded-lg border-2 font-mono text-[15px] font-bold" :class="p.cls" dir="ltr">{{ p.t }}</span>
        </div>

        <!-- the two steps of this frame -->
        <div class="absolute top-[410px] inset-x-0 flex justify-center gap-4" dir="rtl">
          <div v-for="(s, i) in steps[f]" :key="s.text" class="sl-in w-[555px] h-[150px] rounded-3xl border-2 px-6 py-4" :class="s.cls"
               :style="{ '--d': `${0.6 + i * 1.6}s` }">
            <div class="flex items-center gap-3">
              <span class="text-[30px] font-black text-white">{{ '①②③④⑤⑥'[f * 2 + i] }}</span>
              <span v-for="tag in s.tags" :key="tag" class="px-2.5 py-0.5 rounded-full bg-white/15 text-[15px] font-black text-white whitespace-nowrap">الدرس <span dir="ltr" class="inline-block">{{ tag }}</span></span>
            </div>
            <p class="mt-2 text-[20px] font-bold text-white leading-snug" v-html="s.text"></p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import SlidesTitle from '~/components/slides/Title.vue'

defineProps<{ f: number }>()

const subs = ['طالب يبحث عن «حقيبة» في متجر إلكتروني · المرحلة الأولى: الطلب', 'المرحلة الثانية: المعالجة على الخادم', 'المرحلة الثالثة: الاستجابة والعرض']
const results = ['🎒 حقيبة مدرسية', '💼 حقيبة لابتوب', '👜 حقيبة يد']

// x positions are the centres of the moving chips; front end ≈ 1070, back end ≈ 635, database ≈ 185
const packets = [
  [{ t: '📨 GET /api/search?q=…', x0: 1000, x1: 660, y: 238, d: 1.6, cls: 'border-violet-400 bg-violet-950 text-violet-100' }],
  [
    { t: '🔎 منتجات مطابقة؟', x0: 560, x1: 240, y: 238, d: 1, cls: 'border-amber-400 bg-amber-950 text-amber-100' },
    { t: '📦 3 منتجات', x0: 240, x1: 560, y: 238, d: 3.4, cls: 'border-sky-400 bg-sky-950 text-sky-100' },
  ],
  [{ t: '📄 200 OK · { JSON }', x0: 660, x1: 1000, y: 238, d: 1, cls: 'border-emerald-400 bg-emerald-950 text-emerald-100' }],
]

const steps = [
  [
    { tags: ['⁦3-1⁩', '⁦3-3⁩'], cls: 'border-violet-400/60 bg-violet-950/45',
      text: '<span class="text-violet-300 font-black">الواجهة الأمامية</span> صفحة مبنية بـ HTML ومنسقة بـ CSS؛ تعرض مربع البحث وتستقبل كلمة «حقيبة».' },
    { tags: ['⁦3-2⁩'], cls: 'border-emerald-400/60 bg-emerald-950/40',
      text: 'يرسل <span class="text-yellow-300 font-black">JavaScript</span> طلب <span class="text-sky-300 font-black">GET</span> إلى API الخادم عبر <span class="text-emerald-300 font-black">HTTPS</span>، فلا يُقرأ الطلب أثناء النقل.' },
  ],
  [
    { tags: ['⁦3-1⁩'], cls: 'border-amber-400/60 bg-amber-950/35',
      text: '<span class="text-amber-300 font-black">الواجهة الخلفية</span> على الخادم تعالج الطلب، وتطلب من قاعدة البيانات المنتجات المطابقة.' },
    { tags: ['⁦3-1⁩'], cls: 'border-sky-400/60 bg-sky-950/40',
      text: '<span class="text-sky-300 font-black">قاعدة البيانات</span> تسترجع المنتجات المخزنة وتعيدها إلى الواجهة الخلفية.' },
  ],
  [
    { tags: ['⁦3-2⁩'], cls: 'border-emerald-400/60 bg-emerald-950/40',
      text: 'يرد الخادم برمز الحالة <span class="text-emerald-300 font-black">200</span> (نجاح)، ومعه النتائج بصيغة <span class="text-violet-300 font-black">JSON</span>.' },
    { tags: ['⁦3-3⁩'], cls: 'border-yellow-400/60 bg-yellow-950/25',
      text: 'يعرض <span class="text-yellow-300 font-black">JavaScript</span> النتائج دون إعادة تحميل الصفحة، ويجعلها <span class="text-sky-300 font-black">التصميم المتجاوب</span> مناسبة للهاتف.' },
  ],
]
</script>

<style scoped>
.lane {
  position: absolute; inset: 0; border-radius: 1.5rem; border-width: 2px; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: .3rem; direction: rtl; transition: all .5s ease;
}
.link { background: repeating-linear-gradient(90deg, #64748b 0 12px, transparent 12px 20px); }
.pkt { left: var(--x0); opacity: 0; animation: move 1.8s ease-in-out var(--d) forwards; }
@keyframes move { 0% { left: var(--x0); opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { left: var(--x1); opacity: 0 } }
.spin { display: inline-block; animation: spin 2s linear infinite; }
@keyframes spin { to { transform: rotate(360deg) } }
</style>
