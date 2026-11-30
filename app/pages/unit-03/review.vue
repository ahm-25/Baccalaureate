<template>
  <SlidesPlayer v-model:step="step" :steps="steps" :chapters="chapters" back-to="/unit-03" :glow="glow">
    <!-- ═════════════ COVER ═════════════ -->
    <Transition name="sl-frame">
      <div v-if="at('cover')" class="absolute inset-0 flex flex-col items-center justify-center text-center" dir="rtl">
        <div class="cover-icon relative w-[170px] h-[170px] mb-9 rounded-[44px] bg-gradient-to-br from-violet-500 via-sky-400 to-orange-400 flex items-center justify-center shadow-[0_0_80px_rgba(139,92,246,.45)]">
          <span class="text-[86px]">🧠</span>
          <span class="ring absolute inset-0 rounded-[44px] border-4 border-violet-300"></span>
        </div>
        <p class="text-sky-300 font-bold text-2xl tracking-wide mb-3">مراجعة الوحدة الثالثة</p>
        <h1 class="text-white font-black text-7xl leading-tight mb-8">تطبيقات الويب</h1>
        <div class="flex items-center gap-3">
          <span v-for="(t, i) in topics" :key="t" class="sl-in sl-badge border-white/15 bg-white/5 text-slate-100 !text-xl"
                :style="{ '--d': `${1.2 + i * 0.25}s` }">{{ t }}</span>
        </div>
        <p class="mt-12 text-slate-400 text-xl font-semibold">اضغط ▶ للتشغيل أو انقر للتقدّم خطوة بخطوة</p>
      </div>
    </Transition>

    <!-- ═════════════ CHAPTERS ═════════════ -->
    <RvRecap v-if="at('r1-key')" :lesson="1" />
    <RvQuiz v-if="at('r1-quiz')" v-bind="quizzes.r1" />
    <RvRecap v-if="at('r2-key')" :lesson="2" />
    <RvQuiz v-if="at('r2-quiz')" v-bind="quizzes.r2" />
    <RvRecap v-if="at('r3-key')" :lesson="3" />
    <RvQuiz v-if="at('r3-quiz')" v-bind="quizzes.r3" />
    <RvJourney v-if="inRange('jr-1', 'jr-3')" :f="step - S['jr-1']!" />
    <RvMistakes v-if="at('mistakes')" :f="0" />
    <RvTerms v-if="at('terms')" :f="0" />
    <RvQuiz v-if="at('complete')" v-bind="quizzes.complete" />
    <RvEssay v-if="inRange('essay-1', 'essay-2')" :f="step - S['essay-1']!" />

    <!-- ═════════════ CARDS ═════════════ -->
    <Transition name="sl-zoom" mode="out-in">
      <!-- Unit map -->
      <div v-if="at('map')" key="map" class="absolute inset-0" dir="rtl">
        <div class="absolute top-8 inset-x-0 text-center">
          <div class="text-5xl font-black text-white">🗺️ خريطة الوحدة</div>
          <p class="mt-2 text-xl font-bold text-slate-400">ثلاثة دروس… وثلاثة أسئلة تكمّل بعضها</p>
        </div>
        <div class="absolute top-[160px] inset-x-0 flex justify-center items-center gap-3">
          <template v-for="(l, i) in lessons" :key="l.num">
            <div class="sl-in w-[350px] h-[300px] rounded-3xl border-2 px-6 py-5 flex flex-col items-center text-center" :class="l.cls"
                 :style="{ '--d': `${0.4 + i * 1.2}s` }">
              <span class="text-[50px] leading-none">{{ l.icon }}</span>
              <span class="mt-2 px-3 py-0.5 rounded-full bg-white/15 text-[16px] font-black text-white">الدرس <span dir="ltr" class="inline-block">{{ l.num }}</span></span>
              <span class="mt-2 text-[25px] font-black text-white leading-tight">{{ l.title }}</span>
              <span class="mt-3 text-[21px] font-black" :class="l.text">{{ l.q }}</span>
              <span class="mt-auto text-[16px] font-bold text-slate-300">{{ l.keys }}</span>
            </div>
            <span v-if="i < 2" class="sl-fade text-[34px] font-black text-slate-500" :style="{ '--d': `${1 + i * 1.2}s` }">←</span>
          </template>
        </div>
        <div class="absolute top-[490px] inset-x-0 flex justify-center">
          <span class="sl-in sl-badge !text-[21px] border-amber-400/60 bg-amber-600/15 text-amber-100" style="--d: 4.4s">
            🧭 معًا: كيف يعمل تطبيق الويب… من الشاشة إلى قاعدة البيانات ثم العودة
          </span>
        </div>
      </div>

      <!-- Summary -->
      <div v-else-if="at('summary')" key="summary" class="absolute inset-0 flex flex-col items-center pt-[56px]" dir="rtl">
        <div class="sl-pop text-[56px] font-black text-white mb-2">⭐ الخلاصة</div>
        <p class="sl-in text-2xl font-bold text-slate-400 mb-6" style="--d: .3s">الوحدة في ثلاث جمل:</p>
        <div class="flex flex-col gap-4 w-[1100px]">
          <div v-for="(p, i) in summary" :key="i" class="sl-in flex items-center gap-5 rounded-3xl border-2 px-7 py-4"
               :class="p.cls" :style="{ '--d': `${0.8 + i * 1.4}s` }">
            <span class="text-5xl">{{ p.icon }}</span>
            <p class="text-[24px] font-black text-white leading-snug" v-html="p.text"></p>
          </div>
        </div>
      </div>
    </Transition>
  </SlidesPlayer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import SlidesPlayer, { type SlideStep } from '~/components/slides/Player.vue'
