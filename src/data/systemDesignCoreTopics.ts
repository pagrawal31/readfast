import type { Topic } from '../types/topic'

export const systemDesignCoreTopics: Omit<Topic, 'bucketId'>[] = [
  {
    id: 'load-balancing',
    title: 'Load Balancing',
    category: 'System Design',
    tags: ['scalability', 'interviews'],
    layers: {
      overview:
        'Load balancing is the practice of distributing incoming network traffic across multiple backend servers so that no single machine becomes a bottleneck or single point of failure. In almost every production web application that runs at scale, clients do not connect directly to application servers. Instead, they connect to a load balancer, which acts as a reverse proxy and forwards each request to an appropriate node in a pool of healthy servers. The goal is simple: improve availability, handle traffic spikes gracefully, and allow horizontal scaling by adding more servers without changing the client-facing endpoint. Common placement is at the edge of your system — between users and your app tier, or between your app tier and internal services. Load balancers perform health checks on backends and automatically stop sending traffic to nodes that fail. They can operate at Layer 4 (TCP/UDP, routing by IP and port) or Layer 7 (HTTP, routing by URL path, headers, or cookies). Algorithms like round robin, least connections, and IP hash determine which server handles each request. Session stickiness may be required when server memory holds user state. In system design interviews, load balancers are often the first component you draw after the client. Understanding them is foundational to discussing scalability, fault tolerance, and high availability.',
      explain:
        'Load balancing sits at the center of almost every scalable system design interview. Once you draw more than one application server, the interviewer expects you to justify how traffic reaches them. Round robin cycles requests through backends in order — simple and fair when machines are homogeneous and request latency is similar. Weighted round robin assigns more traffic to larger instances — a 4-vCPU box might get weight 4 while a 2-vCPU box gets weight 2. Least connections is smarter when request duration varies: a server finishing a quick cache lookup should not wait behind one running a 3-second report query. IP hash or cookie-based stickiness pins a client to one backend when session state still lives in process memory. The production-grade fix is externalizing sessions to Redis so any node can serve any user, but stickiness remains a common bridge during legacy migrations.\n\nLayer 4 balancers route TCP and UDP packets by IP address and port without inspecting HTTP payloads. AWS Network Load Balancer handles millions of connections with microsecond-scale overhead, TLS pass-through, and non-HTTP protocols like MQTT. Layer 7 balancers terminate HTTP, read headers, paths, and cookies, and route intelligently. You might send `/api/v1/*` to your app pool, `/static/*` to object storage, and WebSocket upgrades to dedicated nodes. NGINX, HAProxy, and AWS Application Load Balancer excel here. A single public domain can hide dozens of internal microservices through path-based routing.\n\nHealth checks transform a diagram into something deployable. The balancer periodically hits `/health` or `/ready` on each backend. Failures remove a node from rotation; recovery re-adds it. Tune carefully: aggressive thresholds cause flapping during rolling deploys when old and new processes briefly coexist; lenient thresholds leave users hitting dead servers for minutes. Connection draining is the graceful deploy pattern — mark a node unhealthy, let in-flight requests finish, deploy the new version, then re-register.\n\nThe load balancer itself must not become a single point of failure. Run active-passive or active-active pairs across availability zones with DNS failover or a floating virtual IP. Pair backends with auto-scaling so new instances register automatically when CPU or request rate crosses thresholds. Global Server Load Balancing routes users to the nearest healthy region. In interviews, name your algorithm with reasoning tied to workload shape, distinguish L4 from L7 with concrete examples, explain sticky sessions versus externalized state, and walk through what happens when a node dies mid-request.',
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
    id: 'caching',
    title: 'Caching Strategies',
    category: 'System Design',
    tags: ['redis', 'performance'],
    layers: {
      overview:
        'Caching stores copies of data closer to where it is needed so future requests are served faster and backend load drops. Almost every scalable system uses caching at multiple layers: browser cache, CDN edge nodes, application in-memory cache (Redis or Memcached), and database query cache. The core idea is trading freshness for speed — you accept that data might be slightly stale in exchange for lower latency and fewer expensive operations. Cache-aside (lazy loading) is the most common pattern: the app checks the cache first, on miss it reads from the database and writes to cache. Write-through pushes every write to cache and DB together; write-behind batches writes asynchronously for higher throughput but riskier consistency. TTL (time-to-live) evicts entries after a set duration. LRU evicts least recently used items when memory is full. Cache invalidation is famously hard — when source data changes, stale cache entries must be updated or deleted. In interviews, mention what you cache (hot keys, session data, API responses), where it lives, eviction policy, and how you handle invalidation. A CDN caches static assets globally. Redis caches computed results and session state in memory with sub-millisecond reads.',
      explain:
        'Caching trades freshness for speed at almost every layer of a scalable system, and it appears in nearly every system design interview. Browser caches store static assets locally. CDNs cache HTML, images, and API responses at edge nodes geographically close to users. Application caches like Redis hold hot database rows, session state, and precomputed results in memory with sub-millisecond reads. The core questions are always the same: what do you cache, where does it live, how long is it valid, and how do you invalidate it when source data changes?\n\nCache-aside (lazy loading) is the most common application pattern. On read: check Redis first; on hit, return immediately; on miss, query the database, write the result to Redis with a TTL, then return. On write: update the database, then delete or update the cache entry — delete is safer when updates are partial. The application owns cache logic explicitly, which keeps the database unaware of caching but requires discipline on every write path. Write-through pushes every write to cache and database together — strong consistency but higher write latency. Write-behind batches writes asynchronously for throughput, risking data loss on crash.\n\nEviction policies matter when memory is finite. TTL expires entries after a set duration — choose based on staleness tolerance (product catalog: minutes; user session: hours). LRU evicts least recently used keys when memory fills. Monitor hit rate: below 80% often means wrong keys, TTL too short, or caching data that is never re-read. Cache stampede is a classic failure mode: a hot key expires and hundreds of concurrent requests all miss simultaneously, hammering the database. Mitigate with request coalescing (one thread rebuilds while others wait), probabilistic early expiration, or stale-while-revalidate serving slightly old data while refreshing in background.\n\nRedis supports strings, hashes, sorted sets, and pub/sub — pick structures matching access patterns. Memcached is simpler pure key-value with multi-threaded performance. Cache key design matters: include version numbers and tenant IDs to prevent cross-tenant leaks. For computed aggregates like leaderboards or trending lists, precompute on write or refresh on a schedule rather than caching expensive queries on every read.\n\nIn system design interviews, draw cache between app and database, name your pattern, discuss invalidation on writes, and mention CDN for static assets separately from Redis for dynamic hot keys. Multi-layer caching compounds benefits — browser avoids network, CDN reduces origin load globally, Redis shields the database from repeated identical queries. Always tie TTL and invalidation strategy to product tolerance for staleness.',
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
        'Message queues decouple producers from consumers: the producer publishes a message and moves on without waiting for processing to finish. This pattern improves reliability, absorbs traffic spikes, and lets teams deploy services independently. If the email service is down, order confirmation messages accumulate safely in the queue instead of failing the checkout API with a 503. When Black Friday traffic spikes, producers keep publishing while consumers scale out to drain the backlog at their own pace. The producer never blocks on downstream slowness — a core property that makes queues essential in microservice architectures.\n\nTwo delivery models dominate. Point-to-point queues deliver each message to exactly one consumer — ideal for task distribution like processing a payment or transcoding a video. Pub/sub topics broadcast each message to every subscriber — ideal for domain events where order.placed triggers inventory, analytics, and notification services independently. RabbitMQ excels at complex routing with exchanges, bindings, and dead-letter queues. Apache Kafka treats messages as an append-only commit log partitioned for parallel consumption — order is preserved within a partition, not globally. Consumers track offsets, enabling replay for analytics or reprocessing after bug fixes.\n\nDelivery guarantees drive implementation complexity. At-least-once delivery may duplicate messages — consumers must be idempotent. Processing the same payment message twice must not double-charge. Use idempotency keys stored in the database: if order_id was already processed, skip. Exactly-once semantics require transactional outbox patterns or Kafka transactions — heavier but necessary for some financial flows. Dead-letter queues hold messages that fail processing repeatedly, isolating poison pills from blocking the main queue.\n\nMonitor queue depth and consumer lag obsessively. A growing backlog signals under-provisioned consumers or a stuck handler. Back-pressure prevents producers from overwhelming a slow downstream service — some brokers reject publishes when queues exceed thresholds. In interviews, introduce a queue when you need async work, burst absorption, or loose coupling between services.\n\nThe transactional outbox pattern solves dual-write problems: write business data and an outbox row in the same database transaction, then a separate relay process publishes outbox rows to the queue. This guarantees the message is never lost if the DB commit succeeds. Contrast RabbitMQ (flexible routing, moderate throughput) with Kafka (high throughput, replay, stream processing) with SQS (managed simplicity, no ops). Name your delivery guarantee and explain how consumers handle duplicates.',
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
]
