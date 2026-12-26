import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'lamar-park',
    slug: 'lamar-park',
    title: {
      en: 'Lamar Park',
      ar: 'لامار بارك',
    },
    category: {
      en: 'Hospitality & Booking Platform',
      ar: 'منصة ضيافة وإدارة حجوزات',
    },
    shortDescription: {
      en: 'A hospitality platform designed to present accommodation options and manage room availability, pricing, and reservations.',
      ar: 'منصة متخصصة في عرض خيارات الإقامة وإدارة الغرف والأسعار ومتابعة حالة الحجوزات.',
    },
    role: {
      en: 'Full-Stack MERN Development (detailed breakdown to be added with final project assets).',
      ar: 'تطوير Full-Stack بتقنيات MERN (سيتم إضافة التفاصيل الكاملة مع ملفات وصور المشروع).',
    },
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    isFeatured: true,
    type: 'mern',
    sourceNote: {
      en: 'Additional screenshots, live link, and detailed case-study notes will be added soon.',
      ar: 'سيتم إضافة الصور والروابط وتفاصيل دراسة الحالة الكاملة قريباً.',
    },
  },
  {
    id: 'hixa',
    slug: 'hixa',
    title: {
      en: 'HIXA',
      ar: 'هيكسا',
    },
    category: {
      en: 'Engineering Services Platform',
      ar: 'منصة خدمات هندسية',
    },
    shortDescription: {
      en: 'A digital platform connecting engineering services and project workflows, with dedicated experiences for different user roles and project coordination.',
      ar: 'منصة رقمية لتنظيم الخدمات والمشاريع الهندسية، مع واجهات مخصصة لأنواع مختلفة من المستخدمين وأدوات لإدارة المشاريع والتواصل.',
    },
    role: {
      en: 'Full-Stack MERN Development (detailed breakdown to be added with final project assets).',
      ar: 'تطوير Full-Stack بتقنيات MERN (سيتم إضافة التفاصيل الكاملة مع ملفات وصور المشروع).',
    },
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    isFeatured: true,
    type: 'mern',
    sourceNote: {
      en: 'Additional screenshots, live link, and detailed case-study notes will be added soon.',
      ar: 'سيتم إضافة الصور والروابط وتفاصيل دراسة الحالة الكاملة قريباً.',
    },
  },
  {
    id: 'survey-management-system',
    slug: 'survey-management-system',
    title: {
      en: 'Survey Management System – Magdi Yacoub Foundation',
      ar: 'نظام إدارة الاستبيانات — مؤسسة مجدي يعقوب',
    },
    category: {
      en: 'Data Collection & Survey System',
      ar: 'نظام جمع بيانات واستبيانات',
    },
    shortDescription: {
      en: 'A survey management system built to support structured data collection, response storage, and organized survey administration.',
      ar: 'نظام لإدارة الاستبيانات يهدف لتنظيم جمع البيانات وحفظ الردود وإدارتها بشكل منظم عبر الـ Backend.',
    },
    challenge: {
      en: 'Organizing structured survey collection and submitted responses reliably inside the backend.',
      ar: 'تنظيم عملية جمع الاستبيانات وحفظ الردود المقدّمة بشكل منظم يسهل إدارته والوصول إليه.',
    },
    role: {
      en: 'Contributed to backend development: built backend APIs and MongoDB operations to manage survey data and submitted responses.',
      ar: 'المساهمة في تطوير الـ Backend: بناء واجهات APIs وعمليات MongoDB لإدارة بيانات الاستبيانات والردود.',
    },
    approach: {
      en: 'Improved survey data organization and response management through focused backend API functionality and structured MongoDB operations.',
      ar: 'تحسين تنظيم بيانات الاستبيانات وإدارة الردود من خلال عمليات Backend واضحة ومرتبة على MongoDB.',
    },
    features: [
      {
        en: 'Structured survey data collection and storage',
        ar: 'جمع وتخزين بيانات الاستبيانات بشكل منظم',
      },
      {
        en: 'Backend APIs for managing surveys and submitted responses',
        ar: 'واجهات APIs لإدارة الاستبيانات والردود المرسلة',
      },
      {
        en: 'MongoDB operations focused on organized response management',
        ar: 'عمليات MongoDB لتنظيم وإدارة الردود بكفاءة',
      },
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    isFeatured: true,
    type: 'mern',
  },
  {
    id: 'bus-management-system',
    slug: 'bus-management-system',
    title: {
      en: 'Bus Management System (Graduation Project)',
      ar: 'نظام إدارة الحافلات (مشروع التخرج)',
    },
    category: {
      en: 'Transportation Management System',
      ar: 'نظام إدارة المواصلات',
    },
    shortDescription: {
      en: 'A transportation management system organizing routes, stations, buses, and scheduling logic with structured REST APIs.',
      ar: 'نظام لإدارة عمليات النقل والمواصلات ينظّم المسارات والمحطات والحافلات والجداول الزمنية عبر واجهات REST APIs.',
    },
    challenge: {
      en: 'Modeling interdependent transportation entities—routes, stations, buses, and schedules—so core operations stay organized.',
      ar: 'تنظيم العلاقات بين المسارات والمحطات والحافلات والجداول الزمنية بحيث تظل العمليات الأساسية واضحة ومترابطة.',
    },
    role: {
      en: 'Backend Developer: built backend modules, scheduling logic, MongoDB structures, and REST APIs for core system operations.',
      ar: 'مطورة Backend: تطوير وحدات الـ Backend، منطق الجداول والمسارات، هياكل MongoDB، وواجهات REST APIs.',
    },
    approach: {
      en: 'Separated route, station, bus, and scheduling logic into structured backend modules backed by MongoDB collections and REST endpoints.',
      ar: 'تقسيم منطق المسارات والمحطات والحافلات والجداول إلى وحدات Backend منظمة مرتبطة بهياكل MongoDB وواجهات REST APIs.',
    },
    features: [
      {
        en: 'Route and station management logic',
        ar: 'منطق إدارة المسارات والمحطات',
      },
      {
        en: 'Bus and schedule organization modules',
        ar: 'وحدات تنظيم الحافلات والجداول الزمنية',
      },
      {
        en: 'MongoDB schemas and REST APIs for core operations',
        ar: 'هياكل MongoDB وواجهات REST APIs للعمليات الأساسية',
      },
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    isFeatured: false,
    type: 'mern',
  },
  {
    id: 'wp-showcase-1',
    slug: 'wordpress-business-suite',
    title: {
      en: 'WordPress Projects (Coming Soon)',
      ar: 'مشاريع WordPress (قريباً)',
    },
    category: {
      en: 'WordPress Development',
      ar: 'تطوير مواقع WordPress',
    },
    shortDescription: {
      en: 'Placeholder entry while real WordPress client projects, screenshots, and links are being prepared.',
      ar: 'مساحة مخصصة لحين إضافة مشاريع WordPress الفعلية والصور والروابط الخاصة بها.',
    },
    technologies: ['WordPress', 'PHP', 'Gutenberg'],
    isFeatured: false,
    type: 'wordpress',
    sourceNote: {
      en: 'Real WordPress project details and screenshots will replace this placeholder shortly.',
      ar: 'سيتم استبدال هذه البطاقة بتفاصيل وصور مشاريع WordPress الفعلية قريباً.',
    },
  },
];
