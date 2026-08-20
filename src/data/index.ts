export interface ProjectItem {
  name: string;
  subtitle: string;
  badge?: string;
  tech: string[];
  description: string[];
  github?: string;
  liveUrl?: string;
}

export interface WorkExperience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  location?: string;
  highlights: string[];
  tech?: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
  cgpa?: string;
  details?: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface AwardItem {
  title: string;
  description?: string;
}

export const personalInfo = {
  name: 'Gurpreet Singh',
  githubUsername: 'ginnysingh789',
  avatarUrl: 'https://github.com/ginnysingh789.png',
  title: 'Software Development Engineer Intern',
  tagline: 'I engineer microservices, DevOps pipelines, and cloud systems.',
  location: 'Bengaluru, India',
  email: 'ginnysangral786@gmail.com',
  phone: '+91 7051493563',
  linkedin: 'https://www.linkedin.com/in/gurpreet-singh',
  github: 'https://github.com/ginnysingh789',
  summary:
    'Highly analytical Computer Science graduate and SDE Intern with hands-on experience engineering enterprise-scale ephemeral testing environments, microservices, and full-stack applications. Proficient in backend architecture, DevOps orchestration, and cloud infrastructure optimization within Agile software development lifecycles.',
};

export const experiences: WorkExperience[] = [
  {
    company: 'Invenco by GVR',
    position: 'Software Development Engineer Intern',
    startDate: 'July 2025',
    endDate: 'July 2026',
    highlights: [
      'Engineered an automated ephemeral environment provisioning platform using Harness and ControlMonkey, enabling developers to spin up isolated, full-stack testing environments dynamically via branch-specific commands.',
      'Orchestrated complex enterprise infrastructure deployments across diverse portfolios, managing independent lifecycle configurations for multiple microservices and distinct databases with automated TTL-based teardowns to eliminate cloud waste.',
      'Collaborated within an Agile/Scrum team to accelerate the feature-testing lifecycle by 80% and reduced environment configuration bottlenecks by replacing manual setups with dynamic, on-demand infrastructure provisioning.',
    ],
    tech: ['Harness', 'ControlMonkey', 'Microservices', 'DevOps', 'AWS', 'Terraform', 'CI/CD'],
  },
];

export const projects: ProjectItem[] = [
  {
    name: 'Nayaab — Hyperlocal Social Network',
    subtitle: 'Node.js, PostGIS, DigitalOcean, AWS S3, REST APIs',
    tech: ['Node.js', 'PostGIS', 'DigitalOcean', 'AWS S3', 'REST APIs'],
    description: [
      'Built a full-stack social networking application with peers using a microservices-based architecture to transform local community engagement in Bangalore.',
      'Architected scalable backend services using Node.js and PostGIS for spatial data handling; managed secure API routing, reliable deployments on DigitalOcean droplets, and automated database backups on AWS S3.',
    ],
    liveUrl: 'https://nayaab.app/',
  },
  {
    name: 'Heaven on Earth — Travel Booking Platform',
    subtitle: 'React, Node.js, Express, MongoDB, Docker, Nginx, Cloudinary',
    badge: 'Freelance Project',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Nginx', 'Cloudinary', 'JWT'],
    description: [
      'Engineered a full-stack MERN travel and hospitality booking platform for Kashmir covering hotels, packages, treks, homestays, and activities.',
      'Implemented secure JWT authentication, 3-step booking workflows, Cloudinary image pipelines, and an administrative dashboard for analytics and revenue tracking.',
      'Containerized the platform with Docker and configured Nginx reverse proxy routing for robust production deployments.',
    ],
    github: 'https://github.com/ginnysingh789/heaven-on-earth',
    liveUrl: 'https://kashmiroffbeat.com/',
  },
  {
    name: 'The Handloom Co. — Luxury E-Commerce Platform',
    subtitle: 'React, Node.js, Express, MongoDB, Tailwind CSS, Framer Motion',
    badge: 'Freelance Project',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'REST APIs'],
    description: [
      'Built a modern, full-stack luxury e-commerce web application for a handcrafted rugs and carpets brand with custom product configurators and B2B ordering portals.',
      'Designed responsive client-side experiences using React, Tailwind CSS, and Framer Motion, integrated with high-performance Node.js/Express REST APIs and MongoDB data models.',
      'Implemented dynamic cart sessions, add-on systems, slug-based product routing, and automated database seed workflows.',
    ],
    github: 'https://github.com/ginnysingh789/The-Handloom-Co.',
    liveUrl: 'https://worldweavecarpets.com/',
  },
  {
    name: 'Tiya — Offline LaTeX Desktop Editor',
    subtitle: 'React, Rust, Node.js, Tauri, GitHub Actions, Git',
    badge: 'Built in Hackathon',
    tech: ['React', 'Rust', 'Node.js', 'Tauri', 'GitHub Actions', 'Git'],
    description: [
      'Built during a hackathon as a high-performance, offline-first LaTeX editor and research automation software tool.',
      'Developed Tiya’s Standalone Edition, allowing users to download a single lightweight file (~60MB) to write LaTeX syntax with an instant, real-time live preview engine.',
      'Engineered a secure, sandboxed cross-platform desktop application using Tauri and Rust.',
    ],
    liveUrl: 'https://saqib40.github.io/tiya/',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'Golang', 'SQL', 'HTML/CSS'],
  },
  {
    category: 'Frameworks & Web',
    skills: ['React', 'Node.js', 'Express', 'ASP.NET', 'REST APIs', 'WebSockets', 'Microservices'],
  },
  {
    category: 'Databases & Tools',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'PostGIS', 'Neo4j', 'Git', 'GitHub'],
  },
  {
    category: 'DevOps & Cloud',
    skills: ['Docker', 'Kubernetes', 'Nginx', 'CI/CD (Jenkins/GitHub Actions)', 'Terraform', 'AWS', 'DigitalOcean', 'Systems Architecture'],
  },
];

export const education: EducationItem[] = [
  {
    institution: 'New Horizon College of Engineering, Bengaluru',
    degree: 'B.E. in Computer Science and Engineering',
    startDate: 'Aug 2022',
    endDate: 'April 2026',
    cgpa: '9.1 / 10.0',
    details: [
      'Class XII: 97.0% (Top 1 percentile)',
      'Class X: 94.4% (19th State Rank)',
    ],
  },
];

export const awards: AwardItem[] = [
  {
    title: 'Prime Minister’s Special Scholarship (PMSS) Recipient',
    description: 'Prestigious scholarship awarded for exceptional academic merit.',
  },
  {
    title: 'Ranked Top 1-Percentile Statewide',
    description: 'Secured top 1 percentile ranking in both 10th and 12th grades (19th State Rank in Class X).',
  },
  {
    title: 'Outstanding Student Award',
    description: 'Recognized for consistent academic excellence and technical leadership.',
  },
  {
    title: 'Student Lead for Academic Excellence',
    description: 'Served as student leader driving peer learning and academic initiatives.',
  },
];
