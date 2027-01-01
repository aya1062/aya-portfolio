import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface Scene04Props {
  isRtl: boolean;
}

interface Milestone {
  id: number;
  labelEn: string;
  labelAr: string;
  descEn: string;
  descAr: string;
  icon: string;
  color: 'cyan' | 'blue' | 'emerald';
  tagEn: string;
  tagAr: string;
  skills: string[];
}

const milestones: Milestone[] = [
  {
    id: 1,
    labelEn: 'B.Sc. Business Administration — Aswan University',
    labelAr: 'بكالوريوس إدارة الأعمال — جامعة أسوان',
    descEn: 'Faculty of Commerce (2018–2022), Grade: Very Good. Built a solid foundation in structured thinking, accounting, and how businesses operate.',
    descAr: 'كلية التجارة (2018–2022)، تقدير جيد جداً. أساس قوي في التفكير المنظم والمحاسبة وفهم كيفية سير الأعمال.',
    icon: '∑',
    color: 'cyan',
    tagEn: '2018 – 2022',
    tagAr: '2018 – 2022',
    skills: ['Business Administration', 'Accounting', 'Very Good', 'Analytical Thinking'],
  },
  {
    id: 2,
    labelEn: 'Community & Tech Volunteering — GDSC & UCCD',
    labelAr: 'العمل التطوعي — GDSC وUCCD أسوان',
    descEn: 'Volunteered with GDSC Aswan (2020–2021) organizing tech events, and with UCCD Aswan (2020–2022) coordinating student activities and communication.',
    descAr: 'متطوعة في نادي مطوري Google (GDSC أسوان، 2020–2021) لتنظيم فعاليات تقنية، وفي المركز الجامعي للتطوير المهني (UCCD أسوان، 2020–2022).',
    icon: '◈',
    color: 'blue',
    tagEn: '2020 – 2022',
    tagAr: '2020 – 2022',
    skills: ['GDSC Aswan', 'UCCD Aswan', 'Event Coordination', 'Communication'],
  },
  {
    id: 3,
    labelEn: 'Administrator & Inventory Accountant — El Batal Store',
    labelAr: 'مسؤولة إدارية ومحاسبة مخزون — متجر البطل',
    descEn: 'Luxor, Egypt (2023–Present). Managed website operations, orders, and inventory records. Built Excel VBA automation reducing a 3-hour recurring task to ~10 minutes.',
    descAr: 'الأقصر، مصر (2023 – حتى الآن). إدارة عمليات الموقع والطلبات والمخزون، وأتمتة مهمة متكررة بـ Excel VBA من ~3 ساعات إلى ~10 دقائق.',
    icon: 'fx',
    color: 'emerald',
    tagEn: '2023 – Present',
    tagAr: '2023 – حتى الآن',
    skills: ['Excel VBA & Automation', 'Inventory Workflows', 'Website Ops', 'Reporting'],
  },
  {
    id: 4,
    labelEn: 'ITI Aswan — Software Fundamentals Track',
    labelAr: 'معهد ITI أسوان — مسار أساسيات البرمجيات',
    descEn: 'Intensive Code Camp (Dec 2024 – Mar 2025). Studied software engineering fundamentals, data structures, algorithms, databases, and OOP concepts.',
    descAr: 'معسكر مكثّف (ديسمبر 2024 – مارس 2025). دراسة أساسيات هندسة البرمجيات وهياكل البيانات والخوارزميات وقواعد البيانات وOOP.',
    icon: '</>',
    color: 'cyan',
    tagEn: 'Dec 2024 – Mar 2025',
    tagAr: 'ديسمبر 2024 – مارس 2025',
    skills: ['Data Structures', 'Algorithms', 'Databases & SQL', 'OOP'],
  },
  {
    id: 5,
    labelEn: 'ITI Aswan — Frontend & Cross-Platform Track',
    labelAr: 'معهد ITI أسوان — مسار الواجهات والتطبيقات',
    descEn: 'Intensive Code Camp (Apr 2025 – Jul 2025). Trained in frontend and cross-platform development, building practical projects with React.js and modern JavaScript.',
    descAr: 'معسكر مكثّف (أبريل 2025 – يوليو 2025). التدريب العملي على تطوير الواجهات الأمامية والتطبيقات باستخدام React.js وJavaScript الحديثة.',
    icon: '⚛',
    color: 'blue',
    tagEn: 'Apr 2025 – Jul 2025',
    tagAr: 'أبريل 2025 – يوليو 2025',
    skills: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit'],
  },
  {
    id: 6,
    labelEn: 'Freelance & Portfolio Projects (MERN & WordPress)',
    labelAr: 'مشاريع العمل الحر — MERN Stack وWordPress',
    descEn: 'Building full-stack web apps, backend APIs, and WordPress websites — including Lamar Park, HIXA, ReD Global Platform, and Marafee Chalets.',
    descAr: 'تطوير تطبيقات الويب بـ MERN Stack وواجهات الـ Backend، إلى جانب مواقع WordPress — ومنها لامار بارك وهيكسا ومنصة ReD Global وشاليهات مرافي.',
    icon: '⬡',
    color: 'emerald',
    tagEn: 'Freelance',
    tagAr: 'عمل حر',
    skills: ['React.js', 'Node.js & Express', 'MongoDB', 'WordPress & Elementor'],
  },
];

