import React, { useState } from 'react';
import { Container } from '../../components/ui/Container';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../hooks/useLanguage';
import { profile } from '../../data/profile';
import { Send, Check, Copy, Mail, Phone, MapPin, Languages, Info, Download, ExternalLink } from 'lucide-react';
import { cn } from '../../lib/utils';

export const ContactPage: React.FC = () => {
  const { currentLang, isRtl } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'mern',
    details: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mailtoReady, setMailtoReady] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const projectTypeLabels: Record<string, { en: string; ar: string }> = {
    mern: { en: 'Custom Web Application (MERN Stack)', ar: 'تطبيق ويب مخصص (MERN Stack)' },
    wordpress: { en: 'WordPress Website', ar: 'موقع WordPress' },
    backend: { en: 'Backend / REST API Development', ar: 'تطوير Backend أو REST APIs' },
    role: { en: 'Job Opportunity / Freelance Collaboration', ar: 'فرصة عمل أو تعاون حر' },
    other: { en: 'General Inquiry', ar: 'استفسار عام' },
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = isRtl ? 'يرجى إدخال اسمك' : 'Please enter your name';
    }
    if (!formData.email.trim()) {
      errs.email = isRtl ? 'يرجى إدخال بريدك الإلكتروني' : 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = isRtl ? 'صيغة البريد الإلكتروني غير صحيحة' : 'Please enter a valid email address';
    }
    if (!formData.details.trim()) {
      errs.details = isRtl ? 'يرجى كتابة نبذة عن المطلوب' : 'Please write a brief about what you need';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      `Portfolio Inquiry — ${projectTypeLabels[formData.projectType][currentLang]} (${formData.name})`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${projectTypeLabels[formData.projectType].en}\n\nMessage:\n${formData.details}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setMailtoReady(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="py-20 min-h-[85vh]">
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Header & Direct Personal Contact Info */}
          <div className={cn('lg:col-span-5 space-y-6', isRtl ? 'text-right' : 'text-left')}>
            <Badge variant="cyan" dot>
              {isRtl ? 'تواصل معي' : 'GET IN TOUCH'}
            </Badge>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text leading-tight">
              {isRtl ? (
                <>
                  يسعدني تواصلك معي
                  <br />
                  <span className="text-brand-cyan">لمناقشة مشروعك أو فرصتك.</span>
                </>
              ) : (
                <>
                  Let's talk about
                  <br />
                  <span className="text-brand-cyan">your project or role.</span>
                </>
              )}
            </h1>

            <p className="text-base text-brand-muted leading-relaxed">
              {isRtl
                ? 'سواء كنت تبحث عن تطوير تطبيق ويب باستخدام MERN Stack، أو بناء موقع WordPress، أو ترغب في مناقشة فرصة عمل، يمكنك التواصل معي مباشرة عبر البريد الإلكتروني أو الهاتف.'
                : "Whether you're planning a MERN Stack web app, a WordPress website, or hiring a Web Developer, feel free to reach out directly by email or phone."}
            </p>

            {/* Real Verified Contact Cards */}
            <div className="space-y-3 pt-4 border-t border-brand-border/40">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-brand-border/60 bg-brand-surface/60 px-4 py-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 min-w-0 text-sm text-brand-text hover:text-brand-cyan transition-colors"
                >
                  <Mail className="h-4 w-4 text-brand-cyan shrink-0" />
                  <span dir="ltr" className="font-mono text-xs sm:text-sm truncate">
                    {profile.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1 rounded-md border border-brand-border/60 bg-brand-surface-elevated/80 px-2.5 py-1 text-[11px] font-mono text-brand-muted hover:text-brand-cyan hover:border-brand-cyan/40 transition-colors"
                  aria-label={isRtl ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-brand-emerald" />
                      <span className="text-brand-emerald">{isRtl ? 'تم النسخ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>{isRtl ? 'نسخ' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${profile.phoneHref}`}
                className="flex items-center gap-3 rounded-xl border border-brand-border/60 bg-brand-surface/60 px-4 py-3 text-sm text-brand-text hover:text-brand-emerald hover:border-brand-emerald/40 transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-emerald shrink-0" />
                <span dir="ltr" className="font-mono text-xs sm:text-sm">
                  {profile.phone}
                </span>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-brand-border/40 bg-brand-surface/40 px-4 py-3 text-sm text-brand-muted">
                <MapPin className="h-4 w-4 text-brand-blue shrink-0" />
                <span>{profile.location[currentLang]}</span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-brand-border/40 bg-brand-surface/40 px-4 py-3 text-xs font-mono text-brand-muted">
                <Languages className="h-4 w-4 text-brand-cyan shrink-0" />
                <span>
                  {profile.languages
                    .map((l) => `${l.name[currentLang]} (${l.level[currentLang]})`)
                    .join(' • ')}
                </span>
              </div>

              {/* Professional Profiles & CV */}
              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-brand-border/60 bg-brand-surface/70 px-3.5 py-2 text-xs font-mono text-brand-text hover:border-brand-cyan/60 hover:text-brand-cyan transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>

                  <a
                    href={profile.links.mostaql}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-brand-border/60 bg-brand-surface/70 px-3.5 py-2 text-xs font-mono text-brand-text hover:border-brand-emerald/60 hover:text-brand-emerald transition-colors"
                  >
                    <span>{isRtl ? 'مستقل (Mostaql)' : 'Mostaql'}</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>

                  <a
                    href={profile.links.khamsat}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-brand-border/60 bg-brand-surface/70 px-3.5 py-2 text-xs font-mono text-brand-text hover:border-brand-emerald/60 hover:text-brand-emerald transition-colors"
                  >
                    <span>{isRtl ? 'خمسات (Khamsat)' : 'Khamsat'}</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </div>

                <a
                  href={profile.cvUrl}
                  download={profile.cvFileName}
                  className="inline-flex items-center gap-2 rounded-xl border border-brand-cyan/40 bg-brand-cyan/10 px-4 py-2.5 text-xs font-mono font-semibold text-brand-cyan hover:bg-brand-cyan/20 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>{isRtl ? 'تحميل السيرة الذاتية (CV)' : 'Download CV (PDF)'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form Card — Honest mailto handoff (no fake backend confirmation) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-brand-border bg-brand-surface/80 p-6 sm:p-10 backdrop-blur-xl space-y-5 shadow-2xl shadow-black/40"
            >
              <div className="flex items-start gap-2.5 rounded-lg border border-brand-cyan/30 bg-brand-cyan/5 p-3 text-xs text-brand-muted">
                <Info className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
                <span>
                  {isRtl
                    ? 'عند الضغط على إرسال، سيتم تجهيز الرسالة وفتح تطبيق البريد الإلكتروني لديك للإرسال المباشر إلى بريدي.'
                    : 'Submitting opens your email client pre-filled with your message so you can send it directly to my inbox.'}
                </span>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-brand-text mb-2">
                  {isRtl ? 'الاسم *' : 'Name *'}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={isRtl ? 'اسمك الكريم' : 'Your name'}
                  className={cn(
                    'w-full rounded-lg border bg-brand-surface-elevated/70 px-4 py-3 text-sm text-brand-text placeholder-brand-muted/40 transition-colors focus:outline-none focus:ring-1 focus:ring-brand-cyan',
                    errors.name ? 'border-rose-500' : 'border-brand-border focus:border-brand-cyan'
                  )}
                />
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-brand-text mb-2">
                  {isRtl ? 'البريد الإلكتروني *' : 'Email Address *'}
                </label>
                <input
                  type="email"
                  dir="ltr"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                  className={cn(
                    'w-full rounded-lg border bg-brand-surface-elevated/70 px-4 py-3 text-sm text-brand-text placeholder-brand-muted/40 transition-colors focus:outline-none focus:ring-1 focus:ring-brand-cyan',
                    errors.email ? 'border-rose-500' : 'border-brand-border focus:border-brand-cyan'
                  )}
                />
                {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
              </div>

              {/* Project Type */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-brand-text mb-2">
                  {isRtl ? 'الموضوع أو نوع المطلوب' : 'What are you reaching out about?'}
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full rounded-lg border border-brand-border bg-brand-surface-elevated/70 px-4 py-3 text-sm text-brand-text focus:outline-none focus:border-brand-cyan"
                >
                  {Object.entries(projectTypeLabels).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label[currentLang]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Project Details */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-brand-text mb-2">
                  {isRtl ? 'اكتب لي نبذة عن الرسالة *' : 'Message Details *'}
                </label>
                <textarea
                  rows={4}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder={
                    isRtl
                      ? 'اكتب تفاصيل المشروع أو فرصة العمل وأي معلومات تحب تشاركها...'
                      : 'Share details about your project, timeline, or role...'
                  }
                  className={cn(
                    'w-full rounded-lg border bg-brand-surface-elevated/70 px-4 py-3 text-sm text-brand-text placeholder-brand-muted/40 transition-colors focus:outline-none focus:ring-1 focus:ring-brand-cyan',
                    errors.details ? 'border-rose-500' : 'border-brand-border focus:border-brand-cyan'
                  )}
                />
                {errors.details && <p className="mt-1 text-xs text-rose-400">{errors.details}</p>}
              </div>

              {/* Submit */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  icon={<Send className={cn('h-4 w-4', isRtl && 'rotate-180')} />}
                  iconPosition={isRtl ? 'left' : 'right'}
                >
                  {isRtl ? 'تجهيز الرسالة في البريد الإلكتروني' : 'Open in Email Client'}
                </Button>
              </div>

              {/* Honest mailto notice */}
              {mailtoReady && (
                <div className="p-4 rounded-xl border border-brand-cyan/40 bg-brand-cyan/10 text-xs text-brand-text space-y-1">
                  <p className="font-semibold text-brand-cyan">
                    {isRtl
                      ? 'تم تجهيز رسالتك لإرسالها عبر تطبيق البريد.'
                      : 'Your message draft has been opened in your email app.'}
                  </p>
                  <p className="text-brand-muted leading-relaxed">
                    {isRtl
                      ? 'إذا لم يُفتح التطبيق تلقائياً، يمكنك نسخ بريدي وإرسال الرسالة مباشرة: '
                      : 'If your email app did not open automatically, you can email me directly at: '}
                    <a
                      href={`mailto:${profile.email}`}
                      dir="ltr"
                      className="text-brand-cyan underline font-mono"
                    >
                      {profile.email}
                    </a>
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
};
