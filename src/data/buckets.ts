import type { Bucket } from '../types/bucket'

export const buckets: Bucket[] = [
  {
    id: 'ai-basics',
    name: 'AI Basics',
    description: 'Start from zero — AI in plain English, no tech background needed',
    icon: '🌱',
    order: 0,
  },
  {
    id: 'ai',
    name: 'AI',
    description: 'LLMs, prompting, RAG, and ML fundamentals',
    icon: '🤖',
    order: 1,
  },
  {
    id: 'system-design',
    name: 'System Design',
    description: 'Scalability, caching, queues, and architecture',
    icon: '🏗️',
    order: 2,
  },
  {
    id: 'dsa',
    name: 'DSA',
    description: 'Data structures, algorithms, and interview patterns',
    icon: '🧩',
    order: 3,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'Runtime, async, closures, and the language itself',
    icon: '⚡',
    order: 4,
  },
  {
    id: 'databases',
    name: 'Databases',
    description: 'SQL, NoSQL, indexes, and distributed data',
    icon: '🗄️',
    order: 5,
  },
  {
    id: 'networking',
    name: 'Networking',
    description: 'Protocols, DNS, and how the internet works',
    icon: '🌐',
    order: 6,
  },
  {
    id: 'apis',
    name: 'APIs',
    description: 'REST, GraphQL, and API design',
    icon: '🔌',
    order: 7,
  },
  {
    id: 'security',
    name: 'Security',
    description: 'Auth, OAuth, JWT, and secure systems',
    icon: '🔐',
    order: 8,
  },
  {
    id: 'dev-tools',
    name: 'Dev Tools',
    description: 'Git, Docker, and developer workflow',
    icon: '🛠️',
    order: 9,
  },
]
