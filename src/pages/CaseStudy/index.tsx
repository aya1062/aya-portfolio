import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container } from '../../components/ui/Container';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { projects } from '../../data/projects';
import { ArrowLeft, ArrowUpRight, FolderX, Info, CheckCircle2 } from 'lucide-react';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { currentLang, isRtl } = useLanguage();

  const project = projects.find((p) => p.slug === slug);

  // Not Found State for invalid project slugs
  if (!project) {
    return (
      <div className="py-24 min-h-[75vh] flex items-center">
        <Container size="sm">
          <div className="rounded-2xl border border-brand-border bg-brand-surface/80 p-8 sm:p-12 text-center space-y-6 backdrop-blur-xl">
            <div className="flex justify-center">
              <div className="h-16 w-16 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 flex items-center justify-center text-brand-cyan">
                <FolderX className="h-8 w-8" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-brand-text">
                {isRtl ? 'المشروع غير موجود' : 'Project Not Found'}
              </h1>
              <p className="text-sm text-brand-muted max-w-md mx-auto">
                {isRtl
                  ? 'لم يتم العثور على المشروع المطلوب. يمكنك تصفح باقي المشاريع المتاحة في معرض أعمالي.'
                  : 'The requested project could not be found. You can browse all available projects in my portfolio.'}
              </p>
            </div>
            <div>
              <Link to={`/${currentLang}/portfolio`}>
                <Button variant="primary" icon={<ArrowLeft className="h-4 w-4 rtl:rotate-180" />} iconPosition="left">
                  {isRtl ? 'العودة للمشاريع' : 'Back to Projects'}
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-20 min-h-[80vh]">
      <Container size="lg">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to={`/${currentLang}/portfolio`}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-muted hover:text-brand-cyan transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span>{isRtl ? 'العودة للمشاريع' : 'Back to Projects'}</span>
          </Link>
        </div>

        {/* Incomplete data note when project still awaits final assets */}
        {project.sourceNote && (
          <div className="mb-8 flex items-center gap-2.5 rounded-xl border border-brand-cyan/30 bg-brand-cyan/5 p-4 text-xs text-brand-muted">
            <Info className="h-4 w-4 text-brand-cyan shrink-0" />
            <span>{project.sourceNote[currentLang]}</span>
          </div>
        )}

        {/* Case Study Header */}
        <div className="space-y-4 mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="cyan" dot>
              {project.category[currentLang]}
            </Badge>
            <span className="text-xs font-mono text-brand-emerald">
              {project.technologies.join(' • ')}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text">
            {project.title[currentLang]}
          </h1>

          <p className="text-lg text-brand-muted leading-relaxed max-w-3xl">
            {project.shortDescription[currentLang]}
          </p>
        </div>

        {/* Real Project-Specific Sections (only rendered when real data exists) */}
        {(project.challenge || project.role || project.approach) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {project.challenge && (
              <div className="rounded-xl border border-brand-border bg-brand-surface/60 p-6 space-y-2">
                <h2 className="text-xs font-mono text-brand-cyan uppercase tracking-wider">
                  {isRtl ? '01 — المشكلة والاحتياج' : '01 — The Need'}
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {project.challenge[currentLang]}
                </p>
              </div>
            )}

            {project.role && (
              <div className="rounded-xl border border-brand-border bg-brand-surface/60 p-6 space-y-2">
                <h2 className="text-xs font-mono text-brand-emerald uppercase tracking-wider">
                  {isRtl ? '02 — دوري في المشروع' : '02 — My Role'}
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {project.role[currentLang]}
                </p>
              </div>
            )}

            {project.approach && (
              <div className="rounded-xl border border-brand-border bg-brand-surface/60 p-6 space-y-2">
                <h2 className="text-xs font-mono text-brand-blue uppercase tracking-wider">
                  {isRtl ? '03 — أسلوب التنفيذ' : '03 — Implementation'}
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {project.approach[currentLang]}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Key Features (when verified) */}
        {project.features && project.features.length > 0 && (
          <div className="rounded-2xl border border-brand-border bg-brand-surface/60 p-6 sm:p-8 mb-12 space-y-4">
            <h2 className="text-sm font-mono text-brand-cyan uppercase tracking-wider">
              {isRtl ? 'أبرز ما تم تنفيذه' : 'Key Work & Features'}
            </h2>
            <ul className="space-y-3">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-brand-text/90">
                  <CheckCircle2 className="h-4 w-4 text-brand-emerald shrink-0 mt-0.5" />
                  <span>{feat[currentLang]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technologies */}
        <div className="rounded-2xl border border-brand-border/60 bg-brand-surface/40 p-6 mb-12">
          <h2 className="text-xs font-mono text-brand-muted uppercase tracking-wider mb-3">
            {isRtl ? 'التقنيات المستخدمة' : 'Tech Stack'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-brand-surface-elevated border border-brand-border/50 px-3 py-1 text-xs font-mono text-brand-text"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Callout */}
        <div className="p-8 rounded-2xl border border-brand-border bg-brand-surface-elevated/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-brand-text">
              {isRtl ? 'حابب نتكلم عن مشروع أو فرصة عمل مشابهة؟' : 'Interested in discussing a similar project or role?'}
            </h3>
            <p className="text-xs text-brand-muted">
              {isRtl ? 'تقدر تتواصل معايا مباشرة عبر البريد أو صفحة التواصل.' : 'Reach out directly to discuss your requirements.'}
            </p>
          </div>

          <Link to={`/${currentLang}/contact`}>
            <Button variant="primary" icon={<ArrowUpRight className="h-4 w-4" />}>
              {isRtl ? 'تواصل معي' : 'Get in Touch'}
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
};
