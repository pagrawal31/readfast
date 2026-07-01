import type { Topic } from '../types/topic'

/**
 * Generated from ByteByteGo system-design-101 catalog (original Readfast prose).
 * Regenerate: npm run topics:system-design
 * Source: https://github.com/ByteByteGoHq/system-design-101
 */
export const systemDesignTopicsGenerated: Omit<Topic, 'bucketId'>[] = [
  {
    id: 'sd-airbnb-artchitectural-evolution',
    title: '0 to 1.5 Billion Guests: Airbnb\'s Architectural Evolution',
    category: 'System Design',
    tags: ['architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        '0 to 1.5 Billion Guests: Airbnb\'s Architectural Evolution is a frequently tested idea in system design discussions. Explore Airbnb\'s architectural evolution to support 1.5 billion guests. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 0 to 1.5 billion guests: airbnb\'s architectural evolution, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore Airbnb\'s architectural evolution to support 1.5 billion guests. Related themes include Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 0 to 1.5 billion guests: airbnb\'s architectural evolution, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '0 to 1.5 Billion Guests: Airbnb\'s Architectural Evolution — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/airbnb-artchitectural-evolution.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '0 to 1.5 Billion Guests: Airbnb\'s Architectural Evolution — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0427-zero-to-1-5-billion-guests-airbnb-s-architectural-evolution.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-10-books-for-software-developers',
    title: '10 Books for Software Developers',
    category: 'System Design',
    tags: ['"software development"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '10 Books for Software Developers is a frequently tested idea in system design discussions. A curated list of must-read books for software developers. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 10 books for software developers, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A curated list of must-read books for software developers. Related themes include "Software Development".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 10 books for software developers, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '10 Books for Software Developers — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/10-books-for-software-developers.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '10 Books for Software Developers — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0023-10-books-every-software-engineer-should-read.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-10-essential-components-of-a-production-web-application',
    title: '10 Essential Components of a Production Web Application',
    category: 'System Design',
    tags: ['web architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        '10 Essential Components of a Production Web Application is a frequently tested idea in system design discussions. Explore 10 key components for building robust web applications. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 10 essential components of a production web application, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 10 key components for building robust web applications. Related themes include Web Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 10 essential components of a production web application, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '10 Essential Components of a Production Web Application — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/10-essential-components-of-a-production-web-application.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '10 Essential Components of a Production Web Application — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0395-typical-architecture-of-a-web-application.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-10-good-coding-principles-to-improve-code-quality',
    title: '10 Good Coding Principles to Improve Code Quality',
    category: 'System Design',
    tags: ['"coding practices"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '10 Good Coding Principles to Improve Code Quality is a frequently tested idea in system design discussions. Improve code quality with these 10 essential coding principles. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 10 good coding principles to improve code quality, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Improve code quality with these 10 essential coding principles. Related themes include "coding practices".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 10 good coding principles to improve code quality, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '10 Good Coding Principles to Improve Code Quality — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/10-good-coding-principles-to-improve-code-quality.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '10 Good Coding Principles to Improve Code Quality — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0051-10-good-coding-principles.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-10-key-data-structures-we-use-every-day',
    title: '10 Key Data Structures We Use Every Day',
    category: 'System Design',
    tags: ['"data structures"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '10 Key Data Structures We Use Every Day is a frequently tested idea in system design discussions. Explore 10 essential data structures used daily in software development. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 10 key data structures we use every day, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 10 essential data structures used daily in software development. Related themes include "Data Structures".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 10 key data structures we use every day, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '10 Key Data Structures We Use Every Day — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/10-key-data-structures-we-use-every-day.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '10 Key Data Structures We Use Every Day — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0024-10-data-structures-used-in-daily-life.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-10-principles-for-building-resilient-payment-systems-by-shopify',
    title: '10 Principles for Building Resilient Payment Systems',
    category: 'System Design',
    tags: ['payment systems', 'system design', 'bytebytego'],
    layers: {
      overview:
        '10 Principles for Building Resilient Payment Systems is a frequently tested idea in system design discussions. 10 principles for building resilient payment systems based on Shopify. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 10 principles for building resilient payment systems, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. 10 principles for building resilient payment systems based on Shopify. Related themes include payment systems.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 10 principles for building resilient payment systems, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '10 Principles for Building Resilient Payment Systems — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/10-principles-for-building-resilient-payment-systems-by-shopify.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '10 Principles for Building Resilient Payment Systems — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0336-shopify.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-10-system-design-tradeoffs-you-cannot-ignore',
    title: '10 System Design Tradeoffs You Cannot Ignore',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        '10 System Design Tradeoffs You Cannot Ignore is a frequently tested idea in system design discussions. Explore 10 crucial system design tradeoffs for robust architecture. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 10 system design tradeoffs you cannot ignore, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 10 crucial system design tradeoffs for robust architecture. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 10 system design tradeoffs you cannot ignore, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '10 System Design Tradeoffs You Cannot Ignore — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/10-system-design-tradeoffs-you-cannot-ignore.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '10 System Design Tradeoffs You Cannot Ignore — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0026-10-system-design-trade-offs-you-cannot-ignore.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-100x-postgres-scaling-at-figma',
    title: '100X Postgres Scaling at Figma',
    category: 'System Design',
    tags: ['postgres', 'system design', 'bytebytego'],
    layers: {
      overview:
        '100X Postgres Scaling at Figma is a frequently tested idea in system design discussions. Learn how Figma scaled its Postgres database by 100x. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 100x postgres scaling at figma, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how Figma scaled its Postgres database by 100x. Related themes include Postgres.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 100x postgres scaling at figma, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '100X Postgres Scaling at Figma — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/100x-postgres-scaling-at-figma.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '100X Postgres Scaling at Figma — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0048-100x-postgres-scaling-at-figma.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-11-steps-to-go-from-junior-to-senior-developer',
    title: '11 Steps to Go From Junior to Senior Developer',
    category: 'System Design',
    tags: ['career-growth', 'system design', 'bytebytego'],
    layers: {
      overview:
        '11 Steps to Go From Junior to Senior Developer is a frequently tested idea in system design discussions. Roadmap with steps to transition from junior to senior developer. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 11 steps to go from junior to senior developer, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Roadmap with steps to transition from junior to senior developer. Related themes include career-growth.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 11 steps to go from junior to senior developer, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '11 Steps to Go From Junior to Senior Developer — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/11-steps-to-go-from-junior-to-senior-developer.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '11 Steps to Go From Junior to Senior Developer — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0243-junior-to-senior-developer-roadmap.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-18-common-ports-worth-knowing',
    title: '18 Common Ports Worth Knowing',
    category: 'System Design',
    tags: ['networking', 'system design', 'bytebytego'],
    layers: {
      overview:
        '18 Common Ports Worth Knowing is a frequently tested idea in system design discussions. Learn about 18 common network ports and their uses. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 18 common ports worth knowing, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about 18 common network ports and their uses. Related themes include Networking.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 18 common ports worth knowing, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '18 Common Ports Worth Knowing — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/18-common-ports-worth-knowing.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '18 Common Ports Worth Knowing — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0030-18-common-ports-you-must-know.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-18-key-design-patterns-every-developer-should-know',
    title: '18 Key Design Patterns Every Developer Should Know',
    category: 'System Design',
    tags: ['"design patterns"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '18 Key Design Patterns Every Developer Should Know is a frequently tested idea in system design discussions. Explore 18 essential design patterns for efficient software development. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 18 key design patterns every developer should know, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 18 essential design patterns for efficient software development. Related themes include "design patterns".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 18 key design patterns every developer should know, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '18 Key Design Patterns Every Developer Should Know — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/18-key-design-patterns-every-developer-should-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '18 Key Design Patterns Every Developer Should Know — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0032-oo-patterns-you-should-know.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-2-decades-of-cloud-evolution',
    title: '2 Decades of Cloud Evolution',
    category: 'System Design',
    tags: ['"cloud computing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '2 Decades of Cloud Evolution is a frequently tested idea in system design discussions. Explore the evolution of cloud computing over the past two decades. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 2 decades of cloud evolution, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the evolution of cloud computing over the past two decades. Related themes include "Cloud Computing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 2 decades of cloud evolution, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '2 Decades of Cloud Evolution — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/2-decades-of-cloud-evolution.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '2 Decades of Cloud Evolution — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0147-cloud-evolution.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-25-papers-that-completely-transformed-the-computer-world',
    title: '25 Papers That Completely Transformed the Computer World',
    category: 'System Design',
    tags: ['"distributed systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '25 Papers That Completely Transformed the Computer World is a frequently tested idea in system design discussions. A curated list of influential papers that shaped the computer world. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 25 papers that completely transformed the computer world, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A curated list of influential papers that shaped the computer world. Related themes include "Distributed Systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 25 papers that completely transformed the computer world, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '25 Papers That Completely Transformed the Computer World — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/25-papers-that-completely-transformed-the-computer-world.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '25 Papers That Completely Transformed the Computer World — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0419-25-papers-that-completely-transformed-the-computer-world.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-4-ways-netflix-uses-caching-to-hold-user-attention',
    title: '4 Ways Netflix Uses Caching',
    category: 'System Design',
    tags: ['caching', 'system design', 'bytebytego'],
    layers: {
      overview:
        '4 Ways Netflix Uses Caching is a frequently tested idea in system design discussions. Explore how Netflix uses caching to maintain user engagement. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 4 ways netflix uses caching, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how Netflix uses caching to maintain user engagement. Related themes include Caching.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 4 ways netflix uses caching, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '4 Ways Netflix Uses Caching — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/4-ways-netflix-uses-caching-to-hold-user-attention.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '4 Ways Netflix Uses Caching — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0007-4-ways-netflix-uses-caching.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-4-ways-of-qr-code-payment',
    title: '4 Ways of QR Code Payment',
    category: 'System Design',
    tags: ['qr codes', 'system design', 'bytebytego'],
    layers: {
      overview:
        '4 Ways of QR Code Payment is a frequently tested idea in system design discussions. Explore the 4 different methods of QR code payments. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 4 ways of qr code payment, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the 4 different methods of QR code payments. Related themes include QR Codes.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 4 ways of qr code payment, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '4 Ways of QR Code Payment — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/4-ways-of-qr-code-payment.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '4 Ways of QR Code Payment — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0310-qr-code.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-5-http-status-codes-that-should-never-have-been-created',
    title: '5 HTTP Status Codes That Should Never Have Been Created',
    category: 'System Design',
    tags: ['http status codes', 'system design', 'bytebytego'],
    layers: {
      overview:
        '5 HTTP Status Codes That Should Never Have Been Created is a frequently tested idea in system design discussions. Explore 5 HTTP status codes that are quirky, humorous, or problematic. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 5 http status codes that should never have been created, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 5 HTTP status codes that are quirky, humorous, or problematic. Related themes include HTTP Status Codes.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 5 http status codes that should never have been created, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '5 HTTP Status Codes That Should Never Have Been Created — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/5-http-status-codes-that-should-never-have-been-created.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '5 HTTP Status Codes That Should Never Have Been Created — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0232-http-status-code-shouldnt-exist.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-6-software-architectural-patterns-you-must-know',
    title: '6 Software Architectural Patterns You Must Know',
    category: 'System Design',
    tags: ['"architecture"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '6 Software Architectural Patterns You Must Know is a frequently tested idea in system design discussions. Explore 6 key software architectural patterns for efficient problem-solving. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 6 software architectural patterns you must know, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 6 key software architectural patterns for efficient problem-solving. Related themes include "Architecture".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 6 software architectural patterns you must know, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '6 Software Architectural Patterns You Must Know — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/6-software-architectural-patterns-you-must-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '6 Software Architectural Patterns You Must Know — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0008-6-software-architectural-patterns-you-must-know.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-7-must-know-strategies-to-scale-your-database',
    title: '7 Must-Know Strategies to Scale Your Database',
    category: 'System Design',
    tags: ['"database scaling"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '7 Must-Know Strategies to Scale Your Database is a frequently tested idea in system design discussions. Explore 7 key strategies to effectively scale your database. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 7 must-know strategies to scale your database, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 7 key strategies to effectively scale your database. Related themes include "database scaling".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 7 must-know strategies to scale your database, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '7 Must-Know Strategies to Scale Your Database — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/7-must-know-strategies-to-scale-your-database.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '7 Must-Know Strategies to Scale Your Database — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0161-database-scaling-cheatsheet.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-8-common-system-design-problems-and-solutions',
    title: '8 Common System Design Problems and Solutions',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        '8 Common System Design Problems and Solutions is a frequently tested idea in system design discussions. Explore 8 common system design problems and their effective solutions. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 8 common system design problems and solutions, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 8 common system design problems and their effective solutions. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 8 common system design problems and solutions, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '8 Common System Design Problems and Solutions — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/8-common-system-design-problems-and-solutions.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '8 Common System Design Problems and Solutions — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0010-common-system-design-problems-and-solutions.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-8-data-structures-that-power-your-databases',
    title: '8 Data Structures That Power Your Databases',
    category: 'System Design',
    tags: ['data structures', 'system design', 'bytebytego'],
    layers: {
      overview:
        '8 Data Structures That Power Your Databases is a frequently tested idea in system design discussions. Explore 8 key data structures that drive database efficiency. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 8 data structures that power your databases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 8 key data structures that drive database efficiency. Related themes include Data Structures.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 8 data structures that power your databases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '8 Data Structures That Power Your Databases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/8-data-structures-that-power-your-databases.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '8 Data Structures That Power Your Databases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0181-eight-ds-db.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-8-key-concepts-in-ddd',
    title: '8 Key Concepts in Domain-Driven Design',
    category: 'System Design',
    tags: ['ddd', 'system design', 'bytebytego'],
    layers: {
      overview:
        '8 Key Concepts in Domain-Driven Design is a frequently tested idea in system design discussions. Explore 8 key concepts in Domain-Driven Design for better software. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 8 key concepts in domain-driven design, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 8 key concepts in Domain-Driven Design for better software. Related themes include DDD.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 8 key concepts in domain-driven design, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '8 Key Concepts in Domain-Driven Design — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/8-key-concepts-in-ddd.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '8 Key Concepts in Domain-Driven Design — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0011-8-key-concepts-in-ddd.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-8-key-oop-concepts-every-developer-should-know',
    title: '8 Key OOP Concepts Every Developer Should Know',
    category: 'System Design',
    tags: ['"oop"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '8 Key OOP Concepts Every Developer Should Know is a frequently tested idea in system design discussions. Learn the 8 key OOP concepts every developer should know. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 8 key oop concepts every developer should know, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn the 8 key OOP concepts every developer should know. Related themes include "OOP".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 8 key oop concepts every developer should know, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '8 Key OOP Concepts Every Developer Should Know — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/8-key-oop-concepts-every-developer-should-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '8 Key OOP Concepts Every Developer Should Know — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0294-oo-concepts.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-8-must-know-scalability-strategies',
    title: '8 Must-Know Scalability Strategies',
    category: 'System Design',
    tags: ['"scalability"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '8 Must-Know Scalability Strategies is a frequently tested idea in system design discussions. Explore 8 essential strategies to effectively scale your system. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 8 must-know scalability strategies, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 8 essential strategies to effectively scale your system. Related themes include "Scalability".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 8 must-know scalability strategies, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '8 Must-Know Scalability Strategies — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/8-must-know-scalability-strategies.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '8 Must-Know Scalability Strategies — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0013-8-must-know-strategies-to-scale-your-system.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-8-tips-for-efficient-api-design',
    title: '8 Tips for Efficient API Design',
    category: 'System Design',
    tags: ['api design', 'system design', 'bytebytego'],
    layers: {
      overview:
        '8 Tips for Efficient API Design is a frequently tested idea in system design discussions. Improve your API design with these 8 essential tips for efficiency. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 8 tips for efficient api design, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Improve your API design with these 8 essential tips for efficiency. Related themes include API Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 8 tips for efficient api design, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '8 Tips for Efficient API Design — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/8-tips-for-efficient-api-design.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '8 Tips for Efficient API Design — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0385-top-8-tips-for-restful-api-design.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-9-best-practices-for-building-microservices',
    title: '9 Best Practices for Building Microservices',
    category: 'System Design',
    tags: ['"microservices"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '9 Best Practices for Building Microservices is a frequently tested idea in system design discussions. Best practices for building robust and scalable microservices systems. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 9 best practices for building microservices, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Best practices for building robust and scalable microservices systems. Related themes include "Microservices".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 9 best practices for building microservices, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '9 Best Practices for Building Microservices — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/9-best-practices-for-building-microservices.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '9 Best Practices for Building Microservices — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0019-9-best-practices-for-building-microservices.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-9-best-practices-for-developing-microservices',
    title: '9 Best Practices for Developing Microservices',
    category: 'System Design',
    tags: ['"microservices"', 'system design', 'bytebytego'],
    layers: {
      overview:
        '9 Best Practices for Developing Microservices is a frequently tested idea in system design discussions. Explore 9 key practices for effective microservices development. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 9 best practices for developing microservices, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 9 key practices for effective microservices development. Related themes include "microservices".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 9 best practices for developing microservices, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '9 Best Practices for Developing Microservices — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/9-best-practices-for-developing-microservices.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '9 Best Practices for Developing Microservices — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0275-micro-best-practices.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-9-essential-components-of-a-production-microservice-application',
    title: '9 Essential Components of a Production Microservice Application',
    category: 'System Design',
    tags: ['microservices', 'system design', 'bytebytego'],
    layers: {
      overview:
        '9 Essential Components of a Production Microservice Application is a frequently tested idea in system design discussions. Explore 9 key components for building robust microservice applications. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about 9 essential components of a production microservice application, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 9 key components for building robust microservice applications. Related themes include Microservices.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For 9 essential components of a production microservice application, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: '9 Essential Components of a Production Microservice Application — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/9-essential-components-of-a-production-microservice-application.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: '9 Essential Components of a Production Microservice Application — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0020-9-essential-components-of-production-microservice-app.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-beginner-s-guide-to-cdn-content-delivery-network',
    title: 'A Beginner\'s Guide to CDN',
    category: 'System Design',
    tags: ['"cdn"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Beginner\'s Guide to CDN is a frequently tested idea in system design discussions. Learn about CDNs: improve performance, reliability, and security. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a beginner\'s guide to cdn, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about CDNs: improve performance, reliability, and security. Related themes include "CDN".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a beginner\'s guide to cdn, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Beginner\'s Guide to CDN — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-beginner\'s-guide-to-cdn-content-delivery-network.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A Beginner\'s Guide to CDN — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0025-a-beginner-s-guide-to-cdn.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-brief-history-og-programming-languages',
    title: 'A Brief History of Programming Languages',
    category: 'System Design',
    tags: ['programming-languages', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Brief History of Programming Languages is a frequently tested idea in system design discussions. Explore the evolution of programming languages over the past 70 years. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a brief history of programming languages, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the evolution of programming languages over the past 70 years. Related themes include programming-languages.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a brief history of programming languages, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Brief History of Programming Languages — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-brief-history-og-programming-languages.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A Brief History of Programming Languages — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0305-programming-languages.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-cheat-sheet-for-api-designs',
    title: 'A cheat sheet for API designs',
    category: 'System Design',
    tags: ['api design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A cheat sheet for API designs is a frequently tested idea in system design discussions. A handy cheat sheet for designing secure and efficient APIs. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a cheat sheet for api designs, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A handy cheat sheet for designing secure and efficient APIs. Related themes include API Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a cheat sheet for api designs, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A cheat sheet for API designs — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-cheat-sheet-for-api-designs.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A cheat sheet for API designs — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0137-cheat-sheet-for-api-design.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-cheat-sheet-for-designing-fault-tolerant-systems',
    title: 'A Cheat Sheet for Designing Fault-Tolerant Systems',
    category: 'System Design',
    tags: ['"fault tolerance"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Cheat Sheet for Designing Fault-Tolerant Systems is a frequently tested idea in system design discussions. Top principles for designing robust, fault-tolerant systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a cheat sheet for designing fault-tolerant systems, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Top principles for designing robust, fault-tolerant systems. Related themes include "Fault Tolerance".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a cheat sheet for designing fault-tolerant systems, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Cheat Sheet for Designing Fault-Tolerant Systems — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-cheat-sheet-for-designing-fault-tolerant-systems.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A Cheat Sheet for Designing Fault-Tolerant Systems — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0139-cheat-sheet-for-fault-tolerant-systems.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-cheat-sheet-for-system-designs',
    title: 'A cheat sheet for system designs',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A cheat sheet for system designs is a frequently tested idea in system design discussions. 15 core concepts for system design in a handy cheat sheet. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a cheat sheet for system designs, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. 15 core concepts for system design in a handy cheat sheet. Related themes include "system design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a cheat sheet for system designs, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A cheat sheet for system designs — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-cheat-sheet-for-system-designs.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A cheat sheet for system designs — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0352-a-cheat-sheet-for-system-designs.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-cheatsheet-on-comparing-api-architectural-styles',
    title: 'A Cheatsheet on Comparing API Architectural Styles',
    category: 'System Design',
    tags: ['api', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Cheatsheet on Comparing API Architectural Styles is a frequently tested idea in system design discussions. A quick reference guide comparing popular API architectural styles. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a cheatsheet on comparing api architectural styles, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A quick reference guide comparing popular API architectural styles. Related themes include API.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a cheatsheet on comparing api architectural styles, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Cheatsheet on Comparing API Architectural Styles — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-cheatsheet-on-comparing-api-architectural-styles.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A Cheatsheet on Comparing API Architectural Styles — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0092-cheatsheet-on-comparing-api-architectural-styles.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-cheatsheet-on-database-performance',
    title: 'A Cheatsheet on Database Performance',
    category: 'System Design',
    tags: ['"database"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Cheatsheet on Database Performance is a frequently tested idea in system design discussions. Concise guide to optimize database performance with key strategies. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a cheatsheet on database performance, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Concise guide to optimize database performance with key strategies. Related themes include "database".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a cheatsheet on database performance, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Cheatsheet on Database Performance — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-cheatsheet-on-database-performance.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A Cheatsheet on Database Performance — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0062-a-cheatsheet-on-database-performance.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-cheatsheet-to-build-secure-apis',
    title: 'A Cheatsheet to Build Secure APIs',
    category: 'System Design',
    tags: ['api security', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Cheatsheet to Build Secure APIs is a frequently tested idea in system design discussions. Concise strategies for building secure APIs to protect your application. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a cheatsheet to build secure apis, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Concise strategies for building secure APIs to protect your application. Related themes include API Security.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a cheatsheet to build secure apis, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Cheatsheet to Build Secure APIs — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-cheatsheet-to-build-secure-apis.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-crash-course-on-architectural-scalability',
    title: 'A Crash Course on Architectural Scalability',
    category: 'System Design',
    tags: ['"scalability"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Crash Course on Architectural Scalability is a frequently tested idea in system design discussions. Learn about architectural scalability, bottlenecks, and key techniques. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a crash course on architectural scalability, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about architectural scalability, bottlenecks, and key techniques. Related themes include "Scalability".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a crash course on architectural scalability, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Crash Course on Architectural Scalability — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-crash-course-on-architectural-scalability.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A Crash Course on Architectural Scalability — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0293-a-crash-course-on-architectural-scalability.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-crash-course-in-database-sharding',
    title: 'A Crash Course on Database Sharding',
    category: 'System Design',
    tags: ['"database"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Crash Course on Database Sharding is a frequently tested idea in system design discussions. Learn database sharding: concepts, techniques, and implementation. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a crash course on database sharding, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn database sharding: concepts, techniques, and implementation. Related themes include "database".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a crash course on database sharding, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Crash Course on Database Sharding — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-crash-course-in-database-sharding.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A Crash Course on Database Sharding — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0065-a-crash-course-on-database-sharding.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-roadmap-for-full-stack-development',
    title: 'A Roadmap for Full-Stack Development',
    category: 'System Design',
    tags: ['"full-stack development"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'A Roadmap for Full-Stack Development is a frequently tested idea in system design discussions. A guide to the technologies and skills needed for full-stack development. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about a roadmap for full-stack development, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A guide to the technologies and skills needed for full-stack development. Related themes include "Full-Stack Development".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For a roadmap for full-stack development, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'A Roadmap for Full-Stack Development — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-roadmap-for-full-stack-development.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'A Roadmap for Full-Stack Development — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0199-full-stack-developer-roadmap.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-algorithms-you-should-know-before-taking-system-design-interviews',
    title: 'Algorithms for System Design Interviews',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Algorithms for System Design Interviews is a frequently tested idea in system design discussions. Essential algorithms for system design interviews and software engineers. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about algorithms for system design interviews, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Essential algorithms for system design interviews and software engineers. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For algorithms for system design interviews, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Algorithms for System Design Interviews — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/algorithms-you-should-know-before-taking-system-design-interviews.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Algorithms for System Design Interviews — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0068-algorithms-geo-hash-linkedin.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-amazon-prime-video-monitoring-service',
    title: 'Amazon Prime Video Monitoring Service',
    category: 'System Design',
    tags: ['"microservices"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Amazon Prime Video Monitoring Service is a frequently tested idea in system design discussions. Learn how Amazon Prime Video monitoring saved 90% cost by moving to monolith. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about amazon prime video monitoring service, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how Amazon Prime Video monitoring saved 90% cost by moving to monolith. Related themes include "Microservices".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For amazon prime video monitoring service, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Amazon Prime Video Monitoring Service — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/amazon-prime-video-monitoring-service.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Amazon Prime Video Monitoring Service — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0328-serverless-to-monolithic.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-amazon-build-system-work',
    title: 'Amazon\'s Build System: Brazil',
    category: 'System Design',
    tags: ['build systems', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Amazon\'s Build System: Brazil is a frequently tested idea in system design discussions. Explore Amazon\'s Brazil build system for micro-repo driven collaboration. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about amazon\'s build system: brazil, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore Amazon\'s Brazil build system for micro-repo driven collaboration. Related themes include Build Systems.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For amazon\'s build system: brazil, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Amazon\'s Build System: Brazil — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-amazon-build-system-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Amazon\'s Build System: Brazil — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0069-amazon-build-system.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-api-gateway-101',
    title: 'API Gateway 101',
    category: 'System Design',
    tags: ['api gateway', 'system design', 'bytebytego'],
    layers: {
      overview:
        'API Gateway 101 is a frequently tested idea in system design discussions. Learn the fundamentals of API Gateways: functions, benefits, and more. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about api gateway 101, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn the fundamentals of API Gateways: functions, benefits, and more. Related themes include API Gateway.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For api gateway 101, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'API Gateway 101 — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/api-gateway-101.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'API Gateway 101 — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0074-api-gateway-101.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-api-of-apis-app-integrations',
    title: 'API of APIs - App Integrations',
    category: 'System Design',
    tags: ['api integration', 'system design', 'bytebytego'],
    layers: {
      overview:
        'API of APIs - App Integrations is a frequently tested idea in system design discussions. Explore API of APIs and app integrations in this detailed guide. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about api of apis - app integrations, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore API of APIs and app integrations in this detailed guide. Related themes include API Integration.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For api of apis - app integrations, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'API of APIs - App Integrations — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/api-of-apis-app-integrations.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'API of APIs - App Integrations — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0426-api-of-apis-app-integrations.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-api-vs-sdk',
    title: 'API vs SDK',
    category: 'System Design',
    tags: ['api', 'system design', 'bytebytego'],
    layers: {
      overview:
        'API vs SDK is a frequently tested idea in system design discussions. Understand the key differences between APIs and SDKs in software development. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about api vs sdk, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand the key differences between APIs and SDKs in software development. Related themes include API.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For api vs sdk, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'API vs SDK — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/api-vs-sdk.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'API vs SDK — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0071-api-vs-sdk.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-aws-services-cheat-sheet',
    title: 'AWS Services Cheat Sheet',
    category: 'System Design',
    tags: ['"aws"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'AWS Services Cheat Sheet is a frequently tested idea in system design discussions. A visual guide to navigate AWS expansive landscape of cloud services. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about aws services cheat sheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A visual guide to navigate AWS expansive landscape of cloud services. Related themes include "AWS".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For aws services cheat sheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'AWS Services Cheat Sheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/aws-services-cheat-sheet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'AWS Services Cheat Sheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0082-aws-cloud-services-cheat-sheet.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-aws-services-evolution',
    title: 'AWS Services Evolution',
    category: 'System Design',
    tags: ['"cloud computing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'AWS Services Evolution is a frequently tested idea in system design discussions. Explore the evolution of AWS from its early days to a comprehensive cloud platform. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about aws services evolution, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the evolution of AWS from its early days to a comprehensive cloud platform. Related themes include "Cloud Computing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For aws services evolution, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'AWS Services Evolution — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/aws-services-evolution.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'AWS Services Evolution — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0081-aws-services-evolution.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-azure-services-cheat-sheet',
    title: 'Azure Services Cheat Sheet',
    category: 'System Design',
    tags: ['"azure"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Azure Services Cheat Sheet is a frequently tested idea in system design discussions. A concise guide to Microsoft Azure services and their applications. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about azure services cheat sheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A concise guide to Microsoft Azure services and their applications. Related themes include "Azure".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For azure services cheat sheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Azure Services Cheat Sheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/azure-services-cheat-sheet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Azure Services Cheat Sheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0083-azure-cloud-services-cheat-sheet.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-b-tree-vs',
    title: 'B-Tree vs. LSM-Tree',
    category: 'System Design',
    tags: ['"data structures"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'B-Tree vs. LSM-Tree is a frequently tested idea in system design discussions. Explore the differences between B-Tree and LSM-Tree data structures. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about b-tree vs. lsm-tree, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the differences between B-Tree and LSM-Tree data structures. Related themes include "Data Structures".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For b-tree vs. lsm-tree, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'B-Tree vs. LSM-Tree — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/b-tree-vs.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'B-Tree vs. LSM-Tree — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0091-btree-lsm.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-big-data-pipeline-cheatsheet-for-aws-azure-and-google-cloud',
    title: 'Big Data Pipeline Cheatsheet for AWS, Azure, and Google Cloud',
    category: 'System Design',
    tags: ['"big data"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Big Data Pipeline Cheatsheet for AWS, Azure, and Google Cloud is a frequently tested idea in system design discussions. Big data pipeline cheatsheet for AWS, Azure, and Google Cloud. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about big data pipeline cheatsheet for aws, azure, and google cloud, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Big data pipeline cheatsheet for AWS, Azure, and Google Cloud. Related themes include "Big Data".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For big data pipeline cheatsheet for aws, azure, and google cloud, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Big Data Pipeline Cheatsheet for AWS, Azure, and Google Cloud — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/big-data-pipeline-cheatsheet-for-aws-azure-and-google-cloud.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Big Data Pipeline Cheatsheet for AWS, Azure, and Google Cloud — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0086-big-data-pipeline-cheatsheet-for-aws-azure-and-gcp.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-big-endian-vs-little-endian',
    title: 'Big Endian vs Little Endian',
    category: 'System Design',
    tags: ['"computer architecture"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Big Endian vs Little Endian is a frequently tested idea in system design discussions. Explore big endian vs little endian byte ordering in computer architecture. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about big endian vs little endian, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore big endian vs little endian byte ordering in computer architecture. Related themes include "Computer Architecture".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For big endian vs little endian, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Big Endian vs Little Endian — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/big-endian-vs-little-endian.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Big Endian vs Little Endian — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0084-big-endian-vs-little-endian.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-blocking-vs-non-blocking-queue',
    title: 'Blocking vs Non-Blocking Queue',
    category: 'System Design',
    tags: ['concurrency', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Blocking vs Non-Blocking Queue is a frequently tested idea in system design discussions. Explore blocking vs non-blocking queues, differences, and implementation. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about blocking vs non-blocking queue, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore blocking vs non-blocking queues, differences, and implementation. Related themes include Concurrency.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For blocking vs non-blocking queue, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Blocking vs Non-Blocking Queue — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/blocking-vs-non-blocking-queue.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Blocking vs Non-Blocking Queue — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0088-blocking-noblocking-queue.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-build-a-simple-chat-application',
    title: 'Build a Simple Chat Application with Redis',
    category: 'System Design',
    tags: ['redis', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Build a Simple Chat Application with Redis is a frequently tested idea in system design discussions. Learn to build a simple chat application using Redis pub/sub. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about build a simple chat application with redis, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn to build a simple chat application using Redis pub/sub. Related themes include Redis.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For build a simple chat application with redis, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Build a Simple Chat Application with Redis — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/build-a-simple-chat-application.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Build a Simple Chat Application with Redis — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0314-redis-chat.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-most-popular-cache-eviction',
    title: 'Cache Eviction Policies',
    category: 'System Design',
    tags: ['"caching"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cache Eviction Policies is a frequently tested idea in system design discussions. Explore popular cache eviction strategies and their impact on performance. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cache eviction policies, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore popular cache eviction strategies and their impact on performance. Related themes include "Caching".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cache eviction policies, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cache Eviction Policies — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/most-popular-cache-eviction.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cache Eviction Policies — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0281-most-popular-cache-eviction.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cache-miss-attack',
    title: 'Cache Miss Attack',
    category: 'System Design',
    tags: ['"caching"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cache Miss Attack is a frequently tested idea in system design discussions. Explore cache miss attacks, their impact, and mitigation strategies. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cache miss attack, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore cache miss attacks, their impact, and mitigation strategies. Related themes include "Caching".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cache miss attack, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cache Miss Attack — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cache-miss-attack.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cache Miss Attack — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0128-cache-miss-attack.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cache-systems-every-developer-should-know',
    title: 'Cache Systems Every Developer Should Know',
    category: 'System Design',
    tags: ['caching', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cache Systems Every Developer Should Know is a frequently tested idea in system design discussions. Explore essential caching layers for developers to optimize performance. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cache systems every developer should know, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore essential caching layers for developers to optimize performance. Related themes include Caching.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cache systems every developer should know, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cache Systems Every Developer Should Know — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cache-systems-every-developer-should-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cache Systems Every Developer Should Know — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0418-cache-systems-every-developer-should-know.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cap-theorem-one-of-the-most-misunderstood-terms',
    title: 'CAP Theorem: One of the Most Misunderstood Terms',
    category: 'System Design',
    tags: ['"distributed systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'CAP Theorem: One of the Most Misunderstood Terms is a frequently tested idea in system design discussions. Explore the CAP theorem, its implications, and common misunderstandings. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cap theorem: one of the most misunderstood terms, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the CAP theorem, its implications, and common misunderstandings. Related themes include "distributed systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cap theorem: one of the most misunderstood terms, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'CAP Theorem: One of the Most Misunderstood Terms — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cap-theorem-one-of-the-most-misunderstood-terms.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'CAP Theorem: One of the Most Misunderstood Terms — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0131-cap-theorem.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cap-base-solid-kiss-what-do-these-acronyms-mean',
    title: 'CAP, BASE, SOLID, KISS, What do these acronyms mean?',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'CAP, BASE, SOLID, KISS, What do these acronyms mean? is a frequently tested idea in system design discussions. Understanding common acronyms in system design: CAP, BASE, SOLID, and KISS. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cap, base, solid, kiss, what do these acronyms mean?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understanding common acronyms in system design: CAP, BASE, SOLID, and KISS. Related themes include "System Design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cap, base, solid, kiss, what do these acronyms mean?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'CAP, BASE, SOLID, KISS, What do these acronyms mean? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cap-base-solid-kiss-what-do-these-acronyms-mean.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'CAP, BASE, SOLID, KISS, What do these acronyms mean? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0350-cap-base-solid-kiss.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-change-data-capture-key-to-leverage-real-time-data',
    title: 'Change Data Capture: Key to Leverage Real-time Data',
    category: 'System Design',
    tags: ['"data streaming"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Change Data Capture: Key to Leverage Real-time Data is a frequently tested idea in system design discussions. Learn how Change Data Capture (CDC) helps leverage real-time data. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about change data capture: key to leverage real-time data, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how Change Data Capture (CDC) helps leverage real-time data. Related themes include "Data Streaming".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For change data capture: key to leverage real-time data, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Change Data Capture: Key to Leverage Real-time Data — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/change-data-capture-key-to-leverage-real-time-data.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Change Data Capture: Key to Leverage Real-time Data — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0133-change-data-capture-key-to-leverage-real-time-data.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cloud-comparison-cheat-sheet',
    title: 'Cloud Comparison Cheat Sheet',
    category: 'System Design',
    tags: ['cloud computing', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cloud Comparison Cheat Sheet is a frequently tested idea in system design discussions. A handy cheat sheet comparing different cloud services. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cloud comparison cheat sheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A handy cheat sheet comparing different cloud services. Related themes include Cloud Computing.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cloud comparison cheat sheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cloud Comparison Cheat Sheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cloud-comparison-cheat-sheet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cloud Comparison Cheat Sheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0093-cloud-comparison-cheat-sheet.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cloud-cost-reduction-techniques',
    title: 'Cloud Cost Reduction Techniques',
    category: 'System Design',
    tags: ['cloud cost optimization', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cloud Cost Reduction Techniques is a frequently tested idea in system design discussions. Learn effective strategies to minimize cloud spending and optimize resources. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cloud cost reduction techniques, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn effective strategies to minimize cloud spending and optimize resources. Related themes include Cloud Cost Optimization.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cloud cost reduction techniques, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cloud Cost Reduction Techniques — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cloud-cost-reduction-techniques.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cloud Cost Reduction Techniques — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0145-cloud-cost-reduction-techniques.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cloud-database-cheat-sheet',
    title: 'Cloud Database Cheat Sheet',
    category: 'System Design',
    tags: ['"cloud computing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cloud Database Cheat Sheet is a frequently tested idea in system design discussions. A handy guide to cloud databases and their open-source alternatives. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cloud database cheat sheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A handy guide to cloud databases and their open-source alternatives. Related themes include "Cloud Computing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cloud database cheat sheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cloud Database Cheat Sheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cloud-database-cheat-sheet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cloud Database Cheat Sheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0146-cloud-dbs2.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cloud-disaster-recovery-strategies',
    title: 'Cloud Disaster Recovery Strategies',
    category: 'System Design',
    tags: ['"cloud computing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cloud Disaster Recovery Strategies is a frequently tested idea in system design discussions. Explore cloud disaster recovery strategies: RTO, RPO, and key approaches. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cloud disaster recovery strategies, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore cloud disaster recovery strategies: RTO, RPO, and key approaches. Related themes include "Cloud Computing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cloud disaster recovery strategies, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cloud Disaster Recovery Strategies — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cloud-disaster-recovery-strategies.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cloud Disaster Recovery Strategies — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0050-cloud-disaster-recovery-strategies.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cloud-load-balancer-cheat-sheet',
    title: 'Cloud Load Balancer Cheat Sheet',
    category: 'System Design',
    tags: ['"cloud computing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cloud Load Balancer Cheat Sheet is a frequently tested idea in system design discussions. A concise guide to cloud load balancers and their optimal use cases. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cloud load balancer cheat sheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A concise guide to cloud load balancers and their optimal use cases. Related themes include "Cloud Computing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cloud load balancer cheat sheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cloud Load Balancer Cheat Sheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cloud-load-balancer-cheat-sheet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cloud Load Balancer Cheat Sheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0094-cloud-load-balancer-cheatsheet.gif',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-cloud-monitoring-cheat-sheet',
    title: 'Cloud Monitoring Cheat Sheet',
    category: 'System Design',
    tags: ['"cloud computing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Cloud Monitoring Cheat Sheet is a frequently tested idea in system design discussions. A handy guide to cloud monitoring across major providers and tools. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about cloud monitoring cheat sheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A handy guide to cloud monitoring across major providers and tools. Related themes include "Cloud Computing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For cloud monitoring cheat sheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Cloud Monitoring Cheat Sheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/cloud-monitoring-cheat-sheet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Cloud Monitoring Cheat Sheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0095-cloud-monitoring-cheat-sheet.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-concurrency-is-not-parallelism',
    title: 'Concurrency vs Parallelism',
    category: 'System Design',
    tags: ['"concurrency"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Concurrency vs Parallelism is a frequently tested idea in system design discussions. Understand the difference between concurrency and parallelism in system design. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about concurrency vs parallelism, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand the difference between concurrency and parallelism in system design. Related themes include "Concurrency".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For concurrency vs parallelism, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Concurrency vs Parallelism — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/concurrency-is-not-parallelism.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Concurrency vs Parallelism — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0150-concurrency-is-not-parallelism.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-consistent-hashing',
    title: 'Consistent Hashing Explained',
    category: 'System Design',
    tags: ['"consistent hashing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Consistent Hashing Explained is a frequently tested idea in system design discussions. Explore consistent hashing: its benefits, and real-world applications. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about consistent hashing explained, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore consistent hashing: its benefits, and real-world applications. Related themes include "Consistent Hashing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For consistent hashing explained, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Consistent Hashing Explained — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/consistent-hashing.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Consistent Hashing Explained — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0151-consistent-hashing.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-is-data-transmitted-between-applications',
    title: 'Data Transmission Between Applications',
    category: 'System Design',
    tags: ['networking', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Data Transmission Between Applications is a frequently tested idea in system design discussions. Explore how data travels between applications in detail. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about data transmission between applications, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how data travels between applications in detail. Related themes include networking.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For data transmission between applications, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Data Transmission Between Applications — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-is-data-transmitted-between-applications.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Data Transmission Between Applications — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0159-data-transfer-between-apps.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-are-database-isolation-levels',
    title: 'Database Isolation Levels',
    category: 'System Design',
    tags: ['"databases"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Database Isolation Levels is a frequently tested idea in system design discussions. Explore database isolation levels and their impact on transaction concurrency. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about database isolation levels, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore database isolation levels and their impact on transaction concurrency. Related themes include "Databases".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For database isolation levels, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Database Isolation Levels — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-are-database-isolation-levels.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Database Isolation Levels — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0239-isolation-level.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-are-the-differences-among-database-locks',
    title: 'Database Locks Explained',
    category: 'System Design',
    tags: ['"database locking"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Database Locks Explained is a frequently tested idea in system design discussions. Explore the different types of database locks and their functionalities. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about database locks explained, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the different types of database locks and their functionalities. Related themes include "Database Locking".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For database locks explained, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Database Locks Explained — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-are-the-differences-among-database-locks.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Database Locks Explained — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0022-9-types-of-database-locks.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-database-middleware',
    title: 'Database Middleware',
    category: 'System Design',
    tags: ['database routing', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Database Middleware is a frequently tested idea in system design discussions. Explore database middleware for transparent routing and simplified code. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about database middleware, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore database middleware for transparent routing and simplified code. Related themes include Database Routing.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For database middleware, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Database Middleware — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/database-middleware.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Database Middleware — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0276-middleware-png.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-delivery-semantics',
    title: 'Delivery Semantics',
    category: 'System Design',
    tags: ['"message queues"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Delivery Semantics is a frequently tested idea in system design discussions. Understand at-most once, at-least once, and exactly once delivery semantics. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about delivery semantics, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand at-most once, at-least once, and exactly once delivery semantics. Related themes include "Message Queues".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For delivery semantics, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Delivery Semantics — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/delivery-semantics.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Delivery Semantics — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0165-delivery-semantics.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-design-gmail',
    title: 'Design Gmail',
    category: 'System Design',
    tags: ['"email"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Design Gmail is a frequently tested idea in system design discussions. Explore the design of Gmail: from sending to receiving emails. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about design gmail, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the design of Gmail: from sending to receiving emails. Related themes include "Email".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For design gmail, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Design Gmail — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/design-gmail.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Design Gmail — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0184-email.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-design-google-maps',
    title: 'Design Google Maps',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Design Google Maps is a frequently tested idea in system design discussions. Learn how to design a simplified version of Google Maps. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about design google maps, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to design a simplified version of Google Maps. Related themes include "System Design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For design google maps, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Design Google Maps — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/design-google-maps.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Design Google Maps — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0207-google-maps.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-design-patterns-cheat-sheet-part-1-and-part-2',
    title: 'Design Patterns Cheat Sheet',
    category: 'System Design',
    tags: ['"design patterns"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Design Patterns Cheat Sheet is a frequently tested idea in system design discussions. Concise guide to design patterns with examples and use cases. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about design patterns cheat sheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Concise guide to design patterns with examples and use cases. Related themes include "design patterns".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For design patterns cheat sheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Design Patterns Cheat Sheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/design-patterns-cheat-sheet-part-1-and-part-2.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Design Patterns Cheat Sheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0167-design-patterns-cheat-sheet-part-2.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-design-stock-exchange',
    title: 'Design Stock Exchange',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Design Stock Exchange is a frequently tested idea in system design discussions. Explore the design of a stock exchange and its key components. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about design stock exchange, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the design of a stock exchange and its key components. Related themes include "System Design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For design stock exchange, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Design Stock Exchange — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/design-stock-exchange.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Design Stock Exchange — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0344-stock-exchange.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-design-a-chat-application-like-whatsapp-facebook-messenger-or-discord',
    title: 'Designing a Chat Application',
    category: 'System Design',
    tags: ['architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Designing a Chat Application is a frequently tested idea in system design discussions. Explore the architecture of chat apps like WhatsApp and Messenger. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about designing a chat application, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the architecture of chat apps like WhatsApp and Messenger. Related themes include architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For designing a chat application, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Designing a Chat Application — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-design-a-chat-application-like-whatsapp-facebook-messenger-or-discord.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Designing a Chat Application — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0134-chat-app.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-differences-in-event-sourcing-system-design',
    title: 'Differences in Event Sourcing System Design',
    category: 'System Design',
    tags: ['"event sourcing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Differences in Event Sourcing System Design is a frequently tested idea in system design discussions. Explore the nuances of event sourcing system design and its benefits. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about differences in event sourcing system design, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the nuances of event sourcing system design and its benefits. Related themes include "event sourcing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For differences in event sourcing system design, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Differences in Event Sourcing System Design — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/differences-in-event-sourcing-system-design.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Differences in Event Sourcing System Design — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0188-event-sourcing.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-digital-wallet-in-traditional-banks-vs-wallet-in-blockchain',
    title: 'Digital Wallets: Banks vs. Blockchain',
    category: 'System Design',
    tags: ['"blockchain"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Digital Wallets: Banks vs. Blockchain is a frequently tested idea in system design discussions. Explore the differences between digital wallets in banks and blockchain. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about digital wallets: banks vs. blockchain, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the differences between digital wallets in banks and blockchain. Related themes include "Blockchain".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For digital wallets: banks vs. blockchain, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Digital Wallets: Banks vs. Blockchain — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/digital-wallet-in-traditional-banks-vs-wallet-in-blockchain.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Digital Wallets: Banks vs. Blockchain — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0087-blockchains.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-do-you-know-all-the-components-of-a-url',
    title: 'Do you know all the components of a URL?',
    category: 'System Design',
    tags: ['networking', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Do you know all the components of a URL? is a frequently tested idea in system design discussions. Learn about the different components that make up a URL. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about do you know all the components of a url?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about the different components that make up a URL. Related themes include networking.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For do you know all the components of a url?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Do you know all the components of a URL? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/do-you-know-all-the-components-of-a-url.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Do you know all the components of a URL? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0116-structure-of-url.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-erasure-coding',
    title: 'Erasure Coding',
    category: 'System Design',
    tags: ['"data storage"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Erasure Coding is a frequently tested idea in system design discussions. Explore erasure coding: enhancing data durability in object storage. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about erasure coding, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore erasure coding: enhancing data durability in object storage. Related themes include "Data Storage".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For erasure coding, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Erasure Coding — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/erasure-coding.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Erasure Coding — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0187-erasure-coding.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-evolution-of-airbnb-s-microservice',
    title: 'Evolution of Airbnb’s Microservice Architecture',
    category: 'System Design',
    tags: ['microservices', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Evolution of Airbnb’s Microservice Architecture is a frequently tested idea in system design discussions. Explore the evolution of Airbnb’s microservice architecture in detail. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about evolution of airbnb’s microservice architecture, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the evolution of Airbnb’s microservice architecture in detail. Related themes include Microservices.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For evolution of airbnb’s microservice architecture, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Evolution of Airbnb’s Microservice Architecture — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/evolution-of-airbnb\'s-microservice.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Evolution of Airbnb’s Microservice Architecture — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0014-airbnb-arch.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-evolution-of-the-netflix-api-architecture',
    title: 'Evolution of the Netflix API Architecture',
    category: 'System Design',
    tags: ['api architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Evolution of the Netflix API Architecture is a frequently tested idea in system design discussions. Explore the evolution of Netflix API architecture through four stages. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about evolution of the netflix api architecture, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the evolution of Netflix API architecture through four stages. Related themes include API Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For evolution of the netflix api architecture, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Evolution of the Netflix API Architecture — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/evolution-of-the-netflix-api-architecture.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Evolution of the Netflix API Architecture — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0290-netflix-api.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-evolution-of-uber-s-api-layer',
    title: 'Evolution of Uber\'s API Layer',
    category: 'System Design',
    tags: ['api gateway', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Evolution of Uber\'s API Layer is a frequently tested idea in system design discussions. Learn about the evolution of Uber\'s API layer. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about evolution of uber\'s api layer, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about the evolution of Uber\'s API layer. Related themes include API Gateway.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For evolution of uber\'s api layer, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Evolution of Uber\'s API Layer — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/evolution-of-uber\'s-api-layer.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Evolution of Uber\'s API Layer — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0397-uber-api-layer.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-possible-experiment-platform-architecture',
    title: 'Experiment Platform Architecture',
    category: 'System Design',
    tags: ['"a/b testing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Experiment Platform Architecture is a frequently tested idea in system design discussions. Explore the architecture of an experiment platform with key components. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about experiment platform architecture, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the architecture of an experiment platform with key components. Related themes include "A/B Testing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For experiment platform architecture, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Experiment Platform Architecture — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/possible-experiment-platform-architecture.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Experiment Platform Architecture — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0189-experiment-framework.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-explain-the-top-6-use-cases-of-object-stores',
    title: 'Explain the Top 6 Use Cases of Object Stores',
    category: 'System Design',
    tags: ['"object storage"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Explain the Top 6 Use Cases of Object Stores is a frequently tested idea in system design discussions. Explore the top 6 use cases of object stores in modern data management. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about explain the top 6 use cases of object stores, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 6 use cases of object stores in modern data management. Related themes include "Object Storage".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For explain the top 6 use cases of object stores, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Explain the Top 6 Use Cases of Object Stores — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/explain-the-top-6-use-cases-of-object-stores.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Explain the Top 6 Use Cases of Object Stores — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0117-explain-the-top-6-use-cases-of-object-stores.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-explaining-5-unique-id-generators-in-distributed-systems',
    title: 'Explaining 5 Unique ID Generators',
    category: 'System Design',
    tags: ['distributed systems', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Explaining 5 Unique ID Generators is a frequently tested idea in system design discussions. Explore 5 unique ID generators and their pros and cons in distributed systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about explaining 5 unique id generators, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 5 unique ID generators and their pros and cons in distributed systems. Related themes include Distributed Systems.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For explaining 5 unique id generators, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Explaining 5 Unique ID Generators — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/explaining-5-unique-id-generators-in-distributed-systems.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Explaining 5 Unique ID Generators — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0006-explaining-5-unique-id-generators-in-distributed-systems.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-explaining-9-types-of-api-testing',
    title: 'Explaining 9 Types of API Testing',
    category: 'System Design',
    tags: ['api testing', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Explaining 9 Types of API Testing is a frequently tested idea in system design discussions. Learn about 9 different types of API testing with detailed explanations. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about explaining 9 types of api testing, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about 9 different types of API testing with detailed explanations. Related themes include API Testing.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For explaining 9 types of api testing, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Explaining 9 Types of API Testing — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/explaining-9-types-of-api-testing.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Explaining 9 Types of API Testing — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0017-9-types-of-api-testing.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-explaining-the-4-most-commonly-used-types-of-queues-in-a-single-diagram',
    title: 'Explaining the 4 Most Commonly Used Types of Queues',
    category: 'System Design',
    tags: ['"data structures"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Explaining the 4 Most Commonly Used Types of Queues is a frequently tested idea in system design discussions. Learn about the 4 most commonly used types of queues in a single diagram. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about explaining the 4 most commonly used types of queues, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about the 4 most commonly used types of queues in a single diagram Related themes include "Data Structures".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For explaining the 4 most commonly used types of queues, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Explaining the 4 Most Commonly Used Types of Queues — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/explaining-the-4-most-commonly-used-types-of-queues-in-a-single-diagram.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Explaining the 4 Most Commonly Used Types of Queues — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0366-types-of-queues.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-fixing-bugs-automatically-at-meta-scale',
    title: 'Fixing Bugs Automatically at Meta Scale',
    category: 'System Design',
    tags: ['automation', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Fixing Bugs Automatically at Meta Scale is a frequently tested idea in system design discussions. Meta\'s approach to automated bug fixing at scale using SapFix. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about fixing bugs automatically at meta scale, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Meta\'s approach to automated bug fixing at scale using SapFix. Related themes include Automation.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For fixing bugs automatically at meta scale, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Fixing Bugs Automatically at Meta Scale — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/fixing-bugs-automatically-at-meta-scale.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Fixing Bugs Automatically at Meta Scale — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0193-fixing-bugs-automatically-at-meta-scale.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-foreign-exchange-payments',
    title: 'Foreign Exchange Payments',
    category: 'System Design',
    tags: ['"payments"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Foreign Exchange Payments is a frequently tested idea in system design discussions. Learn how foreign exchange payments work when buying/selling internationally. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about foreign exchange payments, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how foreign exchange payments work when buying/selling internationally. Related themes include "Payments".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For foreign exchange payments, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Foreign Exchange Payments — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/foreign-exchange-payments.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Foreign Exchange Payments — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0194-foreign-exchange.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-load-your-websites-at-lightning-speed',
    title: 'Frontend Performance Optimization',
    category: 'System Design',
    tags: ['"frontend"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Frontend Performance Optimization is a frequently tested idea in system design discussions. Boost your website\'s speed with these frontend optimization tips. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about frontend performance optimization, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Boost your website\'s speed with these frontend optimization tips. Related themes include "frontend".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For frontend performance optimization, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Frontend Performance Optimization — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-load-your-websites-at-lightning-speed.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Frontend Performance Optimization — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0198-frontend-performance-cheatsheet.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-graphql-adoption-patterns',
    title: 'GraphQL Adoption Patterns',
    category: 'System Design',
    tags: ['graphql', 'system design', 'bytebytego'],
    layers: {
      overview:
        'GraphQL Adoption Patterns is a frequently tested idea in system design discussions. Explore 4 popular GraphQL adoption patterns for your team. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about graphql adoption patterns, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 4 popular GraphQL adoption patterns for your team. Related themes include GraphQL.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For graphql adoption patterns, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'GraphQL Adoption Patterns — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/graphql-adoption-patterns.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'GraphQL Adoption Patterns — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0208-graphql-adoption-patterns.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-handling-hotspot-accounts',
    title: 'Handling Hotspot Accounts',
    category: 'System Design',
    tags: ['"payment systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Handling Hotspot Accounts is a frequently tested idea in system design discussions. Learn how to handle hotspot accounts in payment systems effectively. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about handling hotspot accounts, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to handle hotspot accounts in payment systems effectively. Related themes include "Payment Systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For handling hotspot accounts, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Handling Hotspot Accounts — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/handling-hotspot-accounts.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Handling Hotspot Accounts — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0212-hotspot-accounts.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-hidden-costs-of-the-cloud',
    title: 'Hidden Costs of the Cloud',
    category: 'System Design',
    tags: ['cloud cost', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Hidden Costs of the Cloud is a frequently tested idea in system design discussions. Uncover hidden cloud costs and learn how to avoid unexpected expenses. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about hidden costs of the cloud, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Uncover hidden cloud costs and learn how to avoid unexpected expenses. Related themes include Cloud Cost.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For hidden costs of the cloud, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Hidden Costs of the Cloud — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/hidden-costs-of-the-cloud.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Hidden Costs of the Cloud — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0148-cloud-hidden-costs.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-ach-payment-work',
    title: 'How ACH Payment Works',
    category: 'System Design',
    tags: ['ach', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How ACH Payment Works is a frequently tested idea in system design discussions. Learn how ACH payments work in the US, including direct deposit. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how ach payment works, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how ACH payments work in the US, including direct deposit. Related themes include ACH.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how ach payment works, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How ACH Payment Works — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-ach-payment-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How ACH Payment Works — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0067-how-does-ach-payment-work.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-are-notifications-pushed-to-our-phones-or-pcs',
    title: 'How are Notifications Pushed to Our Phones or PCs?',
    category: 'System Design',
    tags: ['"notifications"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How are Notifications Pushed to Our Phones or PCs? is a frequently tested idea in system design discussions. Learn how push notifications work on phones and PCs using FCM. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how are notifications pushed to our phones or pcs?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how push notifications work on phones and PCs using FCM. Related themes include "notifications".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how are notifications pushed to our phones or pcs?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How are Notifications Pushed to Our Phones or PCs? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-are-notifications-pushed-to-our-phones-or-pcs.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How are Notifications Pushed to Our Phones or PCs? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0309-push-notifiction.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-aws-lambda-work-behind-the-scenes',
    title: 'How AWS Lambda Works Behind the Scenes',
    category: 'System Design',
    tags: ['"aws lambda"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How AWS Lambda Works Behind the Scenes is a frequently tested idea in system design discussions. Explore the inner workings of AWS Lambda and its serverless architecture. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how aws lambda works behind the scenes, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the inner workings of AWS Lambda and its serverless architecture. Related themes include "AWS Lambda".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how aws lambda works behind the scenes, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How AWS Lambda Works Behind the Scenes — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-aws-lambda-work-behind-the-scenes.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How AWS Lambda Works Behind the Scenes — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0249-lambda.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-big-keys-impact-redis-persistence',
    title: 'How Big Keys Impact Redis Persistence',
    category: 'System Design',
    tags: ['"redis"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Big Keys Impact Redis Persistence is a frequently tested idea in system design discussions. Explore the impact of large keys on Redis AOF persistence modes. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how big keys impact redis persistence, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the impact of large keys on Redis AOF persistence modes. Related themes include "Redis".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how big keys impact redis persistence, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Big Keys Impact Redis Persistence — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-big-keys-impact-redis-persistence.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Big Keys Impact Redis Persistence — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0085-big-keys.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-the-browser-render-a-web-page',
    title: 'How Browsers Render Web Pages',
    category: 'System Design',
    tags: ['browsers', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Browsers Render Web Pages is a frequently tested idea in system design discussions. Explore how browsers render web pages: from HTML parsing to display. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how browsers render web pages, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how browsers render web pages: from HTML parsing to display. Related themes include browsers.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how browsers render web pages, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Browsers Render Web Pages — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-the-browser-render-a-web-page.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Browsers Render Web Pages — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0090-browser-render-page.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-can-cache-systems-go-wrong',
    title: 'How Can Cache Systems Go Wrong?',
    category: 'System Design',
    tags: ['caching', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Can Cache Systems Go Wrong? is a frequently tested idea in system design discussions. Explore common cache pitfalls and effective mitigation strategies. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how can cache systems go wrong?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore common cache pitfalls and effective mitigation strategies. Related themes include Caching.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how can cache systems go wrong?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Can Cache Systems Go Wrong? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-can-cache-systems-go-wrong.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Can Cache Systems Go Wrong? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0038-how-caches-can-go-wrong.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-can-redis-be-used',
    title: 'How can Redis be used?',
    category: 'System Design',
    tags: ['redis', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How can Redis be used? is a frequently tested idea in system design discussions. Explore various use cases of Redis beyond caching. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how can redis be used?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore various use cases of Redis beyond caching. Related themes include Redis.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how can redis be used?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How can Redis be used? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-can-redis-be-used.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How can Redis be used? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0388-how-can-redis-be-used.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-discord-stores-trillions-of-messages',
    title: 'How Discord Stores Trillions of Messages',
    category: 'System Design',
    tags: ['databases', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Discord Stores Trillions of Messages is a frequently tested idea in system design discussions. Learn how Discord evolved its message storage to handle trillions. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how discord stores trillions of messages, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how Discord evolved its message storage to handle trillions. Related themes include Databases.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how discord stores trillions of messages, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Discord Stores Trillions of Messages — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-discord-stores-trillions-of-messages.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Discord Stores Trillions of Messages — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0174-discord-store-messages.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-airtags-work',
    title: 'How do AirTags work?',
    category: 'System Design',
    tags: ['bluetooth', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How do AirTags work? is a frequently tested idea in system design discussions. Learn how AirTags use Bluetooth and Apple\'s Find My network to locate items. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do airtags work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how AirTags use Bluetooth and Apple\'s Find My network to locate items. Related themes include Bluetooth.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do airtags work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How do AirTags work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-airtags-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How do AirTags work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0216-how-airtag-works.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-applegoogle-pay-works',
    title: 'How do Apple Pay and Google Pay work?',
    category: 'System Design',
    tags: ['"payment systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How do Apple Pay and Google Pay work? is a frequently tested idea in system design discussions. Explore the mechanics of Apple Pay and Google Pay for secure transactions. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do apple pay and google pay work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the mechanics of Apple Pay and Google Pay for secure transactions. Related themes include "Payment Systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do apple pay and google pay work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How do Apple Pay and Google Pay work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-applegoogle-pay-works.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How do Apple Pay and Google Pay work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0002-apple-pay.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-c-java-python-work',
    title: 'How Do C++, Java, Python Work?',
    category: 'System Design',
    tags: ['"programming-languages"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Do C++, Java, Python Work? is a frequently tested idea in system design discussions. Understanding the inner workings of C++, Java, and Python. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do c++, java, python work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understanding the inner workings of C++, Java, and Python. Related themes include "programming-languages".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do c++, java, python work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Do C++, Java, Python Work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-c++-java-python-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Do C++, Java, Python Work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0003-how-python-works.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-computer-programs-run',
    title: 'How Do Computer Programs Run?',
    category: 'System Design',
    tags: ['operating-systems', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Do Computer Programs Run? is a frequently tested idea in system design discussions. Explore the execution flow of computer programs from start to finish. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do computer programs run?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the execution flow of computer programs from start to finish. Related themes include operating-systems.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do computer programs run?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Do Computer Programs Run? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-computer-programs-run.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Do Computer Programs Run? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0218-how-do-computer-programs-run.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-search-engines-work',
    title: 'How Do Search Engines Work?',
    category: 'System Design',
    tags: ['"search engines"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Do Search Engines Work? is a frequently tested idea in system design discussions. Explore the inner workings of search engines: crawling, indexing, and ranking. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do search engines work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the inner workings of search engines: crawling, indexing, and ranking. Related themes include "Search Engines".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do search engines work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Do Search Engines Work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-search-engines-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Do Search Engines Work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0103-how-do-search-engines-work.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-sql-joins-work',
    title: 'How do SQL Joins Work?',
    category: 'System Design',
    tags: ['"sql"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How do SQL Joins Work? is a frequently tested idea in system design discussions. Learn how SQL joins work with detailed explanations and examples. Classic interview prompts test whether you can trace a user action through DNS, TCP, TLS, servers, and databases without skipping steps. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do sql joins work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how SQL joins work with detailed explanations and examples. Related themes include "SQL".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do sql joins work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How do SQL Joins Work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-sql-joins-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How do SQL Joins Work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0367-top-4-types-of-sql-joins.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-incorporate-event-sourcing-into-the-systems',
    title: 'How do we incorporate Event Sourcing into systems?',
    category: 'System Design',
    tags: ['"event sourcing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How do we incorporate Event Sourcing into systems? is a frequently tested idea in system design discussions. Explore incorporating Event Sourcing: from NYT archives to microservices. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do we incorporate event sourcing into systems?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore incorporating Event Sourcing: from NYT archives to microservices. Related themes include "event sourcing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do we incorporate event sourcing into systems?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How do we incorporate Event Sourcing into systems? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-incorporate-event-sourcing-into-the-systems.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How do we incorporate Event Sourcing into systems? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0037-use-cases-for-event-sourcing.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-manage-configurations-in-a-system',
    title: 'How do we manage configurations in a system?',
    category: 'System Design',
    tags: ['infrastructure as code', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How do we manage configurations in a system? is a frequently tested idea in system design discussions. Comparing traditional configuration management with Infrastructure as Code (IaC). Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do we manage configurations in a system?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Comparing traditional configuration management with Infrastructure as Code (IaC). Related themes include Infrastructure as Code.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do we manage configurations in a system?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How do we manage configurations in a system? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-manage-configurations-in-a-system.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How do we manage configurations in a system? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0056-how-we-manage-configuration.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-perform-pagination-in-api-design',
    title: 'How do we Perform Pagination in API Design?',
    category: 'System Design',
    tags: ['api design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How do we Perform Pagination in API Design? is a frequently tested idea in system design discussions. Learn about API pagination techniques for efficient data retrieval. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how do we perform pagination in api design?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about API pagination techniques for efficient data retrieval. Related themes include API Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how do we perform pagination in api design?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How do we Perform Pagination in API Design? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-perform-pagination-in-api-design.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How do we Perform Pagination in API Design? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0076-api-pagination-101.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-a-typical-push-notification-system-work',
    title: 'How Does a Typical Push Notification System Work?',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Does a Typical Push Notification System Work? is a frequently tested idea in system design discussions. Explore the architecture of a typical push notification system. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does a typical push notification system work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the architecture of a typical push notification system. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does a typical push notification system work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Does a Typical Push Notification System Work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-a-typical-push-notification-system-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Does a Typical Push Notification System Work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0042-design-a-notification-push-system.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-cnd-work',
    title: 'How Does CDN Work?',
    category: 'System Design',
    tags: ['"cdn"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Does CDN Work? is a frequently tested idea in system design discussions. Explore how Content Delivery Networks (CDNs) accelerate content delivery. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does cdn work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how Content Delivery Networks (CDNs) accelerate content delivery. Related themes include "CDN".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does cdn work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Does CDN Work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-cnd-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Does CDN Work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0230-how-cdn-works.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-garbage-collection-work',
    title: 'How does Garbage Collection work?',
    category: 'System Design',
    tags: ['"garbage collection"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How does Garbage Collection work? is a frequently tested idea in system design discussions. Explore how garbage collection reclaims unused memory automatically. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does garbage collection work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how garbage collection reclaims unused memory automatically. Related themes include "garbage collection".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does garbage collection work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How does Garbage Collection work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-garbage-collection-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How does Garbage Collection work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0200-garbage-collection-101.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-grpc-work',
    title: 'How does gRPC work?',
    category: 'System Design',
    tags: ['grpc', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How does gRPC work? is a frequently tested idea in system design discussions. Learn how gRPC works, its data flow, and performance benefits. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does grpc work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how gRPC works, its data flow, and performance benefits. Related themes include gRPC.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does grpc work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How does gRPC work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-grpc-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How does gRPC work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0210-grpc.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-javascript-work',
    title: 'How does Javascript Work?',
    category: 'System Design',
    tags: ['javascript', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How does Javascript Work? is a frequently tested idea in system design discussions. Learn about Javascript\'s core features and how it operates. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does javascript work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about Javascript\'s core features and how it operates. Related themes include javascript.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does javascript work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How does Javascript Work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-javascript-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How does Javascript Work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0241-javascript-js-explained.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-redis-persist-data',
    title: 'How Does Redis Persist Data?',
    category: 'System Design',
    tags: ['"redis"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Does Redis Persist Data? is a frequently tested idea in system design discussions. Explore Redis data persistence: AOF, RDB, and mixed approaches. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does redis persist data?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore Redis data persistence: AOF, RDB, and mixed approaches. Related themes include "Redis".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does redis persist data?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Does Redis Persist Data? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-redis-persist-data.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Does Redis Persist Data? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0214-how-redis-presists-data.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-rest-api-work',
    title: 'How does REST API work?',
    category: 'System Design',
    tags: ['rest-api', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How does REST API work? is a frequently tested idea in system design discussions. Explore REST API principles, methods, constraints, and best practices. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does rest api work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore REST API principles, methods, constraints, and best practices. Related themes include rest-api.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does rest api work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How does REST API work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-rest-api-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How does REST API work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0317-rest-api-authentication-methods.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-twitter-recommend-tweets',
    title: 'How does Twitter recommend “For You” Timeline in 1.5 seconds?',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How does Twitter recommend “For You” Timeline in 1.5 seconds? is a frequently tested idea in system design discussions. Twitter\'s "For You" timeline recommendation system explained. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does twitter recommend “for you” timeline in 1.5 seconds?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Twitter\'s "For You" timeline recommendation system explained. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does twitter recommend “for you” timeline in 1.5 seconds?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How does Twitter recommend “For You” Timeline in 1.5 seconds? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-twitter-recommend-tweets.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How does Twitter recommend “For You” Timeline in 1.5 seconds? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0121-twitter-serving-pipeline.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-visa-make-money',
    title: 'How does Visa make money?',
    category: 'System Design',
    tags: ['"fintech"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How does Visa make money? is a frequently tested idea in system design discussions. Explore Visa\'s revenue streams and credit card payment flow economics. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how does visa make money?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore Visa\'s revenue streams and credit card payment flow economics. Related themes include "Fintech".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how does visa make money?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How does Visa make money? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-visa-make-money.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How does Visa make money? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0041-how-does-visa-make-money.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-googleapple-maps-blur-license-plates-and-human-faces-on-street-view',
    title: 'How Google/Apple Maps Blur License Plates and Faces',
    category: 'System Design',
    tags: ['"machine learning"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Google/Apple Maps Blur License Plates and Faces is a frequently tested idea in system design discussions. Explore how Google/Apple Maps blur sensitive data on Street View. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how google/apple maps blur license plates and faces, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how Google/Apple Maps blur sensitive data on Street View. Related themes include "Machine Learning".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how google/apple maps blur license plates and faces, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Google/Apple Maps Blur License Plates and Faces — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-googleapple-maps-blur-license-plates-and-human-faces-on-street-view.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Google/Apple Maps Blur License Plates and Faces — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0347-street-view-blurring-system.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-graphql-work-in-the-real-world',
    title: 'How GraphQL Works at LinkedIn',
    category: 'System Design',
    tags: ['graphql', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How GraphQL Works at LinkedIn is a frequently tested idea in system design discussions. Learn how LinkedIn uses GraphQL to improve its development workflow. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how graphql works at linkedin, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how LinkedIn uses GraphQL to improve its development workflow. Related themes include GraphQL.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how graphql works at linkedin, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How GraphQL Works at LinkedIn — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-graphql-work-in-the-real-world.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How GraphQL Works at LinkedIn — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0209-graphql-linkedin.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-is-email-delivered',
    title: 'How is Email Delivered?',
    category: 'System Design',
    tags: ['emailprotocols', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How is Email Delivered? is a frequently tested idea in system design discussions. Explore the journey of an email, from sender to receiver, step by step. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how is email delivered?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the journey of an email, from sender to receiver, step by step. Related themes include EmailProtocols.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how is email delivered?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How is Email Delivered? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-is-email-delivered.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How is Email Delivered? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0185-email-deliver.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-levelsfyi-scaled-to-millions-of-users-with-google-sheets',
    title: 'How Levelsfyi Scaled to Millions of Users with Google Sheets',
    category: 'System Design',
    tags: ['scalability', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Levelsfyi Scaled to Millions of Users with Google Sheets is a frequently tested idea in system design discussions. Learn how Levelsfyi scaled to millions of users using Google Sheets. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how levelsfyi scaled to millions of users with google sheets, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how Levelsfyi scaled to millions of users using Google Sheets. Related themes include Scalability.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how levelsfyi scaled to millions of users with google sheets, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Levelsfyi Scaled to Millions of Users with Google Sheets — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-levelsfyi-scaled-to-millions-of-users-with-google-sheets.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Levelsfyi Scaled to Millions of Users with Google Sheets — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0255-levels-fyi.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-nat-made-the-growth-of-the-internet-possible',
    title: 'How NAT Enabled the Internet',
    category: 'System Design',
    tags: ['nat', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How NAT Enabled the Internet is a frequently tested idea in system design discussions. Explore how NAT facilitated the expansion of the internet. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how nat enabled the internet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how NAT facilitated the expansion of the internet. Related themes include NAT.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how nat enabled the internet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How NAT Enabled the Internet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-nat-made-the-growth-of-the-internet-possible.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How NAT Enabled the Internet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0231-http-header.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-netflix-really-uses-java',
    title: 'How Netflix Really Uses Java',
    category: 'System Design',
    tags: ['java', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Netflix Really Uses Java is a frequently tested idea in system design discussions. Explore Netflix\'s extensive use of Java in its microservices architecture. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how netflix really uses java, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore Netflix\'s extensive use of Java in its microservices architecture. Related themes include Java.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how netflix really uses java, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Netflix Really Uses Java — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-netflix-really-uses-java.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Netflix Really Uses Java — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0102-how-netflix-really-uses-java.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-netflix-scale-push-messaging-for-millions-of-devices',
    title: 'How Netflix Scales Push Messaging',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Netflix Scales Push Messaging is a frequently tested idea in system design discussions. Explore how Netflix scales push messaging for millions of devices. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how netflix scales push messaging, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how Netflix scales push messaging for millions of devices. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how netflix scales push messaging, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Netflix Scales Push Messaging — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-netflix-scale-push-messaging-for-millions-of-devices.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Netflix Scales Push Messaging — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0291-netflix-pn.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-redis-architecture-evolve',
    title: 'How Redis Architecture Evolved',
    category: 'System Design',
    tags: ['redis', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Redis Architecture Evolved is a frequently tested idea in system design discussions. Explore the evolution of Redis architecture, from standalone to cluster. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how redis architecture evolved, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the evolution of Redis architecture, from standalone to cluster. Related themes include Redis.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how redis architecture evolved, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Redis Architecture Evolved — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-redis-architecture-evolve.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Redis Architecture Evolved — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0223-how-redis-architecture-evolve.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-scan-to-pay-work',
    title: 'How Scan to Pay Works',
    category: 'System Design',
    tags: ['"payment systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How Scan to Pay Works is a frequently tested idea in system design discussions. Explore the mechanics behind scan-to-pay systems and digital wallets. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how scan to pay works, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the mechanics behind scan-to-pay systems and digital wallets. Related themes include "Payment Systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how scan to pay works, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How Scan to Pay Works — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-scan-to-pay-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How Scan to Pay Works — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0323-scan-to-pay.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-tiktok-manages-a-200k-file-frontend-monorepo',
    title: 'How TikTok Manages a 200K File Frontend MonoRepo',
    category: 'System Design',
    tags: ['monorepo', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How TikTok Manages a 200K File Frontend MonoRepo is a frequently tested idea in system design discussions. TikTok\'s strategy for managing a large frontend MonoRepo with 200K files. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how tiktok manages a 200k file frontend monorepo, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. TikTok\'s strategy for managing a large frontend MonoRepo with 200K files. Related themes include Monorepo.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how tiktok manages a 200k file frontend monorepo, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How TikTok Manages a 200K File Frontend MonoRepo — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-tiktok-manages-a-200k-file-frontend-monorepo.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How TikTok Manages a 200K File Frontend MonoRepo — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0226-how-tiktok-manages-a-200k-file-frontend-monorepo.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-ace-system-design-interviews-like-a-boss',
    title: 'How to Ace System Design Interviews',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Ace System Design Interviews is a frequently tested idea in system design discussions. A 7-step process to excel in system design interviews. Classic interview prompts test whether you can trace a user action through DNS, TCP, TLS, servers, and databases without skipping steps. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to ace system design interviews, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A 7-step process to excel in system design interviews. Related themes include "System Design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to ace system design interviews, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Ace System Design Interviews — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-ace-system-design-interviews-like-a-boss.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Ace System Design Interviews — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0104-how-to-ace-system-design-interviews-like-a-boss.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-avoid-crawling-duplicate-urls-at-google-scale',
    title: 'How to Avoid Crawling Duplicate URLs at Google Scale?',
    category: 'System Design',
    tags: ['"bloom filter"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Avoid Crawling Duplicate URLs at Google Scale? is a frequently tested idea in system design discussions. Learn how to avoid crawling duplicate URLs at Google scale. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to avoid crawling duplicate urls at google scale?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to avoid crawling duplicate URLs at Google scale. Related themes include "Bloom Filter".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to avoid crawling duplicate urls at google scale?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Avoid Crawling Duplicate URLs at Google Scale? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-avoid-crawling-duplicate-urls-at-google-scale.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Avoid Crawling Duplicate URLs at Google Scale? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0089-bloomfilter.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-avoid-double-payment',
    title: 'How to Avoid Double Payment',
    category: 'System Design',
    tags: ['payment systems', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Avoid Double Payment is a frequently tested idea in system design discussions. Learn how to prevent double payments in your payment system. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to avoid double payment, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to prevent double payments in your payment system. Related themes include Payment Systems.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to avoid double payment, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Avoid Double Payment — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-avoid-double-payment.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Avoid Double Payment — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0178-double-charge.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-choose-the-right-database',
    title: 'How to Choose the Right Database',
    category: 'System Design',
    tags: ['"database selection"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Choose the Right Database is a frequently tested idea in system design discussions. A guide to selecting the optimal database for your specific needs. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to choose the right database, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A guide to selecting the optimal database for your specific needs. Related themes include "database selection".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to choose the right database, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Choose the Right Database — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-choose-the-right-database.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Choose the Right Database — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0227-how-to-choose-the-right-database.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-you-decide-which-type-of-database-to-use',
    title: 'How to Decide Which Type of Database to Use',
    category: 'System Design',
    tags: ['database selection', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Decide Which Type of Database to Use is a frequently tested idea in system design discussions. A guide to choosing the right database for your specific needs. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to decide which type of database to use, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A guide to choosing the right database for your specific needs. Related themes include database selection.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to decide which type of database to use, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Decide Which Type of Database to Use — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-you-decide-which-type-of-database-to-use.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Decide Which Type of Database to Use — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0160-database-types.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-design-a-system-for-internationalization',
    title: 'How to Design a System for Internationalization',
    category: 'System Design',
    tags: ['"internationalization"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Design a System for Internationalization is a frequently tested idea in system design discussions. Learn how to design a system for internationalization effectively. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to design a system for internationalization, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to design a system for internationalization effectively. Related themes include "internationalization".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to design a system for internationalization, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Design a System for Internationalization — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-design-a-system-for-internationalization.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Design a System for Internationalization — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0235-internationalization.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-design-effective-and-safe-apis',
    title: 'How to Design Effective and Safe APIs',
    category: 'System Design',
    tags: ['api design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Design Effective and Safe APIs is a frequently tested idea in system design discussions. Learn how to design effective and safe APIs with best practices. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to design effective and safe apis, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to design effective and safe APIs with best practices. Related themes include API Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to design effective and safe apis, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Design Effective and Safe APIs — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-design-effective-and-safe-apis.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Design Effective and Safe APIs — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0180-effective-apis.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-design-for-high-availability',
    title: 'How to Design for High Availability',
    category: 'System Design',
    tags: ['high-availability', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Design for High Availability is a frequently tested idea in system design discussions. Explore key strategies for designing systems with high availability. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to design for high availability, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore key strategies for designing systems with high availability. Related themes include high-availability.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to design for high availability, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Design for High Availability — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-design-for-high-availability.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Design for High Availability — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0211-high-availability.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-design-google-docs',
    title: 'How to Design Google Docs',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Design Google Docs is a frequently tested idea in system design discussions. Learn how to design Google Docs with this detailed guide. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to design google docs, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to design Google Docs with this detailed guide. Related themes include "System Design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to design google docs, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Design Google Docs — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-design-google-docs.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Design Google Docs — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0206-google-doc.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-design-secure-web-api-access-for-your-website',
    title: 'How to Design Secure Web API Access',
    category: 'System Design',
    tags: ['api security', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Design Secure Web API Access is a frequently tested idea in system design discussions. Learn how to design secure web API access for your website. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to design secure web api access, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to design secure web API access for your website. Related themes include API Security.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to design secure web api access, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Design Secure Web API Access — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-design-secure-web-api-access-for-your-website.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Design Secure Web API Access — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0325-secure-api.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-will-you-design-the-stack-overflow-website',
    title: 'How to Design Stack Overflow',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Design Stack Overflow is a frequently tested idea in system design discussions. Explore the architecture of Stack Overflow and its design considerations. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to design stack overflow, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the architecture of Stack Overflow and its design considerations. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to design stack overflow, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Design Stack Overflow — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-will-you-design-the-stack-overflow-website.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Design Stack Overflow — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0343-stack-overflow-architecture.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-detect-node-failures-in-distributed-systems',
    title: 'How to Detect Node Failures in Distributed Systems',
    category: 'System Design',
    tags: ['distributed systems', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Detect Node Failures in Distributed Systems is a frequently tested idea in system design discussions. Explore heartbeat mechanisms for detecting node failures in distributed systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to detect node failures in distributed systems, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore heartbeat mechanisms for detecting node failures in distributed systems. Related themes include distributed systems.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to detect node failures in distributed systems, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Detect Node Failures in Distributed Systems — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-detect-node-failures-in-distributed-systems.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Detect Node Failures in Distributed Systems — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0370-top-6-heartbeat-detection-mechanisms.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-handle-web-request-error',
    title: 'How to Handle Web Request Errors',
    category: 'System Design',
    tags: ['"error handling"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Handle Web Request Errors is a frequently tested idea in system design discussions. Learn how to handle HTTP errors on both the client and server sides. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to handle web request errors, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to handle HTTP errors on both the client and server sides. Related themes include "Error Handling".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to handle web request errors, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Handle Web Request Errors — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-handle-web-request-error.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Handle Web Request Errors — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0144-client-handle-error.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-implement-read-replica-pattern',
    title: 'How to Implement Read Replica Pattern',
    category: 'System Design',
    tags: ['database', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Implement Read Replica Pattern is a frequently tested idea in system design discussions. Learn how to implement the read replica pattern using database middleware. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to implement read replica pattern, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to implement the read replica pattern using database middleware. Related themes include Database.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to implement read replica pattern, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Implement Read Replica Pattern — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-implement-read-replica-pattern.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Implement Read Replica Pattern — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0162-database-middleware.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-learn-elasticsearch',
    title: 'How to Learn Elasticsearch',
    category: 'System Design',
    tags: ['elasticsearch', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Learn Elasticsearch is a frequently tested idea in system design discussions. Learn about Elasticsearch features, use cases, and core data structures. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to learn elasticsearch, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about Elasticsearch features, use cases, and core data structures. Related themes include Elasticsearch.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to learn elasticsearch, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Learn Elasticsearch — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-learn-elasticsearch.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Learn Elasticsearch — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0182-elastic-search.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-learn-payments',
    title: 'How to Learn Payments',
    category: 'System Design',
    tags: ['"payments"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Learn Payments is a frequently tested idea in system design discussions. A guide to understanding the payment industry and its key components. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to learn payments, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A guide to understanding the payment industry and its key components. Related themes include "Payments".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to learn payments, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Learn Payments — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-learn-payments.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Learn Payments — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0254-learn-payment.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-release-a-mobile-app',
    title: 'How To Release A Mobile App',
    category: 'System Design',
    tags: ['"mobile development"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How To Release A Mobile App is a frequently tested idea in system design discussions. A simplified guide to the mobile app release process. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to release a mobile app, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A simplified guide to the mobile app release process. Related themes include "Mobile Development".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to release a mobile app, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How To Release A Mobile App — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-release-a-mobile-app.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How To Release A Mobile App — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0228-how-to-release-a-mobile-app.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-transform-a-system-to-be-cloud-native',
    title: 'How to Transform a System to be Cloud Native',
    category: 'System Design',
    tags: ['"cloud-native"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Transform a System to be Cloud Native is a frequently tested idea in system design discussions. A blueprint for adopting cloud-native architecture in your organization. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to transform a system to be cloud native, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A blueprint for adopting cloud-native architecture in your organization. Related themes include "cloud-native".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to transform a system to be cloud native, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Transform a System to be Cloud Native — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-transform-a-system-to-be-cloud-native.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Transform a System to be Cloud Native — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0149-how-doe-we-adopt-cloud-native.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-upload-a-large-file-to-s3',
    title: 'How to Upload a Large File to S3',
    category: 'System Design',
    tags: ['"s3"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How to Upload a Large File to S3 is a frequently tested idea in system design discussions. Optimize performance when uploading large files to object storage like S3. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how to upload a large file to s3, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Optimize performance when uploading large files to object storage like S3. Related themes include "S3".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how to upload a large file to s3, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How to Upload a Large File to S3 — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-upload-a-large-file-to-s3.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How to Upload a Large File to S3 — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0284-multipart-upload.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-visa-work-when-we-swipe-a-credit-card-at-a-merchant-s-shop',
    title: 'How VISA Works When Swiping a Credit Card',
    category: 'System Design',
    tags: ['"visa"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How VISA Works When Swiping a Credit Card is a frequently tested idea in system design discussions. Explore the VISA payment process from authorization to settlement. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how visa works when swiping a credit card, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the VISA payment process from authorization to settlement. Related themes include "VISA".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how visa works when swiping a credit card, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How VISA Works When Swiping a Credit Card — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-visa-work-when-we-swipe-a-credit-card-at-a-merchant\'s-shop.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How VISA Works When Swiping a Credit Card — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0403-visa-payment.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-does-youtube-handle-massive-video-content-upload',
    title: 'How YouTube Handles Massive Video Uploads',
    category: 'System Design',
    tags: ['architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'How YouTube Handles Massive Video Uploads is a frequently tested idea in system design discussions. Explore YouTube\'s architecture for handling massive video uploads. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about how youtube handles massive video uploads, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore YouTube\'s architecture for handling massive video uploads. Related themes include Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For how youtube handles massive video uploads, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'How YouTube Handles Massive Video Uploads — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-does-youtube-handle-massive-video-content-upload.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'How YouTube Handles Massive Video Uploads — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0425-yt-massive-upload.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-http-status-code-you-should-know',
    title: 'HTTP Status Codes You Should Know',
    category: 'System Design',
    tags: ['http', 'system design', 'bytebytego'],
    layers: {
      overview:
        'HTTP Status Codes You Should Know is a frequently tested idea in system design discussions. Understand HTTP status codes: categories and common examples. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about http status codes you should know, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand HTTP status codes: categories and common examples. Related themes include HTTP.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For http status codes you should know, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'HTTP Status Codes You Should Know — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/http-status-code-you-should-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'HTTP Status Codes You Should Know — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0233-http-status-code.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-http1-http2-http3',
    title: 'HTTP/1 -> HTTP/2 -> HTTP/3',
    category: 'System Design',
    tags: ['http', 'system design', 'bytebytego'],
    layers: {
      overview:
        'HTTP/1 -> HTTP/2 -> HTTP/3 is a frequently tested idea in system design discussions. Explore the evolution of HTTP: from HTTP/1 to the latest HTTP/3. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about http/1 -> http/2 -> http/3, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the evolution of HTTP: from HTTP/1 to the latest HTTP/3. Related themes include HTTP.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For http/1 -> http/2 -> http/3, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'HTTP/1 -> HTTP/2 -> HTTP/3 — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/http1-http2-http3.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'HTTP/1 -> HTTP/2 -> HTTP/3 — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0101-http-1-http-2-http-3.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-imperative-vs-functional-vs-object-oriented-programming',
    title: 'Imperative vs Functional vs Object-oriented Programming',
    category: 'System Design',
    tags: ['programming paradigms', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Imperative vs Functional vs Object-oriented Programming is a frequently tested idea in system design discussions. Explore imperative, functional, and object-oriented programming paradigms. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about imperative vs functional vs object-oriented programming, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore imperative, functional, and object-oriented programming paradigms. Related themes include Programming Paradigms.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For imperative vs functional vs object-oriented programming, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Imperative vs Functional vs Object-oriented Programming — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/imperative-vs-functional-vs-object-oriented-programming.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Imperative vs Functional vs Object-oriented Programming — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0035-imperative-vs-functional-vs-oop.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-important-things-about-http-headers-you-may-not-know',
    title: 'Important Things About HTTP Headers',
    category: 'System Design',
    tags: ['http', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Important Things About HTTP Headers is a frequently tested idea in system design discussions. Learn about essential HTTP headers for client-server communication. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about important things about http headers, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about essential HTTP headers for client-server communication. Related themes include HTTP.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For important things about http headers, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Important Things About HTTP Headers — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/important-things-about-http-headers-you-may-not-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Important Things About HTTP Headers — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0231-http-header.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-cheatsheet-on-infrastructure-as-code-landscape',
    title: 'Infrastructure as Code Landscape Cheatsheet',
    category: 'System Design',
    tags: ['"infrastructure as code"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Infrastructure as Code Landscape Cheatsheet is a frequently tested idea in system design discussions. A quick reference guide to the Infrastructure as Code landscape. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about infrastructure as code landscape cheatsheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A quick reference guide to the Infrastructure as Code landscape. Related themes include "Infrastructure as Code".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For infrastructure as code landscape cheatsheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Infrastructure as Code Landscape Cheatsheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-cheatsheet-on-infrastructure-as-code-landscape.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Infrastructure as Code Landscape Cheatsheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0063-a-cheatsheet-on-infrastructure-as-code-landscape.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-processes-talk-to-each-other-on-linux',
    title: 'Inter-Process Communication on Linux',
    category: 'System Design',
    tags: ['"linux"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Inter-Process Communication on Linux is a frequently tested idea in system design discussions. Explore how processes communicate with each other in Linux systems. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about inter-process communication on linux, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore how processes communicate with each other in Linux systems. Related themes include "Linux".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For inter-process communication on linux, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Inter-Process Communication on Linux — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-processes-talk-to-each-other-on-linux.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Inter-Process Communication on Linux — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0234-inter-process-communication.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-internet-traffic-routing-policies',
    title: 'Internet Traffic Routing Policies',
    category: 'System Design',
    tags: ['networking', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Internet Traffic Routing Policies is a frequently tested idea in system design discussions. Explore internet traffic routing policies for efficient network management. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about internet traffic routing policies, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore internet traffic routing policies for efficient network management. Related themes include Networking.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For internet traffic routing policies, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Internet Traffic Routing Policies — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/internet-traffic-routing-policies.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Internet Traffic Routing Policies — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0106-internet-traffic-routing-policies.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-iqiyi-database-selection-trees',
    title: 'iQIYI Database Selection Trees',
    category: 'System Design',
    tags: ['database selection', 'system design', 'bytebytego'],
    layers: {
      overview:
        'iQIYI Database Selection Trees is a frequently tested idea in system design discussions. Explore iQIYI\'s database selection process for relational and NoSQL. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about iqiyi database selection trees, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore iQIYI\'s database selection process for relational and NoSQL. Related themes include database selection.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For iqiyi database selection trees, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'iQIYI Database Selection Trees — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/iqiyi-database-selection-trees.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'iQIYI Database Selection Trees — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0215-how-to-choose-db.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-is-microservice-architecture-the-silver-bullet',
    title: 'Is Microservice Architecture the Silver Bullet?',
    category: 'System Design',
    tags: ['"microservices"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Is Microservice Architecture the Silver Bullet? is a frequently tested idea in system design discussions. Explore when microservices aren\'t the best choice for your architecture. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about is microservice architecture the silver bullet?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore when microservices aren\'t the best choice for your architecture. Related themes include "microservices".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For is microservice architecture the silver bullet?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Is Microservice Architecture the Silver Bullet? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/is-microservice-architecture-the-silver-bullet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Is Microservice Architecture the Silver Bullet? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0278-monolithic-arch-use-cases.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-is-postgresql-eating-the-database-world',
    title: 'Is PostgreSQL Eating the Database World?',
    category: 'System Design',
    tags: ['"postgresql"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Is PostgreSQL Eating the Database World? is a frequently tested idea in system design discussions. Explore PostgreSQL\'s versatility and its impact on the database landscape. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about is postgresql eating the database world?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore PostgreSQL\'s versatility and its impact on the database landscape. Related themes include "PostgreSQL".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For is postgresql eating the database world?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Is PostgreSQL Eating the Database World? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/is-postgresql-eating-the-database-world.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Is PostgreSQL Eating the Database World? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0237-is-postgresql-eating-the-database-world.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-is-telegram-secure',
    title: 'Is Telegram Secure?',
    category: 'System Design',
    tags: ['security', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Is Telegram Secure? is a frequently tested idea in system design discussions. Exploring Telegram\'s security features and encryption methods. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about is telegram secure?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Exploring Telegram\'s security features and encryption methods. Related themes include Security.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For is telegram secure?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Is Telegram Secure? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/is-telegram-secure.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Is Telegram Secure? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0354-is-telegram-secure.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-java-collection-hierarchy',
    title: 'Java Collection Hierarchy',
    category: 'System Design',
    tags: ['"java"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Java Collection Hierarchy is a frequently tested idea in system design discussions. Explore the Java Collection Framework: interfaces, classes, and usage. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about java collection hierarchy, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the Java Collection Framework: interfaces, classes, and usage. Related themes include "Java".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For java collection hierarchy, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Java Collection Hierarchy — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/java-collection-hierarchy.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Java Collection Hierarchy — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0240-java-collection.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-key-concepts-to-understand-database-sharding',
    title: 'Key Concepts to Understand Database Sharding',
    category: 'System Design',
    tags: ['"database sharding"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Key Concepts to Understand Database Sharding is a frequently tested idea in system design discussions. Explore key concepts of database sharding with vertical/horizontal strategies. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about key concepts to understand database sharding, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore key concepts of database sharding with vertical/horizontal strategies. Related themes include "Database Sharding".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For key concepts to understand database sharding, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Key Concepts to Understand Database Sharding — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/key-concepts-to-understand-database-sharding.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Key Concepts to Understand Database Sharding — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0096-dbshards.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-key-terms-in-domain-driven-design',
    title: 'Key Terms in Domain-Driven Design',
    category: 'System Design',
    tags: ['"domain-driven design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Key Terms in Domain-Driven Design is a frequently tested idea in system design discussions. Understand key concepts in Domain-Driven Design for better software. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about key terms in domain-driven design, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand key concepts in Domain-Driven Design for better software. Related themes include "Domain-Driven Design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For key terms in domain-driven design, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Key Terms in Domain-Driven Design — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/key-terms-in-domain-driven-design.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Key Terms in Domain-Driven Design — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0163-ddd.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-key-use-cases-for-load-balancers',
    title: 'Key Use Cases for Load Balancers',
    category: 'System Design',
    tags: ['load balancing', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Key Use Cases for Load Balancers is a frequently tested idea in system design discussions. Explore key use cases for load balancers in modern architectures. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about key use cases for load balancers, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore key use cases for load balancers in modern architectures. Related themes include Load Balancing.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For key use cases for load balancers, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Key Use Cases for Load Balancers — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/key-use-cases-for-load-balancers.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Key Use Cases for Load Balancers — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0046-top-6-load-balancer-use-cases.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-learn-cache',
    title: 'Learn Cache',
    category: 'System Design',
    tags: ['"caching"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Learn Cache is a frequently tested idea in system design discussions. A visual guide to understanding caching systems and their key considerations. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about learn cache, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A visual guide to understanding caching systems and their key considerations. Related themes include "Caching".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For learn cache, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Learn Cache — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/learn-cache.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Learn Cache — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0004-learn-cache.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-linux-boot-process-explained',
    title: 'Linux Boot Process Explained',
    category: 'System Design',
    tags: ['"linux"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Linux Boot Process Explained is a frequently tested idea in system design discussions. Explore the Linux boot process, from BIOS/UEFI to user login. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about linux boot process explained, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the Linux boot process, from BIOS/UEFI to user login. Related themes include "Linux".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For linux boot process explained, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Linux Boot Process Explained — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/linux-boot-process-explained.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Linux Boot Process Explained — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0213-linux-boot-process-explained.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-live-streaming-explained',
    title: 'Live Streaming Explained',
    category: 'System Design',
    tags: ['"live streaming"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Live Streaming Explained is a frequently tested idea in system design discussions. Learn how live streaming works on platforms like YouTube and Twitch. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about live streaming explained, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how live streaming works on platforms like YouTube and Twitch. Related themes include "Live Streaming".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For live streaming explained, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Live Streaming Explained — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/live-streaming-explained.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Live Streaming Explained — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0260-live-streaming-updated.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-load-balancer-realistic-use-cases-you-may-not-know',
    title: 'Load Balancer Realistic Use Cases',
    category: 'System Design',
    tags: ['load balancing', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Load Balancer Realistic Use Cases is a frequently tested idea in system design discussions. Explore load balancer use cases for efficient network traffic management. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about load balancer realistic use cases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore load balancer use cases for efficient network traffic management. Related themes include Load Balancing.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For load balancer realistic use cases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Load Balancer Realistic Use Cases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/load-balancer-realistic-use-cases-you-may-not-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Load Balancer Realistic Use Cases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0232-http-status-code-shouldnt-exist.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-are-the-differences-between-a-load-balancer-and-an-api-gateway',
    title: 'Load Balancer vs. API Gateway',
    category: 'System Design',
    tags: ['api gateway', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Load Balancer vs. API Gateway is a frequently tested idea in system design discussions. Explore the key differences between load balancers and API gateways. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about load balancer vs. api gateway, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the key differences between load balancers and API gateways. Related themes include API Gateway.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For load balancer vs. api gateway, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Load Balancer vs. API Gateway — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-are-the-differences-between-a-load-balancer-and-an-api-gateway.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Load Balancer vs. API Gateway — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0252-lb-api-gateway.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-low-latency-stock-exchange',
    title: 'Low Latency Stock Exchange',
    category: 'System Design',
    tags: ['"low latency"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Low Latency Stock Exchange is a frequently tested idea in system design discussions. Explore the architecture of a low-latency stock exchange system. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about low latency stock exchange, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the architecture of a low-latency stock exchange system. Related themes include "Low Latency".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For low latency stock exchange, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Low Latency Stock Exchange — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/low-latency-stock-exchange.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Low Latency Stock Exchange — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0265-low-latency-stock-exchange.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-mcdonald-s-event-driven-architecture',
    title: 'McDonald’s Event-Driven Architecture',
    category: 'System Design',
    tags: ['event-driven architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'McDonald’s Event-Driven Architecture is a frequently tested idea in system design discussions. Explore McDonald’s event-driven architecture for scalability and efficiency. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about mcdonald’s event-driven architecture, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore McDonald’s event-driven architecture for scalability and efficiency. Related themes include Event-Driven Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For mcdonald’s event-driven architecture, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'McDonald’s Event-Driven Architecture — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/mcdonald\'s-event-driven-architecture.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'McDonald’s Event-Driven Architecture — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0266-mcdonald-s-event-driven-architecture.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-memcached-vs-redis',
    title: 'Memcached vs Redis',
    category: 'System Design',
    tags: ['"memcached"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Memcached vs Redis is a frequently tested idea in system design discussions. Explore the key differences between Memcached and Redis for caching. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about memcached vs redis, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the key differences between Memcached and Redis for caching. Related themes include "memcached".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For memcached vs redis, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Memcached vs Redis — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/memcached-vs-redis.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Memcached vs Redis — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0267-memcached-redis.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-money-movement',
    title: 'Money Movement',
    category: 'System Design',
    tags: ['"payments"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Money Movement is a frequently tested idea in system design discussions. Understanding the flow of money during online transactions. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about money movement, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understanding the flow of money during online transactions. Related themes include "Payments".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For money movement, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Money Movement — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/money-movement.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Money Movement — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0127-buy-something-money-movement.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-are-the-most-important-aws-services-to-learn',
    title: 'Most Important AWS Services to Learn',
    category: 'System Design',
    tags: ['aws', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Most Important AWS Services to Learn is a frequently tested idea in system design discussions. Explore essential AWS services for cloud computing and architecture. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about most important aws services to learn, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore essential AWS services for cloud computing and architecture. Related themes include AWS.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For most important aws services to learn, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Most Important AWS Services to Learn — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-are-the-most-important-aws-services-to-learn.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Most Important AWS Services to Learn — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0280-most-important-aws-services.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-must-know-system-design-building-blocks',
    title: 'Must Know System Design Building Blocks',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Must Know System Design Building Blocks is a frequently tested idea in system design discussions. Essential system design components for building scalable applications. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about must know system design building blocks, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Essential system design components for building scalable applications. Related themes include "system design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For must know system design building blocks, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Must Know System Design Building Blocks — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/must-know-system-design-building-blocks.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Must Know System Design Building Blocks — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0285-must-know-system-design-building-blocks.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-mvc-mvp-mvvm-viper-patterns',
    title: 'MVC, MVP, MVVM, VIPER Patterns',
    category: 'System Design',
    tags: ['"architectural patterns"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'MVC, MVP, MVVM, VIPER Patterns is a frequently tested idea in system design discussions. Comparing MVC, MVP, MVVM, and VIPER architectural patterns. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about mvc, mvp, mvvm, viper patterns, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Comparing MVC, MVP, MVVM, and VIPER architectural patterns. Related themes include "architectural patterns".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For mvc, mvp, mvvm, viper patterns, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'MVC, MVP, MVVM, VIPER Patterns — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/mvc-mvp-mvvm-viper-patterns.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'MVC, MVP, MVVM, VIPER Patterns — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0143-client-arch-patterns.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-netflix-tech-stack-cicd-pipeline',
    title: 'Netflix Tech Stack - CI/CD Pipeline',
    category: 'System Design',
    tags: ['ci/cd', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Netflix Tech Stack - CI/CD Pipeline is a frequently tested idea in system design discussions. Netflix\'s CI/CD pipeline: from planning to incident reporting. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about netflix tech stack - ci/cd pipeline, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Netflix\'s CI/CD pipeline: from planning to incident reporting. Related themes include CI/CD.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For netflix tech stack - ci/cd pipeline, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Netflix Tech Stack - CI/CD Pipeline — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/netflix-tech-stack-cicd-pipeline.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Netflix Tech Stack - CI/CD Pipeline — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0287-netflix-ci-cd.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-netflix-tech-stack-databases',
    title: 'Netflix Tech Stack - Databases',
    category: 'System Design',
    tags: ['databases', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Netflix Tech Stack - Databases is a frequently tested idea in system design discussions. Netflix uses a variety of databases to power streaming at scale. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about netflix tech stack - databases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Netflix uses a variety of databases to power streaming at scale. Related themes include Databases.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For netflix tech stack - databases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Netflix Tech Stack - Databases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/netflix-tech-stack-databases.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Netflix Tech Stack - Databases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0098-databases-used-in-netflix.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-netflixs-overall-architecture',
    title: 'Netflix\'s Overall Architecture',
    category: 'System Design',
    tags: ['architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Netflix\'s Overall Architecture is a frequently tested idea in system design discussions. Explore Netflix\'s architecture: from frontend to backend services. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about netflix\'s overall architecture, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore Netflix\'s architecture: from frontend to backend services. Related themes include Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For netflix\'s overall architecture, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Netflix\'s Overall Architecture — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/netflixs-overall-architecture.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Netflix\'s Overall Architecture — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0288-netflix-overal-arch.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-netflixs-tech-stack',
    title: 'Netflix\'s Tech Stack',
    category: 'System Design',
    tags: ['architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Netflix\'s Tech Stack is a frequently tested idea in system design discussions. Explore the technologies behind Netflix\'s streaming infrastructure. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about netflix\'s tech stack, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the technologies behind Netflix\'s streaming infrastructure. Related themes include Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For netflix\'s tech stack, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Netflix\'s Tech Stack — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/netflixs-tech-stack.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Netflix\'s Tech Stack — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0286-netflix-tech-stack.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-orchestration-vs-choreography-microservices',
    title: 'Orchestration vs. Choreography in Microservices',
    category: 'System Design',
    tags: ['microservices', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Orchestration vs. Choreography in Microservices is a frequently tested idea in system design discussions. Explore orchestration vs. choreography for microservice collaboration. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about orchestration vs. choreography in microservices, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore orchestration vs. choreography for microservice collaboration. Related themes include Microservices.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For orchestration vs. choreography in microservices, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Orchestration vs. Choreography in Microservices — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/orchestration-vs-choreography-microservices.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Orchestration vs. Choreography in Microservices — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0113-orchestration-vs-choreography-microservices.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-payment-system',
    title: 'Payment System',
    category: 'System Design',
    tags: ['"payment processing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Payment System is a frequently tested idea in system design discussions. Explore the architecture and flow of a typical payment system. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about payment system, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the architecture and flow of a typical payment system. Related themes include "Payment Processing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For payment system, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Payment System — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/payment-system.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Payment System — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0299-payment-system.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-pessimistic-vs-optimistic-locking',
    title: 'Pessimistic vs Optimistic Locking',
    category: 'System Design',
    tags: ['"concurrency control"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Pessimistic vs Optimistic Locking is a frequently tested idea in system design discussions. Explore pessimistic and optimistic locking strategies for data consistency. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about pessimistic vs optimistic locking, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore pessimistic and optimistic locking strategies for data consistency. Related themes include "Concurrency Control".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For pessimistic vs optimistic locking, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Pessimistic vs Optimistic Locking — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/pessimistic-vs-optimistic-locking.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Pessimistic vs Optimistic Locking — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0301-pessimistic-vs-optimistic-locking.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-polling-vs-webhooks',
    title: 'Polling vs Webhooks',
    category: 'System Design',
    tags: ['apis', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Polling vs Webhooks is a frequently tested idea in system design discussions. Polling vs webhooks: a detailed comparison of two data retrieval methods. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about polling vs webhooks, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Polling vs webhooks: a detailed comparison of two data retrieval methods. Related themes include APIs.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For polling vs webhooks, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Polling vs Webhooks — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/polling-vs-webhooks.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Polling vs Webhooks — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0057-pooling-vs-webhook.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-proximity-service',
    title: 'Proximity Service',
    category: 'System Design',
    tags: ['"location services"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Proximity Service is a frequently tested idea in system design discussions. Explore the design of proximity services for finding nearby locations. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about proximity service, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the design of proximity services for finding nearby locations. Related themes include "Location Services".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For proximity service, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Proximity Service — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/proximity-service.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Proximity Service — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0306-proximity-service-design.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-proxy-vs-reverse-proxy',
    title: 'Proxy vs Reverse Proxy',
    category: 'System Design',
    tags: ['networking', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Proxy vs Reverse Proxy is a frequently tested idea in system design discussions. Understanding the differences between forward and reverse proxies. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about proxy vs reverse proxy, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understanding the differences between forward and reverse proxies. Related themes include Networking.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For proxy vs reverse proxy, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Proxy vs Reverse Proxy — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/proxy-vs-reverse-proxy.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Proxy vs Reverse Proxy — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0196-forward-proxy-vs-reverse-proxy.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-quadtree',
    title: 'Quadtree',
    category: 'System Design',
    tags: ['"data structures"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Quadtree is a frequently tested idea in system design discussions. Explore the quadtree data structure for spatial data partitioning. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about quadtree, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the quadtree data structure for spatial data partitioning. Related themes include "Data Structures".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For quadtree, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Quadtree — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/quadtree.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Quadtree — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0311-quadtree.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-read-replica-pattern',
    title: 'Read Replica Pattern',
    category: 'System Design',
    tags: ['"database replication"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Read Replica Pattern is a frequently tested idea in system design discussions. Explore the read replica pattern for database design and optimization. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about read replica pattern, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the read replica pattern for database design and optimization. Related themes include "Database Replication".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For read replica pattern, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Read Replica Pattern — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/read-replica-pattern.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Read Replica Pattern — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0312-read-replica-pattern.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-my-recommended-materials-for-cracking-your-next-technical-interview',
    title: 'Recommended Materials for Technical Interviews',
    category: 'System Design',
    tags: ['"interview preparation"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Recommended Materials for Technical Interviews is a frequently tested idea in system design discussions. Ace your technical interviews with these recommended resources. Classic interview prompts test whether you can trace a user action through DNS, TCP, TLS, servers, and databases without skipping steps. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about recommended materials for technical interviews, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Ace your technical interviews with these recommended resources. Related themes include "interview preparation".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For recommended materials for technical interviews, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Recommended Materials for Technical Interviews — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/my-recommended-materials-for-cracking-your-next-technical-interview.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Recommended Materials for Technical Interviews — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0353-my-recommended-materials-for-cracking-your-next-technical-interview.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-reconciliation-in-payment',
    title: 'Reconciliation in Payment',
    category: 'System Design',
    tags: ['"payment systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Reconciliation in Payment is a frequently tested idea in system design discussions. Explore payment reconciliation: challenges, solutions, and its importance. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about reconciliation in payment, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore payment reconciliation: challenges, solutions, and its importance. Related themes include "Payment Systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For reconciliation in payment, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Reconciliation in Payment — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/reconciliation-in-payment.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Reconciliation in Payment — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0298-payment-reconciliation.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-reddit-s-core-architecture',
    title: 'Reddit\'s Core Architecture',
    category: 'System Design',
    tags: ['architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Reddit\'s Core Architecture is a frequently tested idea in system design discussions. Overview of Reddit\'s architecture for serving millions of users. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about reddit\'s core architecture, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Overview of Reddit\'s architecture for serving millions of users. Related themes include Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For reddit\'s core architecture, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Reddit\'s Core Architecture — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/reddit\'s-core-architecture.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Reddit\'s Core Architecture — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0356-the-core-reddit-architecture.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-resiliency-patterns',
    title: 'Resiliency Patterns',
    category: 'System Design',
    tags: ['"resilience"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Resiliency Patterns is a frequently tested idea in system design discussions. Explore cloud design patterns for building resilient systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about resiliency patterns, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore cloud design patterns for building resilient systems. Related themes include "Resilience".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For resiliency patterns, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Resiliency Patterns — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/resiliency-patterns.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Resiliency Patterns — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0316-reliciency-patterns.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-rest-api-cheatsheet',
    title: 'REST API Cheatsheet',
    category: 'System Design',
    tags: ['api', 'system design', 'bytebytego'],
    layers: {
      overview:
        'REST API Cheatsheet is a frequently tested idea in system design discussions. A concise guide to REST API principles, components, and best practices. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about rest api cheatsheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A concise guide to REST API principles, components, and best practices. Related themes include API.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For rest api cheatsheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'REST API Cheatsheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/rest-api-cheatsheet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'REST API Cheatsheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0040-rest-api-cheatsheet.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-rest-api-vs-graphql',
    title: 'REST API vs. GraphQL',
    category: 'System Design',
    tags: ['api', 'system design', 'bytebytego'],
    layers: {
      overview:
        'REST API vs. GraphQL is a frequently tested idea in system design discussions. Explore the differences between REST API and GraphQL for API design. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about rest api vs. graphql, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the differences between REST API and GraphQL for API design. Related themes include API.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For rest api vs. graphql, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'REST API vs. GraphQL — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/rest-api-vs-graphql.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'REST API vs. GraphQL — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0036-rest-vs-graphql.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-retry-on-failures',
    title: 'Retry Strategies for System Failures',
    category: 'System Design',
    tags: ['"distributed systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Retry Strategies for System Failures is a frequently tested idea in system design discussions. Explore retry strategies for handling transient errors in distributed systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about retry strategies for system failures, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore retry strategies for handling transient errors in distributed systems. Related themes include "distributed systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For retry strategies for system failures, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Retry Strategies for System Failures — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-retry-on-failures.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Retry Strategies for System Failures — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0229-how-do-we-retry-on-failures.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-reverse-proxy-vs-api-gateway-vs-load-balancer',
    title: 'Reverse Proxy vs. API Gateway vs. Load Balancer',
    category: 'System Design',
    tags: ['api gateway', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Reverse Proxy vs. API Gateway vs. Load Balancer is a frequently tested idea in system design discussions. Understand the differences between reverse proxy, API gateway, and load balancer. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about reverse proxy vs. api gateway vs. load balancer, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand the differences between reverse proxy, API gateway, and load balancer. Related themes include API Gateway.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For reverse proxy vs. api gateway vs. load balancer, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Reverse Proxy vs. API Gateway vs. Load Balancer — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/reverse-proxy-vs-api-gateway-vs-load-balancer.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Reverse Proxy vs. API Gateway vs. Load Balancer — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0320-reverse-gateway-lb.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-is-it-possible-to-run-c-c-or-rust-on-a-web-browser',
    title: 'Running C, C++, or Rust in a Web Browser',
    category: 'System Design',
    tags: ['"webassembly"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Running C, C++, or Rust in a Web Browser is a frequently tested idea in system design discussions. Explore running C, C++, and Rust code in web browsers using WASM. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about running c, c++, or rust in a web browser, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore running C, C++, and Rust code in web browsers using WASM. Related themes include "WebAssembly".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For running c, c++, or rust in a web browser, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Running C, C++, or Rust in a Web Browser — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/is-it-possible-to-run-c-c++-or-rust-on-a-web-browser.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Running C, C++, or Rust in a Web Browser — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0406-how-wasm-work.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-to-scale-a-website-to-support-millions-of-users',
    title: 'Scaling Websites for Millions of Users',
    category: 'System Design',
    tags: ['scalability', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Scaling Websites for Millions of Users is a frequently tested idea in system design discussions. Learn how to scale your website architecture to support millions of users. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about scaling websites for millions of users, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how to scale your website architecture to support millions of users. Related themes include scalability.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For scaling websites for millions of users, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Scaling Websites for Millions of Users — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-to-scale-a-website-to-support-millions-of-users.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Scaling Websites for Millions of Users — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0322-scale-to-million.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-shortlong-polling-sse-websocket',
    title: 'Short/long polling, SSE, WebSocket',
    category: 'System Design',
    tags: ['websockets', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Short/long polling, SSE, WebSocket is a frequently tested idea in system design discussions. Explore real-time web updates: polling, SSE, and WebSockets. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about short/long polling, sse, websocket, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore real-time web updates: polling, SSE, and WebSockets. Related themes include WebSockets.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For short/long polling, sse, websocket, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Short/long polling, SSE, WebSocket — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/shortlong-polling-sse-websocket.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Short/long polling, SSE, WebSocket — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0337-short-long-polling-sse-websocket.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-smooth-data-migration-with-avro',
    title: 'Smooth Data Migration with Avro',
    category: 'System Design',
    tags: ['"data migration"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Smooth Data Migration with Avro is a frequently tested idea in system design discussions. Learn how Apache Avro facilitates smooth data migration with schema evolution. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about smooth data migration with avro, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how Apache Avro facilitates smooth data migration with schema evolution. Related themes include "Data Migration".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For smooth data migration with avro, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Smooth Data Migration with Avro — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/smooth-data-migration-with-avro.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Smooth Data Migration with Avro — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0080-avro.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-soap-vs-rest-vs-graphql-vs-rpc',
    title: 'SOAP vs REST vs GraphQL vs RPC',
    category: 'System Design',
    tags: ['api', 'system design', 'bytebytego'],
    layers: {
      overview:
        'SOAP vs REST vs GraphQL vs RPC is a frequently tested idea in system design discussions. A comparison of API styles: SOAP, REST, GraphQL, and RPC. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about soap vs rest vs graphql vs rpc, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A comparison of API styles: SOAP, REST, GraphQL, and RPC. Related themes include API.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For soap vs rest vs graphql vs rpc, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'SOAP vs REST vs GraphQL vs RPC — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/soap-vs-rest-vs-graphql-vs-rpc.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'SOAP vs REST vs GraphQL vs RPC — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0126-api-style-compare.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-is-a-sql-statement-executed-in-the-database',
    title: 'SQL Statement Execution in Database',
    category: 'System Design',
    tags: ['sql', 'system design', 'bytebytego'],
    layers: {
      overview:
        'SQL Statement Execution in Database is a frequently tested idea in system design discussions. Explore the steps of SQL statement execution within a database system. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about sql statement execution in database, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the steps of SQL statement execution within a database system. Related themes include SQL.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For sql statement execution in database, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'SQL Statement Execution in Database — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-is-a-sql-statement-executed-in-the-database.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'SQL Statement Execution in Database — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0340-sql-execution-order-in-db.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-storage-systems-overview',
    title: 'Storage Systems Overview',
    category: 'System Design',
    tags: ['"storage systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Storage Systems Overview is a frequently tested idea in system design discussions. A detailed overview of block, file, and object storage systems. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about storage systems overview, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A detailed overview of block, file, and object storage systems. Related themes include "Storage Systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For storage systems overview, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Storage Systems Overview — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/storage-systems-overview.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Storage Systems Overview — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0346-storage-system.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-swift-payment-messaging-system',
    title: 'SWIFT Payment Messaging System',
    category: 'System Design',
    tags: ['"payments"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'SWIFT Payment Messaging System is a frequently tested idea in system design discussions. Explore the SWIFT system, its role in secure, cross-border payments. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about swift payment messaging system, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the SWIFT system, its role in secure, cross-border payments. Related themes include "Payments".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For swift payment messaging system, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'SWIFT Payment Messaging System — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/swift-payment-messaging-system.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'SWIFT Payment Messaging System — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0348-swift-payment-messaging-system.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-system-design-blueprint-the-ultimate-guide',
    title: 'System Design Blueprint: The Ultimate Guide',
    category: 'System Design',
    tags: ['"system-design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'System Design Blueprint: The Ultimate Guide is a frequently tested idea in system design discussions. A system design blueprint to tackle various system design problems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about system design blueprint: the ultimate guide, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A system design blueprint to tackle various system design problems. Related themes include "system-design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For system design blueprint: the ultimate guide, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'System Design Blueprint: The Ultimate Guide — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/system-design-blueprint-the-ultimate-guide.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'System Design Blueprint: The Ultimate Guide — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0324-system-design-blueprint.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-system-design-cheat-sheet',
    title: 'System Design Cheat Sheet',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'System Design Cheat Sheet is a frequently tested idea in system design discussions. A system design cheat sheet with common solutions for system architects. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about system design cheat sheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A system design cheat sheet with common solutions for system architects. Related themes include "System Design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For system design cheat sheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'System Design Cheat Sheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/system-design-cheat-sheet.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'System Design Cheat Sheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0351-system-design-cheat-sheet.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-12-factor-app',
    title: 'The 12-Factor App',
    category: 'System Design',
    tags: ['"application architecture"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The 12-Factor App is a frequently tested idea in system design discussions. Best practices for building modern, scalable, and reliable applications. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the 12-factor app, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Best practices for building modern, scalable, and reliable applications. Related themes include "Application Architecture".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the 12-factor app, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The 12-Factor App — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-12-factor-app.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The 12-Factor App — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0028-12-factor-app.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-9-algorithms-that-dominate-our-world',
    title: 'The 9 Algorithms That Dominate Our World',
    category: 'System Design',
    tags: ['"algorithms"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The 9 Algorithms That Dominate Our World is a frequently tested idea in system design discussions. Explore the 9 algorithms that power our daily digital experiences. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the 9 algorithms that dominate our world, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the 9 algorithms that power our daily digital experiences. Related themes include "Algorithms".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the 9 algorithms that dominate our world, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The 9 Algorithms That Dominate Our World — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-9-algorithms-that-dominate-our-world.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The 9 Algorithms That Dominate Our World — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0018-9-algorithms-that-dominate-our-world.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-evolving-landscape-of-api-protocols-in-2023',
    title: 'The Evolving Landscape of API Protocols in 2023',
    category: 'System Design',
    tags: ['api', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The Evolving Landscape of API Protocols in 2023 is a frequently tested idea in system design discussions. Explore the evolving landscape of API protocols in 2023. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the evolving landscape of api protocols in 2023, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the evolving landscape of API protocols in 2023. Related themes include API.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the evolving landscape of api protocols in 2023, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The Evolving Landscape of API Protocols in 2023 — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-evolving-landscape-of-api-protocols-in-2023.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The Evolving Landscape of API Protocols in 2023 — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0077-api-protocols.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-who-are-the-fantastic-four-of-system-design',
    title: 'The Fantastic Four of System Design',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The Fantastic Four of System Design is a frequently tested idea in system design discussions. Explore the core principles of system design: scalability, availability... Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the fantastic four of system design, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the core principles of system design: scalability, availability... Related themes include "system design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the fantastic four of system design, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The Fantastic Four of System Design — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/who-are-the-fantastic-four-of-system-design.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The Fantastic Four of System Design — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0357-who-are-the-fantastic-four-of-system-design.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-fundamental-pillars-of-object-oriented-programming',
    title: 'The Fundamental Pillars of Object-Oriented Programming',
    category: 'System Design',
    tags: ['oop', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The Fundamental Pillars of Object-Oriented Programming is a frequently tested idea in system design discussions. Explore the core principles of object-oriented programming (OOP). Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the fundamental pillars of object-oriented programming, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the core principles of object-oriented programming (OOP). Related themes include OOP.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the fundamental pillars of object-oriented programming, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The Fundamental Pillars of Object-Oriented Programming — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-fundamental-pillars-of-object-oriented-programming.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The Fundamental Pillars of Object-Oriented Programming — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0197-4-fundamental-pillars-of-object-oriented-programming.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-one-line-change-that-reduced-clone-times-by-a-whopping-99-says-pinterest',
    title: 'The one-line change that reduced clone times by 99% at Pinterest',
    category: 'System Design',
    tags: ['devops', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The one-line change that reduced clone times by 99% at Pinterest is a frequently tested idea in system design discussions. A one-line change reduced clone times by 99% at Pinterest. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the one-line change that reduced clone times by 99% at pinterest, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A one-line change reduced clone times by 99% at Pinterest. Related themes include DevOps.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the one-line change that reduced clone times by 99% at pinterest, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The one-line change that reduced clone times by 99% at Pinterest — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-one-line-change-that-reduced-clone-times-by-a-whopping-99-says-pinterest.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The one-line change that reduced clone times by 99% at Pinterest — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0302-pinterest-one-line-change.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-payments-ecosystem',
    title: 'The Payments Ecosystem',
    category: 'System Design',
    tags: ['fintech', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The Payments Ecosystem is a frequently tested idea in system design discussions. Explore the key players and processes in the payments ecosystem. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the payments ecosystem, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the key players and processes in the payments ecosystem. Related themes include Fintech.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the payments ecosystem, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The Payments Ecosystem — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-payments-ecosystem.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The Payments Ecosystem — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0360-the-payments-ecosystem.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-ultimate-api-learning-roadmap',
    title: 'The Ultimate API Learning Roadmap',
    category: 'System Design',
    tags: ['api', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The Ultimate API Learning Roadmap is a frequently tested idea in system design discussions. Your guide to mastering APIs: from basics to advanced techniques. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the ultimate api learning roadmap, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Your guide to mastering APIs: from basics to advanced techniques. Related themes include API.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the ultimate api learning roadmap, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The Ultimate API Learning Roadmap — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-ultimate-api-learning-roadmap.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The Ultimate API Learning Roadmap — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0361-the-ultimate-api-learning-roadmap.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-ultimate-kafka-101-you-cannot-miss',
    title: 'The Ultimate Kafka 101 You Cannot Miss',
    category: 'System Design',
    tags: ['"kafka"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The Ultimate Kafka 101 You Cannot Miss is a frequently tested idea in system design discussions. Learn the fundamentals of Kafka in 8 simple steps. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the ultimate kafka 101 you cannot miss, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn the fundamentals of Kafka in 8 simple steps. Related themes include "Kafka".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the ultimate kafka 101 you cannot miss, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The Ultimate Kafka 101 You Cannot Miss — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-ultimate-kafka-101-you-cannot-miss.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The Ultimate Kafka 101 You Cannot Miss — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0246-kafka-101-8-steps-to-learn-the-fundamentals-of-kafka.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-ultimate-redis-101',
    title: 'The Ultimate Redis 101',
    category: 'System Design',
    tags: ['"redis"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The Ultimate Redis 101 is a frequently tested idea in system design discussions. Learn the fundamentals of Redis with these simple steps. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the ultimate redis 101, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn the fundamentals of Redis with these simple steps. Related themes include "Redis".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the ultimate redis 101, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The Ultimate Redis 101 — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-ultimate-redis-101.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The Ultimate Redis 101 — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0009-steps-to-learn-the-fundamentals-of-redis-101.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-the-ultimate-software-architect-knowledge-map',
    title: 'The Ultimate Software Architect Knowledge Map',
    category: 'System Design',
    tags: ['software architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'The Ultimate Software Architect Knowledge Map is a frequently tested idea in system design discussions. A guide to the essential knowledge for software architects. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about the ultimate software architect knowledge map, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A guide to the essential knowledge for software architects. Related themes include Software Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For the ultimate software architect knowledge map, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'The Ultimate Software Architect Knowledge Map — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/the-ultimate-software-architect-knowledge-map.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'The Ultimate Software Architect Knowledge Map — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0118-the-ultimate-software-architect-knowledge-map.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-things-to-consider-when-using-cache',
    title: 'Things to Consider When Using Cache',
    category: 'System Design',
    tags: ['"caching"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Things to Consider When Using Cache is a frequently tested idea in system design discussions. Top 5 things to consider when using cache to build fast online systems. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about things to consider when using cache, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Top 5 things to consider when using cache to build fast online systems. Related themes include "Caching".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For things to consider when using cache, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Things to Consider When Using Cache — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/things-to-consider-when-using-cache.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Things to Consider When Using Cache — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0362-things-to-consider-when-using-cache.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-time-series-db-tsdb-in-20-lines',
    title: 'Time Series DB (TSDB) in 20 Lines',
    category: 'System Design',
    tags: ['"database"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Time Series DB (TSDB) in 20 Lines is a frequently tested idea in system design discussions. Learn about Time Series Databases (TSDB) and their applications. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about time series db (tsdb) in 20 lines, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about Time Series Databases (TSDB) and their applications. Related themes include "Database".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For time series db (tsdb) in 20 lines, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Time Series DB (TSDB) in 20 Lines — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/time-series-db-tsdb-in-20-lines.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Time Series DB (TSDB) in 20 Lines — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0364-time-series-db-tsdb-in-20-lines.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-10-most-popular-open-source-databases',
    title: 'Top 10 Most Popular Open-Source Databases',
    category: 'System Design',
    tags: ['"databases"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 10 Most Popular Open-Source Databases is a frequently tested idea in system design discussions. Explore the top 10 open-source databases and their impact. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 10 most popular open-source databases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 10 open-source databases and their impact. Related themes include "Databases".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 10 most popular open-source databases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 10 Most Popular Open-Source Databases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-10-most-popular-open-source-databases.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 10 Most Popular Open-Source Databases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0282-top-10-most-popular-open-source-databases.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-12-tips-for-api-security',
    title: 'Top 12 Tips for API Security',
    category: 'System Design',
    tags: ['api security', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 12 Tips for API Security is a frequently tested idea in system design discussions. Enhance API security with these top 12 essential tips. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 12 tips for api security, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Enhance API security with these top 12 essential tips. Related themes include API Security.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 12 tips for api security, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 12 Tips for API Security — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-12-tips-for-api-security.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 12 Tips for API Security — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0027-12-tips-for-api-security.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-3-api-gateway-use-cases',
    title: 'Top 3 API Gateway Use Cases',
    category: 'System Design',
    tags: ['api gateway', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 3 API Gateway Use Cases is a frequently tested idea in system design discussions. Explore the top 3 use cases for API gateways in modern architectures. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 3 api gateway use cases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 3 use cases for API gateways in modern architectures. Related themes include API Gateway.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 3 api gateway use cases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 3 API Gateway Use Cases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-3-api-gateway-use-cases.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 3 API Gateway Use Cases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0073-top-3-api-gateway-use-cases.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-4-data-sharding-algorithms-explained',
    title: 'Top 4 Data Sharding Algorithms Explained',
    category: 'System Design',
    tags: ['"data sharding"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 4 Data Sharding Algorithms Explained is a frequently tested idea in system design discussions. Explore the top data sharding algorithms for efficient data management. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 4 data sharding algorithms explained, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top data sharding algorithms for efficient data management. Related themes include "Data Sharding".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 4 data sharding algorithms explained, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 4 Data Sharding Algorithms Explained — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-4-data-sharding-algorithms-explained.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 4 Data Sharding Algorithms Explained — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0373-top-4-data-sharding-algorithms-explained.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-5-common-ways-to-improve-api-performance',
    title: 'Top 5 Common Ways to Improve API Performance',
    category: 'System Design',
    tags: ['api performance', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 5 Common Ways to Improve API Performance is a frequently tested idea in system design discussions. Explore 5 common ways to boost your API\'s performance effectively. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 5 common ways to improve api performance, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 5 common ways to boost your API\'s performance effectively. Related themes include api performance.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 5 common ways to improve api performance, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 5 Common Ways to Improve API Performance — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-5-common-ways-to-improve-api-performance.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 5 Common Ways to Improve API Performance — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0001-how-to-improve-api-performance.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-5-kafka-use-cases',
    title: 'Top 5 Kafka Use Cases',
    category: 'System Design',
    tags: ['"kafka"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 5 Kafka Use Cases is a frequently tested idea in system design discussions. Explore the top 5 Kafka use cases for data streaming and processing. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 5 kafka use cases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 5 Kafka use cases for data streaming and processing. Related themes include "Kafka".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 5 kafka use cases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 5 Kafka Use Cases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-5-kafka-use-cases.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 5 Kafka Use Cases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0368-top-5-kafka-use-cases.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-5-software-architectural-patterns',
    title: 'Top 5 Software Architectural Patterns',
    category: 'System Design',
    tags: ['"software architecture"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 5 Software Architectural Patterns is a frequently tested idea in system design discussions. Explore the top 5 software architectural patterns for system design. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 5 software architectural patterns, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 5 software architectural patterns for system design. Related themes include "Software Architecture".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 5 software architectural patterns, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 5 Software Architectural Patterns — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-5-software-architectural-patterns.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 5 Software Architectural Patterns — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0339-software-architecture-styles.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-5-strategies-to-reduce-latency',
    title: 'Top 5 Strategies to Reduce Latency',
    category: 'System Design',
    tags: ['"latency"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 5 Strategies to Reduce Latency is a frequently tested idea in system design discussions. Explore top strategies to minimize latency in high-scale systems. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 5 strategies to reduce latency, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore top strategies to minimize latency in high-scale systems. Related themes include "Latency".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 5 strategies to reduce latency, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 5 Strategies to Reduce Latency — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-5-strategies-to-reduce-latency.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 5 Strategies to Reduce Latency — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0375-top-5-strategies-to-reduce-latency.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-5-trade-offs-in-system-designs',
    title: 'Top 5 Trade-offs in System Designs',
    category: 'System Design',
    tags: ['"system design"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 5 Trade-offs in System Designs is a frequently tested idea in system design discussions. Explore the top 5 trade-offs in system design for optimal solutions. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 5 trade-offs in system designs, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 5 trade-offs in system design for optimal solutions. Related themes include "system design".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 5 trade-offs in system designs, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 5 Trade-offs in System Designs — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-5-trade-offs-in-system-designs.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 5 Trade-offs in System Designs — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0376-top-5-trade-offs-in-system-designs.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-6-cases-to-apply-idempotency',
    title: 'Top 6 Cases to Apply Idempotency',
    category: 'System Design',
    tags: ['"idempotency"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 6 Cases to Apply Idempotency is a frequently tested idea in system design discussions. Explore 6 key use cases where idempotency is crucial for reliable systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 6 cases to apply idempotency, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 6 key use cases where idempotency is crucial for reliable systems. Related themes include "Idempotency".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 6 cases to apply idempotency, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 6 Cases to Apply Idempotency — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-6-cases-to-apply-idempotency.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 6 Cases to Apply Idempotency — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0377-top-6-cases-of-leveraging-idempotency.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-6-cloud-messaging-patterns',
    title: 'Top 6 Cloud Messaging Patterns',
    category: 'System Design',
    tags: ['"cloud messaging"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 6 Cloud Messaging Patterns is a frequently tested idea in system design discussions. Explore 6 key cloud messaging patterns for distributed systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 6 cloud messaging patterns, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 6 key cloud messaging patterns for distributed systems. Related themes include "Cloud Messaging".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 6 cloud messaging patterns, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 6 Cloud Messaging Patterns — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-6-cloud-messaging-patterns.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 6 Cloud Messaging Patterns — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0378-top-6-cloud-messaging-patterns.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-how-do-we-manage-data',
    title: 'Top 6 Data Management Patterns',
    category: 'System Design',
    tags: ['"data management"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 6 Data Management Patterns is a frequently tested idea in system design discussions. Explore 6 key data management patterns for efficient data handling. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 6 data management patterns, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 6 key data management patterns for efficient data handling. Related themes include "data management".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 6 data management patterns, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 6 Data Management Patterns — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/how-do-we-manage-data.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 6 Data Management Patterns — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0379-top-6-data-management-patterns.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-6-database-models',
    title: 'Top 6 Database Models',
    category: 'System Design',
    tags: ['"database models"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 6 Database Models is a frequently tested idea in system design discussions. Explore the top 6 database models and their unique characteristics. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 6 database models, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 6 database models and their unique characteristics. Related themes include "Database Models".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 6 database models, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 6 Database Models — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-6-database-models.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 6 Database Models — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0369-top-6-database-models.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-6-elasticsearch-use-cases',
    title: 'Top 6 Elasticsearch Use Cases',
    category: 'System Design',
    tags: ['search', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 6 Elasticsearch Use Cases is a frequently tested idea in system design discussions. Explore the top 6 use cases of Elasticsearch in various applications. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 6 elasticsearch use cases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 6 use cases of Elasticsearch in various applications. Related themes include Search.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 6 elasticsearch use cases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 6 Elasticsearch Use Cases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-6-elasticsearch-use-cases.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 6 Elasticsearch Use Cases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0380-top-6-elasticsearch-use-cases.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-6-load-balancing-algorithms',
    title: 'Top 6 Load Balancing Algorithms',
    category: 'System Design',
    tags: ['"load balancing"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 6 Load Balancing Algorithms is a frequently tested idea in system design discussions. Explore the top 6 load balancing algorithms in detail. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 6 load balancing algorithms, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 6 load balancing algorithms in detail. Related themes include "Load Balancing".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 6 load balancing algorithms, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 6 Load Balancing Algorithms — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-6-load-balancing-algorithms.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 6 Load Balancing Algorithms — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0251-lb-algorithms.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-6-most-commonly-used-server-types',
    title: 'Top 6 Most Commonly Used Server Types',
    category: 'System Design',
    tags: ['"servers"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 6 Most Commonly Used Server Types is a frequently tested idea in system design discussions. Explore the top 6 most commonly used server types in modern infrastructure. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 6 most commonly used server types, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 6 most commonly used server types in modern infrastructure. Related themes include "servers".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 6 most commonly used server types, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 6 Most Commonly Used Server Types — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-6-most-commonly-used-server-types.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 6 Most Commonly Used Server Types — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0327-server-types.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-6-multithreading-design-patterns-you-must-know',
    title: 'Top 6 Multithreading Design Patterns You Must Know',
    category: 'System Design',
    tags: ['concurrency', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 6 Multithreading Design Patterns You Must Know is a frequently tested idea in system design discussions. Explore essential multithreading design patterns for concurrent programming. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 6 multithreading design patterns you must know, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore essential multithreading design patterns for concurrent programming. Related themes include Concurrency.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 6 multithreading design patterns you must know, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 6 Multithreading Design Patterns You Must Know — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-6-multithreading-design-patterns-you-must-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 6 Multithreading Design Patterns You Must Know — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0381-top-6-multithreading-design-patterns-you-must-know.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-7-most-used-distributed-system-patterns',
    title: 'Top 7 Most-Used Distributed System Patterns',
    category: 'System Design',
    tags: ['"distributed systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 7 Most-Used Distributed System Patterns is a frequently tested idea in system design discussions. Explore the top 7 most-used patterns in distributed system design. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 7 most-used distributed system patterns, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 7 most-used patterns in distributed system design. Related themes include "distributed systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 7 most-used distributed system patterns, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 7 Most-Used Distributed System Patterns — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-7-most-used-distributed-system-patterns.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 7 Most-Used Distributed System Patterns — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0119-top-7-most-used-distributed-system-patterns.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-8-c-use-cases',
    title: 'Top 8 C++ Use Cases',
    category: 'System Design',
    tags: ['"c++"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 8 C++ Use Cases is a frequently tested idea in system design discussions. Explore the top use cases for C++ in various industries. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 8 c++ use cases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top use cases for C++ in various industries. Related themes include "C++".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 8 c++ use cases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 8 C++ Use Cases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-8-c++-use-cases.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 8 C++ Use Cases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0384-top-8-c-use-cases.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-8-cache-eviction-strategies',
    title: 'Top 8 Cache Eviction Strategies',
    category: 'System Design',
    tags: ['"caching"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 8 Cache Eviction Strategies is a frequently tested idea in system design discussions. Explore 8 key cache eviction strategies to optimize performance. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 8 cache eviction strategies, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 8 key cache eviction strategies to optimize performance. Related themes include "Caching".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 8 cache eviction strategies, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 8 Cache Eviction Strategies — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-8-cache-eviction-strategies.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 8 Cache Eviction Strategies — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0059-top-8-cache-eviction-strategies.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-8-programming-paradigms',
    title: 'Top 8 Programming Paradigms',
    category: 'System Design',
    tags: ['"programming paradigms"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 8 Programming Paradigms is a frequently tested idea in system design discussions. Explore the top 8 programming paradigms shaping modern software development. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 8 programming paradigms, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 8 programming paradigms shaping modern software development. Related themes include "Programming Paradigms".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 8 programming paradigms, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 8 Programming Paradigms — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-8-programming-paradigms.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 8 Programming Paradigms — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0120-top-8-programming-paradigms-2.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-8-standards-every-developer-should-know',
    title: 'Top 8 Standards Every Developer Should Know',
    category: 'System Design',
    tags: ['"software standards"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 8 Standards Every Developer Should Know is a frequently tested idea in system design discussions. Explore the top 8 essential standards every developer should know. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 8 standards every developer should know, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 8 essential standards every developer should know. Related themes include "Software Standards".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 8 standards every developer should know, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 8 Standards Every Developer Should Know — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-8-standards-every-developer-should-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 8 Standards Every Developer Should Know — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0015-8-standards-developers-should-know.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-9-architectural-patterns-for-data-and-communication-flow',
    title: 'Top 9 Architectural Patterns for Data and Communication Flow',
    category: 'System Design',
    tags: ['"architecture"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 9 Architectural Patterns for Data and Communication Flow is a frequently tested idea in system design discussions. Explore 9 key architectural patterns for efficient data and communication. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 9 architectural patterns for data and communication flow, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore 9 key architectural patterns for efficient data and communication. Related themes include "Architecture".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 9 architectural patterns for data and communication flow, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 9 Architectural Patterns for Data and Communication Flow — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-9-architectural-patterns-for-data-and-communication-flow.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 9 Architectural Patterns for Data and Communication Flow — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0387-top-9-system-integrations.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-9-engineering-blog-favorites',
    title: 'Top 9 Engineering Blogs',
    category: 'System Design',
    tags: ['engineering blogs', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 9 Engineering Blogs is a frequently tested idea in system design discussions. My favorite engineering blogs to stay up-to-date with the industry. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 9 engineering blogs, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. My favorite engineering blogs to stay up-to-date with the industry. Related themes include Engineering Blogs.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 9 engineering blogs, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 9 Engineering Blogs — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-9-engineering-blog-favorites.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 9 Engineering Blogs — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0190-9-of-my-favorite-engg-blogs.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-9-http-request-methods',
    title: 'Top 9 HTTP Request Methods',
    category: 'System Design',
    tags: ['http', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 9 HTTP Request Methods is a frequently tested idea in system design discussions. Explore the top 9 HTTP request methods with clear explanations. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 9 http request methods, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top 9 HTTP request methods with clear explanations. Related themes include HTTP.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 9 http request methods, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 9 HTTP Request Methods — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-9-http-request-methods.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 9 HTTP Request Methods — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0371-top-9-http-request-methods.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-9-website-performance-metrics-you-cannot-ignore',
    title: 'Top 9 Website Performance Metrics You Cannot Ignore',
    category: 'System Design',
    tags: ['web-performance', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top 9 Website Performance Metrics You Cannot Ignore is a frequently tested idea in system design discussions. Explore the top website performance metrics for optimal user experience. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top 9 website performance metrics you cannot ignore, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top website performance metrics for optimal user experience. Related themes include web-performance.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top 9 website performance metrics you cannot ignore, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top 9 Website Performance Metrics You Cannot Ignore — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-9-website-performance-metrics-you-cannot-ignore.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top 9 Website Performance Metrics You Cannot Ignore — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0021-must-know-website-performance-metrics.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-are-the-top-caching-strategies',
    title: 'Top Caching Strategies',
    category: 'System Design',
    tags: ['"caching"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top Caching Strategies is a frequently tested idea in system design discussions. Explore the top caching strategies to optimize system performance. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top caching strategies, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top caching strategies to optimize system performance. Related themes include "caching".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top caching strategies, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top Caching Strategies — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-are-the-top-caching-strategies.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top Caching Strategies — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0129-caching-strategy.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-top-eventual-consistency-patterns-you-must-know',
    title: 'Top Eventual Consistency Patterns You Must Know',
    category: 'System Design',
    tags: ['"consistency"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Top Eventual Consistency Patterns You Must Know is a frequently tested idea in system design discussions. Explore eventual consistency patterns for distributed database design. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about top eventual consistency patterns you must know, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore eventual consistency patterns for distributed database design. Related themes include "Consistency".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For top eventual consistency patterns you must know, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Top Eventual Consistency Patterns You Must Know — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/top-eventual-consistency-patterns-you-must-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Top Eventual Consistency Patterns You Must Know — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0100-eventual-consistency-patterns-you-must-know.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-twitter-10-tech-stack',
    title: 'Twitter 1.0 Tech Stack',
    category: 'System Design',
    tags: ['architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Twitter 1.0 Tech Stack is a frequently tested idea in system design discussions. Explore the tech stack behind Twitter 1.0: a deep dive into its architecture. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about twitter 1.0 tech stack, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the tech stack behind Twitter 1.0: a deep dive into its architecture. Related themes include Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For twitter 1.0 tech stack, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Twitter 1.0 Tech Stack — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/twitter-10-tech-stack.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Twitter 1.0 Tech Stack — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0122-twitter1-0-tech-stack.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-twitter-architecture-2022-vs-2012',
    title: 'Twitter Architecture 2022 vs. 2012',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Twitter Architecture 2022 vs. 2012 is a frequently tested idea in system design discussions. A look at how Twitter\'s architecture evolved over the past decade. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about twitter architecture 2022 vs. 2012, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A look at how Twitter\'s architecture evolved over the past decade. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For twitter architecture 2022 vs. 2012, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Twitter Architecture 2022 vs. 2012 — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/twitter-architecture-2022-vs-2012.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Twitter Architecture 2022 vs. 2012 — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0392-twitter-architecture-2022-vs-2012.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-types-of-databases',
    title: 'Types of Databases',
    category: 'System Design',
    tags: ['database', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Types of Databases is a frequently tested idea in system design discussions. Explore common database types: relational, OLAP, NoSQL, and more. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about types of databases, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore common database types: relational, OLAP, NoSQL, and more. Related themes include Database.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For types of databases, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Types of Databases — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/types-of-databases.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Types of Databases — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0097-dbtypes.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-types-of-memory',
    title: 'Types of Memory',
    category: 'System Design',
    tags: ['"memory management"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Types of Memory is a frequently tested idea in system design discussions. Explore the hierarchy of memory types, from registers to remote storage. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about types of memory, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the hierarchy of memory types, from registers to remote storage. Related themes include "Memory Management".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For types of memory, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Types of Memory — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/types-of-memory.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Types of Memory — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0045-memory-types.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-types-of-memory-and-storage',
    title: 'Types of Memory and Storage',
    category: 'System Design',
    tags: ['"memory"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Types of Memory and Storage is a frequently tested idea in system design discussions. Explore computer memory and storage: RAM, ROM, HDD, SSD, and more. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about types of memory and storage, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore computer memory and storage: RAM, ROM, HDD, SSD, and more. Related themes include "memory".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For types of memory and storage, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Types of Memory and Storage — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/types-of-memory-and-storage.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Types of Memory and Storage — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0268-memory-storage.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-types-of-message-queue',
    title: 'Types of Message Queues',
    category: 'System Design',
    tags: ['"message queue"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Types of Message Queues is a frequently tested idea in system design discussions. Explore different types of message queues and their key features. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about types of message queues, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore different types of message queues and their key features. Related themes include "Message Queue".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For types of message queues, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Types of Message Queues — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/types-of-message-queue.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Types of Message Queues — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0272-message-queues.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-typical-aws-network-architecture-in-one-diagram',
    title: 'Typical AWS Network Architecture',
    category: 'System Design',
    tags: ['aws networking', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Typical AWS Network Architecture is a frequently tested idea in system design discussions. Explore a typical AWS network architecture with key components. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about typical aws network architecture, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore a typical AWS network architecture with key components. Related themes include AWS Networking.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For typical aws network architecture, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Typical AWS Network Architecture — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/typical-aws-network-architecture-in-one-diagram.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Typical AWS Network Architecture — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0123-typical-aws-network-architecture.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-does-a-typical-microservice-architecture-look-like',
    title: 'Typical Microservice Architecture',
    category: 'System Design',
    tags: ['microservices', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Typical Microservice Architecture is a frequently tested idea in system design discussions. Explore a typical microservice architecture with key components. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about typical microservice architecture, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore a typical microservice architecture with key components. Related themes include Microservices.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For typical microservice architecture, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Typical Microservice Architecture — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-does-a-typical-microservice-architecture-look-like.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Typical Microservice Architecture — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0396-typical-microservice-architecture.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-uber-tech-stack',
    title: 'Uber Tech Stack',
    category: 'System Design',
    tags: ['architecture', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Uber Tech Stack is a frequently tested idea in system design discussions. Explore the tech stack that powers Uber\'s real-time transportation network. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about uber tech stack, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the tech stack that powers Uber\'s real-time transportation network. Related themes include Architecture.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For uber tech stack, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Uber Tech Stack — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/uber-tech-stack.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Uber Tech Stack — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0124-uber-tech-stack-overall.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-uber-tech-stack-cicd',
    title: 'Uber Tech Stack - CI/CD',
    category: 'System Design',
    tags: ['ci/cd', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Uber Tech Stack - CI/CD is a frequently tested idea in system design discussions. Uber\'s CI/CD tech stack: Tools and platforms for efficient delivery. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about uber tech stack - ci/cd, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Uber\'s CI/CD tech stack: Tools and platforms for efficient delivery. Related themes include CI/CD.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For uber tech stack - ci/cd, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Uber Tech Stack - CI/CD — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/uber-tech-stack-cicd.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Uber Tech Stack - CI/CD — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0398-uber-tech-stack-ci-cd.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-a-cheatsheet-for-uml-class-diagrams',
    title: 'UML Class Diagrams Cheatsheet',
    category: 'System Design',
    tags: ['uml', 'system design', 'bytebytego'],
    layers: {
      overview:
        'UML Class Diagrams Cheatsheet is a frequently tested idea in system design discussions. A quick reference guide to UML class diagrams and their components. Architecture is about boundaries: who owns data, how services communicate, and what you optimize for (speed of delivery vs operational simplicity). In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about uml class diagrams cheatsheet, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. A quick reference guide to UML class diagrams and their components. Related themes include UML.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For uml class diagrams cheatsheet, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'UML Class Diagrams Cheatsheet — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/a-cheatsheet-for-uml-class-diagrams.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'UML Class Diagrams Cheatsheet — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0399-a-cheatsheet-for-uml-class-diagrams.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-understanding-database-types',
    title: 'Understanding Database Types',
    category: 'System Design',
    tags: ['"databases"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Understanding Database Types is a frequently tested idea in system design discussions. Explore different database types and their use cases. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about understanding database types, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore different database types and their use cases. Related themes include "databases".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For understanding database types, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Understanding Database Types — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/understanding-database-types.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Understanding Database Types — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0394-understanding-database-types.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-unicast-vs-broadcast-vs-multicast-vs-anycast',
    title: 'Unicast vs Broadcast vs Multicast vs Anycast',
    category: 'System Design',
    tags: ['network communication', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Unicast vs Broadcast vs Multicast vs Anycast is a frequently tested idea in system design discussions. Understand the differences between unicast, broadcast, multicast, and anycast. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about unicast vs broadcast vs multicast vs anycast, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand the differences between unicast, broadcast, multicast, and anycast. Related themes include Network Communication.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For unicast vs broadcast vs multicast vs anycast, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Unicast vs Broadcast vs Multicast vs Anycast — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/unicast-vs-broadcast-vs-multicast-vs-anycast.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Unicast vs Broadcast vs Multicast vs Anycast — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0125-unicast-vs-broadcast-vs-multicast-vs-anycast.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-unified-payments-interface-upi-in-india',
    title: 'Unified Payments Interface (UPI)',
    category: 'System Design',
    tags: ['"fintech"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Unified Payments Interface (UPI) is a frequently tested idea in system design discussions. Explore the architecture and workings of India\'s UPI payment system. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about unified payments interface (upi), they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the architecture and workings of India\'s UPI payment system. Related themes include "Fintech".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For unified payments interface (upi), tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Unified Payments Interface (UPI) — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/unified-payments-interface-upi-in-india.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Unified Payments Interface (UPI) — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0400-upi-2.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-unique-id-generator',
    title: 'Unique ID Generator',
    category: 'System Design',
    tags: ['"id generation"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Unique ID Generator is a frequently tested idea in system design discussions. Explore unique ID generation for scalable backend systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about unique id generator, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore unique ID generation for scalable backend systems. Related themes include "ID Generation".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For unique id generator, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Unique ID Generator — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/unique-id-generator.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Unique ID Generator — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0105-id-generator.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-url-uri-urn-do-you-know-the-differences',
    title: 'URL, URI, URN - Differences Explained',
    category: 'System Design',
    tags: ['networking', 'system design', 'bytebytego'],
    layers: {
      overview:
        'URL, URI, URN - Differences Explained is a frequently tested idea in system design discussions. Understand the differences between URL, URI, and URN with clear examples. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about url, uri, urn - differences explained, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand the differences between URL, URI, and URN with clear examples. Related themes include Networking.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For url, uri, urn - differences explained, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'URL, URI, URN - Differences Explained — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/url-uri-urn-do-you-know-the-differences.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'URL, URI, URN - Differences Explained — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0401-url-uri-urn.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-vertical-partitioning-vs-horizontal-partitioning',
    title: 'Vertical vs Horizontal Partitioning',
    category: 'System Design',
    tags: ['"database partitioning"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Vertical vs Horizontal Partitioning is a frequently tested idea in system design discussions. Explore vertical vs horizontal partitioning strategies in databases. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about vertical vs horizontal partitioning, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore vertical vs horizontal partitioning strategies in databases. Related themes include "Database Partitioning".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For vertical vs horizontal partitioning, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Vertical vs Horizontal Partitioning — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/vertical-partitioning-vs-horizontal-partitioning.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Vertical vs Horizontal Partitioning — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0402-vertical-partitioning-vs-horizontal-partitioning.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-are-the-differences-between-wan-lan-pan-and-man',
    title: 'What are the differences between WAN, LAN, PAN and MAN?',
    category: 'System Design',
    tags: ['network types', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What are the differences between WAN, LAN, PAN and MAN? is a frequently tested idea in system design discussions. Explore the key differences between WAN, LAN, PAN, and MAN networks. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what are the differences between wan, lan, pan and man?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the key differences between WAN, LAN, PAN, and MAN networks. Related themes include network types.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what are the differences between wan, lan, pan and man?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What are the differences between WAN, LAN, PAN and MAN? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-are-the-differences-between-wan-lan-pan-and-man.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What are the differences between WAN, LAN, PAN and MAN? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0405-wan-lan-pan-man-explained.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-are-the-greenest-programming-languages',
    title: 'What Are the Greenest Programming Languages?',
    category: 'System Design',
    tags: ['"programming languages"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What Are the Greenest Programming Languages? is a frequently tested idea in system design discussions. Explore energy efficiency in programming languages and their impact. Foundational engineering concepts underpin reliable services — concurrency, data structures, and complexity still appear in system design follow-ups. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what are the greenest programming languages?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore energy efficiency in programming languages and their impact. Related themes include "Programming Languages".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what are the greenest programming languages?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What Are the Greenest Programming Languages? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-are-the-greenest-programming-languages.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What Are the Greenest Programming Languages? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0186-energy-efficient-language.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-do-version-numbers-mean',
    title: 'What do version numbers mean?',
    category: 'System Design',
    tags: ['versioning', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What do version numbers mean? is a frequently tested idea in system design discussions. Understand version numbers: MAJOR, MINOR, PATCH and Semantic Versioning. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what do version numbers mean?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand version numbers: MAJOR, MINOR, PATCH and Semantic Versioning. Related themes include Versioning.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what do version numbers mean?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What do version numbers mean? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-do-version-numbers-mean.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What do version numbers mean? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0415-what-do-version-numbers-mean.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-does-acid-mean',
    title: 'What does ACID mean?',
    category: 'System Design',
    tags: ['"databases"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What does ACID mean? is a frequently tested idea in system design discussions. Understand the ACID properties of database transactions. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what does acid mean?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Understand the ACID properties of database transactions. Related themes include "Databases".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what does acid mean?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What does ACID mean? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-does-acid-mean.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What does ACID mean? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0407-what-does-acid-mean.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-does-api-gateway-do',
    title: 'What Does an API Gateway Do?',
    category: 'System Design',
    tags: ['api gateway', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What Does an API Gateway Do? is a frequently tested idea in system design discussions. Explore the functions and benefits of using an API gateway in microservices. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what does an api gateway do?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the functions and benefits of using an API gateway in microservices. Related themes include API Gateway.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what does an api gateway do?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What Does an API Gateway Do? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-does-api-gateway-do.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What Does an API Gateway Do? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0072-what-does-api-gateway-do.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-happens-when-you-type-a-url-into-your-browser',
    title: 'What Happens When You Type a URL Into Your Browser?',
    category: 'System Design',
    tags: ['"networking"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What Happens When You Type a URL Into Your Browser? is a frequently tested idea in system design discussions. Explore the journey of a URL from browser input to webpage display. Classic interview prompts test whether you can trace a user action through DNS, TCP, TLS, servers, and databases without skipping steps. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what happens when you type a url into your browser?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the journey of a URL from browser input to webpage display. Related themes include "Networking".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what happens when you type a url into your browser?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What Happens When You Type a URL Into Your Browser? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-happens-when-you-type-a-url-into-your-browser.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What Happens When You Type a URL Into Your Browser? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0393-type-a-url-into-your-browser.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-happens-when-you-type-google',
    title: 'What Happens When You Type google.com Into a Browser?',
    category: 'System Design',
    tags: ['"networking"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What Happens When You Type google.com Into a Browser? is a frequently tested idea in system design discussions. Explore the journey of typing google.com into a browser. Classic interview prompts test whether you can trace a user action through DNS, TCP, TLS, servers, and databases without skipping steps. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what happens when you type google.com into a browser?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the journey of typing google.com into a browser. Related themes include "Networking".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what happens when you type google.com into a browser?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What Happens When You Type google.com Into a Browser? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-happens-when-you-type-google.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What Happens When You Type google.com Into a Browser? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0410-what-happens-when-you-type-google-in-your-browser.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-happens-when-you-upload-a-file-to-amazon-s3',
    title: 'What Happens When You Upload a File to Amazon S3?',
    category: 'System Design',
    tags: ['"amazon s3"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What Happens When You Upload a File to Amazon S3? is a frequently tested idea in system design discussions. Explore the process of uploading a file to Amazon S3 in detail. End-to-end walkthroughs help interviewers see that you think in flows, not buzzwords. Break the problem into clients, services, queues, and data stores. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what happens when you upload a file to amazon s3?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the process of uploading a file to Amazon S3 in detail. Related themes include "Amazon S3".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what happens when you upload a file to amazon s3?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What Happens When You Upload a File to Amazon S3? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-happens-when-you-upload-a-file-to-amazon-s3.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What Happens When You Upload a File to Amazon S3? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0169-design-s3.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-a-stop-loss-order-and-how-does-it-work',
    title: 'What is a Stop-Loss Order and How Does it Work?',
    category: 'System Design',
    tags: ['"trading"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is a Stop-Loss Order and How Does it Work? is a frequently tested idea in system design discussions. Learn about stop-loss orders and how they help minimize investment losses. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is a stop-loss order and how does it work?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about stop-loss orders and how they help minimize investment losses. Related themes include "Trading".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is a stop-loss order and how does it work?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is a Stop-Loss Order and How Does it Work? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-a-stop-loss-order-and-how-does-it-work.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is a Stop-Loss Order and How Does it Work? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0345-stop-loss.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-cdn-content-delivery-network',
    title: 'What is CDN (Content Delivery Network)?',
    category: 'System Design',
    tags: ['"cdn"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is CDN (Content Delivery Network)? is a frequently tested idea in system design discussions. Learn how CDNs accelerate content delivery and improve website security. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is cdn (content delivery network)?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn how CDNs accelerate content delivery and improve website security. Related themes include "CDN".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is cdn (content delivery network)?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is CDN (Content Delivery Network)? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-cdn-content-delivery-network.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is CDN (Content Delivery Network)? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0132-cdn.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-cloud-native',
    title: 'What is Cloud Native?',
    category: 'System Design',
    tags: ['cloud computing', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is Cloud Native? is a frequently tested idea in system design discussions. Explore cloud native technologies and their impact on application architecture. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is cloud native?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore cloud native technologies and their impact on application architecture. Related themes include Cloud Computing.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is cloud native?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is Cloud Native? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-cloud-native.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is Cloud Native? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0413-what-is-cloud-native.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-css-cascading-style-sheets',
    title: 'What is CSS (Cascading Style Sheets)?',
    category: 'System Design',
    tags: ['css', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is CSS (Cascading Style Sheets)? is a frequently tested idea in system design discussions. CSS is a markup language for describing the presentation of web pages. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is css (cascading style sheets)?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. CSS is a markup language for describing the presentation of web pages. Related themes include CSS.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is css (cascading style sheets)?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is CSS (Cascading Style Sheets)? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-css-cascading-style-sheets.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is CSS (Cascading Style Sheets)? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0408-what-is-css-cascading-style-sheets.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-elk-stack-and-why-is-it-so-popular-for-log-management',
    title: 'What is ELK Stack and Why is it Popular?',
    category: 'System Design',
    tags: ['"elk stack"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is ELK Stack and Why is it Popular? is a frequently tested idea in system design discussions. Learn about the ELK Stack: Elasticsearch, Logstash, and Kibana. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is elk stack and why is it popular?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about the ELK Stack: Elasticsearch, Logstash, and Kibana. Related themes include "ELK Stack".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is elk stack and why is it popular?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is ELK Stack and Why is it Popular? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-elk-stack-and-why-is-it-so-popular-for-log-management.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is ELK Stack and Why is it Popular? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0183-elk.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-graphql',
    title: 'What is GraphQL?',
    category: 'System Design',
    tags: ['graphql', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is GraphQL? is a frequently tested idea in system design discussions. GraphQL explained: a query language for APIs. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is graphql?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. GraphQL explained: a query language for APIs. Related themes include GraphQL.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is graphql?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is GraphQL? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-graphql.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is GraphQL? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0055-what-is-graphql.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-grpc',
    title: 'What is gRPC?',
    category: 'System Design',
    tags: ['grpc', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is gRPC? is a frequently tested idea in system design discussions. Learn about gRPC, a high-performance RPC framework by Google. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is grpc?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Learn about gRPC, a high-performance RPC framework by Google. Related themes include gRPC.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is grpc?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is gRPC? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-grpc.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is gRPC? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0054-what-is-grpc.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-serverless-db',
    title: 'What is Serverless DB?',
    category: 'System Design',
    tags: ['"serverless"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is Serverless DB? is a frequently tested idea in system design discussions. Explore serverless databases, their benefits, and how they differ. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is serverless db?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore serverless databases, their benefits, and how they differ. Related themes include "Serverless".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is serverless db?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is Serverless DB? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-serverless-db.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is Serverless DB? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0329-serverlessdb.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-the-journey-of-a-slack-message',
    title: 'What is the Journey of a Slack Message?',
    category: 'System Design',
    tags: ['system design', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is the Journey of a Slack Message? is a frequently tested idea in system design discussions. Explore the journey of a Slack message from sender to receiver. Production postmortems and architecture blogs show how constraints drive design. Borrow the pattern, not the brand — explain what problem each choice solved. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is the journey of a slack message?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the journey of a Slack message from sender to receiver. Related themes include System Design.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is the journey of a slack message?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is the Journey of a Slack Message? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-the-journey-of-a-slack-message.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is the Journey of a Slack Message? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0338-slack-message-journey.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-is-web-3',
    title: 'What is Web 3.0? Why doesn\'t it have ads?',
    category: 'System Design',
    tags: ['"web3"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What is Web 3.0? Why doesn\'t it have ads? is a frequently tested idea in system design discussions. Explore Web 3.0: ownership, decentralization, and ad-free potential. Payment systems demand idempotency, audit trails, and strict correctness. Never hand-wave money movement — describe ledgers, reconciliation, and failure recovery. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what is web 3.0? why doesn\'t it have ads?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore Web 3.0: ownership, decentralization, and ad-free potential. Related themes include "Web3".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what is web 3.0? why doesn\'t it have ads?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What is Web 3.0? Why doesn\'t it have ads? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-is-web-3.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What is Web 3.0? Why doesn\'t it have ads? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0416-what-is-web-3.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-makes-aws-lambda-so-fast',
    title: 'What makes AWS Lambda so fast?',
    category: 'System Design',
    tags: ['"aws lambda"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What makes AWS Lambda so fast? is a frequently tested idea in system design discussions. Explore the key factors behind AWS Lambda\'s impressive speed. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what makes aws lambda so fast?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the key factors behind AWS Lambda\'s impressive speed. Related themes include "AWS Lambda".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what makes aws lambda so fast?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What makes AWS Lambda so fast? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-makes-aws-lambda-so-fast.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What makes AWS Lambda so fast? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0417-what-makes-aws-lambda-so-fast.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-what-makes-http2-faster-than-http1',
    title: 'What makes HTTP2 faster than HTTP1?',
    category: 'System Design',
    tags: ['http2', 'system design', 'bytebytego'],
    layers: {
      overview:
        'What makes HTTP2 faster than HTTP1? is a frequently tested idea in system design discussions. Discover the key features that make HTTP2 faster than HTTP1. API and web layers sit between clients and backend services. In interviews, explain request flow, protocol choices, and how you keep latency low under load. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about what makes http2 faster than http1?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Discover the key features that make HTTP2 faster than HTTP1. Related themes include HTTP2.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For what makes http2 faster than http1?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'What makes HTTP2 faster than HTTP1? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/what-makes-http2-faster-than-http1.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'What makes HTTP2 faster than HTTP1? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0421-why-http2-is-faster-than-http1.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-which-latency-numbers-should-you-know',
    title: 'Which Latency Numbers Should You Know?',
    category: 'System Design',
    tags: ['"latency"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Which Latency Numbers Should You Know? is a frequently tested idea in system design discussions. Essential latency benchmarks for developers and system designers. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about which latency numbers should you know?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Essential latency benchmarks for developers and system designers. Related themes include "latency".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For which latency numbers should you know?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Which Latency Numbers Should You Know? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/which-latency-numbers-should-you-know.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Which Latency Numbers Should You Know? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0250-latency-numbers.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-why-are-content-delivery-networks-cdn-so-popular',
    title: 'Why are Content Delivery Networks (CDN) so Popular?',
    category: 'System Design',
    tags: ['cdn', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Why are Content Delivery Networks (CDN) so Popular? is a frequently tested idea in system design discussions. Explore the popularity of CDNs and their impact on performance. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about why are content delivery networks (cdn) so popular?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the popularity of CDNs and their impact on performance. Related themes include CDN.\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For why are content delivery networks (cdn) so popular?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Why are Content Delivery Networks (CDN) so Popular? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/why-are-content-delivery-networks-cdn-so-popular.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Why are Content Delivery Networks (CDN) so Popular? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0420-why-cdns-are-so-popular.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-why-is-kafka-fast',
    title: 'Why is Kafka Fast?',
    category: 'System Design',
    tags: ['"kafka"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Why is Kafka Fast? is a frequently tested idea in system design discussions. Explore the key design choices behind Kafka\'s high performance. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about why is kafka fast?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the key design choices behind Kafka\'s high performance. Related themes include "Kafka".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For why is kafka fast?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Why is Kafka Fast? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/why-is-kafka-fast.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Why is Kafka Fast? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0424-why-is-kafka-fast.jpg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-why-is-redis-so-fast',
    title: 'Why is Redis so Fast?',
    category: 'System Design',
    tags: ['"redis"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Why is Redis so Fast? is a frequently tested idea in system design discussions. Explore the key factors behind Redis\'s exceptional speed. Caching and performance tuning decide whether a system feels instant or collapsible at scale. Discuss hit rates, eviction, and what happens when caches fail. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about why is redis so fast?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the key factors behind Redis\'s exceptional speed. Related themes include "Redis".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For why is redis so fast?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Why is Redis so Fast? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/why-is-redis-so-fast.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Why is Redis so Fast? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0422-why-is-redis-so-fast.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-do-you-know-why-meta-google-and-amazon-all-stop-using-leap-seconds',
    title: 'Why Meta, Google, and Amazon Stop Using Leap Seconds',
    category: 'System Design',
    tags: ['"time synchronization"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Why Meta, Google, and Amazon Stop Using Leap Seconds is a frequently tested idea in system design discussions. Explore why tech giants are moving away from leap seconds. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about why meta, google, and amazon stop using leap seconds, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore why tech giants are moving away from leap seconds. Related themes include "Time Synchronization".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For why meta, google, and amazon stop using leap seconds, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Why Meta, Google, and Amazon Stop Using Leap Seconds — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/do-you-know-why-meta-google-and-amazon-all-stop-using-leap-seconds.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Why Meta, Google, and Amazon Stop Using Leap Seconds — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0363-do-you-know-why-meta-google-and-amazon-all-stop-using-leap-seconds.jpeg',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-why-is-postgresql-voted-as-the-most-loved-database-by-stackoverflow-2022-developer-survey',
    title: 'Why PostgreSQL is the Most Loved Database',
    category: 'System Design',
    tags: ['"postgresql"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Why PostgreSQL is the Most Loved Database is a frequently tested idea in system design discussions. Explore why PostgreSQL was voted the most loved database in the 2022 survey. Storage choices shape consistency, query patterns, and migration cost. Compare OLTP vs analytics workloads, sharding, and replication before picking a database. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about why postgresql is the most loved database, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore why PostgreSQL was voted the most loved database in the 2022 survey. Related themes include "PostgreSQL".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For why postgresql is the most loved database, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Why PostgreSQL is the Most Loved Database — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/why-is-postgresql-voted-as-the-most-loved-database-by-stackoverflow-2022-developer-survey.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Why PostgreSQL is the Most Loved Database — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0303-postgres.png',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sd-why-do-we-need-to-use-a-distributed-lock',
    title: 'Why Use a Distributed Lock?',
    category: 'System Design',
    tags: ['"distributed systems"', 'system design', 'bytebytego'],
    layers: {
      overview:
        'Why Use a Distributed Lock? is a frequently tested idea in system design discussions. Explore the top use cases for distributed locks in distributed systems. Cloud-native and distributed designs trade consistency, availability, and partition tolerance. Anchor answers in failure modes, replication, and regional outages. In Readfast, use the overview to orient yourself, swipe right for interview depth, then open the linked ByteByteGo visual guide for the original diagram.',
      explain:
        'When interviewers ask about why use a distributed lock?, they want a structured story: start with the user or business problem, name the components on a whiteboard, then justify tradeoffs. Explore the top use cases for distributed locks in distributed systems. Related themes include "distributed systems".\n\nClarify requirements before diving into technology. Ask about scale (reads vs writes, QPS, data size), consistency needs, and acceptable downtime. Sketch clients, load balancers, app servers, caches, queues, and observability. Call out single points of failure and how you would detect and recover from them.\n\nDiscuss alternatives explicitly. What is the simpler MVP? What breaks first at 10× traffic? Would you choose sync or async communication, and what happens if a dependency is slow or down? Mention monitoring (metrics, logs, traces) and safe rollout (feature flags, canary deploys, backfills).\n\nCommon pitfalls: hand-waving "we will shard later" without a key, ignoring hot keys, or claiming strong consistency everywhere without paying latency cost. For why use a distributed lock?, tie recommendations to product requirements — social feeds tolerate staleness; payments and inventory do not. Close with how you would validate the design: load tests, chaos drills, and dashboards for the metrics that matter to the scenario.',
      links: [
        {
          title: 'Why Use a Distributed Lock? — ByteByteGo visual guide',
          url: 'https://github.com/ByteByteGoHq/system-design-101/blob/main/data/guides/why-do-we-need-to-use-a-distributed-lock.md',
          type: 'article',
        },
        {
          title: 'System Design 101 — ByteByteGo repository',
          url: 'https://github.com/ByteByteGoHq/system-design-101',
          type: 'article',
        },
        {
          title: 'Why Use a Distributed Lock? — diagram',
          url: 'https://assets.bytebytego.com/diagrams/0383-top-6-use-cases-of-distributed-lock.png',
          type: 'article',
        },
      ],
    },
  },
]