import RvRecap from '~/components/slides/unit03/review/Recap.vue'
import RvQuiz from '~/components/slides/unit03/review/Quiz.vue'
import RvJourney from '~/components/slides/unit03/review/Journey.vue'
import RvMistakes from '~/components/slides/unit03/review/Mistakes.vue'
import RvTerms from '~/components/slides/unit03/review/Terms.vue'
import RvEssay from '~/components/slides/unit03/review/Essay.vue'

definePageMeta({ layout: false })
useHead({ title: 'سلايدر مراجعة الوحدة الثالثة: تطبيقات الويب' })

/* ───────── Timeline ───────── (frames addressed by id; chapters get a local frame number) */
const steps: SlideStep[] = [
  { id: 'cover', caption: '', dur: 4000 },
  { id: 'map', caption: 'ثلاثة دروس: كيف يُبنى تطبيق الويب؟ وكيف يتواصل العميل والخادم؟ وكيف تُبنى الواجهة الأمامية؟', dur: 9000 },
  // ── Lesson ⁦3-1⁩ ──
  { id: 'r1-key', caption: 'الدرس ⁦3-1⁩: الواجهة الأمامية تعرض وتجمع، والواجهة الخلفية تقرر وتعالج، وقاعدة البيانات تخزن وتسترجع.', dur: 10000 },
  { id: 'r1-quiz', caption: 'اختبر نفسك: إلى أي طبقة تنتمي كل مهمة؟ فكّر قبل أن تظهر الإجابة.', dur: 11000 },
  // ── Lesson ⁦3-2⁩ ──
  { id: 'r2-key', caption: 'الدرس ⁦3-2⁩: العميل يطلب والخادم يستجيب عبر HTTP أو HTTPS، بطريقة GET أو POST، ورمز حالة يبيّن النتيجة، و API قد تعيد JSON.', dur: 12000 },
  { id: 'r2-quiz', caption: 'اختبر نفسك: ما المصطلح المناسب لكل موقف؟', dur: 11000 },
  // ── Lesson ⁦3-3⁩ ──
  { id: 'r3-key', caption: 'الدرس ⁦3-3⁩: HTML للبنية و CSS للمظهر و JavaScript للسلوك؛ والدلالية والتصميم المتجاوب والأطر تجعل الواجهة أفضل.', dur: 11000 },
  { id: 'r3-quiz', caption: 'اختبر نفسك: أي تقنية أو مفهوم يناسب كل وصف؟', dur: 11000 },
  // ── The whole unit in one request ──
  { id: 'jr-1', caption: 'الطلب: صفحة مبنية بـ HTML و CSS تستقبل كلمة البحث، ثم يرسل JavaScript طلب GET إلى API الخادم عبر HTTPS.', dur: 10500 },
  { id: 'jr-2', caption: 'المعالجة: الواجهة الخلفية تعالج الطلب وتطلب المنتجات من قاعدة البيانات، فتعيدها إليها.', dur: 10000 },
  { id: 'jr-3', caption: 'الاستجابة: يرد الخادم بالرمز 200 والنتائج بصيغة JSON، فيعرضها JavaScript بتصميم متجاوب يناسب الهاتف.', dur: 10500 },
  // ── Check yourself ──
  { id: 'mistakes', caption: 'أخطاء شائعة: الواجهة الخلفية على الخادم، و 500 خطأ داخلي لا صفحة مفقودة، و JSON للبيانات لا للمظهر.', dur: 13000 },
  { id: 'terms', caption: 'بنك المصطلحات: حاول أن تقول تعريف كل مصطلح قبل أن يظهر.', dur: 12000 },
  // ── Exam style ──
  { id: 'complete', caption: 'أكمل العبارات: من أسئلة الاختبار الشامل للوحدة.', dur: 11000 },
  { id: 'essay-1', caption: 'تطبيق الطقس: الأمامية تستقبل المدينة وتعرض التوقعات، والخلفية تبحث وتعالج، وقاعدة البيانات تخزن، وطريقة الطلب GET.', dur: 12000 },
  { id: 'essay-2', caption: 'HTML تحدد البنية كهيكل المبنى، و CSS تحدد المظهر كالديكور، و JavaScript تضيف السلوك كالكهرباء والسباكة.', dur: 10500 },
  { id: 'summary', caption: 'تطبيق الويب ثلاث طبقات، تتواصل بالطلب والاستجابة وفق HTTP، وتُبنى واجهته بـ HTML و CSS و JavaScript.', dur: 10000 },
]

