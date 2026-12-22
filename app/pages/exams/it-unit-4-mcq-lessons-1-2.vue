<template>
  <AssessmentsLessonView
    title="50 سؤال اختيار من متعدد على الدرسين ⁦4-1⁩ و⁦4-2⁩"
    description="أسئلة جديدة محلولة بالكامل على الوحدة الرابعة، مخلوطة من الدرسين ⁦4-1⁩ (أنواع الوسائط وخصائصها) و⁦4-2⁩ (تصميم المعلومات وتجربة المستخدم)، أغلبها مواقف تطبيقية، مع شرح لكل إجابة."
    icon="🎯"
    badge="امتحانات مذكرة «عبد الناصر في البرمجة» - الصف الثاني البكالوريا"
    :show-final-quiz="false"
    :blocks="assessmentBlocks"
    :links="[
      { to: '/exams/it-lesson-4-2', label: 'امتحان الدرس ⁦4-2⁩' },
      { to: '/exams/it-lesson-4-3', label: 'امتحان الدرس ⁦4-3⁩' }
    ]"
  />
</template>

<script setup lang="ts">
import { assessmentBlocks } from '~/data/lessons/second-baccalaureate/it/exams/unit-4-mcq-lessons-1-2';

useHead({
  title: '50 سؤال اختيار من متعدد على الدرسين ⁦4-1⁩ و⁦4-2⁩ | البرمجة والذكاء الاصطناعي'
});
</script>
