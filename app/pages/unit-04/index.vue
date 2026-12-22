<template>
  <div class="min-h-screen bg-background py-32 px-4">
    <div class="max-w-4xl mx-auto text-center mb-16">
      <div class="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-primary to-accent text-white text-4xl shadow-xl shadow-primary/20 mb-6">
        🎨
      </div>
      <h1 class="text-4xl md:text-5xl font-black text-maintext mb-4">الوحدة الرابعة: تصميم الويب والوسائط</h1>
      <p class="text-lg text-mutedtext font-bold max-w-2xl mx-auto leading-relaxed">
        دروس الوحدة الرابعة بترتيب كتاب البرمجة والذكاء الاصطناعي — الصف الثاني البكالوريا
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
        v-for="(s, i) in sliders"
        :key="s.to"
        :to="s.to"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-sky-300/40 hover:border-sky-400/60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        :class="{ 'mt-8': i === 0 }"
      >
        <span class="text-3xl">🎬</span>
        <div class="flex-1 min-w-0">
          <h2 class="text-lg font-black text-sky-600">{{ s.title }}</h2>
          <p class="text-sm text-mutedtext font-semibold">{{ s.sub }}</p>
        </div>
        <span class="text-sky-600">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-04/assessments"
        class="group mt-8 glass-panel p-5 flex items-center gap-4 border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">📝</span>
        <div class="flex-1 min-w-0">
          <h2 class="text-lg font-black text-primary">كتاب الأداءات والتقييمات</h2>
          <p class="text-sm text-mutedtext font-semibold">أسئلة تقييمات دروس الوحدة الرابعة محلولة بالكامل</p>
        </div>
        <span class="text-primary">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/exams/it-unit-4-mcq-lessons-1-2"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-indigo-300/40 hover:border-indigo-400/60 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-3xl">🎯</span>
        <div class="flex-1 min-w-0">
          <h2 class="text-lg font-black text-indigo-600">50 سؤال اختيار من متعدد على الدرسين ⁦4-1⁩ و⁦4-2⁩</h2>
          <p class="text-sm text-mutedtext font-semibold">أسئلة جديدة محلولة بالكامل مع شرح لكل إجابة</p>
        </div>
        <span class="text-indigo-600">&larr;</span>
      </NuxtLink>

      <NuxtLink
        to="/unit-03"
        class="group glass-panel p-5 flex items-center gap-4 border-2 border-accent/20 hover:border-accent/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        <span class="text-accent">&rarr;</span>
        <h2 class="flex-1 text-lg font-black text-accent">الوحدة الثالثة: تطبيقات الويب</h2>
        <span class="text-3xl">🌐</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
// ⁦…⁩ keep lesson numbers such as 4-1 from flipping to 1-4 inside Arabic text
const lessons = [
  { to: '/unit-04/lesson-01', icon: '📺', label: 'الدرس ⁦4-1⁩', title: 'أنواع الوسائط وخصائصها' },
  { to: '/unit-04/lesson-02', icon: '🧭', label: 'الدرس ⁦4-2⁩', title: 'تصميم المعلومات وتجربة المستخدم للمواقع الإلكترونية' },
  { to: '/unit-04/lesson-03', icon: '📊', label: 'الدرس ⁦4-3⁩', title: 'طرق تقييم المواقع الإلكترونية' },
  { to: '/unit-04/lesson-04', icon: '🔄', label: 'الدرس ⁦4-4⁩', title: 'عملية التحسين التكراري للمواقع الإلكترونية' },
];

const sliders = [
  { to: '/unit-04/slides-1', title: 'سلايدر الدرس ⁦4-1⁩: أنواع الوسائط وخصائصها', sub: 'عرض متحرك خطوة بخطوة لأفكار الدرس' },
  { to: '/unit-04/slides-2', title: 'سلايدر الدرس ⁦4-2⁩: تصميم المعلومات وتجربة المستخدم', sub: 'عرض متحرك خطوة بخطوة لأفكار الدرس' },
  { to: '/unit-04/slides-3', title: 'سلايدر الدرس ⁦4-3⁩: طرق تقييم المواقع الإلكترونية', sub: 'عرض متحرك خطوة بخطوة لأفكار الدرس' },
  { to: '/unit-04/slides-4', title: 'سلايدر الدرس ⁦4-4⁩: عملية التحسين التكراري', sub: 'عرض متحرك خطوة بخطوة لأفكار الدرس' },
];

// The lesson bar keeps the last visited lesson's info unless this page sets its own
const { setLessonInfo, setSections } = useLesson();
setLessonInfo('تانية بكالوريا', 'الوحدة الرابعة: تصميم الويب والوسائط');
setSections([]);

useHead({
  title: 'الوحدة الرابعة: تصميم الويب والوسائط | البرمجة والذكاء الاصطناعي'
});
</script>