const chapters = [
  { name: 'البداية', id: 'cover' },
  { name: 'الدرس ⁦3-1⁩', id: 'r1-key' },
  { name: 'الدرس ⁦3-2⁩', id: 'r2-key' },
  { name: 'الدرس ⁦3-3⁩', id: 'r3-key' },
  { name: 'طلب واحد', id: 'jr-1' },
  { name: 'اختبر نفسك', id: 'mistakes' },
  { name: 'نمط الامتحان', id: 'complete' },
]

const S = Object.fromEntries(steps.map((s, i) => [s.id, i])) as Record<string, number>
const step = ref(0)
const at = (id: string) => step.value === S[id]
const inRange = (a: string, b: string) => step.value >= S[a]! && step.value <= S[b]!

const glow = computed(() => {
  if (at('summary')) return 'bg-emerald-500/25'
  if (inRange('r1-key', 'r1-quiz')) return 'bg-violet-500/20'
  if (inRange('r3-key', 'r3-quiz')) return 'bg-orange-500/20'
  if (at('mistakes')) return 'bg-rose-500/20'
  return 'bg-sky-500/20'
})

const topics = ['🧱 البنية العامة', '🔁 طرق الاتصال', '🎨 الواجهة الأمامية', '📝 أسئلة الامتحان']

const lessons = [
  { num: '⁦3-1⁩', icon: '🧱', title: 'البنية العامة لتطبيقات الويب', q: 'كيف يُبنى التطبيق؟', keys: 'أمامية · خلفية · قاعدة بيانات',
    cls: 'border-violet-400/60 bg-violet-950/45', text: 'text-violet-300' },
  { num: '⁦3-2⁩', icon: '🔁', title: 'طرق اتصال تطبيقات الويب', q: 'كيف تتواصل أجزاؤه؟', keys: 'HTTP/HTTPS · GET/POST · رموز الحالة · API/JSON',
    cls: 'border-sky-400/60 bg-sky-950/45', text: 'text-sky-300' },
  { num: '⁦3-3⁩', icon: '🎨', title: 'أساسيات تقنية الواجهة الأمامية', q: 'كيف تُبنى الواجهة؟', keys: 'HTML · CSS · JavaScript · الدلالية · المتجاوب',
    cls: 'border-orange-400/60 bg-orange-950/40', text: 'text-orange-300' },
]

const violet = 'border-violet-400 bg-violet-600/30 text-violet-50'
const amber = 'border-amber-400 bg-amber-600/30 text-amber-50'
const sky = 'border-sky-400 bg-sky-600/30 text-sky-50'
const green = 'border-emerald-400 bg-emerald-600/30 text-emerald-50'
const rose = 'border-rose-400 bg-rose-600/30 text-rose-50'
const orange = 'border-orange-400 bg-orange-600/30 text-orange-50'
const yellow = 'border-yellow-400 bg-yellow-600/30 text-yellow-50'

