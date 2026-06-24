/** Maps each topic id to its feed bucket */
export const topicBucketMap: Record<string, string> = {
  'load-balancing': 'system-design',
  caching: 'system-design',
  'message-queues': 'system-design',
  'hash-tables': 'dsa',
  'binary-search': 'dsa',
  'bfs-dfs': 'dsa',
  'dynamic-programming': 'dsa',
  'event-loop': 'javascript',
  closures: 'javascript',
  'cap-theorem': 'databases',
  'sql-vs-nosql': 'databases',
  'database-indexes': 'databases',
  'tcp-udp': 'networking',
  dns: 'networking',
  'rest-graphql': 'apis',
  oauth2: 'security',
  jwt: 'security',
  'git-rebase-merge': 'dev-tools',
  'docker-basics': 'dev-tools',
  'llm-basics': 'ai',
  'prompt-engineering': 'ai',
  rag: 'ai',
}

export function bucketIdForTopic(topicId: string): string {
  return topicBucketMap[topicId] ?? 'system-design'
}
