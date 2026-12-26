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
      ar: 'منصة ضيافة وحجوزات',
    },
    shortDescription: {
      en: 'A web platform for showing accommodation options and helping manage rooms, pricing, and reservations.',
      ar: 'منصة ويب لعرض خيارات الإقامة وتنظيم الغرف والأسعار ومتابعة الحجوزات.',
    },
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    isFeatured: true,
    type: 'mern',
    sourceNote: {
      en: 'My exact role, screenshots, and project links will be confirmed and added soon.',
      ar: 'سيتم تأكيد دوري التفصيلي في المشروع وإضافة الصور والروابط قريباً.',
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
      en: 'A web platform for engineering services and project workflows, with different views for user roles and tools for project communication.',
      ar: 'منصة ويب لتنظيم الخدمات والمشاريع الهندسية، بواجهات مختلفة لكل نوع مستخدم وأدوات لمتابعة المشاريع والتواصل.',
    },
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    isFeatured: true,
    type: 'mern',
    sourceNote: {
      en: 'My exact role, screenshots, and project links will be confirmed and added soon.',
      ar: 'سيتم تأكيد دوري التفصيلي في المشروع وإضافة الصور والروابط قريباً.',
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
      en: 'Backend Contribution • MERN Stack',
      ar: 'مساهمة في الـ Backend • MERN Stack',
    },
    shortDescription: {
      en: 'A survey management system built to collect structured data and keep submitted responses organized.',
      ar: 'نظام لإدارة الاستبيانات يهدف لجمع البيانات بشكل منظم وحفظ الردود وتسهيل إدارتها.',
    },
    challenge: {
      en: 'Collecting survey data and keeping submitted responses organized and easy to manage.',
      ar: 'تنظيم جمع الاستبيانات وحفظ الردود بطريقة مرتبة يسهل إدارتها.',
    },
    role: {
      en: 'I contributed to the backend development of this project alongside the team, building APIs and MongoDB operations for survey data and responses.',
      ar: 'ساهمت في تطوير الـ Backend ضمن هذا المشروع، عبر بناء واجهات APIs وعمليات MongoDB لبيانات الاستبيانات والردود.',
    },
    approach: {
      en: 'I focused on backend API logic and MongoDB operations to improve how survey data and responses are saved and managed.',
      ar: 'ركّزت على منطق الـ APIs وعمليات MongoDB لتحسين طريقة حفظ بيانات الاستبيانات والردود وإدارتها.',
    },
    features: [
      {
        en: 'APIs to manage surveys and submitted responses',
        ar: 'واجهات APIs لإدارة الاستبيانات والردود المرسلة',
      },
      {
        en: 'MongoDB operations for organized data storage',
        ar: 'عمليات MongoDB لحفظ البيانات بشكل منظم',
      },
      {
        en: 'Collaborative project contribution focused on backend features',
        ar: 'مساهمة ضمن مشروع جماعي مع تركيز على ميزات الـ Backend',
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
      en: 'Backend Modules • Graduation Project',
      ar: 'وحدات الـ Backend • مشروع التخرج',
    },
    shortDescription: {
      en: 'A transportation management system that organizes routes, stations, buses, and schedules.',
      ar: 'نظام لإدارة عمليات المواصلات ينظّم المسارات والمحطات والحافلات والجداول الزمنية.',
    },
    challenge: {
      en: 'Keeping routes, stations, buses, and schedules connected and organized inside one system.',
      ar: 'ربط وتنظيم المسارات والمحطات والحافلات والجداول الزمنية داخل نظام واحد واضح.',
    },
    role: {
      en: 'My contribution focused on the backend: developing modules, scheduling logic, MongoDB structures, and REST APIs for core operations.',
      ar: 'ركّزت مساهمتي على الـ Backend: تطوير الوحدات، ومنطق الجداول الزمنية، وهياكل MongoDB، وواجهات REST APIs.',
    },
    approach: {
      en: 'I organized routes, stations, buses, and schedules into clear backend modules with MongoDB schemas and REST API endpoints.',
      ar: 'قسّمت المسارات والمحطات والحافلات والجداول إلى وحدات Backend واضحة مرتبطة بهياكل MongoDB وواجهات REST APIs.',
    },
    features: [
      {
        en: 'Route and station management logic',
        ar: 'منطق إدارة المسارات والمحطات',
      },
      {
        en: 'Bus and schedule organization',
        ar: 'تنظيم الحافلات والجداول الزمنية',
      },
      {
        en: 'MongoDB structures and REST APIs for core operations',
        ar: 'هياكل MongoDB وواجهات REST APIs للعمليات الأساسية',
      },
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    isFeatured: false,
    type: 'mern',
  },
];