const quizzes = {
  r1: { icon: '🧱', title: 'اختبر نفسك: الدرس ⁦3-1⁩', sub: 'إلى أي طبقة تنتمي كل مهمة؟', rows: [
    { text: '🛒 التحقق من المخزون في متجر إلكتروني', ans: '⚙️ الواجهة الخلفية', cls: amber },
    { text: '🎬 عرض شاشة تشغيل الفيديو', ans: '🖥️ الواجهة الأمامية', cls: violet },
    { text: '💬 تخزين علاقات المتابعة والرسائل', ans: '🗄️ قاعدة البيانات', cls: sky },
    { text: '🏥 التحقق من الأوقات المتاحة للحجز', ans: '⚙️ الواجهة الخلفية', cls: amber },
  ] },
  r2: { icon: '🔁', title: 'اختبر نفسك: الدرس ⁦3-2⁩', sub: 'ما المصطلح المناسب لكل موقف؟', answerWidth: 240, rows: [
    { text: 'إرسال محتويات نموذج التواصل إلى الخادم', ans: 'POST', cls: amber },
    { text: 'فتح رابط قديم لصفحة حُذفت', ans: '404', cls: rose },
    { text: 'صفحة تسجيل دخول تحمي كلمة المرور أثناء النقل', ans: '🔒 HTTPS', cls: green },
    { text: 'قواعد تسمح للواجهة الأمامية بطلب بيانات من خدمة خلفية', ans: '🧩 API', cls: violet },
  ] },
  r3: { icon: '🎨', title: 'اختبر نفسك: الدرس ⁦3-3⁩', sub: 'أي تقنية أو مفهوم يناسب كل وصف؟', rows: [
    { text: 'زر إعجاب يعدّ الضغطات ويحدّث جزءًا من الشاشة', ans: '⚡ JavaScript', cls: yellow },
    { text: 'تغيير ألوان الصفحة وخطوطها دون تغيير المحتوى', ans: '🎨 CSS', cls: sky },
    { text: 'وضع القائمة داخل nav والمحتوى داخل main', ans: '🏷️ HTML الدلالي', cls: orange },
    { text: 'عمود واحد على الهاتف وثلاثة أعمدة على الكمبيوتر', ans: '📱 التصميم المتجاوب', cls: green },
  ] },
  complete: { icon: '📝', title: 'أكمل العبارات', sub: 'من الاختبار الشامل للوحدة الثالثة', answerWidth: 240, rows: [
    { text: 'الجانب الذي يستقبل الطلبات من العملاء ويعالجها ويعيد الاستجابات يسمى …………', ans: 'الخادم', cls: amber },
    { text: 'الواجهة الأمامية تعرض وتجمع، والواجهة الخلفية ………… و …………', ans: 'تقرر · تعالج', cls: amber },
    { text: 'يساعد HTML الدلالي ………… على فهم بنية الصفحة والتنقل فيها.', ans: '🔊 قارئ الشاشة', cls: orange },
    { text: 'رمز حالة HTTP الذي يعني خطأً داخليًا في الخادم هو …………', ans: '500', cls: rose },
  ] },
}

const summary = [
  { icon: '🧱', cls: 'border-violet-400/60 bg-violet-950/40',
    text: 'تطبيق الويب <span class="text-violet-300">ثلاث طبقات</span>: أمامية تعرض وتجمع، وخلفية تقرر وتعالج، وقاعدة بيانات تخزن وتسترجع.' },
  { icon: '🔁', cls: 'border-sky-400/60 bg-sky-950/40',
    text: 'تتواصل بـ<span class="text-sky-300">الطلب والاستجابة</span> وفق HTTP أو HTTPS، بطريقة GET أو POST، ورمز حالة، و API تعيد JSON.' },
  { icon: '🎨', cls: 'border-orange-400/60 bg-orange-950/35',
    text: 'وتُبنى واجهته بـ<span class="text-orange-300">HTML</span> و <span class="text-sky-300">CSS</span> و <span class="text-yellow-300">JavaScript</span>، وتصبح أفضل بالدلالية والتصميم المتجاوب والأطر.' },
]
</script>

<style scoped>
.cover-icon { opacity: 0; animation: pop .5s cubic-bezier(.3,1.6,.5,1) .2s forwards, floaty 4s ease-in-out 1s infinite; }
@keyframes pop { from { opacity: 0; transform: scale(.3) } to { opacity: 1; transform: none } }
@keyframes floaty { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-12px) } }
.ring { animation: ring 2.2s ease-out infinite; }
@keyframes ring { 0% { transform: scale(1); opacity: .8 } 100% { transform: scale(1.5); opacity: 0 } }
</style>
