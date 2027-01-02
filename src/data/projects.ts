import type { Project } from '../types';
import lamarImage from '../assets/projects/Lamar-Park/lamar-full-page.jpg';
import redGlobalImage from '../assets/projects/red-global/red-global-full-page.jpg';
import marafeeImage from '../assets/projects/مرافي/marafee-full-page.jpg';

export const projects: Project[] = [
  {
    id: 'lamar-park',
    slug: 'lamar-park',
    title: {
      en: 'Lamar Park',
      ar: 'لامار بارك (Lamar Park)',
    },
    category: {
      en: 'Hotel Booking Platform',
      ar: 'منصة حجوزات فندقية',
    },
    categories: ['full-stack', 'frontend', 'backend'],
    contributionLabel: {
      en: 'Full-Stack (Frontend & Backend)',
      ar: 'تطوير Full-Stack (Frontend وBackend)',
    },
    shortDescription: {
      en: 'A booking platform for hotels, resorts, chalets, and rooms with custom daily pricing, availability control, online booking and payment, and dashboard photo management.',
      ar: 'منصة لحجز الفنادق والمنتجعات والشاليهات والغرف، تدعم التسعير اليومي المخصص، والتحكم في التوافر، والحجز والدفع الإلكتروني، وإدارة الصور عبر لوحة التحكم.',
    },
    role: {
      en: 'I worked on both the frontend and backend of the platform: building interfaces with React.js and TypeScript, supporting backend booking features, custom daily pricing, date-based room availability, online booking and payment, and admin image management.',
      ar: 'عملت على تطوير الواجهات الأمامية والـ Backend للمنصة: بناء الواجهات باستخدام React.js وTypeScript، وتطوير ميزات الحجز في الـ Backend، ودعم التسعير اليومي المخصص، والتحكم في فتح وإغلاق الغرف والوحدات في تواريخ محددة، والحجز والدفع الإلكتروني، وإدارة الصور من لوحة التحكم.',
    },
    approach: {
      en: 'Connecting React.js and TypeScript interfaces with Node.js and Express APIs, JWT authentication, MongoDB collections, and Cloudinary for property image management.',
      ar: 'ربط واجهات React.js وTypeScript بواجهات APIs مبنية بـ Node.js وExpress، مع توثيق JWT وقواعد بيانات MongoDB، واستخدام Cloudinary لإدارة صور الوحدات.',
    },
    features: [
      {
        en: 'Frontend interfaces built with React.js and TypeScript',
        ar: 'واجهات أمامية مطوّرة باستخدام React.js وTypeScript',
      },
      {
        en: 'Custom daily pricing and date-based availability to open or close rooms and properties',
        ar: 'دعم التسعير اليومي المخصص وإمكانية فتح أو إغلاق الغرف والوحدات في تواريخ محددة',
      },
      {
        en: 'Online stay booking and payment workflow',
        ar: 'نظام يتيح للعملاء الحجز والدفع الإلكتروني للإقامات',
      },
      {
        en: 'Admin dashboard image management for adding and updating property photos independently',
        ar: 'إدارة الصور في لوحة التحكم لتمكين المسؤولين من إضافة صور الوحدات وتحديثها باستقلالية',
      },
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'TypeScript', 'Node.js', 'JWT', 'Cloudinary', 'Tailwind CSS'],
    image: lamarImage,
    isFeatured: true,
    type: 'mern',
        links: {
      live: 'https://lamarparks.com/',
    },
  },
  {
    id: 'hixa',
    slug: 'hixa',
    title: {
      en: 'HIXA',
      ar: 'هيكسا (HIXA)',
    },
    category: {
      en: 'Engineering Services Platform',
      ar: 'منصة خدمات هندسية',
    },
    categories: ['backend'],
    contributionLabel: {
      en: 'Backend Development',
      ar: 'تطوير الـ Backend',
    },
    shortDescription: {
      en: 'A platform connecting clients with engineers, contractors, and companies, supporting project browsing, applications, role-based access, recommendations, and supervised Socket.io chat.',
      ar: 'منصة تربط العملاء بالمهندسين والمقاولين والشركات، وتدعم تصفح المشاريع والتقديم عليها، وصلاحيات المستخدمين، وترشيح المهندسين، والمحادثات الفورية عبر Socket.io.',
    },
    role: {
      en: 'I built the backend of the platform: RESTful APIs, MongoDB schemas, JWT authentication, role-based access (clients, engineers, companies, and administrators), supervised Socket.io project discussions, project browsing and applications, and engineer recommendation support for companies.',
      ar: 'تولّيت تطوير الـ Backend للمنصة: بناء واجهات RESTful APIs، وتصميم هياكل MongoDB، وتطبيق توثيق JWT وصلاحيات المستخدمين (العملاء والمهندسين والشركات والإدارة)، وتفعيل النقاشات الخاضعة للإشراف عبر Socket.io، ودعم تصفح المشاريع والتقديم عليها، وتطوير ميزة ترشيح المهندسين للشركات.',
    },
    approach: {
      en: 'Structuring RESTful APIs in Node.js and Express.js with MongoDB schemas, JWT role-based access control, and real-time chat via Socket.io.',
      ar: 'بناء واجهات RESTful APIs باستخدام Node.js وExpress.js مع هياكل MongoDB، وتطبيق نظام الصلاحيات بـ JWT، والمحادثات الفورية عبر Socket.io.',
    },
    features: [
      {
        en: 'RESTful APIs and MongoDB schemas for core platform workflows',
        ar: 'واجهات RESTful APIs وهياكل MongoDB لتنظيم عمليات المنصة',
      },
      {
        en: 'JWT authentication and role-based access for clients, engineers, companies, and administrators',
        ar: 'توثيق JWT وصلاحيات مخصصة للعملاء والمهندسين والشركات والإدارة',
      },
      {
        en: 'Supervised project discussions powered by Socket.io real-time chat',
        ar: 'نقاشات مشاريع خاضعة للإشراف عبر محادثات Socket.io الفورية',
      },
      {
        en: 'Engineer project browsing, applications, and company recommendation matching',
        ar: 'تصفح المهندسين للمشاريع والتقديم عليها، ومساعدة الشركات في العثور على المهندسين المناسبين عبر ترشيحات المنصة',
      },
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Socket.io'],
    isFeatured: true,
    type: 'mern',
  },
  {
    id: 'survey-management-system',
    slug: 'survey-management-system',
    title: {
      en: 'Survey Management System',
      ar: 'نظام إدارة الاستبيانات',
    },
    category: {
      en: 'Magdi Yacoub Foundation',
      ar: 'مؤسسة مجدي يعقوب',
    },
    categories: ['backend'],
    contributionLabel: {
      en: 'Backend Development (Team Project)',
      ar: 'تطوير الـ Backend (ضمن فريق عمل)',
    },
    shortDescription: {
      en: 'A survey management system that moved surveys online, replacing paper-based and Excel workflows with centralized response viewing and survey analytics.',
      ar: 'نظام لإدارة الاستبيانات نقل عملية الاستبيانات إلى الويب بدلاً من الاعتماد على الورق وملفات Excel، مع عرض الردود في مكان واحد وإنشاء تحليلات للاستبيانات.',
    },
    challenge: {
      en: 'Moving away from paper-based and Excel-based survey collection and extending analysis capabilities beyond the team’s previous Google Forms workflow.',
      ar: 'الانتقال من جمع الاستبيانات ورقياً وعبر Excel إلى نظام إلكتروني موحد، وتوفير إمكانيات تحليل تتجاوز ما كان متاحاً في Google Forms.',
    },
    role: {
      en: 'As part of a team, I developed backend APIs and MongoDB operations to manage surveys, centralize responses, and support survey analytics.',
      ar: 'ضمن فريق عمل، طوّرت واجهات الـ Backend وعمليات MongoDB لإدارة الاستبيانات، وتجميع الردود في مكان واحد، ودعم تحليلات الاستبيانات.',
    },
    approach: {
      en: 'Building structured backend APIs and MongoDB operations so staff can view responses in one place and generate survey analytics.',
      ar: 'تطوير واجهات Backend منظمة وعمليات MongoDB تتيح لفريق العمل استعراض الردود في مكان واحد وإنشاء التحليلات.',
    },
    features: [
      {
        en: 'Centralized view of survey responses instead of manual paper or Excel collection',
        ar: 'عرض ردود الاستبيانات في مكان واحد بدلاً من جمعها يدوياً',
      },
      {
        en: 'Survey analytics generation beyond the previous Google Forms workflow',
        ar: 'إنشاء تحليلات للاستبيانات بإمكانيات أوسع من نظام Google Forms السابق',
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
      en: 'Bus Management System',
      ar: 'نظام إدارة الحافلات',
    },
    category: {
      en: 'ITI Graduation Project',
      ar: 'مشروع التخرج — ITI',
    },
    categories: ['full-stack', 'frontend', 'backend'],
    contributionLabel: {
      en: 'Full-Stack (Frontend & Backend)',
      ar: 'تطوير Full-Stack (Frontend وBackend)',
    },
    shortDescription: {
      en: 'An academic graduation project organizing routes, stations, buses, and schedules to address long waiting times, unclear bus locations, and seat booking mismatches.',
      ar: 'مشروع تخرج أكاديمي ينظّم المسارات والمحطات والحافلات والجداول الزمنية لمعالجة طول أوقات الانتظار، وعدم وضوح مواقع الحافلات، وتعارض حجوزات المقاعد.',
    },
    challenge: {
      en: 'Addressing long waiting times, uncertainty about bus locations, and mismatches between seat bookings and actual passengers.',
      ar: 'معالجة طول أوقات الانتظار، وعدم معرفة مواقع الحافلات بدقة، وعدم تطابق حجوزات المقاعد مع الركاب الفعليين.',
    },
    role: {
      en: 'I worked on both frontend and backend development: building React.js interfaces, developing backend APIs, working on database structures, and implementing modules for routes, stations, buses, and schedules.',
      ar: 'عملت على تطوير الواجهات الأمامية والـ Backend معاً: بناء واجهات React.js، وتطوير واجهات الـ Backend APIs، والعمل على هياكل قاعدة البيانات، وتنفيذ وحدات المسارات والمحطات والحافلات والجداول الزمنية.',
    },
    approach: {
      en: 'Combining React.js interfaces with Node.js and Express REST APIs and MongoDB structures for routes, stations, buses, and schedules.',
      ar: 'دمج واجهات React.js مع واجهات REST APIs بـ Node.js وExpress وهياكل MongoDB لتنظيم المسارات والمحطات والحافلات والجداول.',
    },
    features: [
      {
        en: 'React.js frontend interfaces and backend REST APIs',
        ar: 'واجهات أمامية باستخدام React.js وواجهات REST APIs في الـ Backend',
      },
      {
        en: 'Database structures and modules for routes, stations, buses, and schedules',
        ar: 'هياكل قاعدة البيانات ووحدات المسارات والمحطات والحافلات والجداول الزمنية',
      },
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    isFeatured: false,
    type: 'mern',
    sourceNote: {
      en: 'Academic ITI graduation project (built for learning and demonstration, not a live production system).',
      ar: 'مشروع تخرج أكاديمي في معهد ITI (للتعلّم والتطبيق العملي وليس نظاماً منشوراً للإنتاج).',
    },
  },
  {
    id: 'red-global-platform',
    slug: 'red-global-platform',
    title: {
      en: 'ReD Global Platform',
      ar: 'منصة ReD Global',
    },
    category: {
      en: 'International Academic Platform',
      ar: 'منصة أكاديمية دولية',
    },
    categories: ['wordpress'],
    contributionLabel: {
      en: 'Collaborative Development (WordPress & Elementor)',
      ar: 'تطوير مشترك ضمن فريق (WordPress وElementor)',
    },
    shortDescription: {
      en: 'An international academic platform promoting awareness of religious and cultural diversity, dialogue, and academic knowledge exchange.',
      ar: 'منصة أكاديمية دولية تهتم بنشر الوعي بالتنوع الديني والثقافي، ودعم الحوار والتعاون الأكاديمي وتبادل المعرفة.',
    },
    fullDescription: {
      en: 'ReD Global is an international academic platform focused on promoting awareness of religious and cultural diversity, encouraging intercultural dialogue, and supporting academic collaboration, educational content, events, and research access.',
      ar: 'ReD Global هي منصة أكاديمية دولية تركز على تعزيز الوعي بالتنوع الديني والثقافي، وتشجيع الحوار بين الثقافات، ودعم التعاون الأكاديمي وتبادل المعرفة من خلال المحتوى التعليمي والفعاليات والموارد البحثية.',
    },
    projectScope: {
      summary: {
        en: 'The platform brings together several content areas to support academic resources, events, and collaboration opportunities:',
        ar: 'تجمع المنصة عدداً من الأقسام والمجالات لتقديم الموارد البحثية، والفعاليات الأكاديمية، والمحتوى التعليمي، وفرص التعاون:',
      },
      items: [
        { en: 'Who We Are', ar: 'من نحن (Who We Are)' },
        { en: 'What We Do', ar: 'ماذا نقدم (What We Do)' },
        { en: 'Research & Resources', ar: 'الأبحاث والموارد (Research & Resources)' },
        { en: 'Media', ar: 'الإعلام (Media)' },
        { en: 'Cultural & Religious Heritage', ar: 'التراث الثقافي والديني (Cultural & Religious Heritage)' },
        { en: 'Join Us', ar: 'انضم إلينا (Join Us)' },
      ],
    },
    role: {
      en: 'I worked collaboratively with another developer to build the platform using WordPress and Elementor. Responsibilities were shared across the project without a fixed division of roles.',
      ar: 'شاركت في تطوير المنصة باستخدام WordPress وElementor بالتعاون مع مطور آخر، مع تقاسم مسؤوليات العمل على مختلف أجزاء الموقع دون تقسيم ثابت للأدوار.',
    },
    technologies: ['WordPress', 'Elementor'],
    image: redGlobalImage,
    isFeatured: true,
    type: 'wordpress',
    links: {
      live: 'https://redglobalplatform.eu/',
    },
  },
  {
    id: 'marafee-chalets',
    slug: 'marafee-chalets',
    title: {
      en: 'Marafee Chalets',
      ar: 'شاليهات مرافي (Marafee Chalets)',
    },
    category: {
      en: 'Chalet Agency Informational Website',
      ar: 'موقع تعريفي لوكالة تأجير شاليهات',
    },
    categories: ['wordpress'],
    contributionLabel: {
      en: 'Complete Individual Development (WordPress & Elementor)',
      ar: 'تطوير كامل بشكل فردي (WordPress وElementor)',
    },
    shortDescription: {
      en: 'An informational website for a chalet booking agency in Saudi Arabia, allowing visitors to browse properties and send booking inquiries via WhatsApp.',
      ar: 'موقع تعريفي لوكالة حجوزات شاليهات في المملكة العربية السعودية، يتيح للزوار استعراض الوحدات المتاحة وإرسال طلب الحجز عبر WhatsApp.',
    },
    fullDescription: {
      en: 'Marafee is an informational platform for a chalet booking agency in Saudi Arabia. Visitors can browse available properties, review their details, and click a booking button that opens WhatsApp with a pre-filled message to contact the agency.',
      ar: 'منصة تعريفية لوكالة حجوزات شاليهات في المملكة العربية السعودية. يتيح الموقع للزوار تصفح الشاليهات المتاحة والاطلاع على تفاصيلها، مع زر حجز يوجّه الزائر إلى WhatsApp برسالة جاهزة لتسهيل التواصل وتقديم طلب الحجز.',
    },
    features: [
      {
        en: 'Informational pages displaying available chalet properties and their details',
        ar: 'صفحات تعريفية تعرض الشاليهات المتاحة ومعلومات كل وحدة بوضوح',
      },
      {
        en: 'WhatsApp booking button on each property that opens a pre-filled inquiry message to the agency',
        ar: 'زر حجز في صفحة كل شاليه يوجّه الزائر إلى WhatsApp برسالة مسبقة التجهيز للتواصل مع الوكالة',
      },
    ],
    useWebsiteFeaturesLabel: true,
    role: {
      en: 'I developed the website independently using WordPress and Elementor, and I was responsible for the complete website implementation.',
      ar: 'تولّيت تطوير الموقع بالكامل بشكل فردي باستخدام WordPress وElementor، وكنت مسؤولة عن تنفيذه من البداية حتى الإطلاق.',
    },
    technologies: ['WordPress', 'Elementor'],
    image: marafeeImage,
    isFeatured: true,
    type: 'wordpress',
    links: {
      live: 'https://marafeechaltes.com/',
    },
  },
];
