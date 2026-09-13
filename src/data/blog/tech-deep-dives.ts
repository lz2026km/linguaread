export interface BlogPost {
  id: string; title: string; excerpt: string; content: string;
  author: string; authorAvatar: string; category: string; tags: string[];
  publishedAt: string; readTime: number; featured: boolean; image?: string;
}

export const techBlogPosts: BlogPost[] = [
  {
    "id": "tech-1",
    "title": "Understanding Transformer Architecture ",
    "excerpt": "Deep dive into the transformer model powering modern NLP. Attention mechanisms, self-attention, multi-head attention, and position encoding explained.",
    "content": "Deep technical article about understanding transformer architecture.",
    "author": "Sarah Chen",
    "authorAvatar": "👩‍🏫",
    "category": "AI",
    "tags": [
      "ai",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-01-01",
    "readTime": 15,
    "featured": true,
    "image": "/images/tech-1.jpg"
  },
  {
    "id": "tech-2",
    "title": "Building Scalable React Applications ",
    "excerpt": "Architecture patterns for large-scale React apps. Component composition, state management, performance optimization, and testing strategies.",
    "content": "Deep technical article about building scalable react applications.",
    "author": "Dr. Yuki Tanaka",
    "authorAvatar": "👩‍🔬",
    "category": "React",
    "tags": [
      "react",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-02-02",
    "readTime": 12,
    "featured": true,
    "image": "/images/tech-2.jpg"
  },
  {
    "id": "tech-3",
    "title": "The Future of WebAssembly ",
    "excerpt": "How WebAssembly is changing web performance. Use cases, benchmarks, and integration with JavaScript frameworks.",
    "content": "Deep technical article about the future of webassembly.",
    "author": "Marcus Johnson",
    "authorAvatar": "👨‍💻",
    "category": "WebDev",
    "tags": [
      "webdev",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-03-03",
    "readTime": 10,
    "featured": false,
    "image": "/images/tech-3.jpg"
  },
  {
    "id": "tech-4",
    "title": "Microservices vs Monoliths ",
    "excerpt": "An honest comparison of architectural approaches. When to choose each, migration strategies, and real-world case studies.",
    "content": "Deep technical article about microservices vs monoliths.",
    "author": "Emma Wilson",
    "authorAvatar": "👩‍💼",
    "category": "Architecture",
    "tags": [
      "architecture",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-04-04",
    "readTime": 14,
    "featured": false,
    "image": "/images/tech-4.jpg"
  },
  {
    "id": "tech-5",
    "title": "TypeScript Advanced Patterns ",
    "excerpt": "Advanced TypeScript techniques: conditional types, mapped types, template literals, and type inference patterns.",
    "content": "Deep technical article about typescript advanced patterns.",
    "author": "Carlos Rodriguez",
    "authorAvatar": "👨‍💻",
    "category": "TypeScript",
    "tags": [
      "typescript",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-05-05",
    "readTime": 11,
    "featured": false,
    "image": "/images/tech-5.jpg"
  },
  {
    "id": "tech-6",
    "title": "CSS Container Queries Revolution ",
    "excerpt": "How container queries change responsive design. Practical examples and browser support analysis.",
    "content": "Deep technical article about css container queries revolution.",
    "author": "Sarah Chen",
    "authorAvatar": "👩‍🏫",
    "category": "CSS",
    "tags": [
      "css",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-06-06",
    "readTime": 8,
    "featured": false,
    "image": "/images/tech-6.jpg"
  },
  {
    "id": "tech-7",
    "title": "GraphQL vs REST in 2026 ",
    "excerpt": "Updated comparison with real-world benchmarks. When to use each API paradigm.",
    "content": "Deep technical article about graphql vs rest in 2026.",
    "author": "Dr. Yuki Tanaka",
    "authorAvatar": "👩‍🔬",
    "category": "API",
    "tags": [
      "api",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-07-07",
    "readTime": 10,
    "featured": false,
    "image": "/images/tech-7.jpg"
  },
  {
    "id": "tech-8",
    "title": "Edge Computing for Web Developers ",
    "excerpt": "Deploying code to the edge. CDN functions, edge databases, and latency optimization strategies.",
    "content": "Deep technical article about edge computing for web developers.",
    "author": "Marcus Johnson",
    "authorAvatar": "👨‍💻",
    "category": "DevOps",
    "tags": [
      "devops",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-08-08",
    "readTime": 12,
    "featured": false,
    "image": "/images/tech-8.jpg"
  },
  {
    "id": "tech-9",
    "title": "The Psychology of UI Design ",
    "excerpt": "Cognitive load theory applied to interface design. Hick law, Fitts law, and Miller law in practice.",
    "content": "Deep technical article about the psychology of ui design.",
    "author": "Emma Wilson",
    "authorAvatar": "👩‍💼",
    "category": "Design",
    "tags": [
      "design",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-09-09",
    "readTime": 9,
    "featured": false,
    "image": "/images/tech-9.jpg"
  },
  {
    "id": "tech-10",
    "title": "Machine Learning for Frontend Developers ",
    "excerpt": "Practical ML integration in web apps. TensorFlow.js, ONNX runtime, and browser-based inference.",
    "content": "Deep technical article about machine learning for frontend developers.",
    "author": "Carlos Rodriguez",
    "authorAvatar": "👨‍💻",
    "category": "AI",
    "tags": [
      "ai",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-10-10",
    "readTime": 13,
    "featured": false,
    "image": "/images/tech-10.jpg"
  },
  {
    "id": "tech-11",
    "title": "Database Design Patterns ",
    "excerpt": "Normalization, indexing, query optimization, and schema design for production applications.",
    "content": "Deep technical article about database design patterns.",
    "author": "Sarah Chen",
    "authorAvatar": "👩‍🏫",
    "category": "Data",
    "tags": [
      "data",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-11-11",
    "readTime": 11,
    "featured": false,
    "image": "/images/tech-11.jpg"
  },
  {
    "id": "tech-12",
    "title": "Security Best Practices for Web Apps ",
    "excerpt": "OWASP top 10, CSP headers, authentication patterns, and vulnerability prevention.",
    "content": "Deep technical article about security best practices for web apps.",
    "author": "Dr. Yuki Tanaka",
    "authorAvatar": "👩‍🔬",
    "category": "Security",
    "tags": [
      "security",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-12-12",
    "readTime": 14,
    "featured": false,
    "image": "/images/tech-12.jpg"
  },
  {
    "id": "tech-13",
    "title": "Performance Budgets and Core Web Vitals ",
    "excerpt": "Measuring and improving LCP, FID, CLS. Tools and automation for performance monitoring.",
    "content": "Deep technical article about performance budgets and core web vitals.",
    "author": "Marcus Johnson",
    "authorAvatar": "👨‍💻",
    "category": "Performance",
    "tags": [
      "performance",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-01-13",
    "readTime": 10,
    "featured": false,
    "image": "/images/tech-13.jpg"
  },
  {
    "id": "tech-14",
    "title": "Accessible Web Design Patterns ",
    "excerpt": "ARIA roles, keyboard navigation, screen reader optimization, and WCAG compliance.",
    "content": "Deep technical article about accessible web design patterns.",
    "author": "Emma Wilson",
    "authorAvatar": "👩‍💼",
    "category": "Accessibility",
    "tags": [
      "accessibility",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-02-14",
    "readTime": 9,
    "featured": false,
    "image": "/images/tech-14.jpg"
  },
  {
    "id": "tech-15",
    "title": "Server-Side Rendering in 2026 ",
    "excerpt": "SSR frameworks compared: Next.js, Remix, Astro, and SvelteKit. Hydration strategies and streaming.",
    "content": "Deep technical article about server-side rendering in 2026.",
    "author": "Carlos Rodriguez",
    "authorAvatar": "👨‍💻",
    "category": "React",
    "tags": [
      "react",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-03-15",
    "readTime": 12,
    "featured": false,
    "image": "/images/tech-15.jpg"
  },
  {
    "id": "tech-16",
    "title": "Understanding Transformer Architecture Advanced",
    "excerpt": "Deep dive into the transformer model powering modern NLP. Attention mechanisms, self-attention, multi-head attention, and position encoding explained.",
    "content": "Deep technical article about understanding transformer architecture.",
    "author": "Sarah Chen",
    "authorAvatar": "👩‍🏫",
    "category": "AI",
    "tags": [
      "ai",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-04-16",
    "readTime": 15,
    "featured": false,
    "image": "/images/tech-16.jpg"
  },
  {
    "id": "tech-17",
    "title": "Building Scalable React Applications Advanced",
    "excerpt": "Architecture patterns for large-scale React apps. Component composition, state management, performance optimization, and testing strategies.",
    "content": "Deep technical article about building scalable react applications.",
    "author": "Dr. Yuki Tanaka",
    "authorAvatar": "👩‍🔬",
    "category": "React",
    "tags": [
      "react",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-05-17",
    "readTime": 12,
    "featured": false,
    "image": "/images/tech-17.jpg"
  },
  {
    "id": "tech-18",
    "title": "The Future of WebAssembly Advanced",
    "excerpt": "How WebAssembly is changing web performance. Use cases, benchmarks, and integration with JavaScript frameworks.",
    "content": "Deep technical article about the future of webassembly.",
    "author": "Marcus Johnson",
    "authorAvatar": "👨‍💻",
    "category": "WebDev",
    "tags": [
      "webdev",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-06-18",
    "readTime": 10,
    "featured": false,
    "image": "/images/tech-18.jpg"
  },
  {
    "id": "tech-19",
    "title": "Microservices vs Monoliths Advanced",
    "excerpt": "An honest comparison of architectural approaches. When to choose each, migration strategies, and real-world case studies.",
    "content": "Deep technical article about microservices vs monoliths.",
    "author": "Emma Wilson",
    "authorAvatar": "👩‍💼",
    "category": "Architecture",
    "tags": [
      "architecture",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-07-19",
    "readTime": 14,
    "featured": false,
    "image": "/images/tech-19.jpg"
  },
  {
    "id": "tech-20",
    "title": "TypeScript Advanced Patterns Advanced",
    "excerpt": "Advanced TypeScript techniques: conditional types, mapped types, template literals, and type inference patterns.",
    "content": "Deep technical article about typescript advanced patterns.",
    "author": "Carlos Rodriguez",
    "authorAvatar": "👨‍💻",
    "category": "TypeScript",
    "tags": [
      "typescript",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-08-20",
    "readTime": 11,
    "featured": false,
    "image": "/images/tech-20.jpg"
  },
  {
    "id": "tech-21",
    "title": "CSS Container Queries Revolution Advanced",
    "excerpt": "How container queries change responsive design. Practical examples and browser support analysis.",
    "content": "Deep technical article about css container queries revolution.",
    "author": "Sarah Chen",
    "authorAvatar": "👩‍🏫",
    "category": "CSS",
    "tags": [
      "css",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-09-21",
    "readTime": 8,
    "featured": false,
    "image": "/images/tech-21.jpg"
  },
  {
    "id": "tech-22",
    "title": "GraphQL vs REST in 2026 Advanced",
    "excerpt": "Updated comparison with real-world benchmarks. When to use each API paradigm.",
    "content": "Deep technical article about graphql vs rest in 2026.",
    "author": "Dr. Yuki Tanaka",
    "authorAvatar": "👩‍🔬",
    "category": "API",
    "tags": [
      "api",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-10-22",
    "readTime": 10,
    "featured": false,
    "image": "/images/tech-22.jpg"
  },
  {
    "id": "tech-23",
    "title": "Edge Computing for Web Developers Advanced",
    "excerpt": "Deploying code to the edge. CDN functions, edge databases, and latency optimization strategies.",
    "content": "Deep technical article about edge computing for web developers.",
    "author": "Marcus Johnson",
    "authorAvatar": "👨‍💻",
    "category": "DevOps",
    "tags": [
      "devops",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-11-23",
    "readTime": 12,
    "featured": false,
    "image": "/images/tech-23.jpg"
  },
  {
    "id": "tech-24",
    "title": "The Psychology of UI Design Advanced",
    "excerpt": "Cognitive load theory applied to interface design. Hick law, Fitts law, and Miller law in practice.",
    "content": "Deep technical article about the psychology of ui design.",
    "author": "Emma Wilson",
    "authorAvatar": "👩‍💼",
    "category": "Design",
    "tags": [
      "design",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-12-24",
    "readTime": 9,
    "featured": false,
    "image": "/images/tech-24.jpg"
  },
  {
    "id": "tech-25",
    "title": "Machine Learning for Frontend Developers Advanced",
    "excerpt": "Practical ML integration in web apps. TensorFlow.js, ONNX runtime, and browser-based inference.",
    "content": "Deep technical article about machine learning for frontend developers.",
    "author": "Carlos Rodriguez",
    "authorAvatar": "👨‍💻",
    "category": "AI",
    "tags": [
      "ai",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-01-25",
    "readTime": 13,
    "featured": false,
    "image": "/images/tech-25.jpg"
  },
  {
    "id": "tech-26",
    "title": "Database Design Patterns Advanced",
    "excerpt": "Normalization, indexing, query optimization, and schema design for production applications.",
    "content": "Deep technical article about database design patterns.",
    "author": "Sarah Chen",
    "authorAvatar": "👩‍🏫",
    "category": "Data",
    "tags": [
      "data",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-02-26",
    "readTime": 11,
    "featured": false,
    "image": "/images/tech-26.jpg"
  },
  {
    "id": "tech-27",
    "title": "Security Best Practices for Web Apps Advanced",
    "excerpt": "OWASP top 10, CSP headers, authentication patterns, and vulnerability prevention.",
    "content": "Deep technical article about security best practices for web apps.",
    "author": "Dr. Yuki Tanaka",
    "authorAvatar": "👩‍🔬",
    "category": "Security",
    "tags": [
      "security",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-03-27",
    "readTime": 14,
    "featured": false,
    "image": "/images/tech-27.jpg"
  },
  {
    "id": "tech-28",
    "title": "Performance Budgets and Core Web Vitals Advanced",
    "excerpt": "Measuring and improving LCP, FID, CLS. Tools and automation for performance monitoring.",
    "content": "Deep technical article about performance budgets and core web vitals.",
    "author": "Marcus Johnson",
    "authorAvatar": "👨‍💻",
    "category": "Performance",
    "tags": [
      "performance",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-04-28",
    "readTime": 10,
    "featured": false,
    "image": "/images/tech-28.jpg"
  },
  {
    "id": "tech-29",
    "title": "Accessible Web Design Patterns Advanced",
    "excerpt": "ARIA roles, keyboard navigation, screen reader optimization, and WCAG compliance.",
    "content": "Deep technical article about accessible web design patterns.",
    "author": "Emma Wilson",
    "authorAvatar": "👩‍💼",
    "category": "Accessibility",
    "tags": [
      "accessibility",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-05-01",
    "readTime": 9,
    "featured": false,
    "image": "/images/tech-29.jpg"
  },
  {
    "id": "tech-30",
    "title": "Server-Side Rendering in 2026 Advanced",
    "excerpt": "SSR frameworks compared: Next.js, Remix, Astro, and SvelteKit. Hydration strategies and streaming.",
    "content": "Deep technical article about server-side rendering in 2026.",
    "author": "Carlos Rodriguez",
    "authorAvatar": "👨‍💻",
    "category": "React",
    "tags": [
      "react",
      "tech",
      "programming"
    ],
    "publishedAt": "2026-06-02",
    "readTime": 12,
    "featured": false,
    "image": "/images/tech-30.jpg"
  }
];
