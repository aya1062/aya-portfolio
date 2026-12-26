import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'frontend-development',
    title: {
      en: 'Frontend Development',
      ar: 'تطوير الواجهات الأمامية (Frontend)',
    },
    shortDescription: {
      en: 'I build responsive, clear user interfaces with React, Next.js, TypeScript, and modern CSS that work well on desktop and mobile.',
      ar: 'أبني واجهات مستخدم واضحة ومتجاوبة مع الشاشات المختلفة باستخدام React وNext.js وTypeScript وCSS الحديثة.',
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
      en: 'I develop RESTful APIs with Node.js and Express, including JWT authentication, user roles, MongoDB schemas, and real-time features with Socket.io.',
      ar: 'أطوّر واجهات RESTful APIs باستخدام Node.js وExpress، مع نظام الدخول والصلاحيات بـ JWT وتصميم قواعد بيانات MongoDB وميزات Socket.io.',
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
      en: 'I connect frontend screens, backend logic, and database storage to build practical web apps such as booking, recruitment, and management systems.',
      ar: 'أربط بين الواجهة الأمامية ومنطق الخادم وقاعدة البيانات لبناء تطبيقات ويب عملية مثل أنظمة الحجوزات والتوظيف والإدارة.',
    },
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Redux Toolkit', 'Postman'],
    type: 'custom',
  },
  {
    id: 'wordpress-websites',
    title: {
      en: 'WordPress Websites',
      ar: 'مواقع WordPress',
    },
    shortDescription: {
      en: 'I also build and maintain WordPress sites. My WordPress project examples will be added here later.',
      ar: 'أعمل أيضاً على تطوير وصيانة مواقع WordPress، وسأضيف نماذج مشاريعي فيها لاحقاً.',
    },
    technologies: ['WordPress'],
    type: 'wordpress',
  },
];
