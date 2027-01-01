import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/utils';
import { Database, Server, Smartphone, ShieldCheck, ArrowRight, Code2 } from 'lucide-react';

interface Scene03Props {
  isRtl: boolean;
}

interface MernCapability {
  id: string;
  titleEn: string;
  titleAr: string;
  tagEn: string;
  tagAr: string;
  descEn: string;
  descAr: string;
  frontend: string;
  backend: string;
  database: string;
  apiSample: string;
}

const capabilities: MernCapability[] = [
  {
    id: 'frontend',
    titleEn: 'Frontend Development',
    titleAr: 'تطوير الواجهات الأمامية (Frontend)',
    tagEn: 'React, Next.js & TypeScript',
    tagAr: 'React وNext.js وTypeScript',
    descEn: 'I build responsive, clear user interfaces with React.js, Next.js, TypeScript, Redux Toolkit, HTML5, and CSS3 — connected cleanly to backend APIs.',
    descAr: 'أبني واجهات مستخدم واضحة ومتجاوبة باستخدام React.js وNext.js وTypeScript وRedux Toolkit وHTML5 وCSS3، مع ربط منظم مع واجهات الـ APIs.',
    frontend: 'React.js, Next.js, Redux Toolkit • Forms, states & responsive UI',
    backend: 'API Integration • Calling REST endpoints & handling errors',
    database: 'Client-side sync • Keeping UI updated with server data',
    apiSample: 'GET /api/items?page=1  →  setItems(response.data)',
  },
  {
    id: 'api',
    titleEn: 'Backend & RESTful APIs',
    titleAr: 'تطوير الـ Backend وRESTful APIs',
    tagEn: 'Node.js, Express & Auth',
    tagAr: 'Node.js وExpress والصلاحيات',
    descEn: 'I build MVC-structured REST APIs with Node.js and Express.js, including JWT authentication, role-based access, middleware, error handling, and testing with Postman.',
    descAr: 'أطوّر واجهات REST APIs منظمة بنمط MVC باستخدام Node.js وExpress.js، مع توثيق JWT وصلاحيات المستخدمين وMiddleware ومعالجة الأخطاء واختبارها في Postman.',
    frontend: 'Consumed by web clients with Bearer JWT tokens',
    backend: 'Node.js & Express.js • Middleware, JWT, RBAC & Error Handling',
    database: 'MongoDB / SQL • CRUD operations & structured schemas',
    apiSample: 'GET /api/auth/me  Authorization: Bearer <token>',
  },
  {
    id: 'booking',
    titleEn: 'Hotel & Booking Platforms',
    titleAr: 'منصات الحجوزات الفندقية',
    tagEn: 'Full-Stack: Lamar Park',
    tagAr: 'Full-Stack: لامار بارك',
    descEn: 'Full-stack booking features including React.js and TypeScript interfaces, custom daily pricing, date-based room availability, online booking and payment, and dashboard photo management.',
    descAr: 'تطبيق حجز متكامل يضم واجهات React.js وTypeScript، والتسعير اليومي المخصص، والتحكم في توافر الغرف، والحجز والدفع الإلكتروني، وإدارة صور الوحدات.',
    frontend: 'React.js & TypeScript • Booking views & admin photo dashboard',
    backend: 'Node.js & Express.js • Pricing, availability & payment APIs',
    database: 'MongoDB & Cloudinary • Rooms, bookings & property photos',
    apiSample: 'POST /api/bookings { roomId, checkIn, checkOut }',
  },
  {
    id: 'recruitment',
    titleEn: 'Role-Based & Real-Time Platforms',
    titleAr: 'منصات متعددة الأدوار وتواصل فوري',
    tagEn: 'Backend: HIXA',
    tagAr: 'Backend: هيكسا (HIXA)',
    descEn: 'Backend APIs connecting clients, engineers, contractors, and companies with JWT auth, role-based access, project browsing and applications, recommendations, and supervised Socket.io chat.',
    descAr: 'واجهات Backend تربط العملاء والمهندسين والمقاولين والشركات، مع توثيق JWT وصلاحيات لكل دور، وتصفح المشاريع والتقديم عليها، والترشيح، ومحادثات Socket.io.',
    frontend: 'Consumed by client, engineer, company & admin views',
    backend: 'Node.js, Express.js, JWT & Socket.io • RBAC & real-time chat',
    database: 'MongoDB • Users, projects, applications & messages',
    apiSample: 'POST /api/projects/:id/apply { proposal }',
  },
  {
    id: 'systems',
    titleEn: 'Survey & Transportation Systems',
    titleAr: 'أنظمة الاستبيانات والمواصلات',
    tagEn: 'Survey System & Bus Management',
    tagAr: 'نظام الاستبيانات ونظام الحافلات',
    descEn: 'Survey response and analytics APIs for Magdi Yacoub Foundation (Backend), and a Full-Stack ITI graduation project for routes, stations, buses, and schedules.',
    descAr: 'واجهات Backend لإدارة الردود وتحليلات الاستبيانات لمؤسسة مجدي يعقوب، ومشروع تخرج Full-Stack في ITI لتنظيم المسارات والمحطات والحافلات والجداول.',
    frontend: 'React.js • Interfaces for bus routes, stations & schedules',
    backend: 'Node.js & Express.js • Survey analytics & transit APIs',
    database: 'MongoDB • Survey responses & transit schedules',
    apiSample: 'POST /api/surveys/:id/responses { answers }',
  },
];

