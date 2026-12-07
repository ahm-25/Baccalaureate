<template>
  <AssessmentsLessonView
    title="امتحان الوحدة الثالثة - النموذج الثاني"
    description="نموذج امتحان على الوحدة الثالثة (البنية العامة لتطبيقات الويب، طرق اتصال تطبيقات الويب، أساسيات تقنية الواجهة الأمامية) بأسئلة من التقييمات، محلول بالكامل. الدرجة الكلية: 30 درجة. الزمن: 45 دقيقة."
    icon="📝"
    badge="امتحانات مذكرة «عبد الناصر في البرمجة» - الصف الثاني البكالوريا"
    :show-final-quiz="false"
    :blocks="unit3Models[1]"
    :links="[
      { to: '/exams/it-unit-3-model-1', label: 'النموذج ⁦1⁩' },
      { to: '/exams/it-unit-3-model-3', label: 'النموذج ⁦3⁩' }
    ]"
  />
</template>

<script setup lang="ts">
import { unit3Models } from '~/data/lessons/second-baccalaureate/it/exams/unit-3-models';

useHead({
  title: 'امتحان الوحدة الثالثة - النموذج الثاني | البرمجة والذكاء الاصطناعي'
});
</script>
