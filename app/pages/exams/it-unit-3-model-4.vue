<template>
  <AssessmentsLessonView
    title="امتحان الوحدة الثالثة - النموذج الرابع"
    description="نموذج امتحان على الوحدة الثالثة (البنية العامة لتطبيقات الويب، طرق اتصال تطبيقات الويب، أساسيات تقنية الواجهة الأمامية) بأسئلة من التقييمات، محلول بالكامل. الدرجة الكلية: 30 درجة. الزمن: 45 دقيقة."
    icon="📝"
    badge="امتحانات مذكرة «عبد الناصر في البرمجة» - الصف الثاني البكالوريا"
    :show-final-quiz="false"
    :blocks="unit3Models[3]"
    :links="[
      { to: '/exams/it-unit-3-model-3', label: 'النموذج ⁦3⁩' },
      { to: '/exams/it-lesson-4-1', label: 'امتحان الدرس ⁦4-1⁩' }
    ]"
  />
</template>

<script setup lang="ts">
import { unit3Models } from '~/data/lessons/second-baccalaureate/it/exams/unit-3-models';

useHead({
  title: 'امتحان الوحدة الثالثة - النموذج الرابع | البرمجة والذكاء الاصطناعي'
});
</script>