export const Scene03MernWorld: React.FC<Scene03Props> = ({ isRtl }) => {
  const [activeTab, setActiveTab] = useState<string>('frontend');
  const [isSimulatingData, setIsSimulatingData] = useState<boolean>(false);
  const [dataFlowStep, setDataFlowStep] = useState<number>(1); // 1: Client, 2: API, 3: DB
  const timeoutsRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const clearTimers = () => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const current = capabilities.find((c) => c.id === activeTab) || capabilities[0];

  const handleSimulateFlow = () => {
    clearTimers();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDataFlowStep((prev) => (prev === 3 ? 1 : prev + 1));
      return;
    }

    setIsSimulatingData(true);
    setDataFlowStep(1);
    timeoutsRef.current = [
      setTimeout(() => setDataFlowStep(2), 550),
      setTimeout(() => setDataFlowStep(3), 1100),
      setTimeout(() => setIsSimulatingData(false), 1650),
    ];
  };

  const handleSelectTab = (id: string) => {
    clearTimers();
    setIsSimulatingData(false);
    setActiveTab(id);
    setDataFlowStep(id === 'frontend' ? 1 : id === 'api' || id === 'systems' ? 2 : 1);
  };

  return (
    <section
      id="services-scene-03"
      aria-label={isRtl ? 'تطوير MERN Stack' : 'MERN Stack Development'}
      className="relative overflow-hidden bg-brand-bg py-20 lg:py-28"
    >
      {/* Background Tech Circuit / Ambient Light */}
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[450px] rounded-full bg-brand-blue/6 blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={cn('mb-12 max-w-2xl', isRtl ? 'text-right ml-auto' : 'text-left')}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-brand-cyan font-bold tracking-[0.2em] uppercase">03</span>
            <span className="w-8 h-px bg-brand-cyan/40" />
            <span className="font-mono text-xs text-brand-muted uppercase tracking-widest">
              {isRtl ? 'تطوير MERN Stack' : 'MERN Stack Development'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-text leading-tight">
            {isRtl ? (
              <>
                تطوير MERN Stack…
                <br />
                <span className="text-brand-cyan">Frontend وBackend يعملان معاً.</span>
              </>
            ) : (
              <>
                MERN Stack Development.
                <br />
                <span className="text-brand-cyan">Frontend and backend working together.</span>
              </>
            )}
          </h2>
          <p className="text-brand-muted text-base mt-3 leading-relaxed">
            {isRtl
              ? 'أعمل على الواجهات الأمامية باستخدام React وNext.js وTypeScript وRedux Toolkit، وعلى الـ Backend باستخدام Node.js وExpress وMongoDB وJWT وSocket.io.'
              : 'I work on frontend screens with React, Next.js, TypeScript, and Redux Toolkit, and on backend APIs with Node.js, Express, MongoDB, JWT, and Socket.io.'}
          </p>
        </div>

        {/* Capability Selection Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-brand-border/30">
          {capabilities.map((cap) => {
            const isActive = cap.id === activeTab;
            return (
              <button
                key={cap.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectTab(cap.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-mono transition-all duration-300',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan',
                  isActive
                    ? 'border-brand-cyan bg-brand-cyan/15 text-brand-cyan font-semibold shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                    : 'border-brand-border/50 bg-brand-surface/40 text-brand-muted hover:border-brand-cyan/40 hover:text-brand-text'
                )}
              >
                <span>{isRtl ? cap.titleAr : cap.titleEn}</span>
              </button>
            );
          })}
        </div>

        {/* Full-Stack Layer Architecture & Data Flow Visualization */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left: Capability Context & Sample Endpoint */}
          <div className={cn('lg:col-span-5 space-y-6 flex flex-col justify-between', isRtl ? 'text-right' : 'text-left')}>
            <div className="space-y-4">
              <span className="inline-block font-mono text-[11px] px-3 py-1 rounded-full border border-brand-cyan/30 text-brand-cyan bg-brand-cyan/10">
                {isRtl ? current.tagAr : current.tagEn}
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-brand-text">
                {isRtl ? current.titleAr : current.titleEn}
              </h3>

              <p className="text-brand-muted text-base leading-relaxed">
                {isRtl ? current.descAr : current.descEn}
              </p>
            </div>

            {/* Sample API Card */}
            <div className="rounded-xl border border-brand-border/40 bg-brand-surface/60 p-4 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-brand-muted">
                <span className="flex items-center gap-1.5 text-brand-cyan">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'مثال طلب API' : 'Sample API Request'}</span>
                </span>
                <span className="text-brand-emerald">{isRtl ? 'توضيحي' : 'Example'}</span>
              </div>
              <div dir="ltr" className="bg-brand-bg/90 p-3 rounded-lg border border-brand-border/30 font-mono text-xs text-brand-text overflow-x-auto text-left">
                <code>{current.apiSample}</code>
              </div>
            </div>

            {/* Interactive Data Flow Button */}
            <button
              type="button"
              onClick={handleSimulateFlow}
              disabled={isSimulatingData}
              className={cn(
                'w-full py-3 px-4 rounded-xl border font-mono text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2',
                'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan',
                isSimulatingData
                  ? 'border-brand-cyan bg-brand-cyan/20 text-brand-cyan'
                  : 'border-brand-cyan/40 bg-brand-surface hover:bg-brand-cyan/10 text-brand-text hover:border-brand-cyan'
              )}
            >
              <span>
                {isSimulatingData
                  ? (isRtl ? 'عرض حركة البيانات بين الطبقات...' : 'Showing data flow...')
                  : (isRtl ? 'شاهد حركة البيانات بين الطبقات' : 'Show Data Flow')}
              </span>
              <ArrowRight className={cn('w-4 h-4', isRtl && 'rotate-180')} />
            </button>
          </div>

          {/* Right: 3-Layer Diagram (Frontend -> Backend -> Database) */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-2xl border border-brand-border/60 p-6 sm:p-8 shadow-2xl relative space-y-4">
              
              {/* Layer 1: Frontend / UI */}
              <div
                className={cn(
                  'p-4 rounded-xl border transition-all duration-300 relative',
                  dataFlowStep === 1
                    ? 'border-brand-cyan bg-brand-cyan/10 shadow-[0_0_20px_rgba(34,211,238,0.15)]'
                    : 'border-brand-border/40 bg-brand-surface/50'
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-brand-cyan">
                    <Smartphone className="w-4 h-4" />
                    <span>{isRtl ? '01 • الواجهة الأمامية (Frontend)' : '01 • FRONTEND / UI LAYER'}</span>
                  </div>
                  <span className="text-[10px] font-mono text-brand-muted">React • Next.js • TS</span>
                </div>
                <p dir="ltr" className="text-xs text-brand-text/90 font-mono text-left">
                  {current.frontend}
                </p>
              </div>

              {/* Connecting Flow Indicator 1 -> 2 */}
              <div className="flex justify-center items-center py-0.5" aria-hidden="true">
                <div className={cn('w-0.5 h-5 transition-colors duration-300', dataFlowStep >= 2 ? 'bg-brand-cyan' : 'bg-brand-border/40')} />
              </div>

              {/* Layer 2: Backend / API */}
              <div
                className={cn(
                  'p-4 rounded-xl border transition-all duration-300 relative',
                  dataFlowStep === 2
                    ? 'border-brand-blue bg-brand-blue/10 shadow-[0_0_20px_rgba(56,189,248,0.15)]'
                    : 'border-brand-border/40 bg-brand-surface/50'
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-brand-blue">
                    <Server className="w-4 h-4" />
                    <span>{isRtl ? '02 • الخادم وواجهات APIs' : '02 • BACKEND & API LAYER'}</span>
                  </div>
                  <span className="text-[10px] font-mono text-brand-muted">Node.js • Express • JWT</span>
                </div>
                <p dir="ltr" className="text-xs text-brand-text/90 font-mono text-left">
                  {current.backend}
                </p>
              </div>

              {/* Connecting Flow Indicator 2 -> 3 */}
              <div className="flex justify-center items-center py-0.5" aria-hidden="true">
                <div className={cn('w-0.5 h-5 transition-colors duration-300', dataFlowStep === 3 ? 'bg-brand-emerald' : 'bg-brand-border/40')} />
              </div>

              {/* Layer 3: Database */}
              <div
                className={cn(
                  'p-4 rounded-xl border transition-all duration-300 relative',
                  dataFlowStep === 3
                    ? 'border-brand-emerald bg-brand-emerald/10 shadow-[0_0_20px_rgba(52,211,153,0.15)]'
                    : 'border-brand-border/40 bg-brand-surface/50'
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                  <div className="flex items-center gap-2.5 font-mono text-xs font-bold text-brand-emerald">
                    <Database className="w-4 h-4" />
                    <span>{isRtl ? '03 • قاعدة البيانات' : '03 • DATABASE LAYER'}</span>
                  </div>
                  <span className="text-[10px] font-mono text-brand-muted">MongoDB • SQL • Firebase</span>
                </div>
                <p dir="ltr" className="text-xs text-brand-text/90 font-mono text-left">
                  {current.database}
                </p>
              </div>

              {/* Footer Info */}
              <div className="pt-2 flex items-center justify-between gap-2 flex-wrap text-[11px] font-mono text-brand-muted border-t border-brand-border/30">
                <span className="flex items-center gap-1.5 text-brand-emerald">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isRtl ? 'JWT وصلاحيات المستخدمين' : 'JWT Auth & Role Access'}</span>
                </span>
                <span>{isRtl ? 'اختبار الـ APIs عبر Postman' : 'Tested with Postman'}</span>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Continuity line */}
      <div className="flex justify-center mt-16" aria-hidden="true">
        <div className="w-px h-10 bg-gradient-to-b from-brand-cyan/40 via-brand-blue/40 to-transparent" />
      </div>
    </section>
  );
};
