import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'frontend-development',
    title: {
      en: 'Frontend Development',
      ar: 'تطوير الواجهات الأمامية (Frontend)',
    },
    shortDescription: {
      en: 'I build responsive, clear user interfaces with React.js, Next.js, TypeScript, and modern CSS that work well across desktop and mobile.',
      ar: 'أطوّر واجهات مستخدم واضحة ومتجاوبة مع مختلف الشاشات باستخدام React.js وNext.js وTypeScript وCSS الحديثة.',
    },
    technologies: ['React.js', 'Next.js', 'Redux Toolkit', 'TypeScript', 'JavaScript (ES6)', 'HTML5', 'CSS3'],
    type: 'custom',
  },
  {
    id: 'backend-development',
    title: {
      en: 'Backend & API Development',
      ar: 'تطوير الـ Backend وواجهات APIs',
    },
    shortDescription: {
      en: 'I build RESTful APIs with Node.js and Express, including JWT authentication, user roles, MongoDB schemas, and real-time features with Socket.io.',
      ar: 'أبني واجهات RESTful APIs باستخدام Node.js وExpress، مع نظام الدخول والصلاحيات بـ JWT، وتصميم قواعد بيانات MongoDB، والميزات الفورية عبر Socket.io.',
    },
    technologies: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT', 'Socket.io', 'MongoDB'],
    type: 'custom',
  },
  {
    id: 'mern-fullstack',
    title: {
      en: 'MERN Full-Stack Applications',
      ar: 'تطبيقات ويب كاملة (MERN Stack)',
    },
    shortDescription: {
      en: 'I connect frontend interfaces, backend APIs, and databases to build practical web apps such as booking, recruitment, and management systems.',
      ar: 'أربط بين الواجهات الأمامية وواجهات الـ Backend وقواعد البيانات لبناء تطبيقات ويب عملية مثل أنظمة الحجوزات والتوظيف والإدارة.',
    },
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript', 'Cloudinary'],
    type: 'custom',
  },
  {
    id: 'wordpress-websites',
    title: {
      en: 'WordPress Websites',
      ar: 'مواقع WordPress',
    },
    shortDescription: {
      en: 'I build and customize WordPress websites using Elementor for academic platforms, informational business sites, and service agencies.',
      ar: 'أطوّر مواقع WordPress وأخصّصها باستخدام Elementor للمنصات الأكاديمية والمواقع التعريفية ومواقع الخدمات.',
    },
    technologies: ['WordPress', 'Elementor'],
    type: 'wordpress',
  },
];
