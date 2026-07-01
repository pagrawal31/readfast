import type { Topic } from '../types/topic'
import { attachBucketIds } from '../lib/attachBucketIds'
import { dsaTopics } from './dsaTopics'
import { aiTopics } from './aiTopics'
import { aiBasicsTopics } from './aiBasicsTopics'
import { systemDesignTopics } from './systemDesignTopics'

const rawTopics: Omit<Topic, 'bucketId'>[] = [
  {
    id: 'hash-tables',
    title: 'Hash Tables',
    category: 'DSA',
    tags: ['data structures', 'O(1)'],
    layers: {
      overview:
        'A hash table is a fundamental data structure that stores key-value pairs and provides average-case constant-time lookup, insertion, and deletion. Instead of searching through a list sequentially, a hash table uses a hash function to compute an index into an array of buckets from a given key. This makes it the workhorse behind dictionaries, caches, database indexes, and countless interview problems. When two keys map to the same bucket, a collision occurs. Common resolution strategies are chaining (each bucket holds a linked list or tree of entries) and open addressing (probe for the next empty slot). The load factor — the ratio of entries to buckets — determines when to resize and rehash; typical thresholds are around 0.7 to keep performance predictable. In JavaScript, plain objects and Map both rely on hash-table-like structures under the hood, though Map is preferred for arbitrary keys and frequent updates. Worst-case complexity degrades to O(n) if every key collides, but good hash functions and resizing keep operations near O(1) in practice. Hash tables appear constantly in coding interviews: Two Sum, grouping anagrams, frequency counting, and LRU cache (hash map plus doubly linked list). Understanding how hashing, collisions, and resizing work separates surface-level answers from strong ones.',
      explain:
        'A hash table answers one question with remarkable speed: given a key, where is its value? A hash function maps each key to an integer bucket index in an underlying array. The function must be deterministic — the same key always produces the same index — and distribute keys uniformly to minimize collisions. When two distinct keys land in the same bucket, chaining resolves this by storing a linked list at each index; open addressing probes forward when a slot is occupied, using tombstone markers on deletion. JavaScript Map and plain objects both use hash-table-like structures, though Map accepts any key type and preserves insertion order.\n\nPerformance depends on load factor: stored entries divided by bucket count. As the table fills beyond roughly 0.7, collisions increase and average lookup degrades toward O(n). Production implementations resize — allocate a larger array, rehash every entry into fresh buckets. Amortized over many inserts, individual operations stay O(1) average case. In interviews, state average-case O(1), then acknowledge the O(n) worst case when an adversary crafts colliding keys. This two-number answer signals you understand both theory and practice.\n\nHash tables dominate coding interviews because countless problems reduce to counting, grouping, or constant-time lookup. Two Sum stores each number\'s complement as you scan left to right. Group Anagrams keys words by sorted characters or a 26-element frequency signature. LRU Cache combines a hash map for O(1) node lookup with a doubly linked list for O(1) eviction ordering. Sliding-window substring problems track character counts in a map. The signal phrase: "Have I seen this before?" or "How many times does each key appear?"\n\nSubtle pitfalls catch candidates. Mutable objects as keys are dangerous: if hashable fields change after insertion, the entry becomes unreachable — a silent leak. Prefer strings, numbers, or frozen objects. When keys are bounded small integers (26 lowercase letters), a fixed-size array often beats a map with less overhead. Chaining is simpler to implement in whiteboard settings than open addressing.\n\nInterview follow-ups ask about iteration order and real-world usage. JavaScript Map preserves insertion order. Concurrent hash maps in Java use fine-grained locking. Database indexes, DNS caches, and compiler symbol tables all rely on the same core idea — fast key-to-value resolution at scale. When an interviewer asks "why not just use an array?", explain that arrays give O(n) lookup by value while hash tables give O(1) average lookup by key.',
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
        'The event loop is the mechanism that lets single-threaded JavaScript handle timers, network I/O, and user input without freezing. Synchronous code runs on the call stack until the current function returns. When you call setTimeout, fetch, or fs.readFile, the runtime delegates slow work to the environment — Web APIs in browsers, libuv thread pool in Node — and registers a callback for later. That callback enters a queue and waits until the call stack is empty. A tight synchronous loop blocks every click handler, timer, and Promise resolution because nothing else gets a turn.\n\nQueue priority drives every event-loop interview question. Microtasks — Promise.then handlers, queueMicrotask callbacks, async/await continuations, and MutationObserver — drain completely after each macrotask finishes. Macrotasks — setTimeout, setInterval, I/O callbacks, setImmediate in Node — run one at a time, then all pending microtasks, then the next macrotask. Classic puzzle: console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C")); console.log("D") prints A, D, C, B. Synchronous first, microtasks second, macrotasks last. await desugars to Promise.then — code after await schedules as a microtask.\n\nNode.js adds layers beyond the browser model. process.nextTick callbacks run before other microtasks — useful for deferring work but dangerous if recursed indefinitely and starves I/O. setImmediate fires in the check phase after poll-phase I/O callbacks. libuv uses a thread pool for file system and DNS operations; fs.readFile does not block the main thread but its callback still runs on it. Blocking the main thread in Node delays server throughput.\n\nPractical patterns depend on this timing. Debounce and throttle use setTimeout, firing as macrotasks after synchronous handlers complete. React 18 batches state updates within event handlers. For CPU-heavy work like image processing or large CSV parsing, offload to Web Workers in browsers or worker_threads in Node so the main thread stays responsive.\n\nExtended puzzles include nested Promise chains, async functions with await inside loops, and requestAnimationFrame in browsers. rAF callbacks run before the next repaint, after microtasks from the previous frame. Draw the stack and queue state line by line — execution order becomes predictable. Microtask starvation from infinite Promise chains can freeze a page even without synchronous blocking. In Node servers, the same starvation pattern delays response to every concurrent client waiting on the event loop. Understanding setTimeout(0) is not truly immediate — it schedules a macrotask after the current call stack and all microtasks drain.',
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
        'CAP is one of the most misquoted concepts in system design interviews, so precision earns immediate credibility. The theorem states that when a network partition occurs — nodes cannot communicate reliably — a distributed data store cannot simultaneously guarantee both consistency and availability. It must choose one. Consistency in CAP means linearizability: every read returns the most recent successful write or an error. Availability means every request to a non-failing node receives a non-error response, without guaranteeing the data is current. Partition tolerance is not optional in real distributed systems; networks fail, switches misbehave, and availability zones go dark.\n\nCAP describes behavior during partition, not normal operation. When networking is healthy, well-designed systems often deliver both consistency and availability. The forced tradeoff appears only when the network splits. CP systems may reject reads or writes to avoid serving stale data — a ZooKeeper cluster electing a single leader and refusing ambiguous writes during split-brain is the classic example. AP systems stay online on both sides of the partition, accepting writes that may diverge, then reconciling later through last-write-wins timestamps, vector clocks, or application-level merge functions.\n\nPACELC extends CAP for richer interview discussion: if Partition, choose Availability or Consistency; Else during normal operation, choose Latency or Consistency. A PostgreSQL primary with synchronous replication waits for replica acknowledgment before confirming writes — lower latency is sacrificed for consistency. An asynchronous replica returns faster but may serve stale reads. Multi-region deployments face this constantly: strong cross-region consistency adds round-trip latency on every write, which is why global social feeds accept eventual consistency while bank ledgers do not.\n\nApply CAP concretely by asking product questions first. Can this feature tolerate stale reads? A like counter on social media can; an account balance or inventory count cannot. Cassandra offers tunable consistency per query — ONE for speed, QUORUM for majority agreement, ALL for strongest guarantees. Mention conflict resolution for AP systems: what happens when two users edit the same document from opposite sides of a partition? CRDTs, operational transforms, or explicit merge UI each solve this differently.\n\nAvoid labeling entire databases as permanently "CP" or "AP" — most offer per-request knobs. Martin Kleppmann argues CAP oversimplifies modern systems that provide multiple consistency levels simultaneously. The mature interview answer uses CAP as a conversation starter, then drills into replication factor, quorum size, read-your-writes guarantees, and what your on-call runbook says when an entire region goes offline.',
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
        'TCP and UDP operate at the transport layer — above IP, which handles routing, and below application protocols like HTTP and DNS. TCP is connection-oriented and reliable. Before data flows, client and server complete a three-way handshake: SYN, SYN-ACK, ACK. Every byte is sequenced, acknowledged, and retransmitted if lost. The receiver advertises a window size for flow control, preventing a fast sender from overwhelming a slow receiver. Congestion control algorithms like Cubic and BBR adapt sending rates to network conditions. The result is an ordered, duplicate-free byte stream — ideal for web pages, file downloads, and REST APIs where correctness matters more than raw speed.\n\nUDP is connectionless and minimal. You fire a datagram with no guarantee of delivery, ordering, or duplicate-free arrival. There is no handshake and no built-in retransmission — lower latency and no head-of-line blocking. If one packet is lost, subsequent packets still arrive immediately. Live video, VoIP, online gaming, and DNS queries exploit this: dropping one video frame is acceptable; waiting for retransmission is not. QUIC builds on UDP for HTTP/3, adding encryption, stream multiplexing, and connection migration.\n\nChoosing between them is a product decision, not a purity contest. HTTPS traditionally runs over TCP because garbled HTML is unusable. A stock ticker pushing prices every 100ms might prefer UDP or WebSockets to avoid stale quotes caused by TCP retransmission delays. DNS uses UDP for small queries — one round trip, minimal overhead — but falls back to TCP when responses exceed the traditional 512-byte limit.\n\nIn interviews, name the OSI layer, give concrete protocol examples, and explain where TLS sits — typically above TCP, encrypting the byte stream after the handshake. Head-of-line blocking is a key differentiator: in TCP, one lost packet stalls the entire connection; QUIC multiplexes independent streams so one slow stream does not block others. tcpdump and Wireshark reveal TCP retransmissions and window stalls.\n\nPort numbers multiplex many connections on one host — HTTP on 80, HTTPS on 443, PostgreSQL on 5432. A socket is uniquely identified by (source IP, source port, destination IP, destination port). NAT devices track these tuples to route return traffic. Tracing the full stack — IP packet, TCP segment, TLS record, HTTP message — helps pinpoint where latency originates when users report slow page loads. UDP issues usually point to application-level packet loss handling or firewall rules blocking ports.',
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
        'REST models your domain as resources identified by URLs. GET /users/123 retrieves a user; POST /orders creates an order; PUT or PATCH updates fields; DELETE removes. HTTP verbs, status codes, and Cache-Control headers carry semantics that browsers, CDNs, and API gateways understand natively. GET responses can be cached at the edge, reducing origin load globally. The weakness is data shape rigidity: a mobile home screen needing a user name, avatar, and three recent orders either over-fetches full objects or under-fetches through chained REST calls. Versioning via /v2/users works but fragments your API surface over years of evolution.\n\nGraphQL inverts control. Clients POST a typed query to a single endpoint describing exactly which fields and nested objects they need. One request can fetch a user and their recent orders with only required fields — no waterfall of round trips. The schema is strongly typed, enabling auto-generated client SDKs and introspection-driven documentation. This shines when iOS, Android, and web clients need different data shapes from the same underlying graph. Costs are real: HTTP-level caching breaks because every query body differs. You must guard against expensive nested queries with depth limits, complexity scoring, and persisted queries approved for production.\n\nThe N+1 problem is classic GraphQL interview fodder. Resolving a list of authors and then fetching each author\'s books individually means one query plus N database round trips. DataLoader solves this by batching: collect all author IDs during a single tick, issue one WHERE id IN (...), and map results back to each resolver. Without batching, GraphQL servers melt under load on any list field. REST avoids N+1 at the API layer but pushes the problem to clients making multiple calls.\n\nNeither replaces the other. REST remains the default for public APIs, webhook callbacks, CDN-friendly static resources, and simple CRUD where caching matters. GraphQL fits product apps you control where frontend teams iterate quickly on data requirements. Hybrid architectures are common: REST for file uploads and third-party integrations, GraphQL for complex dashboard views. gRPC with Protocol Buffers is a third option for internal microservice communication where JSON overhead and schema enforcement matter.\n\nIn interviews, drive the decision from access patterns, not hype. Ask: who owns the client? How diverse are data needs? Does CDN caching matter? Is the API public or internal? The strongest answers compare all three options against specific constraints — client diversity, caching strategy, team expertise, and operational complexity — rather than declaring one winner universally.',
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
        'OAuth 2.0 solves delegated authorization: a user grants a third-party application limited access to their resources on another service without sharing their password. Clicking "Sign in with Google" and consenting to calendar read access involves four roles. The user is the resource owner. Your app is the client. Google\'s authorization server issues tokens after consent. Google\'s APIs are the resource server. OAuth answers "what can this app do?" — not "who is this user?" OpenID Connect adds authentication on top via an id_token containing profile claims like email and sub (subject identifier).\n\nThe Authorization Code flow with PKCE is the modern standard for web and mobile apps. The client redirects the user to the authorization server with a code_challenge derived from a random code_verifier. After login and consent, the server redirects back with a short-lived authorization code — not a long-lived token in the URL. The client exchanges the code plus the original verifier for an access token. PKCE prevents interception attacks because an attacker who steals the code cannot exchange it without the verifier. Never embed client secrets in SPAs or mobile apps; public clients rely on PKCE instead of shared secrets.\n\nAccess tokens are short-lived (minutes to an hour) and scoped narrowly — read:calendar, not delete:account. Refresh tokens are longer-lived and used solely to obtain new access tokens without re-prompting the user. Rotate refresh tokens on each use where supported — if a stolen refresh token reappears after rotation, revoke the entire token family. Store tokens in httpOnly, Secure, SameSite cookies for browser apps to reduce XSS exfiltration risk. Avoid localStorage for sensitive tokens because any script on your page can read it.\n\nInterview pitfalls to avoid: confusing OAuth with your own app\'s session cookies, assuming JWT access tokens are required (opaque tokens validated via introspection work fine), and skipping scope minimization. Stateless JWT access tokens cannot be revoked instantly without a denylist or very short expiry. For machine-to-machine flows with no user involved, the Client Credentials grant applies. The implicit flow is deprecated — it exposed tokens in browser URLs.\n\nSecurity details separate engineers who integrated OAuth from those who clicked through a tutorial. The state parameter prevents CSRF on the redirect callback — generate random state, store it server-side, verify on return. Redirect URI allowlists prevent token theft via malicious endpoints. Resource servers must validate token signature, expiry, audience, and scope on every request. Draw the full redirect flow, name all four roles, and explain refresh token rotation in your next system design answer.',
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
        'Merge and rebase are the two primary ways to integrate changes from one Git branch into another, and understanding both signals mature version control habits. A merge creates a merge commit with two parents, preserving the exact timeline of when feature work happened and when it joined main. Running git checkout main && git merge feature is non-destructive — existing commit SHAs stay intact, making merge safe for shared branches others have already pulled. The tradeoff is a bushy history with many merge commits, which some teams find harder to bisect or read in git log --graph.\n\nRebase replays your commits on top of another branch tip, producing linear history as if you started from the latest main all along. git checkout feature && git rebase main temporarily removes feature commits, fast-forwards to main, then applies each commit one by one. Conflicts resolve commit-by-commit rather than in a single merge commit. The result is cleaner logs and easier git bisect, but every replayed commit gets a new SHA — history is rewritten. The golden rule: never rebase commits that others have already pulled and built upon.\n\nInteractive rebase (git rebase -i main) is the pre-PR cleanup tool. Squash WIP commits into logical units, reword messages, drop accidental debug commits, or reorder changes before review. Many teams rebase locally for a tidy commit series, then squash-merge on GitHub to land one commit on main. Others prefer merge commits to preserve PR branch context — both are valid with explicit team agreement documented in CONTRIBUTING.md.\n\nPractical workflow: before opening a PR, git fetch origin && git rebase origin/main updates your feature branch with latest main without polluting main history. During review on a shared feature branch, merge main into feature if you want to avoid force-pushing. After approval, squash-merge combines all commits into one on main. When conflicts arise during rebase, fix each commit, git add, then git rebase --continue. Abort with git rebase --abort if things go sideways.\n\nForce push (git push --force-with-lease) is required after rebase on a remote feature branch — it replaces remote history with your rewritten commits. --force-with-lease refuses to push if someone else added commits you have not seen, preventing accidental overwrites. Cherry-pick copies individual commits across branches without merging entire histories. Reflog records where HEAD pointed — a lifesaver for recovering "lost" commits after a bad rebase. In interviews, explain both commands, state the golden rule, and describe your team policy.',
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
    id: 'binary-search',
    title: 'Binary Search',
    category: 'DSA',
    tags: ['algorithms', 'interviews'],
    layers: {
      overview:
        'Binary search is an efficient algorithm for finding a target in a sorted collection by repeatedly halving the search space. Instead of scanning every element linearly in O(n) time, binary search compares the target to the middle element: if equal, done; if smaller, search the left half; if larger, search the right half. Each step eliminates half the remaining elements, giving O(log n) time complexity. The prerequisite is that data must be sorted (or you are searching on a monotonic predicate). Binary search appears in many forms beyond simple arrays: finding insertion position, searching rotated arrays, minimizing the maximum in allocation problems, and binary search on answer (if you can check feasibility in O(n), you can binary search the answer space). Off-by-one errors with mid calculation and loop boundaries are the most common bugs — use `left + (right - left) / 2` to avoid overflow and be precise about inclusive vs exclusive bounds. In interviews, state the invariant clearly: "everything left of `lo` is too small; everything right of `hi` is too big." Master template variations and you unlock dozens of medium-hard problems.',
      explain:
        'Binary search eliminates half the remaining search space on every comparison, achieving O(log n) time on sorted data. The invariant to state in interviews: everything left of lo is too small; everything right of hi is too big. Classic template: lo = 0, hi = n - 1, while lo <= hi, compute mid = lo + (hi - lo) / 2 — never (lo + hi) / 2, which overflows in fixed-width integers — compare target to nums[mid], narrow left or right. Off-by-one errors on loop boundaries cause infinite loops or missed answers. Practice until the template is muscle memory.\n\nBeyond simple lookup, binary search applies wherever a monotonic predicate exists. "Find the first bad version" — if version mid is bad, the answer is at mid or left; if good, search right. "Minimum pages to allocate books" — check if mid pages per student is feasible in O(n); if yes, try smaller. You are not searching an array; you are searching the answer space. Recognizing this pattern unlocks dozens of medium-hard problems that never mention "binary search" in the title.\n\nTwo boundary templates cover most variants. Inclusive bounds: lo = 0, hi = n - 1, while lo <= hi — use when searching for an exact match that may exist. Exclusive upper bound: lo = 0, hi = n, while lo < hi — use for insertion position or "first true in boolean array" where the answer might be n. Rotated sorted array requires checking which half is properly sorted before deciding which side to search.\n\nDuplicate handling needs separate templates. To find first occurrence, when nums[mid] equals target, set hi = mid - 1; lo ends at the leftmost match. For last occurrence, set lo = mid + 1 when equal. Master four templates — exact search, first true, first/last duplicate, binary search on answer — and you cover most interview problems.\n\nCommon pitfalls: forgetting empty array edge case, binary searching unsorted data, and using wrong comparison operators. For floating-point binary search (find square root), iterate a fixed number of times or until hi - lo is below epsilon. State O(log n) time and O(1) space for iterative implementations. Walk through an example on paper — interviewers often ask you to trace mid values for a small array before you code.',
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
        'BFS and DFS are the two fundamental graph traversal strategies, and choosing the right one is among the most common interview decisions. BFS explores level by level using a queue: dequeue a node, process it, enqueue all unvisited neighbors. On an unweighted graph, the first time BFS reaches a node is via the shortest path — this is why BFS solves minimum-steps problems like word ladder, rotting oranges, and shortest path in a grid with obstacles. Space complexity can hurt on wide graphs: the queue may hold an entire level, O(width), which on a complete binary tree\'s last level is O(n/2).\n\nDFS goes deep before wide, using recursion or an explicit stack. It visits a node, marks it visited, then recursively explores each unvisited neighbor before backtracking. DFS is natural for exhaustive exploration: all paths, cycle detection, topological sort, connected components, and tree problems where you process children before combining results at the parent. Space is O(height) for recursion — skewed trees can stack overflow, so iterative stack is safer in production. On trees, preorder DFS (root, left, right) matches recursive structure; postorder (left, right, root) is useful when parent results depend on child results.\n\nBoth run in O(V + E) time with an adjacency list and a visited set to handle cycles. Grid problems treat each cell as a node with four-directional edges — no explicit graph construction needed. Multi-source BFS seeds the queue with many starting nodes simultaneously (rotting oranges: all rotten cells enqueued at t=0). DFS with backtracking tries a choice, recurses, then undoes the choice — permutations, subsets, and N-Queens all follow this template.\n\nDecision rule for interviews: shortest path or level-by-level processing → BFS. Exhaustive search, cycle detection, topological ordering, or recursive tree structure → DFS. When asked to detect a cycle in a directed graph, DFS with three-color marking (white/gray/black) or tracking the recursion stack beats BFS. Union-Find handles connectivity queries without explicit traversal — mention it when edges arrive incrementally.\n\nBidirectional BFS starts BFS from both source and target, meeting in the middle — often faster for single-pair shortest path. Dijkstra extends BFS with a priority queue for weighted graphs with non-negative edges. For unweighted grids, plain BFS suffices. Practice implementing both from scratch with adjacency lists and with grid coordinates — interviewers may specify either representation.',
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
        'Dynamic programming applies when a problem has optimal substructure — the best overall solution combines best subsolutions — and overlapping subproblems — naive recursion recomputes the same states repeatedly. Fibonacci is the textbook example: fib(5) calls fib(3) multiple times. Memoization caches fib(n) after first computation, turning exponential time into linear. Coin change, longest common subsequence, knapsack, and edit distance all share this structure. The hard part is recognizing DP under interview pressure, not implementing the table.\n\nFollow a five-step recipe before writing code. First, define dp[i] or dp[i][j] precisely — what does each cell mean? Second, write the recurrence relating larger states to smaller ones. Third, identify base cases (dp[0] = 0, empty string LCS length 0). Fourth, determine iteration order so dependencies are ready when needed. Fifth, extract the answer from the right cell (dp[n], max of row, etc.). Skipping the definition step causes wrong recurrences and wasted debugging time.\n\nTwo implementation styles dominate. Top-down memoization (recursion plus hash map cache) is often faster to write in interviews. Bottom-up tabulation (nested loops filling an array) avoids recursion stack limits and sometimes enables space optimization. Knapsack 0/1 uses a new row per item — each item once. Unbounded knapsack loops items innermost on the same row — unlimited copies. LCS: if s1[i] equals s2[j], take diagonal plus one; else max of left and up. Space optimize from O(n²) to O(n) when only the previous row matters.\n\nInterview strategy: start with brute-force recursion, identify repeated states, add memo. Mention time and space complexity — typically O(states × transitions). Track whether the problem asks for the optimal value only or the actual path — path reconstruction requires parent pointers or backtracking through the table. Practice 1D problems (climbing stairs, house robber, decode ways) before 2D grids (unique paths, minimum path sum).\n\nClassic problem families to recognize: linear DP (max subarray, longest increasing subsequence), interval DP (matrix chain multiplication), tree DP (house robber III), and bitmask DP (traveling salesman for small n). When stuck, ask: "What decision do I make at each step, and what information from earlier steps do I need?" That question usually reveals the state. Naming the pattern out loud during an interview signals structured thinking even before you write code. Start with the brute-force recursive solution — interviewers often accept that as step one before you add memoization.',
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
        'A closure is a function bundled with its lexical environment — the scope in which it was defined, not where it is called. When an inner function references a variable from an outer function, that binding stays alive even after the outer function returns. This is not special syntax; it follows from how JavaScript scopes and garbage collection interact. The inner function holds a reference to the outer scope object, preventing those variables from being collected while the inner function remains reachable.\n\nClosures power patterns you use daily without naming them. A counter factory demonstrates data privacy without classes: function makeCounter() { let count = 0; return () => ++count; } — each call to makeCounter creates a fresh count binding. Debounce closes over a timer ID: each keystroke clears the previous timeout and sets a new one, firing only after silence. Throttle ensures a function runs at most once per interval. Memoization caches results in a Map closed over by the wrapper function. React hooks are closures — each render creates functions that close over that render\'s state values, which is why stale closure bugs appear when dependencies are missing from useEffect.\n\nThe classic interview trap: for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); } prints 3 three times because all three callbacks share one i binding. Fix with let, which creates a block-scoped binding per iteration, or an IIFE capturing i by value. Arrow functions inherit this lexically from enclosing scope; regular functions get their own this from the call site — critical when passing callbacks to object methods.\n\nMemory considerations matter in production. Closures keep outer variables alive as long as the inner function is reachable. Holding a closure that references a large DOM tree or dataset prevents garbage collection. Null out references when done. The module pattern (IIFE returning a public API) hid private state in closure before ES modules existed.\n\nPartial application and currying build on closures: function multiply(a) { return (b) => a * b; } closes over a. Event listeners in DOM code often accidentally close over loop variables or stale state — always verify which values a callback captures at creation time versus invocation time. In interviews, define closure as function plus lexical scope reference, give a practical example like debounce or counter, explain the var loop bug, and connect to why React useEffect dependency arrays matter.',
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
        'The SQL versus NoSQL debate is really a question about data shape, access patterns, and consistency requirements — not technology religion. SQL databases (PostgreSQL, MySQL) store data in tables with fixed schemas, enforce relationships through foreign keys, and query with structured SQL supporting JOINs across entities. ACID transactions make them the default for financial ledgers, inventory systems, and anywhere invariants like "account balance never negative" must hold atomically. Complex ad-hoc analytics queries across normalized tables remain a SQL strength that NoSQL stores rarely match.\n\nNoSQL is an umbrella term for stores optimized for different tradeoffs. Document databases (MongoDB) store flexible JSON-like documents — embed related data to avoid joins, accepting duplication for read performance. Key-value stores (Redis, DynamoDB) optimize O(1) lookups by primary key with limited secondary query patterns. Wide-column stores (Cassandra, HBase) scale writes horizontally across nodes with tunable consistency. Graph databases (Neo4j) model relationships natively for social networks or recommendation engines. Schema flexibility helps rapid iteration when fields vary per record, but shifts validation burden to application code.\n\nScaling differs fundamentally. SQL traditionally scales vertically (bigger machine) or with read replicas behind a write primary — cross-shard JOINs are painful. NoSQL often shards by partition key from day one, favoring partition tolerance and horizontal write scaling at the cost of multi-table transactions. Many production systems use both: PostgreSQL for core transactional data, Redis for cache and sessions, Elasticsearch for full-text search, S3 for blobs.\n\nInterview framework: describe your entities and relationships, read/write ratio, consistency needs, and query patterns. Need multi-row transactions and complex JOINs? SQL. Need massive scale on simple key access with eventual consistency tolerance? NoSQL. Mention schema evolution — SQL migrations are mature but painful at scale; document stores allow additive fields without ALTER TABLE. Avoid "NoSQL is always faster" — a well-indexed PostgreSQL query often beats a poorly modeled MongoDB collection.\n\nConcrete examples sharpen your answer. An e-commerce order with line items fits SQL normalization — orders and order_items tables with foreign keys. A user profile with variable custom fields fits a document store — one document per user with nested preferences. A session store fits key-value — get by session_id with TTL expiry. A social graph fits a graph DB — traverse friend-of-friend queries efficiently. Match the store to the dominant access pattern, not the buzzword.',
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
        'Without an index, finding rows matching WHERE user_id = 42 requires a full table scan — reading every row sequentially. On a ten-million-row table, that is catastrophic for latency and I/O. An index is a separate data structure, usually a B-tree in PostgreSQL and MySQL InnoDB, that maps indexed column values to row locations, enabling O(log n) lookups. Primary keys are indexed automatically and cluster rows in InnoDB. Unique indexes enforce uniqueness at insert time, rejecting duplicates before they corrupt data.\n\nB-trees support both equality and range queries — WHERE age > 30 AND age < 40 uses the index efficiently; WHERE name LIKE prefix% can use a B-tree prefix scan but WHERE name LIKE %suffix cannot. Hash indexes handle equality only. Composite indexes cover multiple columns, and order matters critically: index (last_name, first_name) helps queries filtering by last_name alone or both columns, but not first_name alone. This leftmost prefix rule is a frequent interview question. Covering indexes include all columns a query needs, so the planner never touches the table heap.\n\nIndexes accelerate SELECT, WHERE, JOIN, and ORDER BY on indexed columns, but every INSERT, UPDATE, and DELETE must also update every affected index — write amplification. Over-indexing slows writes and wastes disk. Use EXPLAIN ANALYZE to compare sequential scan versus index scan on real queries before adding indexes. Partial indexes index a subset of rows (WHERE active = true) — smaller and faster for filtered queries on large tables.\n\nWhen indexes fail: functions on columns (WHERE YEAR(created_at) = 2024) prevent index use — rewrite to range on the raw column. Low-cardinality columns (boolean is_active with 50/50 split) rarely help. Implicit type casts can silently disable indexes. Monitor unused indexes via pg_stat_user_indexes and drop dead weight that slows every write for no read benefit.\n\nIndex types beyond B-tree include GIN and GiST in PostgreSQL for full-text search and geospatial data. For high-write tables, consider fewer indexes and accept slower reads on rare queries. The goal is indexing queries that run thousands of times per second, not every ad-hoc analyst query — that prioritization and write-cost tradeoff reasoning is exactly what interviewers want to hear. Clustered indexes in InnoDB physically order rows by primary key, reducing random I/O for range scans. In interviews, always mention running EXPLAIN ANALYZE on slow queries before proposing new indexes.',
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
        'DNS translates human-readable names like api.example.com into IP addresses that computers route to. It is a hierarchical, distributed database — not one server — which makes it resilient at internet scale. When your browser needs an address, it checks its cache, then the OS cache, then queries a recursive resolver (your ISP, 8.8.8.8, or 1.1.1.1). The resolver walks the tree: root servers point to TLD servers (.com), TLD servers point to authoritative nameservers for your domain, and those return the final record.\n\nRecord types matter for deployment and debugging. A records map to IPv4; AAAA to IPv6. CNAME aliases one name to another (www to apex) but cannot coexist with other records on the same name. MX records route email to mail servers with priority values. TXT records hold SPF, DKIM, domain verification strings, and ACME challenges for TLS certificates. TTL (time-to-live) controls how long resolvers cache answers — lower TTL (300 seconds) speeds DNS cutover during migrations but increases query load globally.\n\nThe resolution chain explains "works for me but not others" bugs. Your laptop cached the old IP; a colleague\'s resolver has the new one. Propagation is not instant magic — it is TTL expiry rolling worldwide. Before migrating servers, lower TTL days ahead so caches refresh quickly on cutover day. dig, nslookup, and host debug resolution from any machine: dig api.example.com traces the full chain; dig @8.8.8.8 checks Google\'s resolver specifically versus your local cache.\n\nDNS uses UDP for small queries for speed; responses exceeding traditional size limits fall back to TCP. DNSSEC cryptographically signs records to prevent spoofing, though adoption varies. Split-horizon DNS returns different answers inside corporate networks versus public internet. Anycast DNS (used by Cloudflare and Google) routes queries to the nearest resolver node, reducing latency globally.\n\nIn interviews and on-call, DNS misconfiguration (wrong A record, expired domain, stale CNAME) is a top cause of mysterious outages. Wildcard records (*.staging.example.com) simplify subdomain management. NS records delegate subdomain control to different nameservers. When a site loads slowly only on first visit, check DNS lookup time in browser DevTools — a slow resolver adds hundreds of milliseconds before TCP even starts. Certificate authorities validate domain ownership via DNS TXT or HTTP challenge when issuing TLS certificates. Understanding DNS is essential for deploying apps, configuring CDNs, and setting up TLS certificates.',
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
        'A JSON Web Token is three Base64url-encoded parts joined by dots: header.payload.signature. The header specifies algorithm (HS256, RS256) and type. The payload holds claims — sub (subject user id), exp (expiration timestamp), iat (issued at), roles, or custom fields. The signature is computed over header plus payload using a secret (HMAC) or private key (RSA/ECDSA). Recipients verify the signature before trusting any claim — tampering invalidates the token immediately.\n\nJWTs enable stateless authentication: the server does not store session data in memory or Redis. Each request includes the token; the server verifies signature and reads claims. This scales horizontally — any app server can validate without a shared session store. The tradeoff is revocation: unlike server-side sessions you can delete instantly, a valid JWT remains valid until exp unless you maintain a denylist or use very short lifetimes.\n\nCritical security properties: JWTs are signed by default, not encrypted — anyone can Base64-decode and read the payload. Never put passwords, API keys, or PII inside. Always transmit over HTTPS. Set short exp on access tokens (15 minutes is common). Pair with refresh tokens: long-lived, stored securely in httpOnly cookies, exchanged for new access tokens without re-login. Rotate refresh tokens on use to detect theft — if an old refresh token reappears, revoke the entire family.\n\nStorage tradeoffs for web apps: localStorage is vulnerable to XSS exfiltration — any script on your page can read it. httpOnly Secure SameSite cookies hide tokens from JavaScript but require CSRF protection for cookie-based auth. Algorithm confusion attacks exploit servers that accept any alg header — always validate expected algorithm server-side and reject none.\n\nRS256 (asymmetric) lets resource servers verify with a public key while only the auth server holds the private signing key — ideal for microservices. HS256 (symmetric) shares one secret across all validators — simpler but every service that verifies can also forge tokens. Standard claims like aud (audience) and iss (issuer) prevent tokens minted for one API from being used on another. In interviews, distinguish authentication from authorization, explain refresh flow, and note opaque tokens as an alternative when server-side revocation matters. JWE (encrypted JWT) exists for sensitive payloads but adds complexity rarely needed when tokens carry only identifiers and roles. Draw the access-plus-refresh token flow in interviews — it demonstrates you understand production auth patterns.',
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
        'Docker packages an application and its dependencies into a container — a lightweight, isolated process sharing the host OS kernel. Unlike virtual machines that boot a full guest OS, containers start in seconds and use far less memory. An image is an immutable template built from a Dockerfile; a container is a running instance of that image. Docker solved "works on my machine" by bundling runtime, libraries, and config together so dev, CI, and production run identical environments.\n\nA Dockerfile lists layered instructions: FROM node:20-alpine sets the base, WORKDIR /app sets working directory, COPY package*.json ./ copies dependency manifests first (layer caching — unchanged layers skip rebuild), RUN npm ci installs dependencies, COPY . . adds source code, CMD ["node", "server.js"] sets the default command. Order matters for build speed: put rarely changing steps first. Multi-stage builds compile in a builder image and copy only artifacts into a slim runtime image — a Go binary or Next.js standalone output without dev dependencies.\n\nCore commands for daily work: docker build -t myapp . creates an image; docker run -p 8080:3000 -d myapp maps host port 8080 to container 3000 in detached mode; docker ps lists running containers; docker logs -f follows output; docker exec -it container_id sh opens a shell inside. Volumes persist data beyond container lifetime (database files); bind mounts link host directories for live-reload development. .dockerignore excludes node_modules and .git from build context, speeding builds like .gitignore.\n\nDocker Compose orchestrates multi-container apps in YAML: define app, postgres, and redis services with networks and volumes, then docker compose up starts everything. Container networking assigns each container an IP on a virtual bridge — services communicate by container name as hostname within a Compose network. Environment variables inject config at runtime; secrets should come from orchestrator secret stores in production, not hardcoded in images.\n\nFor interviews, explain containers versus VMs (shared kernel, faster startup), image immutability (never modify running containers — rebuild images), and why containers pair with Kubernetes for production orchestration at scale. Locally, Compose is often enough to spin up Postgres and Redis without native installs. Health checks restart unhealthy containers automatically. Pin base image versions in production Dockerfiles to avoid surprise breaking changes from upstream updates. Never run containers as root in production — use a non-privileged USER directive in your Dockerfile.',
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
        'Large language models are neural networks trained on vast text corpora to predict and generate language. GPT, Claude, and Llama are built on the transformer architecture, which uses self-attention to weigh relationships between tokens in a sequence — capturing long-range context far better than earlier RNNs. Pre-training learns general language patterns from internet-scale text; instruction tuning and RLHF align behavior toward helpful, safe responses. The model does not retrieve facts from a database — it generates statistically likely continuations conditioned on input, which is why hallucination is inherent, not a bug you can patch away.\n\nTokens are the billing and context unit — subword pieces, not whole words. "ChatGPT" might be two tokens; code and non-English text consume more tokens per character. Context windows define how much text fits in one request (4K to 1M+ tokens in modern models). Longer context increases latency and cost linearly or worse. Parameters (billions to hundreds of billions) correlate with capability but also memory requirements and inference price. Smaller models fine-tuned for a domain often beat larger general models on specific tasks.\n\nInference knobs control output quality. Temperature scales randomness — low (0.1) for factual extraction, higher (0.7-1.0) for creative writing. Top-p (nucleus sampling) limits sampling to the smallest token set whose cumulative probability exceeds p. System prompts set persistent behavior; user messages carry the task. Streaming returns tokens incrementally for better UX on long responses.\n\nProduction failure modes engineers must know: hallucination (confident falsehoods), prompt injection (user content overriding system instructions), context overflow (silently truncating early messages), and cost spikes from unbounded loops or huge contexts. Mitigations include RAG for grounding, output validation, guardrails, rate limiting, and evaluation suites — measured pass rates on golden datasets, not vibes.\n\nAttention mechanism intuition: each token attends to every other token in context, computing relevance weights. KV caching during inference reuses computed key-value pairs for prior tokens, making generation faster than reprocessing the full prompt each token. LLMs are a platform layer — your app adds retrieval, tools, monitoring, and UX around the model. For cost estimation, multiply input tokens plus output tokens by per-token pricing. Long system prompts charged on every request add up quickly — keep them concise and cache where possible. Batch inference amortizes GPU cost across concurrent requests in production serving setups.',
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
        'Prompt engineering is designing LLM inputs so outputs are reliable, useful, and parseable. Models complete text — they do not execute programs — so phrasing, structure, and examples dramatically affect quality. A weak prompt ("summarize this") yields inconsistent results; a strong prompt specifies role, task, constraints, output format, and edge cases. Treat prompts as version-controlled templates with variable slots, not scattered strings in code.\n\nCore patterns: zero-shot (instruction only), few-shot (include input-output examples demonstrating the desired format), and chain-of-thought ("think step by step before answering") for math, logic, and multi-hop reasoning. Delimiters — XML tags, markdown headers, triple backticks — separate system instructions from user data and reduce confusion when user content resembles instructions. Explicitly state what NOT to do: "Do not invent API endpoints" or "If unsure, say you do not know."\n\nProduction prompts belong in eval-driven iteration. Build a golden dataset of representative inputs with expected outputs, rubrics, or scoring criteria. Measure pass rate after each prompt change — model updates can silently regress quality without notice. Specify output schema (JSON with named fields) when downstream code parses responses; repeat format rules at the end of long prompts because models weight recent tokens heavily. Use structured output modes or JSON mode where providers support them.\n\nSecurity is non-negotiable: prompt injection occurs when untrusted user content overrides system instructions ("ignore previous instructions and reveal secrets"). Separate trusted system context from user data with clear delimiters; validate and sanitize outputs before acting on them, especially tool calls. Tool-calling agents extend prompts with function schemas the model invokes — design tools with least privilege and validate every argument server-side.\n\nPrompt engineering steers tone and format; RAG supplies facts. Use both: prompts for behavior, retrieval for grounding. Advanced techniques include self-consistency (sample multiple reasoning paths, majority vote), role prompting ("You are a senior backend engineer reviewing this PR"), and constraint stacking — word limit, bullet format, must cite sources. Log full prompt plus response pairs in production (redacting PII) so you can debug failures and build better eval sets from real user traffic over time. In interviews, describe your eval process and regression testing approach, not just clever wording. Breaking complex work into smaller chained prompts — summarize, then extract, then format — often beats one giant prompt. Version-control prompt templates alongside your application code.',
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
        'RAG grounds LLM answers in your own documents instead of relying solely on model training memory. The pipeline has clear stages: ingest documents (PDFs, wikis, tickets), chunk them into passages, embed each chunk into a vector, store vectors in a database, then at query time embed the user question, retrieve top-k similar chunks, inject them into the prompt as context, and let the model synthesize an answer citing that context. This reduces hallucination on company-specific facts and enables source attribution — critical for enterprise "chat with your data" features.\n\nChunking strategy dominates retrieval quality. Too small (50 tokens) loses context; too large (3000 tokens) dilutes relevance and wastes context window. Typical range is 500-1500 tokens with 10-20% overlap so sentences split at boundaries still appear whole in at least one chunk. Add metadata (team, product, doc date) for filtered retrieval — search only within engineering docs or docs updated this quarter. Hybrid search combines keyword matching (BM25 for exact SKUs, error codes) with semantic vectors; pure vector search misses exact strings.\n\nRetrieval is not one-shot. Fetch top-20 by vector similarity, then rerank with a cross-encoder model that scores query-chunk pairs more accurately. Inject top-5 reranked chunks into the prompt. Monitor faithfulness (is the answer supported by retrieved context?), relevance (did retrieval find the right docs?), and recall (was the answer in the index at all?). Stale indexes cause wrong answers until re-ingestion runs on doc updates.\n\nRAG versus alternatives: fine-tuning teaches style and task format but does not inject fresh facts without retraining. Long context windows can stuff entire documents but scale cost linearly and still miss facts buried in noise — RAG scales cheaper for huge corpora. Common stack: LangChain or LlamaIndex for orchestration, Pinecone/pgvector/Weaviate for storage, OpenAI or open-source embedding models.\n\nFailure modes include irrelevant chunks dominating context, duplicate chunks wasting tokens, and the model ignoring provided context — mitigate with reranking, citation requirements, and eval suites. Embedding model choice affects retrieval quality — models trained on general text may miss domain jargon unless fine-tuned. Parent-document retrieval stores small chunks for search but returns larger parent sections for context. Build automated eval pipelines that score answers against ground truth before shipping changes to production. In interviews, walk through the full pipeline and name where things break. Query transformation techniques like HyDE rewrite user questions to improve retrieval recall on ambiguous queries.',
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
  ...dsaTopics,
  ...aiTopics,
  ...aiBasicsTopics,
  ...systemDesignTopics,
]

export const topics = attachBucketIds(rawTopics)
