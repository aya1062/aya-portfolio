import React, { useEffect } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { Scene01Opening } from './Scene01Opening';
import { Scene02WordPressWorld } from './Scene02WordPressWorld';
import { Scene03MernWorld } from './Scene03MernWorld';
import { Scene04HowIWork } from './Scene04HowIWork';
import { Scene05ChooseDirection } from './Scene05ChooseDirection';
import { Scene06Closing } from './Scene06Closing';

export const ServicesPage: React.FC = () => {
  const { currentLang, isRtl } = useLanguage();

  // Reset scroll and set page title + metadata
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    const title = isRtl
      ? 'آية أحمد — تطوير Frontend وBackend وMERN Stack'
      : 'Aya Ahmed — Frontend, Backend & MERN Stack Services';
    document.title = title;

    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      isRtl
        ? 'أعمل على تطوير واجهات Frontend وتطبيقات MERN Stack وأنظمة Backend وواجهات RESTful APIs، بالإضافة إلى مواقع WordPress.'
        : 'What I work on: Frontend interfaces, Backend RESTful APIs, MERN Stack web applications, and WordPress websites.'
    );

    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', currentLang);
  }, [isRtl, currentLang]);

  return (
    <main
      id="services-main"
      aria-label={isRtl ? 'خدمات تطوير الويب: عالمان' : 'My Craft: Two Worlds'}
      className="relative bg-brand-bg text-brand-text overflow-hidden"
    >
      {/* Scene 01 — Cinematic Split Opening */}
      <Scene01Opening isRtl={isRtl} />

      {/* Scene 02 — WordPress World (Business, E-commerce, Hospitality, Real Estate, Maintenance) */}
      <Scene02WordPressWorld isRtl={isRtl} />

      {/* Scene 03 — MERN & Custom Web Development (Booking, Marketplaces, Dashboards, APIs) */}
      <Scene03MernWorld isRtl={isRtl} />

      {/* Scene 04 — How I Work (Structured 5-step transparent workflow) */}
      <Scene04HowIWork isRtl={isRtl} />

      {/* Scene 05 — Choose Your Direction (Direct paths to filtered portfolio) */}
      <Scene05ChooseDirection isRtl={isRtl} currentLang={currentLang} />

      {/* Scene 06 — Closing & Call to Action */}
      <Scene06Closing isRtl={isRtl} currentLang={currentLang} />
    </main>
  );
};

export default ServicesPage;
