import type { AssessmentBlock, EssayQuestion } from '../assessments/types';
import type { Question } from '../lesson-04-questions';
import { assessmentBlocks as lesson1 } from '../assessments/unit-03/lesson-01';
import { assessmentBlocks as lesson2 } from '../assessments/unit-03/lesson-02';
import { assessmentBlocks as lesson3 } from '../assessments/unit-03/lesson-03';
import { assessmentBlocks as unitExam } from './unit-3';
import { marksLabel } from '~/utils/marks';

// أربعة نماذج امتحانات على الوحدة الثالثة (تطبيقات الويب). كل نموذج من 30 درجة:
//   أولًا  اختر الإجابة الصحيحة   15 × 1 = 15 درجة
//   ثانيًا أجب عما يأتي            5 × 3 = 15 درجة
//
// أسئلة الاختيار: من تقييمات الدروس الثلاثة (كتاب «الأداءات والتقييمات») + سؤال من أسئلة الاختيار الخمسة
// في الاختبار الشامل على الوحدة (unit-3.ts). النماذج تحتاج 60 سؤالًا والمتاح 59 سؤالًا مختلفًا
// (سؤال XML في 3-2 مستبعد لأن له إجابتين)، لذلك يتكرر سؤال واحد فقط بين نموذجين باختيارات مختلفة الترتيب:
// «الفكرة الرئيسة للبنية العامة لتطبيقات الويب» (النموذجان 2 و4).
// الأسئلة المقالية: 4 أسئلة من التقييمات + سؤال خامس تطبيقي (موقف من الحياة يحدد فيه الطالب مهمة كل طبقة
// ويختار التقنية المناسبة)، على فكرة سؤال تطبيق الطقس في الاختبار الشامل.
// وفي النموذج الواحد لا يتكرر نفس المعنى.

const allBlocks = [...lesson1, ...lesson2, ...lesson3, ...unitExam];
const mcqById = new Map<string, Question>(allBlocks.flatMap(b => b.mcqs.map(q => [q.id, q] as const)));
const essayById = new Map<string, EssayQuestion>([
  ...allBlocks.flatMap(b => b.essays.map(q => [q.id, q] as const)),
  ...caseStudies().map(q => [q.id, q] as const)
]);

// الأسئلة التطبيقية (السؤال الخامس). الأول من الاختبار الشامل، والباقي جديدة على نفس الفكرة.
function caseStudies(): EssayQuestion[] {
  return [
    {
      id: 'u3-case-cart',
      text: 'متجر إلكتروني يضغط فيه العميل زر «أضف إلى السلة» فيزيد عدد المنتجات الظاهر على أيقونة السلة دون إعادة تحميل الصفحة كلها: حدّد مهمة كل طبقة من الطبقات الثلاث في هذه العملية، والتقنية التي تحدّث هذا الجزء من الشاشة.',
      answer: [
        'الواجهة الأمامية: عرض زر «أضف إلى السلة» واستقبال ضغطة العميل، ثم عرض العدد الجديد على أيقونة السلة.',
        'الواجهة الخلفية: التحقق من المخزون وإضافة المنتج إلى سلة العميل.',
        'قاعدة البيانات: تخزين معلومات المنتجات ومحتويات سلة العميل.',
        'التقنية: JavaScript، لأنها تُفعّل الاستجابة عند الضغط على الزر وتحدّث جزءًا فقط من الشاشة.'
      ]
    },
    {
      id: 'u3-case-signup',
      text: 'يملأ طالب نموذج الاشتراك في نشاط مدرسي على موقع المدرسة ويضغط «إرسال»: حدّد مهمة كل طبقة من الطبقات الثلاث، وطريقة طلب HTTP المناسبة لإرسال البيانات.',
      answer: [
        'الواجهة الأمامية: عرض نموذج الاشتراك واستقبال البيانات التي يكتبها الطالب، ثم عرض نتيجة الاشتراك.',
        'الواجهة الخلفية: التحقق من البيانات وتسجيل اشتراك الطالب في النشاط.',
        'قاعدة البيانات: تخزين بيانات المشتركين في النشاط.',
        'طريقة الطلب: POST، لأنها تُستخدم عادةً لإرسال بيانات ليعالجها الخادم (مثل محتويات نموذج).'
      ]
    },
    {
      id: 'u3-case-schedule',
      text: 'يفتح طالب تطبيق المدرسة على هاتفه فيظهر له جدول حصص اليوم: حدّد مهمة كل طبقة من الطبقات الثلاث، وحدّد العميل والخادم في هذا الموقف، ورمز الحالة الذي يعيده الخادم عند نجاح الطلب.',
      answer: [
        'الواجهة الأمامية: عرض جدول حصص اليوم على شاشة الطالب.',
        'الواجهة الخلفية: تحديد جدول الطالب حسب فصله واليوم وتجهيزه.',
        'قاعدة البيانات: تخزين جداول الفصول وبيانات الطلاب.',
        'العميل: تطبيق الهاتف الذي يرسل الطلب، والخادم: يستقبل الطلب ويعالجه ويعيد الاستجابة. رمز الحالة: 200 (نجاح).'
      ]
    }
  ];
}

