<template>
  <!-- A quick-answer frame: each row shows a prompt, then its answer pops in after a pause for the class to think. -->
  <div class="absolute inset-0">
    <SlidesTitle :icon="icon" :title="title" :sub="sub" />
    <div class="absolute top-[150px] inset-x-0 flex flex-col items-center gap-4" dir="rtl">
      <div v-for="(r, i) in rows" :key="r.text" class="sl-in w-[1140px] h-[88px] rounded-3xl border-2 border-white/10 bg-slate-900/85 flex items-center gap-5 px-6"
           :style="{ '--d': `${0.3 + i * 0.3}s` }">
        <span class="w-11 h-11 rounded-full bg-slate-700 text-white text-xl font-black flex items-center justify-center shrink-0">{{ letters[i] }}</span>
        <p class="flex-1 text-[23px] font-bold text-slate-100 leading-snug">{{ r.text }}</p>
        <div class="relative h-[56px] shrink-0" :style="{ width: `${answerWidth}px` }">
          <span class="sl-out absolute inset-0 rounded-2xl border-2 border-dashed border-slate-500 text-2xl font-black text-slate-500 flex items-center justify-center"
                :style="{ '--d': `${2.6 + i * 1.8}s` }">؟</span>
          <span class="sl-pop absolute inset-0 rounded-2xl border-2 text-[21px] font-black flex items-center justify-center gap-2 whitespace-nowrap"
                :class="r.cls" :style="{ '--d': `${2.6 + i * 1.8}s` }">{{ r.ans }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import SlidesTitle from '~/components/slides/Title.vue'

withDefaults(defineProps<{
  icon: string
  title: string
  sub?: string
  rows: { text: string; ans: string; cls: string }[]
  answerWidth?: number
}>(), { answerWidth: 280 })

const letters = ['أ', 'ب', 'ج', 'د', 'هـ']
</script>
