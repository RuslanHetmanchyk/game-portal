// Professional information from the supplied CV.
const profile = {
  name: 'Ruslan Hetmanchyk',
  title: 'Senior Unity Developer',
  location: 'Warsaw, Poland',
  intro: 'Building mobile games and interactive applications with 7+ years of commercial experience. Focused on scalable architecture, gameplay systems, performance optimization and Addressables pipelines.',
  cv: './assets/Ruslan-Hetmanchyk-CV.pdf',
  github: 'https://github.com/RuslanHetmanchyk',
  contacts: [
    { label: 'ruslan.hetmanchyk@gmail.com', url: 'mailto:ruslan.hetmanchyk@gmail.com' },
    { label: '+48 513 268 487', url: 'tel:+48513268487' },
    { label: 'Telegram · @ruslan_hetmanchyk', url: 'https://t.me/ruslan_hetmanchyk' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/ruslan-hetmanchyk' }
  ],
  achievements: [
    { value: '0%', label: 'Crash rate for the CTAP app after stabilization' },
    { value: '−30%', label: 'Time per UI feature at Eon Games' },
    { value: '−60%', label: 'Time on analytics-related features at Eon Games' },
    { value: '2 GB', label: 'RAM cap in Survival RPG Last Outlander, previously nearly 4 GB' },
    { value: '−25%', label: 'UI draw calls in Survival RPG Last Outlander' }
  ],
  skills: [
    { title: 'Programming & Architecture', items: 'C#, Unity, OOP, SOLID, design patterns, modular architecture, ECS' },
    { title: 'Dependency Injection & Reactive', items: 'VContainer, Zenject, UniRx' },
    { title: 'Content Pipeline', items: 'Addressables, asset management, content delivery, asset optimization, art-to-game integration' },
    { title: 'Performance Optimization', items: 'Unity Profiler, CPU/GPU/memory optimization, draw call reduction' },
    { title: 'SDK & Integrations', items: 'Firebase, Meta SDK, Unity IAP, IronSource' },
    { title: 'UI & Animation', items: 'Unity UI, Unity Localization, DOTween, Feel, Spine, DragonBones' },
    { title: 'Open Source & Package Development', items: 'NuGet, Unity Package Manager (UPM), API and library design' },
    { title: 'Leadership', items: 'Team leadership, mentoring, code review, technical planning' },
    { title: 'Platforms & Tools', items: 'Android, iOS, Windows, Git, GitHub, GitLab' },
    { title: 'Languages', items: 'Russian (native), English (B1), Polish (B1)' }
  ],
  openSource: [
    { title: 'Rula.Persistence', description: 'Modular persistence framework for .NET.', features: ['Provider-based architecture for multiple storage backends', 'Async API', 'Extensible serialization'], links: [
      { label: 'GitHub', url: 'https://github.com/RuslanHetmanchyk/Rula.Persistence' },
      { label: 'NuGet', url: 'https://www.nuget.org/packages/Rula.Persistence' }
    ] },
    { title: 'Rula.Persistence.Unity', description: 'Unity adaptation distributed as a UPM package.', features: ['Platform-independent storage', 'Configurable serialization', 'Async API'], links: [
      { label: 'GitHub', url: 'https://github.com/RuslanHetmanchyk/Rula.Persistence.Unity' }
    ] }
  ],
  experience: [
    { company: 'Zlodey Studios LTD', role: 'Unity Developer', period: 'Aug 2025 – present',
      summary: 'Recovering and stabilizing Unity projects built with AI-assisted workflows.',
      highlights: [
        'Reviewed AI-generated Unity codebases and refactored fragmented systems into a modular, scalable architecture.',
        'Introduced dependency injection with VContainer and Zenject, applying SOLID and clean architecture.',
        'Removed critical performance bottlenecks and production issues.',
        'Worked with designers and artists to streamline the production workflow.'
      ] },
    { company: 'X-Flow', role: 'Unity Developer', period: 'Aug 2024 – Jul 2025',
      summary: 'Merge Match Game',
      highlights: [
        'Designed and implemented gameplay systems and new features.',
        'Integrated Firebase Analytics, Meta SDK and third-party assets.',
        'Refactored legacy architecture for scalability and maintainability and fixed production issues to improve stability.'
      ], links: [{ label: 'YouTube', url: 'https://www.youtube.com/watch?v=aWxKtfYhhEM' }] },
    { company: 'CTAP', role: 'Unity Team Lead', period: '2024 – Jul 2024',
      summary: 'AI-based video content creation app · private Google Play release',
      highlights: [
        'Led Unity development in a cross-functional team, planned tasks, reviewed code and mentored developers.',
        'Designed application architecture and core systems with modular UI and localization.',
        'Built an AI-powered asset generation pipeline integrated with backend services.',
        'Brought the crash rate down to 0% and improved performance and stability.'
      ] },
    { company: 'VIZOR', role: 'Unity Developer', period: '2022 – 2023',
      projects: ['Zombie Journey', 'Adventure Islands', 'Emily’s Stories – Match Puzzle'],
      highlights: [
        'Zombie Journey (2023) — designed and implemented gameplay features, built UI and localization systems, refactored legacy systems and resolved production issues.',
        'Adventure Islands (2022–2023) — gameplay, UI and localization, IronSource Ads integration, legacy refactoring and stability improvements.',
        'Emily’s Stories – Match Puzzle (2022) — refactored code, fixed bugs and delivered new features.'
      ], links: [
        { label: 'Zombie Journey · Google Play', url: 'https://play.google.com/store/apps/details?id=com.vitgames.zombie.journey' },
        { label: 'Adventure Islands · Google Play', url: 'https://play.google.com/store/apps/details?id=com.vitgames.adventure.island' }
      ] },
    { company: 'Eon Games', role: 'Unity Developer', period: '2019 – 2022',
      summary: 'Survival RPG Last Outlander',
      highlights: [
        'Designed gameplay systems and built a reusable UI framework and UI development process, cutting UI feature time by 30%.',
        'Set up the workflow with business analytics, reducing time for dependent features by 60%.',
        'Integrated Unity IAP, diagnosed a framework issue affecting purchases on weak internet and helped the framework team resolve it.',
        'Optimized CPU, GPU and memory, capping RAM at 2 GB from nearly 4 GB and reducing UI draw calls by 25%.',
        'Improved internal editor tools for technical game designers, contributed to the shared GameLib architecture and refactored legacy systems.'
      ], links: [{ label: 'YouTube', url: 'https://www.youtube.com/watch?v=rqvCZuj92wo' }] },
    { company: 'Hilldear', role: 'Unity Developer, freelance', period: '2018 – 2019',
      highlights: ['Designed the core architecture and built GUI, sound and localization systems, custom editor tools and DragonBones animation integration.'] }
  ]
};