const colorConfig = {
  cyan: {
    border: 'border-brand-cyan/40',
    activeBorder: 'border-brand-cyan',
    bg: 'bg-brand-cyan/10',
    activeBg: 'bg-brand-cyan/15',
    text: 'text-brand-cyan',
    dot: 'bg-brand-cyan shadow-[0_0_12px_rgba(34,211,238,0.8)]',
    tag: 'border-brand-cyan/40 text-brand-cyan bg-brand-cyan/10',
    accentGrad: 'from-brand-cyan via-brand-blue to-transparent',
  },
  blue: {
    border: 'border-brand-blue/40',
    activeBorder: 'border-brand-blue',
    bg: 'bg-brand-blue/10',
    activeBg: 'bg-brand-blue/15',
    text: 'text-brand-blue',
    dot: 'bg-brand-blue shadow-[0_0_12px_rgba(56,189,248,0.8)]',
    tag: 'border-brand-blue/40 text-brand-blue bg-brand-blue/10',
    accentGrad: 'from-brand-blue via-brand-cyan to-transparent',
  },
  emerald: {
    border: 'border-brand-emerald/40',
    activeBorder: 'border-brand-emerald',
    bg: 'bg-brand-emerald/10',
    activeBg: 'bg-brand-emerald/15',
    text: 'text-brand-emerald',
    dot: 'bg-brand-emerald shadow-[0_0_12px_rgba(52,211,153,0.8)]',
    tag: 'border-brand-emerald/40 text-brand-emerald bg-brand-emerald/10',
    accentGrad: 'from-brand-emerald via-brand-cyan to-transparent',
  },
};

