<template>
  <!-- One-frame recap of a lesson of unit 3. lesson = 1 (three layers), 2 (communication), 3 (front-end technologies). -->
  <div class="absolute inset-0">
    <SlidesTitle :icon="head.icon" :title="head.title" :sub="head.sub" />

    <!-- ───── ⁦3-1⁩: the three layers ───── -->
    <div v-if="lesson === 1" class="absolute inset-0">
      <div class="absolute top-[158px] inset-x-0 flex justify-center items-center gap-3" dir="rtl">
        <div class="sl-in w-[150px] h-[200px] rounded-3xl border-2 border-slate-400 bg-slate-800/80 flex flex-col items-center justify-center gap-1" style="--d: .3s">
          <span class="text-[48px] leading-none">👤</span>
          <span class="text-[22px] font-black text-white">المستخدم</span>
        </div>
        <template v-for="(l, i) in layers" :key="l.name">
          <span class="sl-fade text-[34px] font-black text-slate-400" :style="{ '--d': `${0.7 + i * 0.9}s` }">⇄</span>
          <div class="sl-in w-[270px] h-[200px] rounded-3xl border-2 flex flex-col items-center justify-center gap-1 px-4 text-center" :class="l.cls"
               :style="{ '--d': `${0.9 + i * 0.9}s` }">
            <span class="text-[44px] leading-none">{{ l.icon }}</span>
            <span class="text-[24px] font-black text-white">{{ l.name }}</span>
            <span class="text-[17px] font-bold text-slate-300">({{ l.where }})</span>
            <span class="mt-1 sl-badge !text-[19px]" :class="l.badge">{{ l.verb }}</span>
          </div>
        </template>
      </div>
      <div class="absolute top-[392px] inset-x-0 flex flex-col items-center gap-3" dir="rtl">
        <div class="sl-in sl-card border-violet-400/60 w-[1060px] px-7 py-3 text-center text-[21px] font-bold text-white" style="--d: 4s">
          <span class="sl-hl-amber font-black">تطبيق الويب</span>: تطبيق يُستخدم عادةً من خلال المتصفح، وقد يكون بعضه قابلًا للتثبيت على الجهاز.
        </div>
        <div class="flex gap-4">
          <span class="sl-in sl-badge !text-[19px] border-sky-400/60 bg-sky-600/15 text-sky-100" style="--d: 5s">🔁 تنتقل الطلبات والنتائج بين الطبقات لتنفيذ مهمة المستخدم</span>
          <span class="sl-in sl-badge !text-[19px] border-amber-400/60 bg-amber-600/15 text-amber-100" style="--d: 5.6s">⚠️ نموذج للتعلم، وقد تختلف البنية الفعلية</span>
        </div>
      </div>
    </div>

    <!-- ───── ⁦3-2⁩: client and server ───── -->
    <div v-else-if="lesson === 2" class="absolute inset-0">
      <div class="sl-in absolute left-[90px] top-[150px] w-[230px] h-[150px] rounded-3xl border-2 border-sky-400 bg-sky-950/60 flex flex-col items-center justify-center" style="--d: .3s" dir="rtl">
        <span class="text-[44px] leading-none">💻</span>
        <span class="mt-1 text-[24px] font-black text-white">العميل</span>
        <span class="text-[15px] font-bold text-slate-300">يطلب البيانات أو المعالجة</span>
      </div>
      <div class="sl-in absolute left-[960px] top-[150px] w-[230px] h-[150px] rounded-3xl border-2 border-amber-400 bg-amber-950/50 flex flex-col items-center justify-center" style="--d: .5s" dir="rtl">
        <span class="text-[44px] leading-none">🖥️</span>
        <span class="mt-1 text-[24px] font-black text-white">الخادم</span>
        <span class="text-[15px] font-bold text-slate-300">يعالج ويعيد الاستجابة</span>
      </div>
      <div class="sl-fade absolute left-[340px] top-[178px] w-[600px] h-[94px] rounded-full border-[3px] border-emerald-400/70 bg-emerald-500/10" style="--d: 1s">
        <span class="absolute -top-[28px] left-1/2 -ml-[110px] w-[220px] text-center text-[16px] font-black text-emerald-300" dir="rtl">🔒 HTTPS = HTTP عبر TLS</span>
      </div>
      <div class="msg go absolute top-[190px] w-0 flex justify-center">
        <span class="whitespace-nowrap px-3 py-1 rounded-lg border-2 border-violet-400 bg-violet-950 font-mono text-[16px] font-bold text-violet-100">📨 GET /api/weather</span>
      </div>
      <div class="msg back absolute top-[232px] w-0 flex justify-center">
        <span class="whitespace-nowrap px-3 py-1 rounded-lg border-2 border-emerald-400 bg-emerald-950 font-mono text-[16px] font-bold text-emerald-100">📄 200 OK · { JSON }</span>
      </div>

      <div class="absolute top-[330px] inset-x-0 flex justify-center gap-4" dir="rtl">
        <div v-for="(c, i) in commCards" :key="c.title" class="sl-in w-[270px] h-[232px] rounded-3xl border-2 px-5 py-4" :class="c.cls"
             :style="{ '--d': `${3.6 + i * 0.7}s` }">
          <div class="text-[22px] font-black text-white">{{ c.icon }} {{ c.title }}</div>
          <div class="mt-2 flex flex-col gap-2">
            <div v-for="row in c.rows" :key="row.k" class="flex items-start gap-2">
              <span class="shrink-0 px-2 py-0.5 rounded-md bg-black/40 font-mono text-[16px] font-black" :class="c.code" dir="ltr">{{ row.k }}</span>
              <span class="text-[16px] font-bold text-slate-200 leading-snug">{{ row.v }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ───── ⁦3-3⁩: front-end technologies ───── -->
    <div v-else class="absolute inset-0">
      <div class="absolute top-[152px] inset-x-0 flex justify-center gap-4" dir="rtl">
        <div v-for="(t, i) in techs" :key="t.name" class="sl-in w-[360px] h-[200px] rounded-3xl border-2 px-6 py-4 flex flex-col items-center text-center" :class="t.cls"
             :style="{ '--d': `${0.4 + i * 0.9}s` }">
          <span class="text-[40px] leading-none">{{ t.icon }}</span>
          <span class="mt-1 text-[32px] font-black font-mono" :class="t.text" dir="ltr">{{ t.name }}</span>
          <span class="sl-badge !text-[19px] border-white/20 bg-white/10 text-white">{{ t.role }}</span>
          <span class="mt-auto text-[17px] font-bold text-slate-300">يشبه: {{ t.analogy }}</span>
        </div>
      </div>
      <div class="absolute top-[372px] inset-x-0 flex justify-center">
        <span class="sl-in text-[21px] font-black text-slate-300" style="--d: 3.4s" dir="rtl">وما الذي يجعل الواجهة الأمامية الحديثة أفضل؟</span>
      </div>
      <div class="absolute top-[414px] inset-x-0 flex justify-center gap-4" dir="rtl">
        <div v-for="(m, i) in modern" :key="m.title" class="sl-in w-[360px] h-[146px] rounded-3xl border-2 px-5 py-3" :class="m.cls"
             :style="{ '--d': `${4 + i * 0.8}s` }">
          <div class="text-[21px] font-black text-white">{{ m.icon }} {{ m.title }} <span class="text-[17px]" :class="m.text">← {{ m.makes }}</span></div>
          <p class="mt-1 text-[17px] font-bold text-slate-200 leading-snug">{{ m.body }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SlidesTitle from '~/components/slides/Title.vue'

const props = defineProps<{ lesson: 1 | 2 | 3 }>()

const head = computed(() => [
  { icon: '🧱', title: 'ملخص الدرس ⁦3-1⁩: البنية العامة', sub: 'كيف يُبنى تطبيق الويب؟ ثلاث طبقات متعاونة' },
  { icon: '🔁', title: 'ملخص الدرس ⁦3-2⁩: طرق الاتصال', sub: 'كيف يتواصل العميل والخادم؟ طلب واستجابة وفق قواعد' },
  { icon: '🎨', title: 'ملخص الدرس ⁦3-3⁩: الواجهة الأمامية', sub: 'كيف تُبنى الصفحة؟ بنية ومظهر وسلوك' },
][props.lesson - 1]!)

const layers = [
  { icon: '🖥️', name: 'الواجهة الأمامية', where: 'المتصفح', verb: 'تعرض وتجمع', cls: 'border-violet-400/70 bg-violet-950/50', badge: 'border-violet-400/70 bg-violet-600/25 text-violet-100' },
  { icon: '⚙️', name: 'الواجهة الخلفية', where: 'الخادم', verb: 'تقرر وتعالج', cls: 'border-amber-400/70 bg-amber-950/40', badge: 'border-amber-400/70 bg-amber-600/25 text-amber-100' },
  { icon: '🗄️', name: 'قاعدة البيانات', where: 'طبقة البيانات', verb: 'تخزن وتسترجع', cls: 'border-sky-400/70 bg-sky-950/50', badge: 'border-sky-400/70 bg-sky-600/25 text-sky-100' },
]

const commCards = [
  { icon: '🌐', title: 'البروتوكول', cls: 'border-emerald-400/60 bg-emerald-950/40', code: 'text-emerald-300',
    rows: [{ k: 'HTTP', v: 'قواعد تبادل الرسائل' }, { k: 'HTTPS', v: 'HTTP عبر اتصال TLS آمن' }] },
  { icon: '📨', title: 'طريقة الطلب', cls: 'border-sky-400/60 bg-sky-950/45', code: 'text-sky-300',
    rows: [{ k: 'GET', v: 'طلب مورد أو بيانات' }, { k: 'POST', v: 'إرسال بيانات ليعالجها الخادم' }] },
  { icon: '📮', title: 'رمز الحالة', cls: 'border-amber-400/60 bg-amber-950/35', code: 'text-amber-300',
    rows: [{ k: '200', v: 'نجاح' }, { k: '404', v: 'المورد غير موجود' }, { k: '500', v: 'خطأ داخلي في الخادم' }] },
  { icon: '🧩', title: 'تبادل البيانات', cls: 'border-violet-400/60 bg-violet-950/45', code: 'text-violet-300',
    rows: [{ k: 'API', v: 'قواعد لطلب بيانات من برنامج آخر' }, { k: 'JSON', v: 'صيغة نصية للبيانات المهيكلة' }] },
]

const techs = [
  { icon: '🏗️', name: 'HTML', role: 'البنية', analogy: 'هيكل المبنى', cls: 'border-orange-400/70 bg-orange-950/40', text: 'text-orange-300' },
  { icon: '🎨', name: 'CSS', role: 'المظهر', analogy: 'الديكور', cls: 'border-sky-400/70 bg-sky-950/45', text: 'text-sky-300' },
  { icon: '⚡', name: 'JavaScript', role: 'السلوك', analogy: 'الكهرباء والسباكة', cls: 'border-yellow-400/70 bg-yellow-950/30', text: 'text-yellow-300' },
]
const modern = [
  { icon: '🏷️', title: 'HTML الدلالي', makes: 'ذات معنى', cls: 'border-orange-400/60 bg-orange-950/35', text: 'text-orange-300',
    body: 'عناصر مثل header و nav و main توضح وظيفة كل جزء لقارئ الشاشة.' },
  { icon: '📱', title: 'التصميم المتجاوب', makes: 'قابلة للتكيف', cls: 'border-sky-400/60 bg-sky-950/40', text: 'text-sky-300',
    body: 'يتكيف التخطيط تلقائيًا مع حجم الشاشة؛ ونهج الأولوية للجوال.' },
  { icon: '🧰', title: 'أطر العمل', makes: 'فعّالة', cls: 'border-emerald-400/60 bg-emerald-950/40', text: 'text-emerald-300',
    body: 'وظائف ومكونات جاهزة قابلة لإعادة الاستخدام، مثل React و Vue و Next.js.' },
]
</script>

<style scoped>
.msg { opacity: 0; }
.go { animation: goR 1.8s ease-in-out 1.4s forwards; }
.back { animation: goL 1.8s ease-in-out 2.6s forwards; }
@keyframes goR { 0% { left: 400px; opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { left: 880px; opacity: 0 } }
@keyframes goL { 0% { left: 880px; opacity: 0 } 10% { opacity: 1 } 90% { opacity: 1 } 100% { left: 400px; opacity: 0 } }
</style>