function pick<T>(source: Map<string, T>, ids: string[]): T[] {
  return ids.map(id => {
    const question = source.get(id);
    if (!question) throw new Error(`Unknown unit-3 assessment question id: ${id}`);
    return question;
  });
}

export const TOTAL_MARKS = 30;
export const DURATION = '45 دقيقة';
const MCQ_MARKS = 1;
const ESSAY_MARKS = 3;

interface ModelSpec {
  mcqs: string[];
  essays: string[];
}

const specs: ModelSpec[] = [
  {
    mcqs: [
      'as31-p1c-m1', 'as31-p1h-m1', 'as31-p2c-m2', 'as31-c-m4',
      'as32-p1c-m1', 'as32-p1h-m1', 'as32-p2c-m1', 'as32-p2h-m2', 'as32-c-m3', 'exu3-q5',
      'as33-p1c-m1', 'as33-p1h-m1', 'as33-p2c-m2', 'as33-p2h-m2', 'as33-c-m2'
    ],
    essays: ['as31-b-e1', 'as31-p1h-e2', 'as32-p2h-e2', 'as33-c-e1', 'exu3-q15']
  },
  {
    mcqs: [
      'as31-p1c-m2', 'as31-p2c-m1', 'as31-p2h-m1', 'as31-c-m1', 'exu3-q1',
      'as32-p1c-m2', 'as32-p1h-m2', 'as32-p2c-m2', 'as32-p2h-m1', 'as32-c-m2',
      'as33-p1h-m2', 'as33-p2c-m1', 'as33-c-m3', 'as33-p2h-m1', 'as33-b-m4'
    ],
    essays: ['as31-p1h-e1', 'as31-c-e3', 'as32-p1h-e1', 'as33-p2c-e2', 'u3-case-cart']
  },
  {
    mcqs: [
      'as31-a-m1', 'as31-p2h-m2', 'as31-a-m3', 'as31-c-m3',
      'as32-a-m1', 'as32-b-m1', 'as32-a-m4', 'as32-a-m3', 'exu3-q3',
      'as33-b-m1', 'as33-a-m2', 'as33-a-m3', 'as33-a-m4', 'as33-c-m4', 'exu3-q4'
    ],
    essays: ['as31-p2h-e2', 'as32-b-e2', 'as32-a-e2', 'as33-p1h-e2', 'u3-case-signup']
  },
  {
    mcqs: [
      'as31-a-m2', 'as31-p1h-m2', 'as31-c-m2', 'as31-a-m4',
      'as32-b-m2', 'as32-c-m1', 'as32-b-m3', 'as32-c-m4', 'as32-a-m2', 'exu3-q2',
      'as33-a-m1', 'as33-c-m1', 'as33-b-m2', 'as33-b-m3', 'as33-p1c-m2'
    ],
    essays: ['as31-a-e4', 'as31-a-e1', 'as32-c-e3', 'as33-p2h-e1', 'u3-case-schedule']
  }
];

export const unit3Models: AssessmentBlock[][] = specs.map((spec, i) => {
  const mcqTotal = spec.mcqs.length * MCQ_MARKS;
  const essayTotal = spec.essays.length * ESSAY_MARKS;
  if (mcqTotal + essayTotal !== TOTAL_MARKS) {
    throw new Error(`Unit 3 model ${i + 1} totals ${mcqTotal + essayTotal} marks, expected ${TOTAL_MARKS}`);
  }

  const essays = pick(essayById, spec.essays).map(essay => ({ ...essay, marks: ESSAY_MARKS }));

  return [
    {
      id: `u3m${i + 1}-mcq`,
      period: `${spec.mcqs.length} سؤالًا × ${marksLabel(MCQ_MARKS)} = ${marksLabel(mcqTotal)}`,
      title: `أولًا: اختر الإجابة الصحيحة (${marksLabel(mcqTotal)})`,
      quizTitle: `أولًا: اختر الإجابة الصحيحة (${marksLabel(MCQ_MARKS)} لكل سؤال)`,
      essays: [],
      mcqs: pick(mcqById, spec.mcqs)
    },
    {
      id: `u3m${i + 1}-essay`,
      period: `${spec.essays.length} أسئلة × ${marksLabel(ESSAY_MARKS)} = ${marksLabel(essayTotal)}`,
      title: `ثانيًا: أجب عما يأتي (${marksLabel(essayTotal)})`,
      essaysTitle: '✍️ الأسئلة المقالية',
      essays,
      mcqs: []
    }
  ];
});
