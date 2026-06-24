import type { Bucket } from '../types/bucket'

export const buckets: Bucket[] = [
  {
    id: 'ai',
    name: 'AI',
    description: 'LLMs, prompting, RAG, and ML fundamentals',
    icon: '🤖',
    order: 0,
  },
  {
    id: 'system-design',
    name: 'System Design',
    description: 'Scalability, caching, queues, and architecture',
    icon: '🏗️',
    order: 1,
  },
  {
    id: 'dsa',
    name: 'DSA',
    description: 'Data structures, algorithms, and interview patterns',
    icon: '🧩',
    order: 2,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'Runtime, async, closures, and the language itself',
    icon: '⚡',
    order: 3,
  },
  {
    id: 'databases',
    name: 'Databases',
    description: 'SQL, NoSQL, indexes, and distributed data',
    icon: '🗄️',
    order: 4,
  },
  {
    id: 'networking',
    name: 'Networking',
    description: 'Protocols, DNS, and how the internet works',
    icon: '🌐',
    order: 5,
  },
  {
    id: 'apis',
    name: 'APIs',
    description: 'REST, GraphQL, and API design',
    icon: '🔌',
    order: 6,
  },
  {
    id: 'security',
    name: 'Security',
    description: 'Auth, OAuth, JWT, and secure systems',
    icon: '🔐',
    order: 7,
  },
  {
    id: 'dev-tools',
    name: 'Dev Tools',
    description: 'Git, Docker, and developer workflow',
    icon: '🛠️',
    order: 8,
  },
]
