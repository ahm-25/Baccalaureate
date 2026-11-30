<template>
  <div class="min-h-screen bg-background py-32 px-4">
    <div class="max-w-4xl mx-auto text-center mb-16">
      <div class="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-primary to-accent text-white text-4xl shadow-xl shadow-primary/20 mb-6">
        🌐
      </div>
      <h1 class="text-4xl md:text-5xl font-black text-maintext mb-4">الوحدة الثالثة: تطبيقات الويب</h1>
      <p class="text-lg text-mutedtext font-bold max-w-2xl mx-auto leading-relaxed">
        دروس الوحدة الثالثة بترتيب كتاب البرمجة والذكاء الاصطناعي — الصف الثاني البكالوريا
      </p>
    </div>

    <div class="max-w-4xl mx-auto space-y-4">
      <NuxtLink
        v-for="item in lessons"
        :key="item.to"
        :to="item.to"
        class="group glass-panel p-5 flex items-center gap-4 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">{{ item.icon }}</span>
        <div class="flex-1 min-w-0">
          <span class="text-sm font-black text-primary">{{ item.label }}</span>
          <h2 class="text-lg font-black text-maintext group-hover:text-primary transition-colors">{{ item.title }}</h2>
        </div>
        <span class="text-primary opacity-0 group-hover:opacity-100 transition-opacity">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-03/slides"
        class="group mt-8 glass-panel p-5 flex items-center gap-4 border-2 border-sky-300/40 hover:border-sky-400/60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">🎬</span>
        <div class="flex-1 min-w-0">
          <h2 class="text-lg font-black text-sky-600">سلايدر الدرس ⁦3-1⁩: البنية العامة لتطبيقات الويب</h2>
          <p class="text-sm text-mutedtext font-semibold">الطبقات الثلاث · تدفق الطلب · تطبيقات مألوفة · فكّر كمهندس</p>
        </div>
        <span class="text-sky-600">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-03/slides-2"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-sky-300/40 hover:border-sky-400/60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">🎬</span>
        <div class="flex-1 min-w-0">
          <h2 class="text-lg font-black text-sky-600">سلايدر الدرس ⁦3-2⁩: طرق اتصال تطبيقات الويب</h2>
          <p class="text-sm text-mutedtext font-semibold">العميل والخادم · HTTP و HTTPS · GET و POST · رموز الحالة · API و JSON</p>
        </div>
        <span class="text-sky-600">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-03/slides-3"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-sky-300/40 hover:border-sky-400/60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">🎬</span>
        <div class="flex-1 min-w-0">
          <h2 class="text-lg font-black text-sky-600">سلايدر الدرس ⁦3-3⁩: أساسيات تقنية الواجهة الأمامية</h2>
          <p class="text-sm text-mutedtext font-semibold">HTML و CSS و JavaScript · HTML الدلالية · التصميم المتجاوب · أطر العمل</p>
        </div>
        <span class="text-sky-600">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-03/review"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-amber-300/50 hover:border-amber-400/70 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">🧠</span>
        <div class="flex-1 min-w-0">
          <h2 class="text-lg font-black text-amber-600">سلايدر مراجعة الوحدة الثالثة</h2>
          <p class="text-sm text-mutedtext font-semibold">ملخص الدروس الثلاثة · الوحدة في طلب واحد · أخطاء شائعة · أسئلة على نمط الامتحان</p>
        </div>
        <span class="text-amber-600">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-03/assessments"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">📝</span>
        <div class="flex-1 min-w-0">
          <h2 class="text-lg font-black text-primary">كتاب الأداءات والتقييمات</h2>
          <p class="text-sm text-mutedtext font-semibold">أسئلة تقييمات دروس الوحدة الثالثة محلولة بالكامل</p>
        </div>
        <span class="text-primary">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-04"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">🎨</span>
        <h2 class="flex-1 text-lg font-black text-accent">الوحدة الرابعة: تصميم الويب والوسائط</h2>
        <span class="text-accent">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-02"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-accent">&rarr;</span>
        <h2 class="flex-1 text-lg font-black text-accent">الوحدة الثانية: الأمن السيبراني</h2>
        <span class="text-3xl">🛡️</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
// ⁦…⁩ keep lesson numbers such as 3-1 from flipping to 1-3 inside Arabic text
const lessons = [
  { to: '/unit-03/lesson-01', icon: '🧱', label: 'الدرس ⁦3-1⁩', title: 'البنية العامة لتطبيقات الويب' },
  { to: '/unit-03/lesson-02', icon: '🔁', label: 'الدرس ⁦3-2⁩', title: 'طرق اتصال تطبيقات الويب' },
  { to: '/unit-03/lesson-03', icon: '🎨', label: 'الدرس ⁦3-3⁩', title: 'أساسيات تقنية الواجهة الأمامية' },
];

// The lesson bar keeps the last visited lesson's info unless this page sets its own
const { setLessonInfo, setSections } = useLesson();
setLessonInfo('تانية بكالوريا', 'الوحدة الثالثة: تطبيقات الويب');
setSections([]);

useHead({
  title: 'الوحدة الثالثة: تطبيقات الويب | البرمجة والذكاء الاصطناعي'
});
</script>
