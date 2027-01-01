import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Container } from '../../components/ui/Container';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { AuroraGlow } from '../../components/ui/AuroraGlow';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { cn } from '../../lib/utils';

interface KhamsatServiceItem {
  id: string;
  num: string;
  href: string;
  tagEn: string;
  tagAr: string;
  accent: 'cyan' | 'blue' | 'emerald';
  fallbackTextAr: string;
  fallbackTextEn: string;
}

const khamsatServices: KhamsatServiceItem[] = [
  {
    id: '2878854',
    num: '01',
    href: 'https://khamsat.com/buy/2878854',
    tagEn: 'E-Commerce • WooCommerce',
    tagAr: 'متاجر إلكترونية • WooCommerce',
    accent: 'emerald',
    fallbackTextAr: 'اطلب الخدمة على خمسات: إضافة منتجات للمواقع التجارية',
    fallbackTextEn: 'Order on Khamsat: Adding products to e-commerce websites',
  },
  {
    id: '3214633',
    num: '02',
    href: 'https://khamsat.com/buy/3214633',
    tagEn: 'Frontend • HTML5, CSS3 & JS',
    tagAr: 'واجهات أمامية • HTML5 وCSS3 وJS',
    accent: 'cyan',
    fallbackTextAr: 'اطلب الخدمة على خمسات: برمجة صفحة هبوط Landing page باستخدام HTML5 CSS3 JS',
    fallbackTextEn: 'Order on Khamsat: Landing page development using HTML5, CSS3 & JS',
  },
  {
    id: '3220463',
    num: '03',
    href: 'https://khamsat.com/buy/3220463',
    tagEn: 'WordPress • Landing Page',
    tagAr: 'WordPress • صفحة هبوط',
    accent: 'blue',
    fallbackTextAr: 'اطلب الخدمة على خمسات: إنشاء وتصميم وتطوير صفحة هبوط ووردبريس WordPress',
    fallbackTextEn: 'Order on Khamsat: WordPress landing page design and development',
  },
];

const accentStyles = {
  cyan: {
    topLine: 'from-transparent via-brand-cyan/70 to-transparent',
    badge: 'border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan',
    hoverBorder: 'hover:border-brand-cyan/60 hover:shadow-[0_12px_40px_rgba(34,211,238,0.1)]',
  },
  blue: {
    topLine: 'from-transparent via-brand-blue/70 to-transparent',
    badge: 'border-brand-blue/30 bg-brand-blue/10 text-brand-blue',
    hoverBorder: 'hover:border-brand-blue/60 hover:shadow-[0_12px_40px_rgba(56,189,248,0.1)]',
  },
  emerald: {
    topLine: 'from-transparent via-brand-emerald/70 to-transparent',
    badge: 'border-brand-emerald/30 bg-brand-emerald/10 text-brand-emerald',
    hoverBorder: 'hover:border-brand-emerald/60 hover:shadow-[0_12px_40px_rgba(52,211,153,0.1)]',
  },
};

