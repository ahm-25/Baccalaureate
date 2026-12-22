<template>
  <div class="relative bg-slate-50 min-h-screen pb-24">
    <NuxtLink to="/unit-04/slides-2" class="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-500 text-white text-base font-black shadow-xl shadow-sky-500/40 hover:bg-sky-600 hover:-translate-y-0.5 transition-all">🎬 السلايدر المتحرك</NuxtLink>
    <DesignLesson14Hero />
    <DesignLesson14Objectives />
    <DesignLesson14LessonMap />
    <DesignLesson14OpeningQuestion />
    <DesignLesson14Persona />
    <DesignLesson14Wireframe />
    <DesignLesson14CrapPrinciples />
    <DesignLesson14UserCentered />
    <DesignLesson14StopThink />
    <DesignLesson14SolvedExample />
    <DesignLesson14ExamQuestion />
    <DesignLesson14Practice />
    <DesignLesson14ThinkEngineer />
    <DesignLesson14ApplyLearned />
    <DesignLesson14MainAnswer />
    <DesignLesson14Summary />
    <DesignLesson14Exercises />
    <section id="practice-quiz">
      <QuizQuestionArena
        v-if="practiceQuiz.length > 0"
        :questions="practiceQuiz"
        section-title="تصميم المعلومات وتجربة المستخدم"
        section-id="practice-quiz"
      />
    </section>
    <!-- 50 new MCQs on lessons 4-1 and 4-2 -->
    <div class="max-w-4xl mx-auto px-4 md:px-6 my-12">
      <NuxtLink
        to="/exams/it-unit-4-mcq-lessons-1-2"
        class="group flex items-center gap-4 rounded-3xl bg-gradient-to-l from-indigo-600 to-sky-500 p-6 text-white shadow-xl shadow-indigo-500/20 transition-all hover:-translate-y-1 hover:shadow-2xl"
      >
        <span class="text-4xl">🎯</span>
        <div class="flex-1 min-w-0">
          <h3 class="text-xl md:text-2xl font-black">50 سؤال اختيار من متعدد على الدرسين ⁦4-1⁩ و⁦4-2⁩</h3>
          <p class="text-sm md:text-base text-sky-50 font-semibold mt-1">أسئلة جديدة محلولة بالكامل، أغلبها مواقف تطبيقية، مع شرح لكل إجابة</p>
        </div>
        <span class="text-2xl transition-transform group-hover:-translate-x-1">&larr;</span>
      </NuxtLink>
    </div>
    <DesignLesson14Reflect />
    <DesignLesson14NextLesson />

    <!-- Navigation -->
    <div class="fixed top-24 left-6 z-40 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-slate-200 flex items-center p-2 gap-4">
      <NuxtLink to="/unit-04/lesson-01" class="text-slate-600 hover:text-indigo-600 transition-colors text-sm font-bold flex items-center gap-1">
        <span>&rarr;</span> السابق
      </NuxtLink>
      <div class="w-px h-4 bg-slate-300"></div>
      <button @click="toggleTeacherMode" class="text-indigo-700 font-bold hover:text-indigo-900 transition-colors flex items-center gap-2">
        <span class="text-lg">🖊️</span> وضع الشرح
      </button>
      <div class="w-px h-4 bg-slate-300"></div>
      <NuxtLink to="/unit-04/lesson-03" class="text-slate-600 hover:text-indigo-600 transition-colors text-sm font-bold flex items-center gap-1">
        التالي <span>&larr;</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useLesson } from "~/composables/useLesson";
import { useQuiz } from "~/composables/useQuiz";
import { useTeacherMode } from "~/composables/useTeacherMode";
import { lessonData } from "~/data/lessons/second-baccalaureate/design/lesson-14";
import { allQuestions } from "~/data/lessons/second-baccalaureate/design/lesson-14-questions";
import type { Question } from "~/data/lessons/second-baccalaureate/it/lesson-04-questions";

const { setSections, setLessonInfo, setCurrentSection, sections } = useLesson();
const { setQuestions } = useQuiz();
const { toggleTeacherMode } = useTeacherMode();

setLessonInfo(lessonData.courseTitle, lessonData.lessonTitle);
setSections(lessonData.sections);
setQuestions(lessonData.quiz);

const practiceQuiz = ref<Question[]>([]);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  practiceQuiz.value = allQuestions;

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const index = sections.value.findIndex((s: any) => s.id === id);
        if (index !== -1) {
          setCurrentSection(index);
        }
      }
    });
  }, { threshold: 0.3 });

  setTimeout(() => {
    document.querySelectorAll("section[id], header[id]").forEach((sec) => {
      if (observer) observer.observe(sec);
    });
  }, 500);
});

onUnmounted(() => {
  if (observer) observer.disconnect();
});
</script>