export const Scene04Growth: React.FC<Scene04Props> = ({ isRtl }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [activeMilestone, setActiveMilestone] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setActiveMilestone(0);
      return;
    }

    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Headline reveal
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Milestone cards stagger reveal & active state triggers
      milestones.forEach((_, i) => {
        gsap.fromTo(
          `.s4-card-${i}`,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: `.s4-card-${i}`,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        ScrollTrigger.create({
          trigger: `.s4-card-${i}`,
          start: 'top 65%',
          end: 'bottom 45%',
          onEnter: () => setActiveMilestone(i),
          onEnterBack: () => setActiveMilestone(i),
        });
      });

      // Progress rail fill linked to scroll
      gsap.fromTo(
        '.s4-rail-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: '.s4-timeline-container',
            start: 'top 70%',
            end: 'bottom 35%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isRtl]);

  const currentMilestone = milestones[activeMilestone];
  const activeColor = colorConfig[currentMilestone.color];

  return (
    <section
      ref={sectionRef}
      id="about-scene-04"
      aria-label={isRtl ? 'النمو' : 'The Growth'}
      className="relative overflow-hidden bg-brand-bg py-16 lg:py-24"
    >
      {/* Ambient background glows */}
      <div
        className="absolute top-1/4 left-10 w-[400px] h-[400px] rounded-full bg-brand-cyan/6 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full bg-brand-emerald/6 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className={cn('mb-12 max-w-2xl', isRtl ? 'text-right ml-auto' : 'text-left')}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-brand-emerald font-bold tracking-[0.2em] uppercase">04</span>
            <span className="w-8 h-px bg-brand-emerald/40" />
            <span className="font-mono text-xs text-brand-muted uppercase tracking-widest">
              {isRtl ? 'المسار والخبرات' : 'My Path'}
            </span>
          </div>

          <h2
            ref={headlineRef}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-text leading-tight"
          >
            {isRtl ? (
              <>
                أتعلّم، وأجرّب، وأبني…
                <br />
                <span className="text-brand-emerald">وأتطور مع كل خطوة.</span>
              </>
            ) : (
              <>
                Learning.
                <span className="text-brand-blue"> Building.</span>
                <br />
                <span className="text-brand-emerald">Evolving with purpose.</span>
              </>
            )}
          </h2>
        </div>

        {/* Sticky Split Grid on Desktop, Vertical on Mobile */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start s4-timeline-container">

          {/* Desktop Sticky Showcase Panel */}
          <div
            className={cn(
              'hidden lg:block lg:col-span-5 sticky top-28',
              isRtl ? 'lg:order-2 text-right' : 'lg:order-1 text-left'
            )}
          >
            <div className="glass-panel rounded-2xl border border-brand-border/60 p-6 sm:p-8 shadow-xl relative overflow-hidden">
              {/* Header status */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-brand-border/30">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-brand-cyan">
                    {isRtl
                      ? `محطة ${String(currentMilestone.id).padStart(2, '0')} / 06`
                      : `STAGE ${String(currentMilestone.id).padStart(2, '0')} / 06`}
                  </span>
                </div>
                <span className={cn('font-mono text-[11px] px-2.5 py-0.5 rounded-full border', activeColor.tag)}>
                  {isRtl ? currentMilestone.tagAr : currentMilestone.tagEn}
                </span>
              </div>

              {/* Active icon showcase */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className={cn(
                    'w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono text-xl font-bold transition-all duration-300',
                    activeColor.activeBorder,
                    activeColor.activeBg,
                    activeColor.text,
                    'shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                  )}
                >
                  {currentMilestone.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-text">
                    {isRtl ? currentMilestone.labelAr : currentMilestone.labelEn}
                  </h3>
                  <span className="font-mono text-xs text-brand-muted">
                    {isRtl ? 'المحطة النشطة' : 'Current Focus'}
                  </span>
                </div>
              </div>

              {/* In-depth narrative */}
              <p className="text-brand-muted text-sm sm:text-base leading-relaxed mb-6">
                {isRtl ? currentMilestone.descAr : currentMilestone.descEn}
              </p>

              {/* Skills and competencies */}
              <div className="space-y-2">
                <span className="block font-mono text-[10px] text-brand-muted/80 uppercase tracking-widest">
                  {isRtl ? 'المهارات والركائز المكتسبة:' : 'Key Competencies:'}
                </span>
                <div className={cn('flex flex-wrap gap-1.5', isRtl && 'justify-end')}>
                  {currentMilestone.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-brand-surface/70 border border-brand-border/40 text-brand-text/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mini progress bar inside panel */}
              <div className="mt-6 pt-4 border-t border-brand-border/30">
                <div className="w-full bg-brand-surface/80 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-emerald transition-all duration-300"
                    style={{ width: `${(currentMilestone.id / milestones.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Milestone Cards */}
          <div
            className={cn(
              'lg:col-span-7 relative',
              isRtl ? 'lg:order-1' : 'lg:order-2'
            )}
          >
            {/* Vertical timeline rail */}
            <div
              className={cn(
                'absolute top-4 bottom-4 w-0.5 bg-brand-border/30',
                isRtl ? 'right-5 sm:right-6' : 'left-5 sm:left-6'
              )}
              aria-hidden="true"
            >
              <div
                className="s4-rail-fill absolute top-0 inset-x-0 bg-gradient-to-b from-brand-cyan via-brand-blue to-brand-emerald origin-top"
                style={{ height: '100%' }}
              />
            </div>

            {/* Milestones list */}
            <div className="space-y-6">
              {milestones.map((m, i) => {
                const c = colorConfig[m.color];
                const isActive = activeMilestone === i;

                return (
                  <div
                    key={m.id}
                    onClick={() => setActiveMilestone(i)}
                    className={cn(
                      `s4-card-${i} relative flex items-start gap-4 sm:gap-6 cursor-pointer group transition-all duration-300`,
                      isRtl ? 'text-right pr-2 sm:pr-3' : 'pl-2 sm:pl-3 text-left'
                    )}
                  >
                    {/* Node indicator on the rail */}
                    <div
                      className={cn(
                        'relative z-10 shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold transition-all duration-300',
                        isActive
                          ? [c.activeBorder, c.activeBg, c.text, 'scale-110 shadow-lg']
                          : 'border-brand-border/50 bg-brand-surface text-brand-muted hover:border-brand-muted'
                      )}
                    >
                      {m.icon}
                    </div>

                    {/* Milestone content card with clear contrast */}
                    <div
                      className={cn(
                        'flex-1 glass-panel rounded-2xl border p-4 sm:p-5 transition-all duration-300',
                        isActive
                          ? [c.border, c.bg, 'shadow-md translate-y-[-2px]']
                          : 'border-brand-border/30 bg-brand-surface/30 hover:bg-brand-surface/60 hover:border-brand-border/60'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] text-brand-muted">
                          0{m.id}
                        </span>
                        <span
                          className={cn(
                            'font-mono text-[10px] px-2 py-0.5 rounded-full border font-medium',
                            isActive ? c.tag : 'border-brand-border/30 text-brand-muted/80 bg-brand-surface/50'
                          )}
                        >
                          {isRtl ? m.tagAr : m.tagEn}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          'text-base sm:text-lg font-bold mb-1.5 transition-colors',
                          isActive ? c.text : 'text-brand-text'
                        )}
                      >
                        {isRtl ? m.labelAr : m.labelEn}
                      </h3>

                      <p className="text-brand-muted text-xs sm:text-sm leading-relaxed mb-3">
                        {isRtl ? m.descAr : m.descEn}
                      </p>

                      {/* Mobile skills preview */}
                      <div className={cn('flex flex-wrap gap-1.5 lg:hidden', isRtl && 'justify-end')}>
                        {m.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="font-mono text-[10px] px-2 py-0.5 rounded bg-brand-surface/60 border border-brand-border/30 text-brand-muted"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Continuity spine line to Scene 05 */}
      <div className="flex justify-center mt-12" aria-hidden="true">
        <div className="w-px h-8 bg-gradient-to-b from-brand-emerald/40 via-brand-emerald/20 to-transparent" />
      </div>
    </section>
  );
};
