import type { Locale } from './i18n'
import type { BlogPost, BlogSection } from './blog'
import type { ProjectItem } from './projects'

type LocalizedProjectFields = Pick<
  ProjectItem,
  'title' | 'client' | 'role' | 'duration' | 'summary' | 'description' | 'challenge' | 'solution' | 'highlights'
>

type LocalizedBlogFields = Pick<BlogPost, 'title' | 'date' | 'readTime' | 'excerpt'> & {
  sections: BlogSection[]
}

const projectTranslations: Record<Exclude<Locale, 'fr'>, Record<string, LocalizedProjectFields>> = {
  en: {
    '8f4e2a91-6c1b-4d7e-9a3f-12b5c8e4d901': {
      title: 'Commercial Management & Tracking Platform',
      client: 'Distribution SMB - Lomé',
      role: 'Full-Stack Developer',
      duration: '10 weeks',
      summary: 'Real-time dashboard for inventory, orders, and invoicing with role-based access and automated reporting.',
      description: 'Business web application built to centralize daily sales, multi-location stock movements, and automated PDF invoicing.',
      challenge: 'The team managed stock and invoicing across disconnected spreadsheets, causing inventory discrepancies and slow monthly closings.',
      solution: 'Built a responsive Nuxt + TypeScript front-end backed by a structured Laravel API and PostgreSQL with movement audit logs and role-based permissions.',
      highlights: [
        'Real-time stock tracking with low-inventory threshold alerts',
        'Instant PDF invoice and monthly statement generation',
        'Granular role permissions (admin, manager, cashier)',
        'Average load time under 1.2s on mobile connections'
      ]
    },
    '3b9c7d42-1e8f-4a2b-8c6d-45e7f9a1b202': {
      title: 'Mobile Booking & Customer Tracking App',
      client: 'Delivery & Mobility Service',
      role: 'Mobile & Backend Developer',
      duration: '8 weeks',
      summary: 'Smooth Android and iOS app with real-time notifications, secure authentication, and live order tracking.',
      description: 'Cross-platform Flutter mobile application allowing customers to book a service in seconds, follow progress step by step, and browse order history.',
      challenge: 'Deliver a snappy experience on entry-level smartphones and unstable connections while keeping server statuses in sync.',
      solution: 'Modular Flutter architecture with local caching, clean state management, and a lightweight Node.js + MySQL API.',
      highlights: [
        'Streamlined 3-step booking flow',
        'Partial offline mode to review recent bookings',
        'Instant push notifications on every status update',
        'Smooth 60 fps UI on both Android and iOS'
      ]
    },
    'd7a1e563-9b4c-4f8a-b2d1-78c3e6f0a303': {
      title: 'Interactive Web Portal & Client Space',
      client: 'Digital Agency',
      role: 'Front-end & API Developer',
      duration: '6 weeks',
      summary: 'Performance-focused web portal with profile management, fast search, and a dedicated REST API.',
      description: 'React.js + TypeScript client portal enabling users to track active cases, exchange files securely, and approve milestones online.',
      challenge: 'Replace scattered email threads with a clear, fast, and secure client portal.',
      solution: 'Component-driven React.js front-end connected to a Laravel REST API with secure uploads and instant filtering.',
      highlights: [
        'Instant search and filtering across files and requests',
        'Timestamped milestone approvals and history',
        'Cohesive, fully responsive design system',
        'Automated deployments via GitHub Actions'
      ]
    },
    'a2f6c814-3d9e-4c1a-9f5b-90d4a7e2c404': {
      title: 'Learning & Student Tracking Platform',
      client: 'Training Center - Togo',
      role: 'Full-Stack Developer',
      duration: '9 weeks',
      summary: 'Course portal, attendance tracking, interactive quizzes, and instructor dashboards.',
      description: 'Internal tool and learner portal combining Vue.js on the front-end with Laravel and PostgreSQL to track cohort progress.',
      challenge: 'Centralize course materials, evaluations, and student progress in a single desktop- and mobile-friendly interface.',
      solution: 'Built dedicated student, instructor, and admin workspaces with progress tracking, timed quizzes, and grade exports.',
      highlights: [
        'Individual and cohort progress tracking',
        'Auto-graded quiz module',
        'Instructor workspace for publishing resources and announcements',
        'Clean API architecture ready for a companion Flutter app'
      ]
    },
    '5e8b1c79-4a2d-4e6f-8b9c-34a1d5f8e505': {
      title: 'Mobile Expense Tracking Companion',
      client: 'Personal Project',
      role: 'Design & Development',
      duration: '5 weeks',
      summary: 'Minimalist Flutter app to track monthly budgets, categorize expenses, and visualize spending trends.',
      description: 'Built for fast daily logging in seconds, letting users record expenses by category and stay on top of monthly goals.',
      challenge: 'Make logging an expense take under 5 seconds while offering clear visual summaries.',
      solution: 'Clean Flutter interface with category shortcuts, instant local storage, and optional Node.js cloud sync.',
      highlights: [
        'Two-tap quick expense entry',
        'Custom categories and monthly spending caps',
        'Clear weekly and monthly visual breakdowns',
        'Optional secure cloud backup'
      ]
    }
  },
  zh: {
    '8f4e2a91-6c1b-4d7e-9a3f-12b5c8e4d901': {
      title: '商业管理与库存追踪平台',
      client: '洛美商贸中小企业',
      role: '全栈开发工程师',
      duration: '10 周',
      summary: '实时库存、订单与账单管理仪表盘，支持精细角色权限与自动报表。',
      description: '专为多门店日常销售、库存流转与自动 PDF 发票生成打造的企业级 Web 管理系统。',
      challenge: '客户此前通过分散表格管理库存与开票，导致盘点差异频发且月底对账耗时。',
      solution: '采用 Nuxt + TypeScript 构建高效前端，后端使用 Laravel API 与 PostgreSQL，实现完整流水记录与角色权限控制。',
      highlights: [
        '实时进销存追踪与低库存阈值预警',
        '一键生成 PDF 发票与月度对账单',
        '精细权限控制（管理员、店长、收银员）',
        '移动网络下平均加载时间低于 1.2 秒'
      ]
    },
    '3b9c7d42-1e8f-4a2b-8c6d-45e7f9a1b202': {
      title: '移动预约与客户追踪应用',
      client: '配送与出行服务商',
      role: '移动端与后端开发',
      duration: '8 周',
      summary: '流畅的 Android 与 iOS 跨平台应用，支持实时推送通知、安全认证与订单追踪。',
      description: '基于 Flutter 开发的跨平台移动应用，用户可在数秒内完成服务预约、实时查看进度并管理历史订单。',
      challenge: '在入门级手机与不稳定网络环境下保持流畅体验，同时保证服务端状态实时同步。',
      solution: '采用模块化 Flutter 架构结合本地缓存，搭配轻量高效的 Node.js + MySQL 后端 API。',
      highlights: [
        '极简 3 步预约流程',
        '支持离线查看近期预约记录',
        '每个状态变更实时推送通知',
        'Android 与 iOS 双端流畅运行'
      ]
    },
    'd7a1e563-9b4c-4f8a-b2d1-78c3e6f0a303': {
      title: '交互式 Web 门户与客户空间',
      client: '数字代理机构',
      role: '前端与 API 开发',
      duration: '6 周',
      summary: '注重性能的现代客户门户，集成资料管理、快速检索与专属 REST API。',
      description: '使用 React.js 与 TypeScript 构建的客户协同门户，支持在线追踪项目进度、安全传输文件与节点确认。',
      challenge: '取代零散的邮件沟通，提供清晰、高效且安全的客户自助空间。',
      solution: '组件化 React.js 前端对接 Laravel REST API，实现安全文件上传与即时筛选。',
      highlights: [
        '文档与工单毫秒级搜索筛选',
        '带时间戳的节点确认与操作历史',
        '统一且完全响应式的设计体系',
        '通过 GitHub Actions 实现自动化部署'
      ]
    },
    'a2f6c814-3d9e-4c1a-9f5b-90d4a7e2c404': {
      title: '在线学习与学员进度平台',
      client: '多哥培训中心',
      role: '全栈开发工程师',
      duration: '9 周',
      summary: '集课程门户、考勤管理、在线测验与讲师工作台于一体的教学系统。',
      description: '结合 Vue.js 前端与 Laravel + PostgreSQL 后端，帮助机构统一追踪各班级学员的学习与考核进度。',
      challenge: '将课程资料、测验评估与教学进度整合到同时适配电脑与手机的清晰界面中。',
      solution: '打造学员、讲师、管理员三端空间，支持进度统计、限时测验自动批改与成绩导出。',
      highlights: [
        '个人与班级双维度学习进度追踪',
        '支持自动判分的在线测验模块',
        '讲师可随时发布课程资料与公告',
        '整洁的 API 架构，便于后续拓展 Flutter 移动端'
      ]
    },
    '5e8b1c79-4a2d-4e6f-8b9c-34a1d5f8e505': {
      title: '轻量级移动记账助手',
      client: '个人项目',
      role: '设计与开发',
      duration: '5 周',
      summary: '极简 Flutter 记账应用，轻松管理月度预算、分类消费并查看趋势统计。',
      description: '为高频日常使用打造，几秒即可完成一笔支出记录，清晰掌握每周与每月的消费结构。',
      challenge: '将记账操作压缩至 5 秒以内，同时提供直观清晰的统计视图。',
      solution: '简洁的 Flutter 界面配合快捷分类、即时本地存储以及可选的 Node.js 云端同步。',
      highlights: [
        '两次点击即可快速记账',
        '支持自定义消费分类与月度上限',
        '清晰的周度与月度趋势统计',
        '可选安全云端备份'
      ]
    }
  }
}

