import React from 'react';
import { cn } from '../../lib/utils';
import { Lightbulb, FileCheck2, Compass, Cpu, Rocket } from 'lucide-react';

interface Scene04Props {
  isRtl: boolean;
}

const steps = [
  {
    num: '01',
    icon: Lightbulb,
    titleEn: 'Understand the Idea',
    titleAr: 'أفهم الفكرة والمطلوب',
    descEn: 'I start by asking clear questions about what the app should do, who will use it, and what features matter most.',
    descAr: 'أبدأ بفهم واضح لهدف المشروع، ومن سيستخدمه، وما هي الميزات الأساسية المطلوبة فعلاً.',
    deliverableEn: 'Clear notes and goals',
    deliverableAr: 'ملخص واضح للمطلوب',
    color: 'cyan' as const,
  },
  {
    num: '02',
    icon: FileCheck2,
    titleEn: 'Define the Requirements',
    titleAr: 'أحدد المتطلبات التقنية',
    descEn: 'I list the pages, user roles, data models, and APIs needed so the scope is clear before coding starts.',
    descAr: 'أحدد الصفحات، وأدوار المستخدمين، والبيانات، وواجهات APIs المطلوبة حتى تكون الصورة واضحة قبل كتابة الكود.',
    deliverableEn: 'Feature list & API plan',
    deliverableAr: 'قائمة الميزات وخطة الـ APIs',
    color: 'blue' as const,
  },
  {
    num: '03',
    icon: Compass,
    titleEn: 'Plan the Interface',
    titleAr: 'أخطط شكل وتجربة الاستخدام',
    descEn: 'I organize the layout, navigation, and responsive screens so users can move through the app easily.',
    descAr: 'أنظم شكل الصفحات والتنقل والشاشات المتجاوبة ليسهل على المستخدم الوصول لكل ميزة.',
    deliverableEn: 'Layout & user flow',
    deliverableAr: 'هيكل الصفحات وتدفق الاستخدام',
    color: 'emerald' as const,
  },
  {
    num: '04',
    icon: Cpu,
    titleEn: 'Build and Test',
    titleAr: 'أبني الكود وأختبره',
    descEn: 'I develop the frontend screens, backend APIs, and database queries, then test flows in the browser and Postman.',
    descAr: 'أطوّر الواجهة الأمامية والـ Backend وقاعدة البيانات، ثم أختبر الميزات في المتصفح وعبر Postman.',
    deliverableEn: 'Working preview & tests',
    deliverableAr: 'نسخة عاملة ومختبرة',
    color: 'cyan' as const,
  },
  {
    num: '05',
    icon: Rocket,
    titleEn: 'Deliver and Improve',
    titleAr: 'أسلّم المشروع وأطوّر عليه',
    descEn: 'I share the finished work, walk through how it runs, and fix or adjust anything needed after review.',
    descAr: 'أسلّم العمل النهائي، وأوضح طريقة استخدامه، وأنفّذ أي تعديلات أو تحسينات لازمة بعد المراجعة.',
    deliverableEn: 'Final handover & updates',
    deliverableAr: 'تسليم نهائي وتعديلات لازمة',
    color: 'emerald' as const,
  },
];

const colorStyles = {
  cyan: {
    border: 'border-brand-cyan/40',
    num: 'text-brand-cyan',
    badge: 'border-brand-cyan/30 text-brand-cyan bg-brand-cyan/10',
    iconBg: 'bg-brand-cyan/10 text-brand-cyan',
  },
  blue: {
    border: 'border-brand-blue/40',
    num: 'text-brand-blue',
    badge: 'border-brand-blue/30 text-brand-blue bg-brand-blue/10',
    iconBg: 'bg-brand-blue/10 text-brand-blue',
  },
  emerald: {
    border: 'border-brand-emerald/40',
    num: 'text-brand-emerald',
    badge: 'border-brand-emerald/30 text-brand-emerald bg-brand-emerald/10',
    iconBg: 'bg-brand-emerald/10 text-brand-emerald',
  },
};

export const Scene04HowIWork: React.FC<Scene04Props> = ({ isRtl }) => {
  return (
    <section
      id="services-scene-04"
      aria-label={isRtl ? 'منهجية العمل' : 'How I Work'}
      className="relative overflow-hidden bg-brand-bg py-20 lg:py-28"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={cn('mb-14 max-w-2xl', isRtl ? 'text-right ml-auto' : 'text-left')}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-brand-blue font-bold tracking-[0.2em] uppercase">04</span>
            <span className="w-8 h-px bg-brand-blue/40" />
            <span className="font-mono text-xs text-brand-muted uppercase tracking-widest">
              {isRtl ? 'منهجية العمل' : 'How I Work'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-text leading-tight">
            {isRtl ? (
              <>
                خطوات واضحة…
                <br />
                <span className="text-brand-blue">من الفكرة الأولى وحتى الإطلاق الناجح.</span>
              </>
            ) : (
              <>
                A structured path.
                <br />
                <span className="text-brand-blue">From initial spark to confident launch.</span>
              </>
            )}
          </h2>
          <p className="text-brand-muted text-base mt-3 leading-relaxed">
            {isRtl
              ? 'الوضوح في التواصل أساس كل عمل ناجح. إليك الخطوات الخمس التي نتبعها معاً لتحويل متطلباتك إلى موقع حقيقي يعمل بثبات وسرعة.'
              : 'Clear communication from start to finish. Here is how I collaborate with you to turn your requirements into a working website.'}
          </p>
        </div>

        {/* 5-Step Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          
          {/* Subtle connecting datum line (hidden on mobile) */}
          <div
            className="hidden md:block absolute top-7 left-8 right-8 h-px bg-gradient-to-r from-brand-cyan/30 via-brand-blue/30 to-brand-emerald/30 -z-10"
            aria-hidden="true"
          />

          {steps.map((step) => {
            const c = colorStyles[step.color];
            const StepIcon = step.icon;

            return (
              <div
                key={step.num}
                className={cn(
                  'glass-panel rounded-2xl border p-5 flex flex-col justify-between transition-all duration-300 hover:border-brand-cyan/60 hover:bg-brand-surface/80',
                  c.border,
                  isRtl ? 'text-right' : 'text-left'
                )}
              >
                <div>
                  {/* Step header: icon + number */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center font-bold', c.iconBg)}>
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <span className={cn('font-mono font-bold text-sm', c.num)}>
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-brand-text mb-2">
                    {isRtl ? step.titleAr : step.titleEn}
                  </h3>

                  <p className="text-xs text-brand-muted leading-relaxed mb-4">
                    {isRtl ? step.descAr : step.descEn}
                  </p>
                </div>

                {/* Deliverable Pill */}
                <div className="pt-3 border-t border-brand-border/30">
                  <span className="block font-mono text-[9px] text-brand-muted uppercase mb-1">
                    {isRtl ? 'المخرجات الملموسة:' : 'Deliverable:'}
                  </span>
                  <span className={cn('block font-mono text-[10px] font-semibold leading-tight', c.num)}>
                    {isRtl ? step.deliverableAr : step.deliverableEn}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Continuity line */}
      <div className="flex justify-center mt-16" aria-hidden="true">
        <div className="w-px h-10 bg-gradient-to-b from-brand-blue/40 via-brand-emerald/40 to-transparent" />
      </div>
    </section>
  );
};
