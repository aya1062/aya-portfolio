import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowUpRight, FolderX, Info, CheckCircle2, ExternalLink } from 'lucide-react';
import { Container } from '../../components/ui/Container';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { projects } from '../../data/projects';
import type { ProjectCategory } from '../../types';
import { cn } from '../../lib/utils';

const categoryLabelMap: Record<ProjectCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  'full-stack': 'Full-Stack',
  wordpress: 'WordPress',
};

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { currentLang, isRtl } = useLanguage();

  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title[currentLang]} — ${t('portfolio.badge')}`;
    } else {
      document.title = t('portfolio.labels.notFoundTitle');
    }
  }, [project, currentLang, t]);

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
                {t('portfolio.labels.notFoundTitle')}
              </h1>
              <p className="text-sm text-brand-muted max-w-md mx-auto">
                {t('portfolio.labels.notFoundDesc')}
              </p>
            </div>
            <div>
              <Link to={`/${currentLang}/portfolio`}>
                <Button
                  variant="primary"
                  icon={<ArrowLeft className={cn('h-4 w-4', isRtl && 'rotate-180')} />}
                  iconPosition="left"
                >
                  {t('portfolio.labels.backToProjects')}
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
            <ArrowLeft className={cn('h-3.5 w-3.5', isRtl && 'rotate-180')} />
            <span>{t('portfolio.labels.backToProjects')}</span>
          </Link>
        </div>

        {/* Status / Confirmation Note */}
        {project.sourceNote && (
          <div className="mb-8 flex items-start gap-2.5 rounded-xl border border-brand-cyan/30 bg-brand-cyan/5 p-4 text-xs text-brand-muted leading-relaxed">
            <Info className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
            <span>{project.sourceNote[currentLang]}</span>
          </div>
        )}

        {/* Overview Header */}
        <div className="space-y-4 mb-12">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="cyan" dot>
              {project.category[currentLang]}
            </Badge>
            {project.categories?.map((cat) => (
              <span
                key={cat}
                className="text-[11px] font-mono text-brand-emerald bg-brand-emerald/10 px-2.5 py-0.5 rounded border border-brand-emerald/25"
              >
                {categoryLabelMap[cat]}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text break-words leading-tight">
            {project.title[currentLang]}
          </h1>

          <p className="text-lg text-brand-muted leading-relaxed max-w-3xl">
            {project.fullDescription
              ? project.fullDescription[currentLang]
              : project.shortDescription[currentLang]}
          </p>

          {project.contributionLabel && (
            <p className="text-xs font-mono text-brand-cyan">
              {t('portfolio.labels.myContribution')}: {project.contributionLabel[currentLang]}
            </p>
          )}

          {/* Optional Verified Links */}
          {(project.links?.live || project.links?.github) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.links.live && (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" size="sm" icon={<ExternalLink className="h-3.5 w-3.5" />}>
                    {t('portfolio.labels.liveDemo')}
                  </Button>
                </a>
              )}
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                  <Button variant="secondary" size="sm" icon={<ExternalLink className="h-3.5 w-3.5" />}>
                    {t('portfolio.labels.sourceCode')}
                  </Button>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Optional Verified Image */}
        {project.image && (
          <div className="group mb-12 aspect-video overflow-hidden rounded-2xl border border-brand-border/60">
            <img
              src={project.image}
              alt={project.title[currentLang]}
              className="h-full w-full object-cover object-top transition-[object-position] duration-300 ease-out group-hover:object-bottom group-hover:duration-[16000ms] group-hover:ease-linear"
            />
          </div>
        )}

        {/* Project Scope (when provided, e.g. ReD Global Platform) */}
        {project.projectScope && (
          <section className="rounded-2xl border border-brand-border bg-brand-surface/60 p-6 sm:p-8 mb-12 space-y-4">
            <h2 className="text-sm font-mono text-brand-cyan uppercase tracking-wider">
              {t('portfolio.labels.projectScope')}
            </h2>
            {project.projectScope.summary && (
              <p className="text-sm text-brand-muted leading-relaxed">
                {project.projectScope.summary[currentLang]}
              </p>
            )}
            {project.projectScope.items && project.projectScope.items.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                {project.projectScope.items.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-brand-border/60 bg-brand-surface-elevated/40 px-3.5 py-2.5 text-sm text-brand-text/90"
                  >
                    {item[currentLang]}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Project-Specific Sections (only rendered when verified information exists) */}
        {(project.challenge || project.role || project.approach) && (
          <div
            className={cn(
              'grid grid-cols-1 gap-6 mb-12',
              project.challenge && project.role && project.approach
                ? 'md:grid-cols-3'
                : project.challenge || project.approach
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-1'
            )}
          >
            {project.challenge && (
              <section className="rounded-xl border border-brand-border bg-brand-surface/60 p-6 space-y-2">
                <h2 className="text-xs font-mono text-brand-cyan uppercase tracking-wider">
                  {t('portfolio.labels.challenge')}
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {project.challenge[currentLang]}
                </p>
              </section>
            )}

            {project.role && (
              <section className="rounded-xl border border-brand-border bg-brand-surface/60 p-6 space-y-2">
                <h2 className="text-xs font-mono text-brand-emerald uppercase tracking-wider">
                  {t('portfolio.labels.contribution')}
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {project.role[currentLang]}
                </p>
              </section>
            )}

            {project.approach && (
              <section className="rounded-xl border border-brand-border bg-brand-surface/60 p-6 space-y-2">
                <h2 className="text-xs font-mono text-brand-blue uppercase tracking-wider">
                  {t('portfolio.labels.implementation')}
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {project.approach[currentLang]}
                </p>
              </section>
            )}
          </div>
        )}

        {/* Key Features / Website Features (when verified) */}
        {project.features && project.features.length > 0 && (
          <section className="rounded-2xl border border-brand-border bg-brand-surface/60 p-6 sm:p-8 mb-12 space-y-4">
            <h2 className="text-sm font-mono text-brand-cyan uppercase tracking-wider">
              {project.useWebsiteFeaturesLabel
                ? t('portfolio.labels.websiteFeatures')
                : t('portfolio.labels.keyWork')}
            </h2>
            <ul className="space-y-3">
              {project.features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-brand-text/90">
                  <CheckCircle2 className="h-4 w-4 text-brand-emerald shrink-0 mt-0.5" />
                  <span>{feat[currentLang]}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Technologies */}
        <section className="rounded-2xl border border-brand-border/60 bg-brand-surface/40 p-6 mb-12">
          <h2 className="text-xs font-mono text-brand-muted uppercase tracking-wider mb-3">
            {t('portfolio.labels.techStack')}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                dir="ltr"
                className="rounded-md bg-brand-surface-elevated border border-brand-border/50 px-3 py-1 text-xs font-mono text-brand-text"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Callout */}
        <div className="p-8 rounded-2xl border border-brand-border bg-brand-surface-elevated/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-brand-text">
              {t('portfolio.labels.ctaHeading')}
            </h3>
            <p className="text-xs text-brand-muted">
              {t('portfolio.labels.ctaSub')}
            </p>
          </div>

          <Link to={`/${currentLang}/contact`}>
            <Button
              variant="primary"
              icon={<ArrowUpRight className={cn('h-4 w-4', isRtl && '-scale-x-100')} />}
            >
              {t('portfolio.labels.ctaButton')}
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
};
