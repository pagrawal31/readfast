import type { Topic } from '../types/topic'
import { attachBucketIds } from '../lib/attachBucketIds'

const rawTopics: Omit<Topic, 'bucketId'>[] = [
  {
    id: 'load-balancing',
    title: 'Load Balancing',
    category: 'System Design',
    tags: ['scalability', 'interviews'],
    layers: {
      overview:
        'Load balancing is the practice of distributing incoming network traffic across multiple backend servers so that no single machine becomes a bottleneck or single point of failure. In almost every production web application that runs at scale, clients do not connect directly to application servers. Instead, they connect to a load balancer, which acts as a reverse proxy and forwards each request to an appropriate node in a pool of healthy servers. The goal is simple: improve availability, handle traffic spikes gracefully, and allow horizontal scaling by adding more servers without changing the client-facing endpoint. Common placement is at the edge of your system — between users and your app tier, or between your app tier and internal services. Load balancers perform health checks on backends and automatically stop sending traffic to nodes that fail. They can operate at Layer 4 (TCP/UDP, routing by IP and port) or Layer 7 (HTTP, routing by URL path, headers, or cookies). Algorithms like round robin, least connections, and IP hash determine which server handles each request. Session stickiness may be required when server memory holds user state. In system design interviews, load balancers are often the first component you draw after the client. Understanding them is foundational to discussing scalability, fault tolerance, and high availability.',
      explain:
        'Round Robin sends requests to each server in turn — simple and fair when all servers are equal. Least Connections routes to the server with fewest active connections, which works better when request durations vary. IP Hash maps client IP to a fixed server for sticky sessions, useful when session data lives in memory on one node. Layer 4 balancers (e.g. AWS NLB) are fast but cannot inspect HTTP. Layer 7 balancers (e.g. AWS ALB, NGINX) can route `/api` to one pool and `/static` to another. Always run load balancers in pairs with failover to avoid making the balancer itself a single point of failure. Pair with auto-scaling groups so new healthy nodes join the pool automatically.',
      links: [
        {
          title: 'What is load balancing? — AWS',
          url: 'https://aws.amazon.com/what-is/load-balancing/',
          type: 'docs',
        },
        {
          title: 'System Design: Load Balancer — Hussein Nasser',
          url: 'https://www.youtube.com/watch?v=K0TaN05eGrA',
          type: 'youtube',
        },
        {
          title: 'NGINX Load Balancing documentation',
          url: 'https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'hash-tables',
    title: 'Hash Tables',
    category: 'DSA',
    tags: ['data structures', 'O(1)'],
    layers: {
      overview:
        'A hash table is a fundamental data structure that stores key-value pairs and provides average-case constant-time lookup, insertion, and deletion. Instead of searching through a list sequentially, a hash table uses a hash function to compute an index into an array of buckets from a given key. This makes it the workhorse behind dictionaries, caches, database indexes, and countless interview problems. When two keys map to the same bucket, a collision occurs. Common resolution strategies are chaining (each bucket holds a linked list or tree of entries) and open addressing (probe for the next empty slot). The load factor — the ratio of entries to buckets — determines when to resize and rehash; typical thresholds are around 0.7 to keep performance predictable. In JavaScript, plain objects and Map both rely on hash-table-like structures under the hood, though Map is preferred for arbitrary keys and frequent updates. Worst-case complexity degrades to O(n) if every key collides, but good hash functions and resizing keep operations near O(1) in practice. Hash tables appear constantly in coding interviews: Two Sum, grouping anagrams, frequency counting, and LRU cache (hash map plus doubly linked list). Understanding how hashing, collisions, and resizing work separates surface-level answers from strong ones.',
      explain:
        'A hash function maps a key to an integer index. It must be deterministic — the same key always maps to the same bucket. Good hash functions spread keys uniformly to minimize collisions. With chaining, each bucket stores multiple entries; lookup scans that bucket only. With open addressing, deleted slots need tombstone markers. Resize when load factor exceeds threshold: allocate a larger array and rehash every entry. Mutable keys are dangerous — if a key object changes after insertion, its hash changes and the entry becomes unreachable. For interviews, state average O(1) clearly and mention the O(n) worst case when asked.',
      links: [
        {
          title: 'Hash table — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Hash_table',
          type: 'article',
        },
        {
          title: 'Hashing with Chaining — CS50',
          url: 'https://www.youtube.com/watch?v=nvzVHTowYoI',
          type: 'youtube',
        },
        {
          title: 'JavaScript Map vs Object — MDN',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'event-loop',
    title: 'JavaScript Event Loop',
    category: 'JavaScript',
    tags: ['async', 'runtime'],
    layers: {
      overview:
        'JavaScript is single-threaded: one call stack executes one function at a time. Yet browsers and Node.js handle timers, network requests, and user input without freezing. The event loop is the mechanism that makes this possible. Synchronous code runs on the call stack until it completes. When you call setTimeout, fetch, or add an event listener, the runtime delegates the slow work to Web APIs (browser) or libuv (Node) and registers a callback. When that work finishes, the callback is placed in a task queue — not executed immediately. The event loop waits until the call stack is empty, drains the microtask queue (Promise callbacks and queueMicrotask), then picks one macrotask from the task queue (setTimeout, I/O callbacks) and runs it. This cycle repeats forever. Microtasks always run before the next macrotask, which is why Promise.then runs before setTimeout(fn, 0). async/await is syntactic sugar over Promises; code after await is scheduled as a microtask. This model explains classic interview puzzles about execution order and helps you debug race conditions, UI jank from blocking the main thread, and subtle timing bugs in async code.',
      explain:
        'Order of execution: all synchronous code first, then all microtasks (Promises, queueMicrotask, MutationObserver), then one macrotask (setTimeout, setInterval, I/O), then microtasks again, and so on. setTimeout(fn, 0) does not run immediately — it waits until the stack clears and microtasks finish. await pauses a function and resumes via microtask. In Node.js, process.nextTick runs before other microtasks. Blocking the call stack with heavy computation delays every pending callback — keep long work off the main thread or use Web Workers.',
      links: [
        {
          title: 'What is the Event Loop? — MDN',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop',
          type: 'docs',
        },
        {
          title: 'JavaScript Event Loop — Philip Roberts (JSConf)',
          url: 'https://www.youtube.com/watch?v=8aGhZQkoFbQ',
          type: 'youtube',
        },
        {
          title: 'Tasks, microtasks, queues and schedules — Jake Archibald',
          url: 'https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'cap-theorem',
    title: 'CAP Theorem',
    category: 'Databases',
    tags: ['distributed systems'],
    layers: {
      overview:
        'The CAP theorem states that a distributed data store cannot simultaneously provide all three of the following guarantees: Consistency (every read receives the most recent write or an error), Availability (every request receives a non-error response), and Partition tolerance (the system continues operating despite network failures that split nodes). In practice, network partitions can and do happen — cables fail, switches misbehave, availability zones go dark — so partition tolerance is not optional for distributed systems. When a partition occurs, you must choose between consistency and availability. CP systems (e.g. some strongly consistent databases) may reject writes or reads to avoid serving stale data. AP systems (e.g. Cassandra, Dynamo-style stores) remain writable and readable but may return outdated values until the partition heals and data converges. Most real-world systems are not purely one letter — they offer tunable consistency, quorum reads and writes, or eventual consistency with conflict resolution. CAP is frequently misunderstood: it describes behavior during a partition, not normal operation. In system design interviews, use CAP to justify tradeoffs — ask whether stale reads are acceptable, whether financial data demands strong consistency, and how your design behaves when the network splits.',
      explain:
        'Consistency (linearizability): all nodes agree on the same value at the same logical time. Availability: every node responds without waiting indefinitely for others. Partition tolerance: split-brain scenarios are handled without total system halt. During a partition, pick CP or AP — you cannot have both. Many production databases default to AP with optional strong consistency (e.g. Cassandra ONE vs QUORUM). PACELC extends the idea: if Partition, choose A or C; Else, choose Latency or Consistency. Use this framing when comparing SQL primary-replica setups vs multi-region NoSQL.',
      links: [
        {
          title: 'CAP theorem — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/CAP_theorem',
          type: 'article',
        },
        {
          title: 'CAP Theorem — ByteByteGo',
          url: 'https://www.youtube.com/watch?v=_RbsFXWRZ10',
          type: 'youtube',
        },
        {
          title: 'Please stop calling databases CP or AP — Martin Kleppmann',
          url: 'https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'tcp-udp',
    title: 'TCP vs UDP',
    category: 'Networking',
    tags: ['protocols'],
    layers: {
      overview:
        'TCP (Transmission Control Protocol) and UDP (User Datagram Protocol) are the two dominant transport-layer protocols on the internet. TCP is connection-oriented and reliable: it establishes a session with a three-way handshake, numbers packets, acknowledges receipt, retransmits lost data, and delivers bytes in order. This reliability comes at the cost of latency and overhead. UDP is connectionless and lightweight: it sends datagrams with no guarantee of delivery, order, or duplicate-free arrival. You choose TCP when correctness matters — web pages (HTTPS), file downloads, email, most APIs. You choose UDP when speed and low latency matter more than perfect delivery — live video, VoIP, online gaming, DNS lookups, and QUIC-based HTTP/3. TCP head-of-line blocking can stall a connection if one packet is lost; UDP avoids that but pushes reliability to the application layer if needed. Both run on top of IP and use ports to multiplex connections on a host. TLS typically sits above TCP for HTTPS. Understanding the tradeoff — reliable byte stream vs fire-and-forget datagrams — is essential for networking questions, debugging latency, and system design discussions about real-time vs transactional traffic.',
      explain:
        'TCP handshake: SYN → SYN-ACK → ACK. Flow control (window size) prevents overwhelming receivers. Congestion control adapts to network conditions. UDP has no handshake — send and hope. DNS uses UDP for small queries; large responses fall back to TCP. QUIC (HTTP/3) builds reliability and encryption on UDP to reduce connection setup latency. For interviews: name the layer (transport), give one TCP and one UDP use case, and mention where TLS fits.',
      links: [
        {
          title: 'TCP vs UDP — Cloudflare Learning Center',
          url: 'https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/',
          type: 'docs',
        },
        {
          title: 'TCP vs UDP — PowerCert Animated Videos',
          url: 'https://www.youtube.com/watch?v=uwoD5EaGke0',
          type: 'youtube',
        },
        {
          title: 'RFC 793 — Transmission Control Protocol',
          url: 'https://www.rfc-editor.org/rfc/rfc793',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'rest-graphql',
    title: 'REST vs GraphQL',
    category: 'APIs',
    tags: ['backend', 'API design'],
    layers: {
      overview:
        'REST and GraphQL are two popular approaches to building APIs, each with different strengths. REST (Representational State Transfer) models resources as URLs — `/users/123`, `/orders/456` — and uses HTTP verbs (GET, POST, PUT, DELETE) to operate on them. It is simple, cache-friendly at the HTTP layer, and widely understood. Clients often over-fetch (receive more fields than needed) or under-fetch (need multiple round trips to assemble a screen). GraphQL exposes a single endpoint where the client sends a query describing exactly which fields and nested objects it wants. One request can fetch a user plus their recent orders without chaining REST calls. GraphQL shines for mobile apps and complex UIs with varied data needs, but caching is harder (queries vary), and you must guard against expensive nested queries (depth limits, persisted queries, DataLoader for N+1). Neither replaces the other. REST remains the default for public APIs, CDN-friendly static resources, and straightforward CRUD. GraphQL fits when many clients need different shapes of the same underlying graph of data. In interviews, articulate when you would pick each and mention that GraphQL is a query layer over your services — not a database replacement.',
      explain:
        'REST pros: HTTP caching, standard status codes, simple tooling, stateless scaling. REST cons: over/under-fetching, versioning pain (/v2/users). GraphQL pros: flexible client queries, strong typing via schema, one round trip for nested data. GraphQL cons: caching complexity, query cost control, steeper server setup. Use DataLoader to batch database calls and solve N+1. For public APIs with diverse unknown clients, REST plus good documentation often wins. For product apps you control, GraphQL can reduce frontend complexity significantly.',
      links: [
        {
          title: 'GraphQL vs REST — Apollo',
          url: 'https://www.apollographql.com/blog/graphql/basics/graphql-vs-rest',
          type: 'article',
        },
        {
          title: 'REST API concepts — IBM',
          url: 'https://www.ibm.com/think/topics/rest-apis',
          type: 'docs',
        },
        {
          title: 'GraphQL Full Course — freeCodeCamp',
          url: 'https://www.youtube.com/watch?v=ed8SzALpx1Q',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'oauth2',
    title: 'OAuth 2.0',
    category: 'Security',
    tags: ['auth', 'web'],
    layers: {
      overview:
        'OAuth 2.0 is an authorization framework that lets a user grant a third-party application limited access to their resources on another service — without sharing their password. When you click "Sign in with Google" and an app requests access to your calendar, that is OAuth in action. The framework defines roles: the Resource Owner (user), the Client (app requesting access), the Authorization Server (issues tokens after user consent), and the Resource Server (API holding protected data). The client receives an access token and sends it with API requests. Tokens are scoped (e.g. read email only) and time-limited. For web and mobile apps today, the Authorization Code flow with PKCE is the recommended pattern — it avoids exposing secrets in frontend code and mitigates interception attacks. OAuth answers authorization ("what can this app do?"), not authentication ("who is this user?"). OpenID Connect adds an identity layer on top with an id_token. Common interview topics include where to store tokens (httpOnly cookies vs memory), why the implicit flow is deprecated, refresh token rotation, and the difference between JWT structure and encryption. Never embed client secrets in mobile or SPA apps; use PKCE instead.',
      explain:
        'Authorization Code + PKCE flow: app redirects user to authorization server → user logs in and consents → server redirects back with a code → app exchanges code for access token using code verifier. Access tokens are short-lived; refresh tokens obtain new access tokens. Scopes limit damage if a token leaks. JWT access tokens are common but not required — opaque tokens work too. OIDC adds id_token for user profile claims. Store tokens securely; never log them; rotate refresh tokens on use where supported.',
      links: [
        {
          title: 'OAuth 2.0 — oauth.net',
          url: 'https://oauth.net/2/',
          type: 'docs',
        },
        {
          title: 'OAuth 2.0 Explained — Okta',
          url: 'https://developer.okta.com/docs/concepts/oauth-openid/',
          type: 'docs',
        },
        {
          title: 'OAuth 2.0 and OpenID Connect — Auth0',
          url: 'https://www.youtube.com/watch?v=996OiexHze0',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'git-rebase-merge',
    title: 'Git Rebase vs Merge',
    category: 'Dev Tools',
    tags: ['git', 'workflow'],
    layers: {
      overview:
        'Git offers two primary ways to integrate changes from one branch into another: merge and rebase. A merge creates a merge commit that joins two branch histories, preserving the exact timeline of when work happened and when branches converged. The history shows parallel development explicitly, which is useful for auditing and understanding team workflow. A rebase replays your commits on top of another branch tip, producing a linear history as if you had started from the latest main all along. The result is cleaner logs and easier bisecting, but rebase rewrites commit SHAs — it changes history. The golden rule: never rebase commits that others have already pulled. Rebase locally before opening a pull request for a tidy commit series; merge (or squash-merge) on the shared main branch according to team policy. Interactive rebase (`git rebase -i`) lets you squash, reorder, or edit commits before sharing. Conflicts during rebase are resolved commit-by-commit rather than in one merge commit. In interviews and on teams, showing you understand both tools — and when each is appropriate — signals mature version control habits rather than dogmatic preference for one command.',
      explain:
        'Merge: `git checkout main && git merge feature` — creates merge commit, non-destructive, safe for shared branches. Rebase: `git checkout feature && git rebase main` — replays feature commits onto main tip, linear history, rewrites SHAs. Squash-merge on GitHub combines all PR commits into one on main. Use rebase to update a feature branch with latest main before review. Use merge when integrating long-lived shared branches. Conflict resolution during rebase requires fixing each replayed commit separately.',
      links: [
        {
          title: 'Git merge vs rebase — Atlassian',
          url: 'https://www.atlassian.com/git/tutorials/merging-vs-rebasing',
          type: 'article',
        },
        {
          title: 'Git Merge vs Rebase — GitKraken',
          url: 'https://www.youtube.com/watch?v=CRlXDDmjk1E',
          type: 'youtube',
        },
        {
          title: 'git-rebase — Git documentation',
          url: 'https://git-scm.com/docs/git-rebase',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'caching',
    title: 'Caching Strategies',
    category: 'System Design',
    tags: ['redis', 'performance'],
    layers: {
      overview:
        'Caching stores copies of data closer to where it is needed so future requests are served faster and backend load drops. Almost every scalable system uses caching at multiple layers: browser cache, CDN edge nodes, application in-memory cache (Redis or Memcached), and database query cache. The core idea is trading freshness for speed — you accept that data might be slightly stale in exchange for lower latency and fewer expensive operations. Cache-aside (lazy loading) is the most common pattern: the app checks the cache first, on miss it reads from the database and writes to cache. Write-through pushes every write to cache and DB together; write-behind batches writes asynchronously for higher throughput but riskier consistency. TTL (time-to-live) evicts entries after a set duration. LRU evicts least recently used items when memory is full. Cache invalidation is famously hard — when source data changes, stale cache entries must be updated or deleted. In interviews, mention what you cache (hot keys, session data, API responses), where it lives, eviction policy, and how you handle invalidation. A CDN caches static assets globally. Redis caches computed results and session state in memory with sub-millisecond reads.',
      explain:
        'Cache-aside flow: GET → check Redis → hit return; miss → query DB → set Redis → return. Watch for cache stampede: many requests miss at once when a hot key expires — use locking or stale-while-revalidate. Write-through keeps cache and DB in sync on every write but adds latency. Write-behind is fast but can lose data on crash. Choose TTL based on how stale data can be. Monitor hit rate — below 80% may mean wrong keys or TTL too short. Redis supports strings, hashes, sorted sets; Memcached is simpler key-value only.',
      links: [
        {
          title: 'Caching strategies — AWS',
          url: 'https://aws.amazon.com/caching/',
          type: 'docs',
        },
        {
          title: 'System Design: Caching — Hussein Nasser',
          url: 'https://www.youtube.com/watch?v=U3rYg0KP_Wc',
          type: 'youtube',
        },
        {
          title: 'Cache-Aside Pattern — Microsoft Azure Architecture',
          url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'message-queues',
    title: 'Message Queues',
    category: 'System Design',
    tags: ['async', 'kafka'],
    layers: {
      overview:
        'Message queues decouple producers from consumers: one service publishes a message to a queue or topic, and another service processes it asynchronously without the producer waiting. This pattern improves reliability, scalability, and resilience in distributed systems. If the consumer is down, messages accumulate safely in the queue instead of being lost. If traffic spikes, producers keep publishing while consumers scale independently to drain the backlog. Common use cases include order processing, email notifications, image transcoding, audit logs, and event-driven microservices. Popular systems include RabbitMQ (traditional message broker with exchanges and routing), Apache Kafka (distributed commit log optimized for high throughput and replay), Amazon SQS (managed queue), and Redis Streams. Queues support at-least-once delivery (messages may duplicate — consumers must be idempotent) or exactly-once semantics with more complexity. Dead-letter queues hold messages that fail processing repeatedly for debugging. In system design interviews, introduce a queue when you need async work, burst handling, or loose coupling between services. Contrast push vs pull models and explain why ordering, durability, and replay requirements drive technology choice.',
      explain:
        'Point-to-point queue: one consumer per message (task distribution). Pub/sub topic: multiple subscribers each get a copy (events). Kafka partitions enable parallel consumption while preserving order within a partition. Consumers track offset for replay. Idempotency matters: processing the same message twice must not double-charge a customer. Back-pressure: slow consumers grow queue depth — monitor lag. Choose RabbitMQ for complex routing; Kafka for event streaming and analytics pipelines; SQS when you want managed simplicity.',
      links: [
        {
          title: 'What is a message queue? — IBM',
          url: 'https://www.ibm.com/think/topics/message-queues',
          type: 'article',
        },
        {
          title: 'Apache Kafka in 6 minutes — KRAZAM',
          url: 'https://www.youtube.com/watch?v=aj9TMJZ0ZeQ',
          type: 'youtube',
        },
        {
          title: 'RabbitMQ tutorials — official docs',
          url: 'https://www.rabbitmq.com/tutorials',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    category: 'DSA',
    tags: ['algorithms', 'interviews'],
    layers: {
      overview:
        'Binary search is an efficient algorithm for finding a target in a sorted collection by repeatedly halving the search space. Instead of scanning every element linearly in O(n) time, binary search compares the target to the middle element: if equal, done; if smaller, search the left half; if larger, search the right half. Each step eliminates half the remaining elements, giving O(log n) time complexity. The prerequisite is that data must be sorted (or you are searching on a monotonic predicate). Binary search appears in many forms beyond simple arrays: finding insertion position, searching rotated arrays, minimizing the maximum in allocation problems, and binary search on answer (if you can check feasibility in O(n), you can binary search the answer space). Off-by-one errors with mid calculation and loop boundaries are the most common bugs — use `left + (right - left) / 2` to avoid overflow and be precise about inclusive vs exclusive bounds. In interviews, state the invariant clearly: "everything left of `lo` is too small; everything right of `hi` is too big." Master template variations and you unlock dozens of medium-hard problems.',
      explain:
        'Classic template: `lo=0, hi=n-1`, while `lo <= hi`, `mid = lo + (hi-lo)/2`, compare and narrow. For "first true in boolean array" use `hi = n` exclusive and `while lo < hi`. Binary search on answer: if minimizing max pages, check if allocation with mid pages is feasible, then try smaller. Never use `(lo+hi)/2` in languages where overflow matters. Sorted array, rotated sorted array, search insert position, and sqrt via binary search are must-practice variants.',
      links: [
        {
          title: 'Binary search — Khan Academy',
          url: 'https://www.khanacademy.org/computing/computer-science/algorithms/binary-search/a/binary-search',
          type: 'article',
        },
        {
          title: 'Binary Search — William Lin (NeetCode)',
          url: 'https://www.youtube.com/watch?v=s4DPM8ct1pI',
          type: 'youtube',
        },
        {
          title: 'Binary Search — LeetCode Explore',
          url: 'https://leetcode.com/explore/learn/card/binary-search/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'bfs-dfs',
    title: 'BFS vs DFS',
    category: 'DSA',
    tags: ['graphs', 'trees'],
    layers: {
      overview:
        'Breadth-First Search (BFS) and Depth-First Search (DFS) are the two fundamental ways to traverse graphs and trees. BFS explores level by level using a queue: visit all neighbors of the current node before moving deeper. It finds the shortest path in unweighted graphs and is ideal for "minimum steps" problems. DFS goes as deep as possible along one branch before backtracking, using a stack (or recursion). It is natural for exploring all paths, detecting cycles, topological sort, and connected components. On a tree, preorder DFS visits root then subtrees; level-order BFS visits row by row. Time complexity for both is O(V + E) for a graph with V vertices and E edges, assuming adjacency list representation. Space: BFS queue can hold an entire level (O(width)); DFS recursion depth equals tree height (O(height)) — skewed trees can stack overflow without iterative stack. In interviews, pick BFS when shortest path or level-by-level processing matters; pick DFS when you need exhaustive exploration, backtracking, or recursive structure. Many problems use visited sets to avoid revisiting nodes in cyclic graphs.',
      explain:
        'BFS template: queue with start node, while queue not empty, process front, enqueue unvisited neighbors. DFS recursive: mark visited, recurse on neighbors. DFS iterative: explicit stack. On grids, four-directional movement is a implicit graph. Multi-source BFS starts from many nodes (rotting oranges). DFS with backtracking: try choice, recurse, undo. Union-Find handles connectivity without explicit traversal sometimes.',
      links: [
        {
          title: 'Graph Traversals — Visualgo',
          url: 'https://visualgo.net/en/dfsbfs',
          type: 'article',
        },
        {
          title: 'BFS vs DFS — mycodeschool',
          url: 'https://www.youtube.com/watch?v=92S4zgXN17o',
          type: 'youtube',
        },
        {
          title: 'Depth-first search — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Depth-first_search',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    category: 'DSA',
    tags: ['algorithms', 'optimization'],
    layers: {
      overview:
        'Dynamic programming (DP) is a technique for solving optimization problems by breaking them into overlapping subproblems and storing results to avoid redundant computation. It applies when a problem has optimal substructure (optimal solution built from optimal subsolutions) and overlapping subproblems (same subproblem solved many times in naive recursion). Classic examples include Fibonacci, knapsack, longest common subsequence, coin change, and edit distance. Two implementation styles dominate: top-down memoization (recursion plus cache) and bottom-up tabulation (fill a table iteratively). Recognizing DP in interviews starts with asking: "Can I define a state? Do choices at step i depend on earlier decisions? Will I revisit the same state?" Draw the recurrence relation before coding. Space can often be optimized from O(n²) to O(n) when only recent rows matter. DP problems intimidate many candidates, but a structured approach — define state, base cases, transition, order of computation — makes them manageable. Start with 1D problems (climbing stairs, house robber) before 2D grids (unique paths, LCS).',
      explain:
        'Steps: (1) Define `dp[i]` meaning precisely. (2) Write recurrence from smaller states. (3) Set base cases. (4) Decide iteration order. (5) Return answer from table. Top-down: `memo.get(key) ?? compute`. Bottom-up: nested loops filling table. Knapsack 0/1: each item once per row. Unbounded knapsack: inner loop same row. LCS: if chars match take diagonal+1 else max(left, up). Track whether problem needs path reconstruction or just value.',
      links: [
        {
          title: 'Dynamic Programming — CP-Algorithms',
          url: 'https://cp-algorithms.com/dynamic_programming/intro-to-dp.html',
          type: 'article',
        },
        {
          title: 'Dynamic Programming Explained — freeCodeCamp',
          url: 'https://www.youtube.com/watch?v=oBt53YeBZn0',
          type: 'youtube',
        },
        {
          title: 'Dynamic Programming — LeetCode Explore',
          url: 'https://leetcode.com/explore/learn/card/dynamic-programming/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'closures',
    title: 'JavaScript Closures',
    category: 'JavaScript',
    tags: ['scope', 'functions'],
    layers: {
      overview:
        'A closure is a function that retains access to variables from its lexical scope even after the outer function has finished executing. In JavaScript, inner functions "close over" the environment in which they were created, keeping those bindings alive. This is not a special syntax — it falls out of how scopes and garbage collection interact. Closures power callbacks, event handlers, partial application, module patterns, and React hooks. A classic example: a function factory that returns a counter, each call incrementing a private variable held in closure. Closures also cause common bugs: loops with `var` creating functions that all share the same index (fix with `let` or IIFE). Memory leaks can occur if closures hold references to large objects longer than needed. In interviews, explain that closure = function + reference to outer scope. Demonstrate practical use: debounce, throttle, memoization, and data privacy without classes. Understanding closures connects directly to `this` binding, arrow functions (which do not have their own `this`), and why hooks in React must follow rules of hooks — each render closes over that render\'s state.',
      explain:
        'Lexical scope: inner function sees variables declared in outer blocks at definition time, not call time. Arrow functions inherit `this` lexically; regular functions get `this` from call site. Module pattern: IIFE returns public API, private vars hidden in closure. Debounce: inner setTimeout closes over timer id. Memory: null out references when done. Classic interview loop: `for (var i=0; i<3; i++) setTimeout(() => console.log(i), 0)` prints 3 three times — use `let i` instead.',
      links: [
        {
          title: 'Closures — MDN',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures',
          type: 'docs',
        },
        {
          title: 'JavaScript Closures — Fireship',
          url: 'https://www.youtube.com/watch?v=3a0I8ICR1Vg',
          type: 'youtube',
        },
        {
          title: 'A simple explanation of closures — JavaScript.info',
          url: 'https://javascript.info/closure',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'sql-vs-nosql',
    title: 'SQL vs NoSQL',
    category: 'Databases',
    tags: ['data modeling', 'interviews'],
    layers: {
      overview:
        'SQL databases (PostgreSQL, MySQL) are relational: data lives in tables with fixed schemas, rows linked by foreign keys, queried with structured SQL. ACID transactions, joins, and strong consistency make them the default for financial systems, inventory, and anything where relationships and integrity rules matter. NoSQL is an umbrella term for non-relational stores optimized for different tradeoffs: document databases (MongoDB) store flexible JSON-like documents; key-value stores (Redis, DynamoDB) optimize simple lookups; wide-column stores (Cassandra) scale writes horizontally; graph databases (Neo4j) model relationships natively. NoSQL often favors horizontal scaling, schema flexibility, and partition tolerance over multi-table joins. The "SQL vs NoSQL" debate is outdated — choose based on access patterns. Need complex queries across entities with transactions? SQL. Need massive scale on simple key access with tunable consistency? NoSQL. Many production systems use both: PostgreSQL for core business data, Redis for cache, Elasticsearch for search. In interviews, avoid religious answers; describe data shape, read/write ratio, consistency needs, and how you would evolve schema over time.',
      explain:
        'SQL strengths: JOINs, ACID, mature tooling, ad-hoc analytics queries. SQL weaknesses: horizontal scaling harder, rigid schema migrations at scale. Document DB: embed related data, avoid joins, accept duplication. Key-value: O(1) lookup, limited query patterns. Pick SQL when invariants and relations dominate. Pick document when schema varies per record and you read by id. Consider CQRS: write to SQL, read from denormalized cache or search index.',
      links: [
        {
          title: 'SQL vs NoSQL — AWS',
          url: 'https://aws.amazon.com/nosql/',
          type: 'docs',
        },
        {
          title: 'SQL vs NoSQL Explained — IBM Technology',
          url: 'https://www.youtube.com/watch?v=Ru4lEmh3Fy0',
          type: 'youtube',
        },
        {
          title: 'NoSQL databases — MongoDB docs',
          url: 'https://www.mongodb.com/resources/basics/databases/nosql-explained',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'database-indexes',
    title: 'Database Indexes',
    category: 'Databases',
    tags: ['performance', 'sql'],
    layers: {
      overview:
        'A database index is a data structure that speeds up lookups on a column (or set of columns) at the cost of extra storage and slower writes. Without an index, finding a row means a full table scan — reading every row until a match is found. With a B-tree index (the default in PostgreSQL and MySQL InnoDB), the database traverses a balanced tree in O(log n) time to locate rows matching a WHERE clause or JOIN condition. Primary keys are indexed automatically; unique indexes enforce uniqueness. Composite indexes cover multiple columns — order matters: `(last_name, first_name)` helps queries filtering by last name but not first name alone. Indexes accelerate SELECT, WHERE, JOIN, and ORDER BY on indexed columns; every INSERT, UPDATE, and DELETE must also update indexes. Over-indexing hurts write performance and wastes disk. Partial indexes index a subset of rows (e.g. only active users). Covering indexes include all columns needed by a query so the database never touches the table heap. In interviews, explain when you would add an index, mention EXPLAIN plans, and note that indexes do not help every query — `%LIKE` prefixes, functions on columns, and low-cardinality columns may not benefit.',
      explain:
        'B-tree: range queries and equality both work. Hash index: equality only (PostgreSQL, limited). Composite index leftmost prefix rule: index `(a,b,c)` supports `a`, `a,b`, `a,b,c` filters. EXPLAIN ANALYZE shows seq scan vs index scan. Write amplification: each index doubles write work roughly. Drop unused indexes found via pg_stat_user_indexes. Unique index prevents duplicates at insert time.',
      links: [
        {
          title: 'PostgreSQL Indexes — official docs',
          url: 'https://www.postgresql.org/docs/current/indexes.html',
          type: 'docs',
        },
        {
          title: 'Database Indexing Explained — Hussein Nasser',
          url: 'https://www.youtube.com/watch?v=Hube2KtwpZQ',
          type: 'youtube',
        },
        {
          title: 'Use The Index, Luke — SQL indexing guide',
          url: 'https://use-the-index-luke.com/',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'dns',
    title: 'How DNS Works',
    category: 'Networking',
    tags: ['infrastructure', 'web'],
    layers: {
      overview:
        'The Domain Name System (DNS) translates human-readable domain names like `readfast.app` into IP addresses computers use to route traffic. It is a hierarchical, distributed database — not a single server — which makes it resilient at internet scale. When you type a URL, your browser checks its cache, then the OS cache, then asks a recursive resolver (often your ISP or 8.8.8.8). The resolver walks the tree: root servers point to TLD servers (`.com`), which point to authoritative nameservers for your domain, which return the final A or AAAA record. DNS uses UDP for small queries for speed; large responses may use TCP. TTL (time-to-live) on records controls how long resolvers cache answers before asking again — lower TTL speeds up DNS changes but increases query load. Record types include A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), and TXT (verification, SPF). DNS propagation delays explain why new domains take time to work globally. In interviews and on-call, DNS misconfiguration causes "site works for me but not others" bugs. Understanding DNS is essential for deploying apps, configuring CDNs, and debugging connectivity.',
      explain:
        'Query chain: browser → OS → recursive resolver → root → TLD → authoritative → answer. CNAME cannot coexist with other records on same name. Low TTL before migration speeds cutover. `dig`, `nslookup`, `host` debug resolution. DNSSEC adds authenticity but adoption varies. Common issues: wrong A record, expired domain, cached stale TTL, split-horizon DNS in corporate networks.',
      links: [
        {
          title: 'What is DNS? — Cloudflare',
          url: 'https://www.cloudflare.com/learning/dns/what-is-dns/',
          type: 'docs',
        },
        {
          title: 'DNS Explained — Hussein Nasser',
          url: 'https://www.youtube.com/watch?v=27r4BzujA6k',
          type: 'youtube',
        },
        {
          title: 'How DNS works — AWS',
          url: 'https://aws.amazon.com/route53/what-is-dns/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'jwt',
    title: 'JWT Tokens',
    category: 'Security',
    tags: ['auth', 'api'],
    layers: {
      overview:
        'JSON Web Token (JWT) is a compact, URL-safe format for representing claims between parties. A JWT has three Base64url-encoded parts separated by dots: header (algorithm and type), payload (claims like user id, roles, expiry), and signature (cryptographic proof the token was not tampered with). The server signs the token with a secret (HMAC) or private key (RSA/ECDSA); recipients verify with the secret or public key. JWTs are commonly used as stateless access tokens in APIs — the server does not store session data, it trusts a valid signed token on each request. This scales well across multiple servers but makes revocation harder than server-side sessions. Standard claims include `exp` (expiration), `iat` (issued at), and `sub` (subject). Important: JWTs are signed, not encrypted by default — anyone can read the payload, so never put secrets inside. Always use HTTPS in transit. Short-lived access tokens plus refresh tokens is a common pattern. In interviews, distinguish authentication (who) from authorization (what they can do), explain where to store tokens on web (httpOnly cookies vs memory), and note alternatives like opaque server-stored tokens.',
      explain:
        'Structure: `header.payload.signature`. Verify signature before trusting claims. Set short `exp` (15 min access common). Refresh token: long-lived, stored securely, exchanged for new access token. Revocation: maintain denylist or use short expiry only. Algorithm confusion attacks: always validate expected alg server-side. Do not store JWT in localStorage if XSS is a risk — httpOnly cookie is safer for browsers.',
      links: [
        {
          title: 'JSON Web Tokens — jwt.io introduction',
          url: 'https://jwt.io/introduction',
          type: 'docs',
        },
        {
          title: 'JWT Authentication — Web Dev Simplified',
          url: 'https://www.youtube.com/watch?v=7Q17ubqLfaM',
          type: 'youtube',
        },
        {
          title: 'RFC 7519 — JSON Web Token',
          url: 'https://www.rfc-editor.org/rfc/rfc7519',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'docker-basics',
    title: 'Docker Basics',
    category: 'Dev Tools',
    tags: ['containers', 'devops'],
    layers: {
      overview:
        'Docker packages an application and its dependencies into a container — a lightweight, isolated process that runs consistently across laptops, CI servers, and production. Unlike virtual machines, containers share the host OS kernel and start in seconds. An image is an immutable template built from a Dockerfile (layers of instructions: base image, install deps, copy code, set command). A container is a running instance of an image. Docker solved "works on my machine" by bundling runtime, libraries, and config together. Core commands: `docker build` creates an image, `docker run` starts a container, `docker ps` lists running containers, `docker compose` orchestrates multi-container apps (app plus database plus Redis). Volumes persist data beyond container lifetime; bind mounts link host directories for development. Docker Hub stores public images; private registries exist for teams. In interviews and on the job, explain containers vs VMs, image layering and caching, and why containers pair naturally with Kubernetes for orchestration at scale. For local dev, Docker Compose is often enough to spin up dependencies without installing Postgres or Redis natively.',
      explain:
        'Dockerfile: FROM base, WORKDIR, COPY, RUN install, CMD/ENTRYPOINT. Layers cache — order matters for build speed. `docker run -p 8080:80` maps ports. `-d` detached mode. `docker exec -it` shell into running container. Compose file defines services, networks, volumes in YAML. `.dockerignore` speeds builds like `.gitignore`. Multi-stage builds separate build and runtime for smaller production images.',
      links: [
        {
          title: 'Docker overview — official docs',
          url: 'https://docs.docker.com/get-started/overview/',
          type: 'docs',
        },
        {
          title: 'Docker Tutorial for Beginners — freeCodeCamp',
          url: 'https://www.youtube.com/watch?v=fqMOX6JJhGo',
          type: 'youtube',
        },
        {
          title: 'Docker Compose — official docs',
          url: 'https://docs.docker.com/compose/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'llm-basics',
    title: 'Large Language Models (LLMs)',
    category: 'AI',
    tags: ['genai', 'transformers'],
    layers: {
      overview:
        'Large Language Models are neural networks trained on vast text corpora to predict and generate language. Models like GPT, Claude, and Llama are built on the transformer architecture, which uses attention mechanisms to weigh relationships between tokens in a sequence — capturing context across long passages far better than earlier RNNs. Pre-training teaches general language patterns; fine-tuning or instruction-tuning aligns behavior for helpful chat and task completion. LLMs do not retrieve facts from a database — they generate statistically likely text conditioned on input, which means they can hallucinate confident-sounding falsehoods. Context windows define how much text fits in one request (thousands to millions of tokens in modern models). Parameters (billions to hundreds of billions) correlate with capability but also cost and latency. Temperature and top-p sampling control randomness in outputs. In production, LLMs power chatbots, code assistants, summarization, classification, and agentic workflows that call tools. For engineers, understanding tokens, prompts, limits, and failure modes (hallucination, prompt injection, cost) is as important as knowing any framework. LLMs are a platform layer — your app adds retrieval, guardrails, evaluation, and UX around the model.',
      explain:
        'Transformer blocks: self-attention + feed-forward layers stacked deeply. Tokens are subword pieces; billing is per token. System prompt sets behavior; user message is the task. Hallucination mitigation: RAG, citations, lower temperature, structured outputs, human review. Latency drivers: model size, context length, batching. Open vs closed models trade privacy, cost, and capability. Evaluate with golden datasets, not vibes alone.',
      links: [
        {
          title: 'Intro to Large Language Models — Andrej Karpathy',
          url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
          type: 'youtube',
        },
        {
          title: 'Attention Is All You Need — paper',
          url: 'https://arxiv.org/abs/1706.03762',
          type: 'article',
        },
        {
          title: 'What are LLMs? — IBM',
          url: 'https://www.ibm.com/think/topics/large-language-models',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    category: 'AI',
    tags: ['prompting', 'llm'],
    layers: {
      overview:
        'Prompt engineering is the practice of designing inputs to large language models so they produce reliable, useful outputs. Because models complete text rather than execute programs, how you phrase instructions dramatically affects quality. Effective prompts often include a clear role ("You are a senior backend engineer"), task description, constraints, output format (JSON, bullet list), and examples (few-shot prompting). Chain-of-thought prompting asks the model to reason step by step before answering, improving accuracy on math and logic tasks. Breaking complex work into smaller prompts — summarize, then extract, then format — beats one giant prompt. Negative instructions ("do not invent APIs") and explicit edge cases reduce errors. For production systems, prompts belong in version-controlled templates with variables, not scattered strings. Test prompts against regression suites when models update. Prompt injection is a security risk: untrusted user content can override system instructions — separate trusted system context from user data and validate outputs. Tool-calling agents extend prompts with function schemas the model can invoke. Prompt engineering is not a substitute for RAG when factual grounding matters, but it is essential for steering tone, structure, and task adherence across every LLM feature you ship.',
      explain:
        'Patterns: zero-shot (instruction only), few-shot (examples in prompt), chain-of-thought ("think step by step"). Use delimiters (XML tags, markdown headers) to separate sections. Specify output schema for parsing. Iterate: measure pass rate on eval set. Model-specific quirks: some follow JSON mode, some need repetition of format rules. Combine with system message for immutable policy; keep user input in user role only.',
      links: [
        {
          title: 'Prompt engineering guide — OpenAI',
          url: 'https://platform.openai.com/docs/guides/prompt-engineering',
          type: 'docs',
        },
        {
          title: 'ChatGPT Prompt Engineering for Developers — DeepLearning.AI',
          url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
          type: 'article',
        },
        {
          title: 'Prompt Engineering — freeCodeCamp',
          url: 'https://www.youtube.com/watch?v=_ZvnD73m40o',
          type: 'youtube',
        },
      ],
    },
  },
  {
    id: 'rag',
    title: 'RAG (Retrieval-Augmented Generation)',
    category: 'AI',
    tags: ['rag', 'embeddings'],
    layers: {
      overview:
        'Retrieval-Augmented Generation (RAG) grounds LLM answers in your own documents instead of relying solely on model memory. The pipeline: chunk your content (docs, wiki, tickets), embed each chunk into vectors, store in a vector database, then at query time embed the user question, retrieve top-k similar chunks, and inject them into the prompt as context for the model to synthesize an answer. RAG reduces hallucination on company-specific facts and lets answers cite sources. Key design choices include chunk size and overlap, embedding model, retrieval count, reranking, and how much context fits the model window. Hybrid search (keyword + vector) often beats pure semantic search for exact terms like SKUs or error codes. Evaluation metrics: faithfulness (answer supported by context), relevance, and retrieval recall. RAG complements fine-tuning: fine-tuning teaches style and format; RAG supplies fresh facts without retraining. Common stack: LangChain or LlamaIndex orchestration, Pinecone/pgvector/Weaviate storage, OpenAI or open embeddings. Failure modes include retrieving irrelevant chunks, duplicate chunks dominating context, and stale knowledge until re-indexing. For interview and product discussions, RAG is the standard pattern for "chat with your data" features in enterprise AI.',
      explain:
        'Steps: ingest → chunk → embed → index → query embed → retrieve → augment prompt → generate. Chunk 500–1500 tokens with overlap. Metadata filters (team, product) narrow search. Reranker model improves top results. Cite chunk ids in answers for trust. Refresh index on doc updates. Compare RAG vs long context: RAG scales cheaper for huge corpora.',
      links: [
        {
          title: 'Retrieval-augmented generation — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Retrieval-augmented_generation',
          type: 'article',
        },
        {
          title: 'RAG vs Fine-tuning — Pinecone',
          url: 'https://www.pinecone.io/learn/retrieval-augmented-generation/',
          type: 'article',
        },
        {
          title: 'Building RAG from Scratch — freeCodeCamp',
          url: 'https://www.youtube.com/watch?v=BrsocJb-fAo',
          type: 'youtube',
        },
      ],
    },
  },
]

export const topics = attachBucketIds(rawTopics)
