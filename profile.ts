type Experience = [company: string, dates: string, role: string, description: string, url?: string]

export const profile = {
  name: 'Valeriy Fedushchin', role: 'Senior Frontend Engineer',
  introduction: 'I build authoring tools, marketplaces and interactive interfaces with React, TypeScript and Angular.',
  email: 'vfedushchin1980@gmail.com', linkedin: 'https://www.linkedin.com/in/valera-fedushchin-094a4260/',
  location: 'Odesa, Ukraine · Remote',
  contact: 'I’m open to new opportunities as a frontend engineer. Have a role or project in mind? I’d love to hear about it.',
  about: 'I started out leading a team building interactive Flash sites. I have over ten years of experience building web applications. Today I work on web applications where the details of an interaction matter: reordering a quest, previewing a document or tracking a wallet transaction.',
  education: 'MSc in Computer Science, with distinction · National University of Kyiv-Mohyla Academy',
  languages: 'English (B2), Ukrainian and Russian (native)',
  skills: {
    Interfaces: 'React, Angular, Next.js, TypeScript, JavaScript, HTML, CSS, SCSS, Tailwind CSS',
    'State & data': 'Redux, MobX, React Query, REST APIs, WebSocket',
    'Tools & quality': 'Vite, webpack, Jest, Testing Library, Storybook, Git, CI/CD'
  },
  experience: [
    ['InsulaLabs','2025–2026','Senior Frontend Engineer','Migrated the frontend build from webpack to Vite for faster iteration and hot module replacement. Integrated Angular modules and coordinated frontend delivery.'],
    ['QBEIN','2022–2025','Senior Frontend Engineer','Built a React and MobX quest editor with nested forms, timers, image uploads and drag-to-reorder steps. Added document management and chart dashboards. Developed MetaMask-connected NFT marketplace flows and the React interface for Else, a Telegram Mini App that reached about two million active users at its peak.'],
    ['Koala Crypto Company','2021–2022','Frontend Developer','Built Angular dashboards and an investor portal, integrated JWT authentication and connected the public blog to Ghost CMS.'],
    ['CMG','2020–2022','Lead Frontend Engineer','Built reusable React and SCSS components for Procter & Gamble brand sites, including Ariel, Tampax and Always. Worked with content and product teams on global rollouts.'],
    ['ExterNetworks','2016–2020','Frontend Developer','Developed Angular and Ionic interfaces for Field Engineer, a marketplace for telecom and IT field engineers. Contributed to SPA architecture and legacy Angular migrations.','https://www.fieldengineer.com/'],
    ['YoCoin','2018–2019','Frontend Developer','Developed wallet, block explorer and merchant payment interfaces. Connected REST APIs and WebSocket streams to the Angular trading interface.'],
    ['TemplateMonster','2003–2016','Web Developer / Flash Team Lead','Led a team building interactive Flash websites, then developed responsive templates for WordPress, Wix and other platforms.']
  ] satisfies Experience[]
}
