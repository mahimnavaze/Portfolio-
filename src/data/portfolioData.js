export const PROFILE = {
  firstName: 'Mahimna',
  lastName: 'Vaze',
  fullName: 'Mahimna Vaze',
  degree: 'B.Tech in Computer Science',
  headline:
    'Undergraduate Computer Science student crafting thoughtful software, turning strong foundations into creative digital experiences.',
  linkedinUrl: 'https://www.linkedin.com/in/mahimna-vaze-949355456',
  linkedinHandle: 'in/mahimna-vaze-949355456',
  githubUrl: 'https://github.com/mahimnavaze',
  githubHandle: '@mahimnavaze',
  email: 'mahimna.vaze@example.com',
};

export const NAV_ITEMS = [
  { id: 'home', index: '01', label: 'Home' },
  { id: 'skills', index: '02', label: 'Skills' },
  { id: 'projects', index: '03', label: 'Projects' },
  { id: 'about', index: '04', label: 'About' },
  { id: 'contact', index: '05', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    number: '01',
    title: 'Languages',
    items: [
      {
        id: 'cpp',
        name: 'C++',
        logo: 'cpp',
        accent: '#00599C',
        summary: 'Data structures, algorithms, object-oriented design, and performance-focused problem solving.',
      },
      {
        id: 'python',
        name: 'Python',
        logo: 'python',
        accent: '#3776AB',
        summary: 'Clean scripting, rapid prototyping, automation workflows, and algorithmic logic.',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        logo: 'javascript',
        accent: '#F7DF1E',
        summary: 'Interactive web interfaces, modern ES6+ patterns, and dynamic client-side logic.',
      },
    ],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend',
    items: [],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend',
    items: [],
  },
  {
    id: 'database',
    number: '04',
    title: 'Database',
    items: [],
  },
  {
    id: 'devops',
    number: '05',
    title: 'DevOps & Tools',
    items: [],
  },
];

export const ABOUT_CONTENT = {
  lead: 'I am currently pursuing my B.Tech degree in Computer Science, driven by a deep curiosity for how software works from low-level logic up to interactive user experiences.',
  paragraphs: [
    'My academic journey centers on building strong computer science fundamentals — sharpening algorithmic thinking with C++, automating ideas and solving problems cleanly with Python, and bringing concepts to life on the web using JavaScript.',
    'I value clarity, deliberate craft, and continuous learning. Whether breaking down a complex problem into structured steps or experimenting with creative UI architectures, I am always eager to collaborate, tackle real-world engineering challenges, and grow as a developer.',
  ],
};
