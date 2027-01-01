import React, { useState } from 'react';
import { cn } from '../../lib/utils';
import { ShoppingBag, Building2, Hotel, Home, RefreshCw, CheckCircle2 } from 'lucide-react';

interface Scene02Props {
  isRtl: boolean;
}

interface WpCategory {
  id: string;
  icon: React.ElementType;
  titleEn: string;
  titleAr: string;
  badgeEn: string;
  badgeAr: string;
  descEn: string;
  descAr: string;
  highlightsEn: string[];
  highlightsAr: string[];
  previewType: 'business' | 'ecommerce' | 'hotel' | 'realestate' | 'maintenance';
}

const wpCategories: WpCategory[] = [
  {
    id: 'business',
    icon: Building2,
    titleEn: 'Business & Corporate Websites',
    titleAr: 'مواقع الشركات والمؤسسات',
    badgeEn: 'Authority & Credibility',
    badgeAr: 'حضور رسمي وموثوق',
    descEn: 'Strategic company websites designed to establish trust, clearly articulate services, and turn visitors into qualified client inquiries.',
    descAr: 'مواقع متكاملة تعكس قوة علامتك التجارية، وتبرز خدماتك بوضوح، وتحوّل الزوار إلى عملاء فعليين بفضل هيكلة تجربة مستخدم مدروسة.',
    highlightsEn: ['Custom Gutenberg Blocks', 'Responsive Layouts', 'Bilingual Arabic & English', 'Clear Contact Flows'],
    highlightsAr: ['كتل Gutenberg مخصصة', 'تصميم متجاوب لجميع الشاشات', 'دعم العربية والإنجليزية', 'نماذج تواصل واضحة'],
    previewType: 'business',
  },
  {
    id: 'ecommerce',
    icon: ShoppingBag,
    titleEn: 'E-Commerce Stores (WooCommerce)',
    titleAr: 'المتاجر الإلكترونية (WooCommerce)',
    badgeEn: 'Organized Storefront',
    badgeAr: 'إدارة منتجات وطلبات مرنة',
    descEn: 'Online stores with clean product catalogs, straightforward checkout flows, and organized order and inventory management.',
    descAr: 'متاجر إلكترونية بعرض واضح للمنتجات، ومسار شراء ميسر، وإدارة منظمة للطلبات والمخزون.',
    highlightsEn: ['Straightforward Checkout', 'Payment Gateway Setup', 'Mobile-Friendly Catalog', 'Order & Inventory Management'],
    highlightsAr: ['خطوات شراء واضحة وسلسة', 'إعداد بوابات الدفع المتفق عليها', 'عرض مريح للمنتجات على الموبايل', 'إدارة منظمة للطلبات والمخزون'],
    previewType: 'ecommerce',
  },
  {
    id: 'hotel',
    icon: Hotel,
    titleEn: 'Hotel & Hospitality Websites',
    titleAr: 'مواقع الفنادق والضيافة',
    badgeEn: 'Direct Inquiries',
    badgeAr: 'عرض الغرف وطلبات الحجز',
    descEn: 'Clear visual showcases for hotels and apartments to present rooms, amenities, and direct booking or inquiry forms.',
    descAr: 'واجهات واضحة للفنادق والوحدات الفندقية لعرض الغرف والمرافق واستقبال طلبات الحجز والاستفسارات مباشرة.',
    highlightsEn: ['Date-Picker & Room Listing', 'Room Details & Specs', 'Photo Galleries', 'Amenities Overview'],
    highlightsAr: ['محدد تواريخ وقائمة الغرف', 'تفاصيل ومواصفات الوحدات', 'معارض صور منظمة', 'عرض المرافق والخدمات'],
    previewType: 'hotel',
  },
  {
    id: 'realestate',
    icon: Home,
    titleEn: 'Real Estate & Property Websites',
    titleAr: 'مواقع العقارات والوحدات',
    badgeEn: 'Structured Listings',
    badgeAr: 'تصفية وعرض منظم',
    descEn: 'Property websites with clear category filters, structured unit details, location highlights, and direct inquiry actions.',
    descAr: 'مواقع عقارية بتصفية واضحة حسب نوع الوحدة، وعرض منظم للتفاصيل والموقع مع أزرار تواصل مباشرة.',
    highlightsEn: ['Property Filtering', 'Structured Unit Details', 'Location Overview', 'Direct Inquiry Links'],
    highlightsAr: ['تصفية العقارات حسب النوع', 'عرض منظم لتفاصيل كل وحدة', 'توضيح الموقع والمزايا', 'تواصل مباشر للاستفسار'],
    previewType: 'realestate',
  },
  {
    id: 'maintenance',
    icon: RefreshCw,
    titleEn: 'Website Redesign & Maintenance',
    titleAr: 'إعادة التطوير والصيانة',
    badgeEn: 'Clean Up & Improve',
    badgeAr: 'تحسين الأداء والاستقرار',
    descEn: 'Updating existing WordPress websites by fixing technical issues, cleaning up outdated themes or plugins, and improving responsiveness and usability.',
    descAr: 'تحديث مواقع WordPress القائمة، وحل المشكلات التقنية، وتنظيف القوالب والإضافات القديمة، وتحسين التجاوب وسهولة الاستخدام.',
    highlightsEn: ['Performance Tuning', 'Bug Fixing & Updates', 'Theme & Plugin Cleanup', 'Backup & Basic Hardening'],
    highlightsAr: ['تحسين سرعة واستقرار الموقع', 'إصلاح الأخطاء والتحديثات', 'تنظيم القوالب والإضافات', 'نسخ احتياطي وإجراءات أمان أساسية'],
    previewType: 'maintenance',
  },
];

