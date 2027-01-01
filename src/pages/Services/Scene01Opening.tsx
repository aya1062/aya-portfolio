import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../../lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface Scene01Props {
  isRtl: boolean;
}

export const Scene01Opening: React.FC<Scene01Props> = ({ isRtl }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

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

      // Split dual world reveal: left slides in from left, right from right
      gsap.fromTo(
        leftPanelRef.current,
        { opacity: 0, x: isRtl ? 35 : -35 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: leftPanelRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        rightPanelRef.current,
        { opacity: 0, x: isRtl ? -35 : 35 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rightPanelRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isRtl]);

  const scrollToWorld = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      id="services-scene-01"
      aria-label={isRtl ? 'المقدمة والمساران' : 'Opening: Two Worlds'}
      className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-brand-bg py-20 lg:py-28"
    >
      {/* Aurora Ambient Background Glows */}
      <div
        className="absolute top-10 left-1/4 w-[450px] h-[350px] rounded-full bg-brand-cyan/6 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-1/4 w-[450px] h-[350px] rounded-full bg-brand-emerald/6 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Editorial Headline */}
        <div className={cn('text-center max-w-3xl mx-auto mb-16', isRtl ? 'space-y-4' : 'space-y-4')}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-cyan/30 bg-brand-surface/70 font-mono text-xs text-brand-cyan mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
            <span>{isRtl ? 'المجالات التي أعمل عليها' : 'WHAT I WORK ON'}</span>
          </div>

          <h1
            ref={headlineRef}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-text leading-tight tracking-tight"
          >
            {isRtl ? (
              <>
                مساران أعمل فيهما،
                <br />
                <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-emerald bg-clip-text text-transparent">
                  وهدف واحد: تطبيقات ومواقع واضحة وعملية.
                </span>
              </>
            ) : (
              <>
                Two areas I work in.
                <br />
                <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-emerald bg-clip-text text-transparent">
                  One goal: clear, working web apps.
                </span>
              </>
            )}
          </h1>

          <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {isRtl
              ? 'أعمل في تطوير تطبيقات MERN Stack (الواجهات الأمامية والـ Backend)، إلى جانب بناء وتخصيص مواقع WordPress باستخدام Elementor.'
              : 'I work across both MERN Stack development (frontend and backend) and WordPress development using Elementor.'}
          </p>
        </div>

        {/* Cinematic Split Composition: Two Distinct Paths */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          
          {/* World 1: WordPress */}
          <button
            type="button"
            ref={leftPanelRef as unknown as React.RefObject<HTMLButtonElement>}
            onClick={() => scrollToWorld('services-scene-02')}
            className={cn(
              'group relative rounded-3xl border border-brand-emerald/30 bg-gradient-to-b from-brand-surface/90 to-brand-bg/90 p-8 sm:p-10 shadow-xl cursor-pointer text-start w-full',
              'hover:border-brand-emerald/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald transition-all duration-500 overflow-hidden flex flex-col justify-between'
            )}
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-brand-emerald/10 blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

            <div>
              <div className="flex items-center justify-between mb-6 gap-2 flex-wrap">
                <span className="font-mono text-xs px-3 py-1 rounded-full border border-brand-emerald/40 bg-brand-emerald/10 text-brand-emerald font-semibold">
                  {isRtl ? 'مسار 01' : 'PATH 01'}
                </span>
                <span className="font-mono text-xs text-brand-muted/70">
                  WordPress & Elementor
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-text mb-3 group-hover:text-brand-emerald transition-colors">
                {isRtl ? 'مواقع WordPress' : 'WordPress Websites'}
              </h2>

              <p className="text-brand-muted text-sm sm:text-base leading-relaxed mb-6">
                {isRtl
                  ? 'تطوير مواقع ومنصات تعريفية وتعليمية باستخدام WordPress وElementor، بتصميم منظم وسهل الإدارة.'
                  : 'Building academic platforms, informational sites, and agency websites using WordPress and Elementor.'}
              </p>

              {/* Focus tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  isRtl ? 'مواقع شركات' : 'Business Sites',
                  isRtl ? 'متاجر إلكترونية' : 'Online Stores',
                  isRtl ? 'تحديث وصيانة' : 'Updates & Fixes',
                ].map((tag, i) => (
                  <span
                    key={i}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-brand-surface border border-brand-border/50 text-brand-text/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold text-brand-emerald group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
              <span>{isRtl ? 'عرض التفاصيل' : 'See WordPress Details'}</span>
              <span>{isRtl ? '←' : '→'}</span>
            </div>
          </button>

          {/* World 2: MERN & Custom Web Development */}
          <button
            type="button"
            ref={rightPanelRef as unknown as React.RefObject<HTMLButtonElement>}
            onClick={() => scrollToWorld('services-scene-03')}
            className={cn(
              'group relative rounded-3xl border border-brand-cyan/30 bg-gradient-to-b from-brand-surface/90 to-brand-bg/90 p-8 sm:p-10 shadow-xl cursor-pointer text-start w-full',
              'hover:border-brand-cyan/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan transition-all duration-500 overflow-hidden flex flex-col justify-between'
            )}
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-brand-cyan/10 blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />

            <div>
              <div className="flex items-center justify-between mb-6 gap-2 flex-wrap">
                <span className="font-mono text-xs px-3 py-1 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan font-semibold">
                  {isRtl ? 'مسار 02' : 'PATH 02'}
                </span>
                <span className="font-mono text-xs text-brand-muted/70">
                  Frontend & Backend
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-text mb-3 group-hover:text-brand-cyan transition-colors">
                {isRtl ? 'تطوير MERN Stack (Frontend & Backend)' : 'MERN Stack Development'}
              </h2>

              <p className="text-brand-muted text-sm sm:text-base leading-relaxed mb-6">
                {isRtl
                  ? 'أبني واجهات React وNext.js، وأنظمة Backend وRESTful APIs باستخدام Node.js وExpress وMongoDB، مع التوثيق بـ JWT وميزات Socket.io.'
                  : 'I build React and Next.js interfaces, Node.js and Express APIs, MongoDB schemas, JWT auth and roles, and real-time features with Socket.io.'}
              </p>

              {/* Focus tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  isRtl ? 'واجهات Frontend' : 'Frontend UIs',
                  isRtl ? 'RESTful APIs' : 'RESTful APIs',
                  isRtl ? 'أنظمة حجوزات وإدارة' : 'Booking & Systems',
                  isRtl ? 'JWT وSocket.io' : 'JWT & Socket.io',
                ].map((tag, i) => (
                  <span
                    key={i}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-brand-surface border border-brand-border/50 text-brand-text/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm font-bold text-brand-cyan group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
              <span>{isRtl ? 'عرض التفاصيل' : 'See MERN Details'}</span>
              <span>{isRtl ? '←' : '→'}</span>
            </div>
          </button>

        </div>

      </div>

      {/* Continuity line */}
      <div className="flex justify-center mt-16" aria-hidden="true">
        <div className="w-px h-10 bg-gradient-to-b from-brand-border/50 via-brand-cyan/40 to-transparent" />
      </div>
    </section>
  );
};

