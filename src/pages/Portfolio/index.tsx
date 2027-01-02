import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Info } from 'lucide-react';
import { Container } from '../../components/ui/Container';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { projects } from '../../data/projects';
import type { Project, ProjectCategory } from '../../types';
import { cn } from '../../lib/utils';

type FilterId = 'all' | ProjectCategory;

const categoryLabelMap: Record<ProjectCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  'full-stack': 'Full-Stack',
  wordpress: 'WordPress',
};

const matchesFilter = (project: Project, filterParam: string): boolean => {
  if (!filterParam || filterParam === 'all') return true;
  if (filterParam === 'mern') return project.type === 'mern';
  if (filterParam === 'wordpress') {
    return project.type === 'wordpress' || Boolean(project.categories?.includes('wordpress'));
  }
  return Boolean(project.categories?.includes(filterParam as ProjectCategory));
};

export const PortfolioPage: React.FC = () => {
  const { t } = useTranslation();
  const { currentLang, isRtl } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawType = searchParams.get('type') || 'all';
  const activeTab: FilterId =
    rawType === 'frontend' ||
    rawType === 'backend' ||
    rawType === 'full-stack' ||
    rawType === 'wordpress'
      ? rawType
      : 'all';

  useEffect(() => {
    document.title = t('portfolio.pageTitle');
    let metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', t('portfolio.metaDescription'));
  }, [t, currentLang]);

  const filterTabs: { id: FilterId; label: string }[] = [
    { id: 'all', label: t('portfolio.filters.all') },
    { id: 'frontend', label: t('portfolio.filters.frontend') },
    { id: 'backend', label: t('portfolio.filters.backend') },
    { id: 'full-stack', label: t('portfolio.filters.fullStack') },
    { id: 'wordpress', label: t('portfolio.filters.wordpress') },
  ];

  const handleFilter = (filter: FilterId) => {
    const next = new URLSearchParams(searchParams);
    if (filter === 'all') {
      next.delete('type');
    } else {
      next.set('type', filter);
    }
    setSearchParams(next);
  };

  const filteredProjects = projects.filter((p) => matchesFilter(p, rawType));

  return (
    <div className="py-20 min-h-[75vh]">
      <Container size="xl">
        {/* Header */}
        <div className="space-y-4 mb-8 max-w-2xl">
          <Badge variant="cyan" dot>
            {t('portfolio.badge')}
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text leading-tight">
            {t('portfolio.heading')}
          </h1>
          <p className="text-brand-muted leading-relaxed">
            {t('portfolio.subheading')}
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div
          role="group"
          aria-label={t('portfolio.badge')}
          className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-brand-border/40"
        >
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id && rawType !== 'mern';
            const isMernAllActive = tab.id === 'all' && rawType === 'mern';
            const highlighted = isActive || isMernAllActive;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={highlighted}
                onClick={() => handleFilter(tab.id)}
                className={cn(
                  'font-mono text-xs px-4 py-2 rounded-full border transition-all duration-200',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan',
                  highlighted
                    ? 'border-brand-cyan/60 bg-brand-cyan/15 text-brand-cyan font-semibold shadow-[0_0_12px_rgba(34,211,238,0.2)]'
                    : 'border-brand-border/50 bg-brand-surface/40 text-brand-muted hover:border-brand-border hover:text-brand-text'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid or Honest Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-brand-border/60 bg-brand-surface/50 p-10 text-center space-y-3 max-w-xl mx-auto">
            <h2 className="text-lg font-bold text-brand-text">
              {rawType === 'wordpress'
                ? t('portfolio.labels.emptyWpTitle')
                : t('portfolio.labels.emptyDefaultTitle')}
            </h2>
            <p className="text-sm text-brand-muted leading-relaxed">
              {rawType === 'wordpress'
                ? t('portfolio.labels.emptyWpDesc')
                : t('portfolio.labels.emptyDefaultDesc')}
            </p>
            <div className="pt-2">
              <Button variant="secondary" size="sm" onClick={() => handleFilter('all')}>
                {t('portfolio.labels.showAll')}
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-2xl border border-brand-border bg-brand-surface/70 p-6 sm:p-8 backdrop-blur-md hover:border-brand-cyan/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Optional project image — rendered only when verified image exists */}
                  {project.image && (
                    <div className="mb-5 aspect-video overflow-hidden rounded-xl border border-brand-border/50">
                      <img
                        src={project.image}
                        alt={project.title[currentLang]}
                        className="h-full w-full object-cover object-top transition-[object-position] duration-300 ease-out group-hover:object-bottom group-hover:duration-[16000ms] group-hover:ease-linear"
                        loading="lazy"
                      />
                    </div>
                  )}

                  {/* Category & Scope Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono text-brand-cyan tracking-wide">
                      {project.category[currentLang]}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.categories?.map((cat) => (
                        <span
                          key={cat}
                          className="text-[11px] font-mono text-brand-emerald bg-brand-emerald/10 px-2 py-0.5 rounded border border-brand-emerald/25"
                        >
                          {categoryLabelMap[cat]}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Title */}
                  <h2 className="text-2xl font-bold text-brand-text mb-3 group-hover:text-brand-cyan transition-colors break-words">
                    {project.title[currentLang]}
                  </h2>

                  {/* Short Clear Description */}
                  <p className="text-sm text-brand-muted leading-relaxed mb-4">
                    {project.shortDescription[currentLang]}
                  </p>

                  {/* Verified Contribution Scope */}
                  {project.contributionLabel && (
                    <div className="flex items-start gap-2 rounded-lg border border-brand-border/50 bg-brand-surface-elevated/40 px-3 py-2 mb-5 text-xs text-brand-text/90">
                      <Info className="h-3.5 w-3.5 text-brand-cyan shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-brand-muted font-medium">
                          {t('portfolio.labels.myContribution')}:{' '}
                        </strong>
                        {project.contributionLabel[currentLang]}
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6 pt-3 border-t border-brand-border/40">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        dir="ltr"
                        className="rounded bg-brand-surface-elevated px-2.5 py-1 text-xs font-mono text-brand-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions — only real functional links */}
                  <div className="flex flex-wrap items-center gap-3">
                    <Link to={`/${currentLang}/portfolio/${project.slug}`}>
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={<ArrowUpRight className={cn('h-3.5 w-3.5', isRtl && '-scale-x-100')} />}
                      >
                        {t('portfolio.labels.viewDetails')}
                      </Button>
                    </Link>

                    {project.links?.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-brand-cyan hover:underline"
                      >
                        <span>{t('portfolio.labels.liveDemo')}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}

                    {project.links?.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-brand-muted hover:text-brand-text hover:underline"
                      >
                        <span>{t('portfolio.labels.sourceCode')}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
};