export const Scene02WordPressWorld: React.FC<Scene02Props> = ({ isRtl }) => {
  const [activeCategory, setActiveCategory] = useState<string>('business');

  const current = wpCategories.find((c) => c.id === activeCategory) || wpCategories[0];
  const IconComponent = current.icon;

  return (
    <section
      id="services-scene-02"
      aria-label={isRtl ? 'عالم ووردبريس' : 'WordPress World'}
      className="relative overflow-hidden bg-brand-bg py-20 lg:py-28"
    >
      {/* Background Subtle Tech Motif */}
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-1/3 left-0 w-[500px] h-[400px] rounded-full bg-brand-emerald/5 blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={cn('mb-12 max-w-2xl', isRtl ? 'text-right ml-auto' : 'text-left')}>
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-brand-emerald font-bold tracking-[0.2em] uppercase">02</span>
            <span className="w-8 h-px bg-brand-emerald/40" />
            <span className="font-mono text-xs text-brand-muted uppercase tracking-widest">
              {isRtl ? 'عالم ووردبريس' : 'WordPress World'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-text leading-tight">
            {isRtl ? (
              <>
                مواقع WordPress
                <br />
                <span className="text-brand-emerald">مرنة وسهلة الإدارة.</span>
              </>
            ) : (
              <>
                WordPress Websites.
                <br />
                <span className="text-brand-emerald">Simple and easy to manage.</span>
              </>
            )}
          </h2>
          <p className="text-brand-muted text-base mt-3 leading-relaxed">
            {isRtl
              ? 'أطوّر مواقع WordPress باستخدام Elementor بشكل منظم وواضح، ما بين المواقع التعريفية والمنصات متعددة الأقسام. الرسومات بالأسفل هي تخطيطات توضيحية، ويمكنك الاطلاع على مشاريع WordPress الفعلية في صفحة المشاريع.'
              : 'I build WordPress websites with Elementor for informational and multi-section platforms. The visuals below are illustrative layouts, and you can view my real WordPress projects on the Portfolio page.'}
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-brand-border/30">
          {wpCategories.map((cat) => {
            const isActive = cat.id === activeCategory;
            const CatIcon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-mono transition-all duration-300',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald',
                  isActive
                    ? 'border-brand-emerald bg-brand-emerald/15 text-brand-emerald font-semibold shadow-[0_0_15px_rgba(52,211,153,0.2)]'
                    : 'border-brand-border/50 bg-brand-surface/40 text-brand-muted hover:border-brand-emerald/40 hover:text-brand-text'
                )}
              >
                <CatIcon className="w-4 h-4 shrink-0" />
                <span>{isRtl ? cat.titleAr : cat.titleEn}</span>
              </button>
            );
          })}
        </div>

        {/* Showcase Grid: Editorial Value Narrative + Live Layered Mockup */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Narrative & Concrete Features */}
          <div className={cn('lg:col-span-5 space-y-6', isRtl ? 'text-right lg:order-2' : 'text-left lg:order-1')}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-emerald/40 bg-brand-emerald/10 font-mono text-xs text-brand-emerald">
              <IconComponent className="w-3.5 h-3.5" />
              <span>{isRtl ? current.badgeAr : current.badgeEn}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-brand-text">
              {isRtl ? current.titleAr : current.titleEn}
            </h3>

            <p className="text-brand-muted text-base leading-relaxed">
              {isRtl ? current.descAr : current.descEn}
            </p>

            <div className="space-y-3 pt-2">
              <span className="block font-mono text-[11px] text-brand-muted uppercase tracking-wider">
                {isRtl ? 'ما يميز هذا الحل:' : 'Key Technical Capabilities:'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(isRtl ? current.highlightsAr : current.highlightsEn).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                    <span className="text-xs text-brand-text/90 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Large Distinct Browser Mockup Preview */}
          <div className={cn('lg:col-span-7', isRtl ? 'lg:order-1' : 'lg:order-2')}>
            <div className="glass-panel rounded-2xl border border-brand-border/60 shadow-2xl overflow-hidden bg-brand-surface/90">
              
              {/* Browser Chrome Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-brand-border/40 bg-brand-surface">
                <div className="flex gap-1.5 items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-emerald/60" />
                </div>
                <div className="flex-1 max-w-xs mx-4 bg-brand-bg/80 rounded-md px-3 py-1 border border-brand-border/30 text-center font-mono text-[11px] text-brand-muted truncate">
                  {isRtl ? `نموذج تخطيط توضيحي — ${current.id}` : `illustrative-layout://${current.id}`}
                </div>
                <div className="font-mono text-[10px] text-brand-emerald bg-brand-emerald/10 px-2 py-0.5 rounded border border-brand-emerald/30">
                  WordPress • Gutenberg
                </div>
              </div>

              {/* Dynamic Distinct Preview Renderings */}
              <div className="p-5 sm:p-7 min-h-[340px] flex flex-col justify-between">
                
                {/* 1. Business Layout Preview */}
                {current.previewType === 'business' && (
                  <div className="space-y-4">
                    <div className="h-28 rounded-xl bg-gradient-to-r from-brand-emerald/15 via-brand-cyan/10 to-transparent p-5 flex flex-col justify-center border border-brand-border/40">
                      <div className="w-16 h-2 rounded bg-brand-emerald/60 mb-2" />
                      <div className="text-brand-text/90 mb-2 font-bold text-xs">
                        {isRtl ? 'نموذج موقع شركة' : 'Illustrative Company Site'}
                      </div>
                      <div className="w-48 h-2 rounded bg-brand-muted/40" />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="p-3 rounded-lg border border-brand-border/30 bg-brand-surface/50">
                          <div className="w-6 h-6 rounded bg-brand-emerald/20 mb-2" />
                          <div className="w-16 h-2 rounded bg-brand-text/80 mb-1" />
                          <div className="w-full h-1.5 rounded bg-brand-muted/30" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. E-Commerce Layout Preview */}
                {current.previewType === 'ecommerce' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-brand-border/30">
                      <div className="text-brand-emerald font-bold text-[11px] font-mono">
                        {isRtl ? 'نموذج متجر إلكتروني' : 'DEMO STOREFRONT'}
                      </div>
                      <div className="px-2 py-1 rounded bg-brand-surface border border-brand-border text-[10px] font-mono text-brand-cyan">
                        {isRtl ? 'سلة التسوق' : 'Shopping Cart'}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="rounded-lg border border-brand-border/40 overflow-hidden bg-brand-surface/60">
                          <div className="h-16 bg-gradient-to-b from-brand-emerald/10 to-brand-cyan/10 flex items-center justify-center font-mono text-[10px] text-brand-muted">
                            {isRtl ? `منتج ${i}` : `Item ${i}`}
                          </div>
                          <div className="p-2 space-y-1">
                            <div className="w-16 h-2 rounded bg-brand-text/80" />
                            <div className="flex justify-between items-center text-[10px] text-brand-emerald font-mono">
                              <span>{isRtl ? 'السعر' : 'Price'}</span>
                              <span className="w-4 h-4 rounded bg-brand-emerald/20 flex items-center justify-center">+</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Hotel Layout Preview */}
                {current.previewType === 'hotel' && (
                  <div className="space-y-4">
                    <div className="h-28 rounded-xl bg-gradient-to-r from-brand-emerald/20 via-brand-surface to-brand-bg p-4 flex flex-col justify-end border border-brand-border/40 relative overflow-hidden">
                      <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-brand-bg/80 border border-brand-border text-[9px] font-mono text-brand-cyan">
                        {isRtl ? 'نموذج عرض فندقي' : 'Hospitality Layout'}
                      </div>
                      <div className="w-36 h-3 rounded bg-brand-text font-bold text-xs" />
                      <div className="w-24 h-2 rounded bg-brand-muted/50 mt-1" />
                    </div>
                    {/* Booking Bar Mockup */}
                    <div className="p-3 rounded-lg border border-brand-emerald/40 bg-brand-emerald/5 grid grid-cols-4 gap-2 items-center text-center font-mono text-[9px]">
                      <div className="border-e border-brand-border/30 pe-1">
                        <span className="text-brand-muted block">{isRtl ? 'الوصول' : 'CHECK-IN'}</span>
                        <span className="text-brand-text font-bold">—</span>
                      </div>
                      <div className="border-e border-brand-border/30 pe-1">
                        <span className="text-brand-muted block">{isRtl ? 'المغادرة' : 'CHECK-OUT'}</span>
                        <span className="text-brand-text font-bold">—</span>
                      </div>
                      <div className="border-e border-brand-border/30 pe-1">
                        <span className="text-brand-muted block">{isRtl ? 'النزلاء' : 'GUESTS'}</span>
                        <span className="text-brand-text font-bold">—</span>
                      </div>
                      <div className="bg-brand-emerald text-brand-bg font-bold py-1 rounded">
                        {isRtl ? 'تحقق' : 'CHECK'}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Real Estate Layout Preview */}
                {current.previewType === 'realestate' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-2 p-2 rounded-lg bg-brand-bg/70 border border-brand-border/30 font-mono text-[10px]">
                      <div className="bg-brand-surface rounded p-1 text-center text-brand-cyan">
                        {isRtl ? 'كل الوحدات' : 'All Listings'}
                      </div>
                      <div className="p-1 text-center text-brand-muted">{isRtl ? 'فئة أ' : 'Category A'}</div>
                      <div className="p-1 text-center text-brand-muted">{isRtl ? 'فئة ب' : 'Category B'}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[1, 2].map((i) => (
                        <div key={i} className="rounded-xl border border-brand-border/40 overflow-hidden bg-brand-surface/50">
                          <div className="h-16 bg-gradient-to-tr from-brand-emerald/15 to-brand-blue/15 p-2 flex justify-between items-start">
                            <span className="px-1.5 py-0.5 rounded bg-brand-bg/80 text-[8px] font-mono text-brand-emerald">
                              {isRtl ? 'نموذج' : 'Sample'}
                            </span>
                            <span className="text-[10px] font-mono font-bold text-brand-text">
                              {isRtl ? 'السعر' : 'Price'}
                            </span>
                          </div>
                          <div className="p-2 space-y-1 font-mono text-[10px]">
                            <div className="text-brand-text font-semibold">
                              {isRtl ? `وحدة سكنية ${i}` : `Property Listing ${i}`}
                            </div>
                            <div className="text-brand-muted text-[9px] flex gap-2">
                              <span>{isRtl ? 'الغرف' : 'Rooms'}</span> • <span>{isRtl ? 'المساحة' : 'Area'}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. Maintenance / Redesign Layout Preview */}
                {current.previewType === 'maintenance' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-4 rounded-xl border border-brand-border/40 bg-brand-surface/50">
                        <span className="font-mono text-[10px] text-brand-muted block mb-1">
                          {isRtl ? 'قبل التطوير' : 'BEFORE'}
                        </span>
                        <div className="text-sm font-bold text-brand-text">
                          {isRtl ? 'قالب قديم وأخطاء متكررة' : 'Outdated theme & bugs'}
                        </div>
                        <p className="text-[10px] text-brand-muted mt-1">
                          {isRtl ? 'إضافات غير مستخدمة وتنسيق غير متجاوب' : 'Unused plugins & layout issues'}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl border border-brand-emerald/40 bg-brand-emerald/10">
                        <span className="font-mono text-[10px] text-brand-emerald block mb-1">
                          {isRtl ? 'بعد التحديث' : 'AFTER'}
                        </span>
                        <div className="text-sm font-bold text-brand-emerald">
                          {isRtl ? 'مرتب ومتجاوب ومحدّث' : 'Clean, updated & responsive'}
                        </div>
                        <p className="text-[10px] text-brand-emerald/80 mt-1">
                          {isRtl ? 'تحسين الاستقرار وسهولة الصيانة' : 'Better stability & maintainability'}
                        </p>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg border border-brand-border/30 bg-brand-surface/60 flex items-center justify-between font-mono text-[11px]">
                      <span className="text-brand-text">
                        {isRtl ? 'حالة التحديثات والتجاوب' : 'Updates & Responsiveness'}
                      </span>
                      <span className="text-brand-emerald font-bold">
                        {isRtl ? 'توضيحي' : 'Demo Concept'}
                      </span>
                    </div>
                  </div>
                )}

                {/* Bottom preview footer bar */}
                <div className="pt-3 border-t border-brand-border/30 flex items-center justify-between text-[11px] font-mono text-brand-muted">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
                    <span>{isRtl ? 'مخطط توضيحي فقط (ليس مشروع عميل)' : 'Illustrative layout (not a client metric)'}</span>
                  </span>
                  <span className="text-brand-emerald">{isRtl ? 'معاينة' : 'Preview'}</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Continuity line */}
      <div className="flex justify-center mt-16" aria-hidden="true">
        <div className="w-px h-10 bg-gradient-to-b from-brand-emerald/40 via-brand-cyan/40 to-transparent" />
      </div>
    </section>
  );
};

