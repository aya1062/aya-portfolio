import type { LocalizedString } from '../types';
import cvPdf from '../assets/Aya_Ahmed_CV (10).pdf';

export interface SkillGroup {
  id: 'backend' | 'frontend' | 'tools';
  label: LocalizedString;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedString;
  company: LocalizedString;
  location: LocalizedString;
  period: LocalizedString;
  bullets: LocalizedString[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedString;
  institution: LocalizedString;
  period: string;
  grade: LocalizedString;
}

export interface VolunteerItem {
  id: string;
  role: LocalizedString;
  organization: LocalizedString;
  period: string;
  description: LocalizedString;
}

export const profile = {
  fullName: {
    en: 'Aya Ahmed Atito Mousa',
    ar: 'آية أحمد عطيتو موسى',
  },
  shortName: {
    en: 'Aya Ahmed',
    ar: 'آية أحمد',
  },
  title: {
    en: 'Web Developer | MERN Stack & WordPress',
    ar: 'مطورة ويب | MERN Stack وWordPress',
  },
  subtitle: {
    en: 'Frontend, Backend, Full-Stack & WordPress Development',
    ar: 'تطوير Frontend وBackend وتطبيقات Full-Stack ومواقع WordPress',
  },
  location: {
    en: 'Luxor, Egypt',
    ar: 'الأقصر، مصر',
  },
  email: 'Ayaahmed1062@gmail.com',
  phone: '01118050231',
  phoneHref: '+201118050231',
  cvUrl: cvPdf,
  cvFileName: 'Aya_Ahmed_CV.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/ayaaahmed/',
    mostaql: 'https://mostaql.com/u/aya_algndy',
    khamsat: 'https://khamsat.com/user/aya_algndy',
  },
  summary: {
    en: 'I am a Web Developer working with MERN Stack (React, Next.js, Node.js, Express, and MongoDB) and WordPress (Elementor). I build frontend interfaces, backend APIs, full-stack web apps, and clear websites.',
    ar: 'أنا مطورة ويب أعمل في تطوير تطبيقات MERN Stack (React وNext.js وNode.js وExpress وMongoDB) ومواقع WordPress باستخدام Elementor، ما بين تطوير الواجهات الأمامية، وبناء واجهات الـ Backend، وتنفيذ مواقع متكاملة.',
  },
  languages: [
    { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' } },
    { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'B1', ar: 'B1 (متوسط)' } },
  ],
  skills: [
    {
      id: 'backend',
      label: { en: 'Backend Development', ar: 'تطوير الخادم (Backend)' },
      items: [
        'Node.js',
        'Express.js',
        'RESTful APIs',
        'JWT Authentication',
        'Socket.io',
        'MVC Architecture',
        'CRUD Operations',
        'Middleware',
        'API Integration',
        'Error Handling',
      ],
    },
    {
      id: 'frontend',
      label: { en: 'Frontend & WordPress', ar: 'الواجهات الأمامية وWordPress' },
      items: [
        'React.js',
        'Next.js',
        'Redux Toolkit',
        'TypeScript',
        'JavaScript (ES6)',
        'HTML5',
        'CSS3',
        'WordPress',
        'Elementor',
      ],
    },
    {
      id: 'tools',
      label: { en: 'Databases & Tools', ar: 'قواعد البيانات والأدوات' },
      items: [
        'MongoDB',
        'Firebase',
        'SQL',
        'Git & GitHub',
        'Postman',
        'Linux',
        'Excel VBA & Automation',
      ],
    },
  ] as SkillGroup[],
  experience: [
    {
      id: 'el-batal',
      role: {
        en: 'Administrator & Inventory Accountant',
        ar: 'مسؤولة إدارية ومحاسبة مخزون',
      },
      company: {
        en: 'El Batal Store for Mobile Accessories',
        ar: 'متجر البطل لإكسسوارات الموبايل',
      },
      location: {
        en: 'Luxor, Egypt',
        ar: 'الأقصر، مصر',
      },
      period: {
        en: '2023 – Present',
        ar: '2023 – حتى الآن',
      },
      bullets: [
        {
          en: 'Managed company website operations and inventory workflows to support daily business activities.',
          ar: 'إدارة عمليات موقع الشركة وسير عمل المخزون لدعم الأنشطة التشغيلية اليومية.',
        },
        {
          en: 'Coordinated customer orders and supplier transactions to keep operations running smoothly.',
          ar: 'تنسيق طلبات العملاء ومعاملات الموردين للحفاظ على سلاسة العمل اليومي.',
        },
        {
          en: 'Maintained digital sales and inventory records for stock monitoring and reporting.',
          ar: 'متابعة السجلات الرقمية للمبيعات والمخزون لأغراض المراقبة والتقارير.',
        },
        {
          en: 'Built Excel formulas and VBA automation that reduced a recurring task from roughly 3 hours to around 10 minutes.',
          ar: 'تطوير معادلات Excel وأتمتة باستخدام VBA لتبسيط مهمة متكررة وتقليص وقتها من حوالي 3 ساعات إلى قرابة 10 دقائق.',
        },
      ],
    },
  ] as ExperienceItem[],
  internships: [
    {
      id: 'iti-frontend',
      role: {
        en: 'Intensive Code Camp – Frontend & Cross Platform',
        ar: 'معسكر ITI المكثّف — تطوير الواجهات والتطبيقات متعددة المنصات',
      },
      company: {
        en: 'Information Technology Institute (ITI) – Aswan Branch',
        ar: 'معهد تكنولوجيا المعلومات (ITI) — فرع أسوان',
      },
      location: { en: 'Aswan, Egypt', ar: 'أسوان، مصر' },
      period: { en: 'Apr 2025 – Jul 2025', ar: 'أبريل 2025 – يوليو 2025' },
      bullets: [
        {
          en: 'Trained in frontend and cross-platform development technologies.',
          ar: 'التدريب على تقنيات تطوير الواجهات الأمامية والتطبيقات متعددة المنصات.',
        },
        {
          en: 'Built practical projects using React.js and modern JavaScript.',
          ar: 'تنفيذ مشاريع عملية باستخدام React.js وJavaScript الحديثة.',
        },
      ],
    },
    {
      id: 'iti-fundamentals',
      role: {
        en: 'Intensive Code Camp – Software Fundamentals Track',
        ar: 'معسكر ITI المكثّف — مسار أساسيات البرمجيات',
      },
      company: {
        en: 'Information Technology Institute (ITI) – Aswan Branch',
        ar: 'معهد تكنولوجيا المعلومات (ITI) — فرع أسوان',
      },
      location: { en: 'Aswan, Egypt', ar: 'أسوان، مصر' },
      period: { en: 'Dec 2024 – Mar 2025', ar: 'ديسمبر 2024 – مارس 2025' },
      bullets: [
        {
          en: 'Studied software engineering fundamentals, data structures, algorithms, databases, and OOP concepts.',
          ar: 'دراسة أساسيات هندسة البرمجيات، هياكل البيانات، الخوارزميات، قواعد البيانات، ومفاهيم البرمجة كائنية التوجه (OOP).',
        },
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      id: 'aswan-univ',
      degree: {
        en: "Bachelor's in Business Administration",
        ar: 'بكالوريوس إدارة الأعمال',
      },
      institution: {
        en: 'Aswan University – Faculty of Commerce',
        ar: 'جامعة أسوان — كلية التجارة',
      },
      period: '2018 – 2022',
      grade: {
        en: 'Very Good',
        ar: 'جيد جداً',
      },
    },
  ] as EducationItem[],
  volunteer: [
    {
      id: 'uccd',
      role: { en: 'Volunteer', ar: 'متطوعة' },
      organization: {
        en: 'University Center for Career Development (UCCD) – Aswan',
        ar: 'المركز الجامعي للتطوير المهني (UCCD) — أسوان',
      },
      period: '2020 – 2022',
      description: {
        en: 'Organized student activities and events; assisted with communication and event coordination.',
        ar: 'تنظيم الأنشطة والفعاليات الطلابية والمساعدة في التواصل وتنسيق الفعاليات.',
      },
    },
    {
      id: 'gdsc',
      role: { en: 'Volunteer', ar: 'متطوعة' },
      organization: {
        en: 'GDSC – Google Developer Student Club – Aswan',
        ar: 'نادي مطوري Google للطلاب (GDSC) — أسوان',
      },
      period: '2020 – 2021',
      description: {
        en: 'Participated in organizing technology-related events and activities.',
        ar: 'المشاركة في تنظيم الفعاليات والأنشطة التقنية للطلاب.',
      },
    },
  ] as VolunteerItem[],
};