export const MarketplaceServicesPage: React.FC = () => {
  const { currentLang, isRtl } = useLanguage();

  // Set page title and meta description
  useEffect(() => {
    document.title = isRtl
      ? 'آية أحمد — خدماتي على منصات العمل الحر'
      : 'Aya Ahmed — Freelance Services';

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      isRtl
        ? 'خدماتي المتاحة للطلب المباشر عبر منصة خمسات، مع إمكانية التواصل للمشاريع المخصصة.'
        : 'My available services on Khamsat for direct ordering, plus direct contact for custom projects.'
    );
  }, [isRtl]);

  // Load / re-run Khamsat embed script on route mount so embeds hydrate on SPA navigation
  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-khamsat-embed="true"]');
    if (existing) {
      existing.remove();
    }

    const script = document.createElement('script');
    script.src = 'https://khamsat.com/embed.js';
    script.async = true;
    script.setAttribute('data-khamsat-embed', 'true');
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [currentLang]);

  return (
    <div className="relative py-20 min-h-[82vh] overflow-hidden">
      {/* Subtle Aurora ambient lighting */}
      <AuroraGlow variant="cyan" size="lg" intensity="subtle" className="-top-10 left-1/4 pointer-events-none" />
      <AuroraGlow variant="emerald" size="md" intensity="subtle" className="bottom-10 right-1/4 pointer-events-none" />

      <Container size="xl" className="relative z-10">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-2xl mx-auto space-y-5 mb-14">
          <div className="flex justify-center">
            <Badge variant="cyan" dot>
              {isRtl ? 'خدماتي على خمسات' : 'FREELANCE SERVICES'}
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text leading-tight">
            {isRtl ? (
              <>
                خدماتي المتاحة
                <br />
                <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-emerald bg-clip-text text-transparent">
                  للطلب المباشر.
                </span>
              </>
            ) : (
              <>
                Services available
                <br />
                <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-emerald bg-clip-text text-transparent">
                  for direct order.
                </span>
              </>
            )}
          </h1>

          <p className="text-base text-brand-muted leading-relaxed">
            {isRtl
              ? 'يمكنك استعراض وطلب خدماتي مباشرة عبر منصة خمسات من البطاقات التالية، أو التواصل معي لمناقشة مشروع مخصص.'
              : 'You can browse and order my available services directly on Khamsat below, or contact me to discuss a custom project.'}
          </p>

          {/* Platform Profile Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={profile.links.khamsat}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-4 py-1.5 text-xs font-mono text-brand-cyan hover:bg-brand-cyan/20 transition-colors"
            >
              <span>{isRtl ? 'حسابي على خمسات' : 'Khamsat Profile'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={profile.links.mostaql}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-brand-emerald/40 bg-brand-emerald/10 px-4 py-1.5 text-xs font-mono text-brand-emerald hover:bg-brand-emerald/20 transition-colors"
            >
              <span>{isRtl ? 'حسابي على مستقل' : 'Mostaql Profile'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Equal-Height Khamsat Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-14">
          {khamsatServices.map((service) => {
            const style = accentStyles[service.accent];
            return (
              <div
                key={service.id}
                className={cn(
                  'group relative rounded-2xl border border-brand-border bg-brand-surface/80 backdrop-blur-md overflow-hidden flex flex-col justify-between transition-all duration-300 h-full',
                  style.hoverBorder
                )}
              >
                {/* Top Aurora Accent Line */}
                <div className={cn('h-0.5 w-full bg-gradient-to-r', style.topLine)} aria-hidden="true" />

                {/* Card Header */}
                <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-2 border-b border-brand-border/40">
                  <span className={cn('text-[11px] font-mono px-2.5 py-0.5 rounded-full border', style.badge)}>
                    {isRtl ? service.tagAr : service.tagEn}
                  </span>
                  <span className="font-mono text-xs text-brand-muted/70 font-semibold">
                    {service.num}
                  </span>
                </div>

                {/* Uniform Embed Container */}
                <div className="p-4 flex-1 flex items-center justify-center bg-[#091118]/60">
                  <div
                    className={cn(
                      'khamsat-embed w-full min-h-[340px] flex items-center justify-center overflow-hidden rounded-xl',
                      '[&_iframe]:!w-full [&_iframe]:!min-h-[340px] [&_iframe]:!rounded-xl [&_iframe]:!border-0'
                    )}
                    data-service={service.id}
                    data-layout="card"
                    data-theme="dark"
                    data-color="22d3ee"
                    data-label="service"
                    data-hide="seller"
                  >
                    <a
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-brand-cyan hover:underline leading-relaxed text-center p-4"
                    >
                      <span>{isRtl ? service.fallbackTextAr : service.fallbackTextEn}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 py-3 border-t border-brand-border/40 bg-brand-surface/90 flex items-center justify-between text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-brand-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-emerald" />
                    <span>{isRtl ? 'طلب مباشر عبر خمسات' : 'Direct order on Khamsat'}</span>
                  </span>
                  <a
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-brand-cyan hover:underline"
                  >
                    <span>{isRtl ? 'فتح' : 'Open'}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct Contact Callout */}
        <div className="p-8 rounded-2xl border border-brand-border bg-brand-surface-elevated/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-brand-text">
              {isRtl
                ? 'هل تحتاج إلى مشروع ويب مخصص خارج هذه الخدمات؟'
                : 'Looking for a custom web project outside these packages?'}
            </h2>
            <p className="text-xs text-brand-muted">
              {isRtl
                ? 'يسعدني تواصلك معي لمناقشة متطلبات مشروعك.'
                : 'Feel free to contact me directly to discuss your requirements.'}
            </p>
          </div>

          <Link to={`/${currentLang}/contact`}>
            <Button
              variant="primary"
              icon={<ArrowUpRight className={cn('h-4 w-4', isRtl && '-scale-x-100')} />}
            >
              {isRtl ? 'تواصل معي' : 'Contact Me'}
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
};

export default MarketplaceServicesPage;