const blogTranslations: Record<Exclude<Locale, 'fr'>, Record<string, LocalizedBlogFields>> = {
  en: {
    'c4e91f20-7a3b-4d5e-8f12-91a6b4c3d801': {
      title: 'Connecting a Laravel API Cleanly with Nuxt or React',
      date: 'Dec 18, 2026',
      readTime: '5 min',
      excerpt: 'Authentication, error handling, and response typing for a front-end / back-end duo that stays pleasant to maintain.',
      sections: [
        {
          id: 'contrat-api',
          heading: '1. Define a consistent response contract',
          paragraphs: [
            'When a Nuxt or React front-end evolves alongside a Laravel backend, inconsistent JSON payloads are the #1 source of bugs. Laravel API Resources guarantee a predictable shape for every endpoint.',
            'Mirroring those shapes in TypeScript interfaces gives you reliable autocomplete and catches breaking changes early.'
          ],
          code: {
            language: 'php',
            snippet: `// app/Http/Resources/ProjectResource.php
public function toArray(Request $request): array
{
    return [
        'id' => $this->uuid,
        'title' => $this->title,
        'status' => $this->status,
        'updated_at' => $this->updated_at->toIso8601String(),
    ];
}`
          }
        },
        {
          id: 'erreurs-validation',
          heading: '2. Align validation and error handling',
          paragraphs: [
            'Laravel naturally returns HTTP 422 with a structured errors map. A thin wrapper around $fetch in Nuxt lets you intercept 401/422 responses and display field-level errors cleanly.'
          ]
        },
        {
          id: 'securite-cors',
          heading: '3. Nail CORS and authentication from day one',
          paragraphs: [
            'Whether using Sanctum cookies for web or Bearer tokens for a companion Flutter app, configure strict per-environment CORS rules and never expose secrets on the client.'
          ]
        }
      ]
    },
    '9a2d5b74-3c8e-4f1a-b604-27e8d9f1c502': {
      title: 'Structuring a Flutter App Built to Scale',
      date: 'Nov 29, 2026',
      readTime: '4 min',
      excerpt: 'Feature-first folder structure, clear state management, and practical habits to keep mobile apps fast and maintainable.',
      sections: [
        {
          id: 'feature-first',
          heading: '1. Prefer a feature-first structure',
          paragraphs: [
            'Instead of dumping all screens in screens/ and all models in models/, grouping files by feature (auth, orders, profile) keeps every module self-contained and easy to navigate.'
          ],
          code: {
            language: 'text',
            snippet: `lib/
├── core/          # theme, HTTP client, router
└── features/
    ├── auth/      # data, presentation, state
    ├── orders/
    └── profile/`
          }
        },
        {
          id: 'performance-mobile',
          heading: '2. Design for real-world mobile networks',
          paragraphs: [
            'Many users browse on fluctuating mobile data. Caching recent responses and showing clear loading states makes your app feel noticeably faster.'
          ]
        }
      ]
    },
    '6f1b8e39-2d4a-4c7b-9e51-83c2a4d6f703': {
      title: 'MySQL vs PostgreSQL: Picking the Right Fit',
      date: 'Oct 14, 2026',
      readTime: '6 min',
      excerpt: 'A pragmatic comparison of both relational databases on real-world production workloads.',
      sections: [
        {
          id: 'points-communs',
          heading: '1. Two proven, rock-solid choices',
          paragraphs: [
            'Both MySQL and PostgreSQL handle 95% of web and mobile workloads effortlessly. The real decision comes down to your data model and hosting setup.'
          ]
        },
        {
          id: 'quand-postgresql',
          heading: '2. When PostgreSQL shines',
          paragraphs: [
            'Choose PostgreSQL when you need rich data types (indexed JSONB, native UUIDs, arrays), complex analytical queries, strict constraints, or advanced full-text search.'
          ]
        },
        {
          id: 'quand-mysql',
          heading: '3. When MySQL is ideal',
          paragraphs: [
            'MySQL remains great for read-heavy workloads, standard shared hosting, or teams already comfortable with its tooling. In either case, thoughtful indexing matters most.'
          ]
        }
      ]
    },
    '2e7c4a18-5f9d-4b3c-a816-54b9e1c7a904': {
      title: 'Smooth Web Animations Without Slowing Down the Page',
      date: 'Sep 22, 2026',
      readTime: '4 min',
      excerpt: 'Why sticking to transform, opacity, and clip-path matters — and how to respect reduced-motion preferences.',
      sections: [
        {
          id: 'compositor',
          heading: '1. Stay on the compositor thread',
          paragraphs: [
            'Animating width, height, or top forces layout recalculations on every frame. Sticking to transform, opacity, and clip-path lets the GPU keep animations smooth at 60 fps.'
          ]
        },
        {
          id: 'reduced-motion',
          heading: '2. Respect prefers-reduced-motion',
          paragraphs: [
            'Wrapping non-essential motion in @media (prefers-reduced-motion: no-preference) ensures a comfortable experience for everyone while keeping the UI crisp.'
          ]
        }
      ]
    }
  },
  zh: {
    'c4e91f20-7a3b-4d5e-8f12-91a6b4c3d801': {
      title: '如何优雅地将 Laravel API 与 Nuxt 或 React 对接',
      date: '2026年12月18日',
      readTime: '5 分钟',
      excerpt: '围绕身份认证、错误处理与类型约束，打造前后端协同顺畅、长期易维护的全栈架构。',
      sections: [
        {
          id: 'contrat-api',
          heading: '1. 约定稳定的接口响应结构',
          paragraphs: [
            '当 Nuxt 或 React 前端与 Laravel 后端并行演进时，JSON 结构不一致往往是最常见的故障来源。使用 Laravel API Resources 可以确保每个接口输出稳定清晰。',
            '在前端同步维护 TypeScript 类型定义，能够显著提升代码补全体验并提前暴露变更风险。'
          ],
          code: {
            language: 'php',
            snippet: `// app/Http/Resources/ProjectResource.php
public function toArray(Request $request): array
{
    return [
        'id' => $this->uuid,
        'title' => $this->title,
        'status' => $this->status,
        'updated_at' => $this->updated_at->toIso8601String(),
    ];
}`
          }
        },
        {
          id: 'erreurs-validation',
          heading: '2. 统一表单校验与错误处理',
          paragraphs: [
            'Laravel 原生返回带字段详情的 HTTP 422 校验错误。在 Nuxt 中对 $fetch 做一层轻量封装，即可统一拦截 401/422 并将提示精准映射到对应表单字段。'
          ]
        },
        {
          id: 'securite-cors',
          heading: '3. 从第一天就规范 CORS 与认证机制',
          paragraphs: [
            '无论是 Web 端采用 Sanctum Cookie，还是与 Flutter 移动端共用 Bearer Token，都应按环境配置严格的 CORS 策略，避免在客户端暴露敏感密钥。'
          ]
        }
      ]
    },
    '9a2d5b74-3c8e-4f1a-b604-27e8d9f1c502': {
      title: '如何搭建可扩展的 Flutter 应用目录结构',
      date: '2026年11月29日',
      readTime: '4 分钟',
      excerpt: '按功能模块组织代码、理清状态管理，让跨平台移动应用始终保持流畅与整洁。',
      sections: [
        {
          id: 'feature-first',
          heading: '1. 优先采用按功能模块划分目录',
          paragraphs: [
            '与其把所有页面堆在 screens/、所有模型堆在 models/，按业务功能（auth、orders、profile）划分目录能让每个模块高度自治、定位迅速。'
          ],
          code: {
            language: 'text',
            snippet: `lib/
├── core/          # 主题、HTTP 客户端、路由
└── features/
    ├── auth/      # data、presentation、state
    ├── orders/
    └── profile/`
          }
        },
        {
          id: 'performance-mobile',
          heading: '2. 兼顾真实移动网络环境',
          paragraphs: [
            '面对波动的移动网络，合理缓存最近请求的数据并提供清晰的加载反馈，会显著提升用户对应用速度的直观感受。'
          ]
        }
      ]
    },
    '6f1b8e39-2d4a-4c7b-9e51-83c2a4d6f703': {
      title: 'MySQL 与 PostgreSQL：如何为项目做出务实选择',
      date: '2026年10月14日',
      readTime: '6 分钟',
      excerpt: '结合真实生产场景，务实对比两大主流关系型数据库的各自优势。',
      sections: [
        {
          id: 'points-communs',
          heading: '1. 两者都是久经考验的可靠选择',
          paragraphs: [
            'MySQL 和 PostgreSQL 都能轻松胜任绝大多数 Web 与移动项目，选型关键在于数据结构特点与部署环境。'
          ]
        },
        {
          id: 'quand-postgresql',
          heading: '2. 什么时候优先选择 PostgreSQL',
          paragraphs: [
            '当项目需要丰富数据类型（可索引 JSONB、原生 UUID、数组）、复杂统计查询、严格约束或全文检索时，PostgreSQL 表现尤为出色。'
          ]
        },
        {
          id: 'quand-mysql',
          heading: '3. 什么时候选择 MySQL 更合适',
          paragraphs: [
            '如果项目偏重高频读取、部署在传统虚拟主机或团队已深耕 MySQL 生态，它依然非常高效。无论选哪一个，合理的索引与规范迁移才是核心。'
          ]
        }
      ]
    },
    '2e7c4a18-5f9d-4b3c-a816-54b9e1c7a904': {
      title: '不拖慢页面的流畅 Web 动画实践',
      date: '2026年9月22日',
      readTime: '4 分钟',
      excerpt: '为什么应优先使用 transform、opacity 与 clip-path，以及如何尊重用户的减少动态偏好。',
      sections: [
        {
          id: 'compositor',
          heading: '1. 让动画停留在合成线程',
          paragraphs: [
            '直接对 width、height 或 top 做动画会频繁触发布局重排。改用 transform、opacity 与 clip-path，可由 GPU 高效合成并稳定保持 60 fps。'
          ]
        },
        {
          id: 'reduced-motion',
          heading: '2. 尊重 prefers-reduced-motion 偏好',
          paragraphs: [
            '将非必要动效包裹在 @media (prefers-reduced-motion: no-preference) 中，既能保持视觉活力，又能照顾对动态敏感的用户。'
          ]
        }
      ]
    }
  }
}

export function localizeProject(project: ProjectItem, locale: Locale): ProjectItem {
  if (locale === 'fr') return project
  const override = projectTranslations[locale][project.id]
  return override ? { ...project, ...override } : project
}

export function localizePost(post: BlogPost, locale: Locale): BlogPost {
  if (locale === 'fr') return post
  const override = blogTranslations[locale][post.id]
  return override ? { ...post, ...override } : post
}
