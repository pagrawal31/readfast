import type { Topic } from '../types/topic'

export const dsaTopics: Omit<Topic, 'bucketId'>[] = [
  {
    id: 'two-pointers',
    title: 'Two Pointers',
    category: 'DSA',
    tags: ['arrays', 'technique'],
    layers: {
      overview:
        'The two-pointer technique uses two indices moving through a sequence—often from opposite ends or at different speeds—to solve problems in linear time without extra space. Classic setup: sort the array first when you need ordered pairs, place left at index 0 and right at n-1, then move pointers based on whether the current sum is too small or too large. This pattern powers Two Sum II, 3Sum, container with most water, and removing duplicates in-place. Same-direction pointers also work: slow tracks a write position while fast scans ahead for valid elements. The invariant is what you maintain between moves—e.g. all pairs using indices outside the window were already checked. Two pointers shine when brute force would be O(n²) but sorted order or monotonic structure lets you eliminate half the search space each step. Watch for off-by-one errors at termination and whether duplicates need skipping after finding a match. Compared to hash maps, two pointers trade preprocessing (sorting) for O(1) extra memory. In interviews, name the pointer roles, state the loop condition, and prove why no valid answer is skipped when a pointer advances.',
      explain:
        'Two pointers should be your first instinct when the input is linear and brute force would compare every pair in O(n²). Signal phrases include sorted array, in-place removal, palindrome check, triplet sum, or container problems where moving one boundary monotonically eliminates impossible candidates. Before coding, name the two roles aloud: opposite ends converging on sorted data, or same-direction slow and fast for compaction. If the interviewer says "without extra space" on something sortable, two pointers often beats a hash map.\n\nThe opposite-end template powers Two Sum II, 3Sum, and container with most water. Sort first when order is not guaranteed—O(n log n) preprocessing buys O(n) scanning. Place left at 0 and right at n−1; if the combined metric is too small, increment left; if too large, decrement right. The invariant you must articulate: every pair skipped by advancing a pointer cannot beat the best answer still reachable. Same-direction pointers handle remove-duplicates, move-zeroes, and Dutch national flag partitions: slow tracks the write position while fast scans ahead. Time is O(n) after sorting; extra space is O(1) excluding the sort buffer.\n\nCommon pitfalls sink otherwise correct solutions. In 3Sum, forgetting to skip duplicate values after recording a triplet produces duplicate output. Off-by-one errors come from mixing while left < right with while left <= right—pick one convention. Do not apply opposite-end pointers to unsorted arrays unless independent monotonic structure exists, as in trapping rain water with two boundaries. When comparing to hash maps: two pointers trade O(n) hash memory for possible O(n log n) sort cost—often the better interview trade when sorting is allowed. Valid palindrome II allows one skip—try two-pointer with skip-left or skip-right branch. 4Sum extends 3Sum with outer double loop plus inner two pointers after sorting. Squares of sorted array fills result from opposite ends comparing squares of negative and positive extremes.\n\nVariants extend the skeleton without reinventing it. Three pointers fix an outer element in 3Sum while inner two scan. Fast and slow on arrays treats index values as implicit next pointers—the duplicate-number problem. Palindrome checks use opposite pointers, skipping non-alphanumeric characters. For linked lists, meeting from opposite ends requires converting to an array or finding the midpoint with slow/fast first.\n\nIn the interview, state the invariant, walk a tiny example showing why a pointer move is safe, and give complexity upfront. Mention whether sorting is stable and how duplicates are handled. Interviewers reward clarity on pointer roles over a memorized template recited without reasoning.',
      links: [
        {
          title: 'Two Pointer Technique — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/two-pointers-technique/',
          type: 'article',
        },
        {
          title: 'Two Pointers — NeetCode',
          url: 'https://www.youtube.com/watch?v=On03HWe2tZM',
          type: 'youtube',
        },
        {
          title: 'Two Sum II — LeetCode',
          url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'sliding-window',
    title: 'Sliding Window',
    category: 'DSA',
    tags: ['arrays', 'strings'],
    layers: {
      overview:
        'Sliding window maintains a contiguous subarray or substring and expands or shrinks its boundaries to track a running aggregate—sum, count, or frequency map—while scanning the input once. Fixed-size windows advance both ends together; variable-size windows grow the right edge until a constraint breaks, then shrink from the left until valid again. This yields O(n) solutions for maximum subarray of size k, longest substring without repeating characters, and minimum window substring. The key is identifying what the window represents and when to stop expanding versus contracting. A hash map tracking character counts often backs string windows; integer problems may use a simple running sum. Template: initialize left=0, loop right over elements, update state, while invalid shrink left and update state, record answer at each valid position. Subtle bugs include forgetting to update the answer after shrinking and confusing "at most K" with "exactly K" (the latter often needs at-most K minus at-most K-1). Sliding window replaces nested loops when the feasibility of a larger window implies something monotonic about smaller ones.',
      explain:
        'Sliding window is the right pattern when the question asks about a contiguous subarray or substring—longest, shortest, count, or maximum satisfying a constraint. Keywords like "contiguous," "substring without repeating characters," "at most K distinct," or "minimum window containing all characters" should trigger it immediately. The window is always a range [left, right] that expands and contracts while you maintain a running aggregate: sum, count, or frequency map. If brute force would enumerate all O(n²) subarrays, ask whether feasibility changes monotonically as the window grows or shrinks.\n\nFixed-size windows are simpler: once the window reaches size k, advance both left and right together, updating the aggregate at each step. Variable-size windows follow expand-then-shrink logic: grow right until the window violates the rule, then shrink left until valid again. For "longest valid" problems, record the answer after expansion when the window is valid. For "shortest valid" problems, record during the shrink phase—each valid shrink is a candidate minimum. String problems usually back the window with a frequency map; integer problems often use a running sum. Time is O(n) because each element enters and leaves at most once; space is O(k) for the map or O(1) for pure sums.\n\nThe most expensive mistake is updating the answer at the wrong phase or confusing "at most K" with "exactly K." Exactly-K counts are notoriously tricky: compute count(atMost K) minus count(atMost K−1), never try to maintain exactly K directly. Another bug is forgetting to decrement map counts when left advances, leaving phantom characters inside the window. Negative numbers in subarray sum problems break sliding-window monotonicity—use prefix sums with a hash map instead. Always articulate what makes a window invalid before writing loops. Fruit into baskets is at most 2 distinct characters sliding window. Max consecutive ones III allows at most K flips of 0 to 1 in binary string window. Minimum size subarray sum finds shortest subarray with sum ≥ target using shrink-when-valid pattern.\n\nPractice minimum window substring (shrink on valid while tracking a "formed" counter), permutation-in-string (fixed-length window with map equality), and longest repeating character replacement (at most K replacements). Subarray sum equals K uses prefix sums, not sliding window—know when to pivot. Longest substring without repeating characters is the canonical warm-up: expand right, shrink left on duplicate, track max length.\n\nLead with the invalidity condition, write the while-shrink loop before the for-right loop, and trace a small string on the whiteboard. State O(n) time and justify it with the enter-once-leave-once argument. Interviewers want to hear why shrinking preserves correctness for shortest-window variants.',
      links: [
        {
          title: 'Sliding Window — NeetCode',
          url: 'https://www.youtube.com/watch?v=MK-NZ4hN7rs',
          type: 'youtube',
        },
        {
          title: 'Sliding Window — LeetCode Explore',
          url: 'https://leetcode.com/explore/learn/card/leetcodes-interview-crash-course-data-structures-and-algorithms/703/array-and-string/4502/',
          type: 'docs',
        },
        {
          title: 'Sliding window protocol — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Sliding_window_protocol',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'fast-slow-pointers',
    title: 'Fast and Slow Pointers',
    category: 'DSA',
    tags: ['linked lists', 'cycles'],
    layers: {
      overview:
        'Fast and slow pointers—also called Floyd\'s tortoise and hare—are two pointers moving through a structure at different speeds, typically slow by one step and fast by two. On a linked list, if a cycle exists, the fast pointer eventually laps the slow one and they meet inside the loop; if fast reaches null, the list is acyclic. This detects cycles in O(n) time and O(1) space without a hash set. The same idea finds the middle node (slow at end implies fast was at middle) and the start of a cycle after detection. In array problems disguised as sequences—duplicate detection where indices form implicit links—fast/slow reveals patterns brute force misses. The meeting point math: after detection, reset one pointer to head and advance both one step per iteration; they meet at the cycle entrance. Speed choices must guarantee convergence; doubling speed works for simple cycles but some problems need careful step sizes. Interviews love this pattern because it tests pointer fluency and invariant reasoning without extra memory. Connect it to modular arithmetic in happy number problems where repeated digit-square sums form a cycle.',
      explain:
        'Use fast and slow pointers—Floyd\'s tortoise and hare—whenever a sequence has implicit next links and you need cycle detection, cycle entry, or the middle node in O(1) extra space. Linked list cycle problems are the obvious trigger, but the pattern also appears in happy number (digit-square sums form a cycle), find-the-duplicate-number (indices act as links), and palindrome linked list (slow/fast finds midpoint). If the problem allows O(n) space, a hash set works—but O(1) space strongly signals fast/slow.\n\nCycle detection: initialize both at head, advance slow one step and fast two steps per iteration. If fast reaches null, the list is acyclic. If they meet inside the loop, a cycle exists—O(n) time, O(1) space versus O(n) for a hash set of visited nodes. To find the cycle start, reset slow to head and move both one step at a time; they meet at the entrance. The proof: let L be distance from head to entrance and C be cycle length; when they first meet, slow has traveled L inside the loop; resetting slow to head and walking both one step aligns them at L from head. Middle node: when fast cannot advance, slow sits at the middle—for even length, this is the second middle node.\n\nPitfalls include wrong speed ratios and null dereference. Always check fast and fast.next before advancing fast two steps. Do not confuse "meeting inside the cycle" with "meeting at cycle start"—the second phase is required for entrance. On array problems with implicit links, verify indices stay in bounds on every jump. Some variants need different step sizes, but doubling is standard for simple cycles. Circular array loop detection treats modulo index as next pointer—similar to linked list cycle. Find middle of linked list: when fast reaches end, slow is at floor(n/2) for even length (second middle). Reorder list stitches first half to reversed second half after midpoint split.\n\nHappy number applies identical logic: if the sequence of digit-square sums reaches 1, the number is happy; if it loops elsewhere, it is not. Palindrome linked list uses slow/fast to find midpoint, reverses the second half, and compares. Reorder list combines midpoint find, reverse, and merge—three subroutines you should know independently.\n\nIn interviews, contrast O(1) space with the hash-set alternative and sketch the cycle entrance proof if asked. Write the two-phase template from memory—it signals strong pointer fluency without extra memory crutches. Cycle 1→2→3→4→2: Floyd meets at 2; phase two finds entrance. Duplicate number [1,3,4,2,2] uses index jumps. Happy number 19 eventually reaches 1 or loops.',
      links: [
        {
          title: 'Floyd\'s cycle-finding algorithm — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Cycle_detection#Floyd\'s_tortoise_and_hare',
          type: 'article',
        },
        {
          title: 'Linked List Cycle — NeetCode',
          url: 'https://www.youtube.com/watch?v=gBTe7IOFMn4',
          type: 'youtube',
        },
        {
          title: 'Linked List Cycle — LeetCode',
          url: 'https://leetcode.com/problems/linked-list-cycle/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'linked-lists',
    title: 'Linked Lists',
    category: 'DSA',
    tags: ['data structures', 'pointers'],
    layers: {
      overview:
        'A linked list is a linear collection of nodes where each node stores a value and a reference to the next node (singly linked) or both next and prev (doubly linked). Unlike arrays, elements are not contiguous in memory; insertion and deletion at a known position are O(1) once you hold the pointer, but random access is O(n). Singly linked lists need careful handling when deleting or inserting before a node—you often need the previous pointer. Dummy head nodes simplify edge cases at the list start. Core operations to master: reverse in-place (iterative three-pointer swap), merge two sorted lists, find middle, detect cycle, and reorder list. Doubly linked lists support O(1) deletion given a node reference, which is why LRU caches pair a hash map with a doubly linked list. Recursive solutions mirror iterative ones but watch stack depth on long lists. Common pitfalls: losing references by overwriting next before saving it, off-by-one with empty lists and single-node lists, and confusing value comparison with reference equality. In interviews, draw the pointer transitions for reverse and merge; state time and space clearly.',
      explain:
        'Linked list questions test pointer discipline more than exotic algorithms. Expect them whenever the problem involves insertion or deletion at unknown positions, reversal, merging sorted sequences, cycle detection, or reordering—operations that are O(1) at a known node but O(n) to reach it. Unlike arrays, there is no random access; every step requires traversing from head or a given reference. The interviewer\'s goal is to see whether you can rewire pointers without losing track of the rest of the list.\n\nMaster five core operations cold: reverse in-place, merge two sorted lists, find middle with slow/fast, detect cycle with Floyd\'s algorithm, and remove nth node from end using two pointers spaced n apart. Iterative reverse uses three pointers—prev, curr, next—always saving next before setting curr.next = prev. Merge compares heads, attaches the smaller node, advances that list. Dummy head nodes eliminate special-casing when the head might change—use one whenever the result list\'s first node is uncertain, especially in deletion and partition problems.\n\nTest empty list, single node, and two nodes before anything else—these cover most edge-case bugs. The classic failure mode is losing a reference: never assign curr.next = prev before saving curr.next to a temp variable. Off-by-one errors plague remove-nth-from-end when counting the gap between fast and slow pointers. Recursive solutions mirror iterative ones but cost O(n) stack space; mention iterative if the list could be very long. Doubly linked lists support O(1) deletion given a node reference—this is why LRU cache pairs a hash map with a doubly linked list. Add two numbers represents digits in reverse order—dummy head and carry propagation. Flatten multilevel doubly linked list uses stack or DFS on child pointers. LRU cache O(1) operations require hash map plus doubly linked list ordering.\n\nHard variants include k-group reverse (identify segment boundaries before rewiring any pointers), copy list with random pointer (hash map old→new, then second pass for random links), and intersection of two linked lists (align lengths then walk in tandem). For k-group reverse, count nodes first or use a runner to check k ahead before reversing.\n\nDraw pointer transitions on the whiteboard for reverse and merge. State O(n) time and O(1) space for in-place operations. Verbalize each pointer\'s job before writing code—interviewers listen for that clarity as much as the final implementation. Dummy node simplifies merge and delete-head cases. Reverse three-pointer: save next, flip, advance. k-group reverse: count k nodes before any pointer change. Intersection: align lengths, walk together. Random list copy: two-pass with hash map.',
      links: [
        {
          title: 'Linked list — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Linked_list',
          type: 'article',
        },
        {
          title: 'Linked Lists — mycodeschool',
          url: 'https://www.youtube.com/watch?v=NobHlGUjV3g',
          type: 'youtube',
        },
        {
          title: 'Linked List — LeetCode Explore',
          url: 'https://leetcode.com/explore/learn/card/linked-list/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'stacks',
    title: 'Stacks',
    category: 'DSA',
    tags: ['data structures', 'LIFO'],
    layers: {
      overview:
        'A stack is a last-in-first-out (LIFO) abstract data type supporting push, pop, and peek in amortized O(1) time. Stacks model nested structure: function call frames, undo history, delimiter matching, and depth-first traversal. The classic interview pattern uses a stack to track indices or pending elements—next greater element, daily temperatures, valid parentheses, and evaluate reverse Polish notation. When you see "nearest smaller/larger to the left/right," think stack. Monotonic stacks keep elements in sorted order while scanning, popping smaller items before pushing a larger bar—essential for histogram and trapping rain water variants. Stacks can simulate recursion iteratively by pushing frames explicitly. JavaScript arrays with push/pop work as stacks; shift is O(n) so avoid using as queue. Two-stack queues and stack-based min trackers appear as follow-ups. Space is O(n) in worst case when every element is pushed once. In interviews, state what each stack entry represents (value, index, or pair) and the invariant after each pop.',
      explain:
        'Reach for a stack when the problem has nested structure, last-seen tracking, or "nearest greater/smaller element" phrasing. Valid parentheses, daily temperatures, next greater element, largest rectangle in histogram, and evaluate reverse Polish notation are canonical triggers. The stack stores deferred work—indices waiting for a future answer, or open delimiters waiting for closes. If you see "nearest X to the left/right," think stack before nested loops.\n\nParentheses matching: push opens; on a close, pop and verify the top matches or fail immediately. Next greater element: scan left to right, pop indices while the current value exceeds the value at stack top, assign the current value as the answer for each popped index, then push the current index. Each index is pushed and popped at most once—amortized O(n) time. RPN evaluation: push numbers; on an operator, pop two operands, compute, push the result. Watch operand order for subtraction and division. Monotonic stacks keep elements in sorted order while scanning—decreasing stack for next greater, increasing for next smaller.\n\nState what each stack entry represents—value alone is often insufficient. Store index when width matters, as in histogram largest rectangle where area equals height times width. Do not use Array.shift() in JavaScript as a queue—it is O(n) per call in many engines. For min-stack follow-ups, pair the main stack with a min tracker or store tuples (value, currentMin). Empty stack pops must be guarded before accessing top. Min stack stores pairs (value, currentMin) or parallel min stack for O(1) getMin. Decode string k[encoded] uses stack for current string and repeat count on closing bracket. Asteroid collision stack simulates positive/negative velocity interactions left-to-right.\n\nMonotonic stack converts naive O(n×k) window scans to O(n)—sliding window maximum uses a deque variant. Stack simulates DFS iteratively when recursion depth is a concern. Two-stack queue implements FIFO with O(1) amortized enqueue and dequeue using separate input and output stacks.\n\nIn interviews, name the invariant after each pop—"remaining stack entries are still candidates for a future greater element"—and give O(n) time, O(n) space. Trace a small array on the board showing push and pop sequence; that demonstration often matters more than silently writing code. Valid parens push opens, pop on close with match check. Next greater pops smaller indices left-to-right. Histogram area on pop uses width to next smaller index. RPN: operand order matters for − and ÷.',
      links: [
        {
          title: 'Stack (abstract data type) — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Stack_(abstract_data_type)',
          type: 'article',
        },
        {
          title: 'Stacks — Visualgo',
          url: 'https://visualgo.net/en/list',
          type: 'article',
        },
        {
          title: 'Valid Parentheses — LeetCode',
          url: 'https://leetcode.com/problems/valid-parentheses/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'queues',
    title: 'Queues',
    category: 'DSA',
    tags: ['data structures', 'FIFO'],
    layers: {
      overview:
        'A queue is a first-in-first-out (FIFO) structure: enqueue at the back, dequeue from the front. Queues drive breadth-first search, level-order tree traversal, sliding window maximum with a deque variant, and task scheduling. BFS guarantees shortest path in unweighted graphs because nodes are processed in order of increasing distance from the source. Implement with a circular buffer, linked list, or in JS a simple array—but use head index or shift carefully since Array.shift is O(n) in many engines; prefer a pointer offset or dedicated queue class. Double-ended queues (deques) support push/pop at both ends and underpin monotonic queue tricks for window maximum in O(n). Priority queues are not FIFO—they order by priority and are usually backed by heaps. Multi-source BFS seeds the queue with many starting cells (rotting oranges, walls and gates). Track visited when enqueueing, not when dequeuing, to avoid duplicate work. In interviews, clarify whether you need strict FIFO or priority ordering, and state why BFS fits "minimum steps" wording.',
      explain:
        'Use a queue for FIFO processing—breadth-first search, level-order tree traversal, and any problem asking for minimum steps in an unweighted graph or grid. When the prompt says "shortest path" with unit edge weights, BFS is almost always correct; DFS finds some path but not necessarily the shortest. Multi-source BFS seeds the queue with many starting cells at once—rotting oranges, walls and gates, nearest gate distance.\n\nBFS template: enqueue the start node marked visited on enqueue, not on dequeue. While the queue is not empty, dequeue, process each neighbor, and enqueue unvisited neighbors. Level-order BFS records queue size at the start of each round to separate tree levels—essential for zigzag order, right-side view, and minimum depth. Grid BFS stores tuples (row, col, distance). Time is O(V+E) for graphs or O(rows×cols) for grids; space is O(V) for the queue and visited structure.\n\nIn JavaScript, avoid Array.shift() for large queues—it is O(n) in many engines. Use a head index offset or a dedicated queue class. Mark visited when enqueueing to prevent duplicate entries; marking on dequeue allows the same cell into the queue multiple times, wasting work. For 0-1 BFS where edge weights are only 0 or 1, use a deque: push weight-0 edges to the front and weight-1 edges to the back—this preserves shortest-path order without a full Dijkstra setup. Design hit counter uses queue of timestamps sliding window. Moving average from data stream maintains queue sum with fixed window size. Serialize and deserialize binary tree uses level-order BFS queue with null markers.\n\nMulti-source BFS differs from counting islands: you seed all sources simultaneously with distance zero rather than starting a new flood fill per component. Sliding window maximum uses a monotonic deque, not a plain FIFO queue. Priority queues backed by heaps are for best-first exploration, not strict BFS layer order—do not confuse them when the problem requires fewest edges. BFS template: queue, visited on enqueue, process neighbors. Level-order batch by queue size. Avoid shift in JS. Multi-source BFS seeds all sources distance 0 simultaneously.\n\nClarify whether you need FIFO or priority ordering before coding. Explain why BFS guarantees shortest path in unweighted settings: nodes are processed in nondecreasing distance from the source, so the first visit is optimal. State visited strategy and complexity upfront. BFS marks visited on enqueue. Level-order uses queue size per round. Rotting oranges seeds all rotten cells day 0. JS queue: head index avoids O(n) shift.',
      links: [
        {
          title: 'Queue (abstract data type) — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Queue_(abstract_data_type)',
          type: 'article',
        },
        {
          title: 'Breadth-first search — Khan Academy',
          url: 'https://www.khanacademy.org/computing/computer-science/algorithms/breadth-first-search/a/breadth-first-search',
          type: 'article',
        },
        {
          title: 'Queue — LeetCode Explore',
          url: 'https://leetcode.com/explore/learn/card/queue-stack/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'monotonic-stack-queue',
    title: 'Monotonic Stack and Queue',
    category: 'DSA',
    tags: ['stack', 'optimization'],
    layers: {
      overview:
        'Monotonic stacks and queues maintain elements in strictly increasing or decreasing order while scanning linearly, discarding indices that can never answer future queries. A monotonic decreasing stack finds the next greater element for each position in O(n): each index is pushed and popped at most once. Monotonic queues support sliding window maximum—deque stores useful candidates with decreasing values, front always holds the window max. These structures convert naive O(n×k) window scans into O(n). Histogram largest rectangle and trapping rain water use stacks tracking bar heights and bounded widths. The pattern: when a new element violates monotonicity, pop until restored, using popped items to compute answers. For "next greater to the right," pop smaller elements before pushing current index because they cannot be answers for later larger values. Queue variants add from back and evict stale indices from front when they leave the window. Choosing increasing vs decreasing order depends on whether you seek greater or smaller neighbors. Space is O(n) for stored indices. In interviews, draw a small array and trace push/pop to show why each element enters and exits once.',
      explain:
        'Monotonic stacks and queues appear when each element needs an answer about its nearest greater, smaller, or bounded neighbor, and naive nested loops would cost O(n²). Daily temperatures, next greater element, largest rectangle in histogram, and sliding window maximum are the headline problems. The structure maintains elements in strictly increasing or decreasing order while scanning linearly, discarding indices that can never answer future queries.\n\nMonotonic decreasing stack for next greater: scan left to right, pop while current value exceeds value at stack top, assign current as answer for popped indices, push current index. Elements popped are resolved—they cannot be answers for future larger values to their right. Each index enters and exits once: amortized O(n) time, O(n) space. Monotonic deque for sliding window max: store indices in decreasing value order at the back; pop front when out of window; pop back while current value is at least back value before pushing current index. Front always holds the window maximum index.\n\nChoosing increasing versus decreasing order depends on whether you seek greater or smaller neighbors. Histogram largest rectangle: on seeing a shorter bar, pop and compute area with width equal to current index minus new top index minus one. Store indices, not just values, whenever width contributes to the answer. Trapping rain water has three valid approaches—two pointers, prefix max arrays, and monotonic stack processing horizontal layers on pop. Know at least two and mention tradeoffs. Sum of subarray minimums finds previous less and next less for each index via monotonic stack—contributes nums[i]×left×right counts. Online stock span is consecutive days with price ≤ today—monotonic stack of indices looking backward.\n\nStock span (next greater to the left) scans with a stack or reverses the array. For sliding window minimum, flip the deque monotonicity to increasing. The aggregation argument—each element pushed and popped once—is what interviewers want when you claim O(n). Next greater: pop while current greater than stack top. Window max deque: pop back while smaller, pop front when out of window. Each index once—O(n) aggregate.\n\nDraw a small array and trace push/pop to prove each element is processed once. State amortized O(n) explicitly rather than only citing the loop structure. Each index pushed/popped once → O(n). Window max deque evicts stale indices from front and smaller values from back. Temperature stack resolves waits on warmer day pop.',
      links: [
        {
          title: 'Monotonic stack — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/next-greater-element/',
          type: 'article',
        },
        {
          title: 'Monotonic Stack — NeetCode',
          url: 'https://www.youtube.com/watch?v=Dq_ObZwTY_Q',
          type: 'youtube',
        },
        {
          title: 'Sliding Window Maximum — LeetCode',
          url: 'https://leetcode.com/problems/sliding-window-maximum/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'binary-trees',
    title: 'Binary Trees',
    category: 'DSA',
    tags: ['trees', 'recursion'],
    layers: {
      overview:
        'A binary tree is a hierarchical structure where each node has at most two children, left and right. Unlike binary search trees, no ordering constraint applies—children can hold any values. Trees are defined recursively: a tree is empty or a root plus left and right subtrees. Height, depth, and level are core vocabulary: height is longest root-to-leaf path, depth is distance from root to a node. Balanced trees keep height O(log n); skewed chains degrade to O(n). Serialization, inversion, symmetry checks, and max depth are foundational recursion drills. Iterative solutions use explicit stacks mimicking call frames. Null is your base case—always handle empty subtrees before accessing children. Many problems decompose as: answer at root combines results from left and right (max path sum, diameter). TreeNode references are shared—avoid accidental cycles by never linking a descendant back to an ancestor. Drawing trees clarifies pointer direction and subtree ownership. In interviews, specify preorder/inorder/postorder when traversing and whether you pass information down (top-down) or bubble results up (bottom-up).',
      explain:
        'Binary tree problems reward recursive thinking: every node is the root of a subtree, and most solutions combine results from left and right children. Expect trees when the input is hierarchical—serialization, inversion, symmetry checks, depth, path sums, diameter, and lowest common ancestor all decompose this way. The base case is almost always null; guard before accessing children.\n\nUniversal template: if node is null return base value; compute left result; compute right result; combine at current node. Max depth returns 1 + max(left, right). Invert swaps children then recurses both. Max path sum and diameter use postorder: process children first, update a global answer from left plus right through the node, return only the longer single-branch depth to the parent. Time is O(n) visiting each node once; space is O(h) for the recursion stack where h is height.\n\nNull is your base case—always handle empty subtrees before dereferencing children. Skewed trees degrade height to O(n), risking stack overflow; mention iterative DFS if depth is a concern. Do not create accidental cycles by linking a descendant back to an ancestor. Top-down problems pass accumulated state down the tree (root-to-leaf path sum); bottom-up problems bubble aggregated results up (diameter, max path sum). Level-order traversal uses BFS with a queue and is cleaner than recursion for row-by-row output. Serialize and deserialize BST can use preorder alone because ordering constrains structure—unlike general binary tree. Count complete tree nodes uses leverage of complete property for O(log²n) approach—optional advanced mention. Lowest common ancestor and max depth are warm-ups before path-sum variants.\n\nSerialize with preorder including null markers; reconstruct uniquely from inorder plus preorder or postorder when duplicates are absent. Morris traversal threads null pointers for O(1) space inorder—rare in interviews but worth naming. Zigzag level order alternates push direction per level; right-side view takes the last node per level. Universal recursive template: null base, left, right, combine. Postorder for bottom-up aggregation. Level-order uses queue. State O(n) time O(h) space for DFS.\n\nSpecify traversal order when discussing approach: "I\'ll use postorder because I need left and right results before combining at root." Draw a three-node tree and show return values at each call. State O(n) time and O(h) space clearly. Postorder for diameter and max path sum. Preorder serialize with nulls. Level-order for row problems. State return value meaning to interviewer.',
      links: [
        {
          title: 'Binary tree — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Binary_tree',
          type: 'article',
        },
        {
          title: 'Binary Trees — mycodeschool',
          url: 'https://www.youtube.com/watch?v=9RHO6jU--GU',
          type: 'youtube',
        },
        {
          title: 'Binary Tree — LeetCode Explore',
          url: 'https://leetcode.com/explore/learn/card/data-structure-tree/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'binary-search-trees',
    title: 'Binary Search Trees',
    category: 'DSA',
    tags: ['trees', 'search'],
    layers: {
      overview:
        'A binary search tree (BST) enforces ordering: for every node, all values in the left subtree are smaller and all values in the right subtree are larger (typically strict, duplicates handled by convention). This invariant enables O(h) search, insert, and delete—O(log n) when balanced, O(n) when skewed. Inorder traversal visits nodes in sorted order, a property used for validation, kth smallest, and successor queries. Insert walks from root comparing values; delete has three cases—leaf, one child, two children (replace with inorder successor from right subtree minimum). BST operations are excellent recursion practice. Self-balancing variants (AVL, red-black) maintain height logarithmically in production structures like TreeMap. Interview problems include validate BST (pass min/max bounds), lowest common ancestor exploiting ordering, and convert sorted array to balanced BST via middle-root divide and conquer. Never assume a tree is balanced unless stated. Compare BST search to hash table lookup: trees keep order and support range queries; hashes give average O(1) without ordering.',
      explain:
        'BST problems lean on one invariant: for every node, all values in the left subtree are smaller and all values in the right subtree are larger—handle duplicates by convention, usually keeping them in one side consistently. This ordering enables O(h) search, insert, and delete: O(log n) when balanced, O(n) when skewed into a linked list. Never assume balance unless the problem states it.\n\nSearch walks from root comparing target to current value. Insert finds the null leaf where the new value belongs. Delete has three cases: leaf (remove), one child (replace with child), two children (swap with inorder successor—the minimum of the right subtree—then delete the successor). Inorder traversal visits nodes in sorted order—use for kth smallest, validation, and successor queries. Validate BST by passing (min, max) bounds recursively; a common bug is checking only immediate children instead of entire subtrees.\n\nCompare to hash tables: BSTs preserve order and support range queries; hashes give average O(1) exact lookup without ordering. Kth smallest uses inorder counting or augments nodes with subtree sizes. LCA on BST exploits ordering: if both values are smaller go left, both larger go right, else current node is LCA. Convert sorted array to balanced BST via middle-as-root divide and conquer—O(n) time. Self-balancing AVL/red-black trees maintain O(log n) height in production—cite when interviewer asks about skewed input. Range sum and trim prune subtrees outside bounds. Convert sorted array to balanced BST by always choosing middle element as root—height guaranteed logarithmic. Interviewers often chain validate → kth smallest to test inorder fluency.\n\nSelf-balancing trees (AVL, red-black) maintain O(log n) height in production structures like Java TreeMap—know they exist even if you skip implementation details. For successor and predecessor, inorder or a stack-based iterative inorder works. Walk through validate BST on a tree where left child is greater than root but still in left subtree—bounds (min,max) catch this while parent-only check fails. For kth smallest, iterative inorder with early stop at k avoids O(n) full traversal when k is small. Interviewers often ask space complexity of recursive inorder—O(h) stack versus Morris O(1). When inserting into empty tree, return new node as root; when deleting root with one child, promote child directly.\n\nState O(h) complexity and mention balance assumptions explicitly. If the tree might be skewed, note that operations degrade to O(n). Interviewers often follow validate-BST with kth-smallest to test inorder understanding. Inorder yields sorted order for kth smallest. Validate with min/max bounds per node. Delete two-child: copy successor, delete successor.',
      links: [
        {
          title: 'Binary search tree — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Binary_search_tree',
          type: 'article',
        },
        {
          title: 'Binary Search Tree — Visualgo',
          url: 'https://visualgo.net/en/bst',
          type: 'article',
        },
        {
          title: 'Validate Binary Search Tree — LeetCode',
          url: 'https://leetcode.com/problems/validate-binary-search-tree/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'tree-traversals',
    title: 'Tree Traversals',
    category: 'DSA',
    tags: ['trees', 'DFS'],
    layers: {
      overview:
        'Tree traversals visit every node exactly once in a defined order. Depth-first variants: preorder (root, left, right) suits copying trees and prefix expressions; inorder (left, root, right) yields sorted order on BSTs; postorder (left, right, root) fits bottom-up deletion and postfix evaluation. Breadth-first (level order) processes nodes row by row using a queue—useful for zigzag level order, right-side view, and minimum depth. Recursive DFS is concise; iterative DFS uses an explicit stack, pushing right before left to pop left first. Morris traversal achieves O(1) extra space for inorder by threading null pointers—rare in interviews but impressive. Serialization often uses preorder with null markers. When reconstructing from traversals, inorder plus preorder or postorder uniquely identifies the tree if no duplicates. Complexity is O(n) time and O(h) stack or queue space. Traversal choice signals intent: top-down propagation favors preorder; aggregating subtree info favors postorder. In interviews, write the three-line recursive template from memory and convert to iterative if asked.',
      explain:
        'Traversal choice signals intent: preorder for top-down construction and copying, inorder for BST sorted order, postorder for bottom-up aggregation and deletion, level-order for row-by-row processing. Every tree problem eventually requires visiting all nodes—know all four orders from memory and be ready to convert recursive to iterative.\n\nRecursive DFS is three lines per variant: preorder visits root then left then right; inorder left, root, right; postorder left, right, root. Iterative inorder uses a stack: push all left nodes, pop and visit, go right once. Iterative preorder pushes right before left so left pops first. Level-order BFS: queue, while not empty, process an entire level batch by size, enqueue children. Complexity is O(n) time, O(h) stack space for DFS or O(w) queue space where w is maximum width.\n\nSerialization typically uses preorder with "#" for null; deserialization rebuilds recursively. Reconstructing unique trees requires inorder plus preorder or postorder—without inorder, structure is ambiguous. Morris traversal threads null pointers for O(1) space inorder—advanced but impressive. Zigzag level order alternates push direction per level. Right-side view records the last node seen at each depth during BFS or DFS with depth tracking. Serialization with null markers in preorder enables reconstruction; without inorder, structure is ambiguous. Iterative conversions use explicit stacks mirroring recursion frames. Vertical order and boundary traversal combine multiple orders—know which traversal supplies left edge, leaves, and right edge. Zigzag alternates push order per level or reverses collected level.\n\nVertical order traversal needs column indices with BFS or DFS. Boundary traversal combines preorder, postorder, and level-order logic. Construct binary tree from inorder and postorder: pick last postorder element as root, partition inorder, recurse on subtrees. When asked serialize/deserialize, confirm format: preorder with nulls is standard for general trees. Iterative postorder with one stack uses visited flag on node or pushes back node after children to process on pop. N-ary tree level order enqueues all children without left/right distinction. For vertical order, BFS with (node, col) tuple and hash map col→list is cleaner than DFS with column tracking for wide trees.\n\nWrite the recursive template from memory, then offer iterative conversion if asked. State order explicitly: "Postorder fits here because I need left and right subtree results before combining at root." O(n) time is universal; space depends on traversal type and tree shape. Know recursive and iterative forms. Morris O(1) space inorder if asked. Right-side view: last node per BFS level.',
      links: [
        {
          title: 'Tree traversal — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Tree_traversal',
          type: 'article',
        },
        {
          title: 'Tree Traversals — William Lin',
          url: 'https://www.youtube.com/watch?v=9RHO6jU--GU',
          type: 'youtube',
        },
        {
          title: 'Binary Tree Level Order Traversal — LeetCode',
          url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'lowest-common-ancestor',
    title: 'Lowest Common Ancestor',
    category: 'DSA',
    tags: ['trees', 'BST'],
    layers: {
      overview:
        'The lowest common ancestor (LCA) of two nodes in a tree is the deepest node that has both as descendants (a node can be its own descendant). On a binary tree, the classic O(n) recursive solution returns the node where searches from left and right subtrees both find targets—if both sides return non-null, current node is LCA; if only one side does, propagate that result up. For BSTs, exploit ordering: if both values are smaller, go left; both larger, go right; otherwise current node is LCA. With parent pointers, treat nodes as graph edges and use set intersection or two-pointer ascent like linked list intersection. Preprocessing with binary lifting answers LCA queries in O(log n) after O(n log n) setup—overkill for most interviews. LCA extends to multiple nodes and appears in distance queries. Euler tour plus RMQ is another advanced approach. Clarify whether the tree is binary, BST, or has parent links. Edge cases: one node ancestor of the other, identical nodes, and nodes not in tree. LCA pairs naturally with problems asking path sums or nodes between two points.',
      explain:
        'The lowest common ancestor (LCA) of two nodes is the deepest node that has both as descendants—a node counts as its own descendant. Clarify upfront: general binary tree, BST, or graph with parent pointers? Each variant has a different optimal solution, and picking the wrong one wastes time or gives incorrect results on edge cases.\n\nGeneral binary tree LCA uses postorder recursion: if root is null or equals p or q, return root. Recurse left and right; if both sides return non-null, root is LCA; otherwise return the non-null side. O(n) time, O(h) space. BST LCA exploits ordering: if both targets are smaller go left, both larger go right, else current node is LCA—O(h) time without visiting the whole tree. With parent pointers, compute depths, align the deeper node, then walk both upward until they meet. General tree LCA postorder is most tested variant. BST LCA uses value comparisons only—O(h) without visiting all nodes. Parent pointer variant common in follow-up questions. Binary lifting for Q queries trades preprocess time for query speed.\n\nBinary lifting preprocesses ancestors at powers of two for O(log n) queries after O(n log n) build—overkill for single-query interviews but standard for many queries. Euler tour plus RMQ is another advanced path. For n-ary trees the postorder logic extends naturally. Distance query depth(p)+depth(q)−2×depth(LCA) follows once LCA known. Binary lifting preprocesses 2^k ancestors for O(log n) queries—overkill for single query but standard for many. On trees with parent pointers only, align depths then walk upward in tandem without full root DFS.\n\nPitfalls: returning early when one node is ancestor of the other—postorder handles this because finding p makes you return p upward even if q is below. Do not assume the path must go through root. On BST, using general LCA still works but wastes the ordering advantage. Sketch a tree with p and q in different subtrees versus one ancestor of the other—postorder handles both without separate branches. If interviewer gives parent pointers, count depth difference first—often faster to explain than full tree DFS. For binary lifting follow-up, explain preprocessing table up[node][k] stores 2^k-th ancestor. State O(n) time and O(h) space for basic recursive solution clearly before coding.\n\nState which variant you are solving and why. Walk a small tree showing p and q in different branches versus one being ancestor of the other. Give O(n) or O(h) complexity explicitly. Postorder returns p, q, or LCA node. BST LCA uses comparisons only—O(h). Parent-pointer variant aligns depths first.',
      links: [
        {
          title: 'Lowest common ancestor — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Lowest_common_ancestor',
          type: 'article',
        },
        {
          title: 'Lowest Common Ancestor — NeetCode',
          url: 'https://www.youtube.com/watch?v=gs2MfuWMYTI',
          type: 'youtube',
        },
        {
          title: 'Lowest Common Ancestor of a Binary Tree — LeetCode',
          url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'tree-diameter',
    title: 'Tree Diameter',
    category: 'DSA',
    tags: ['trees', 'DFS'],
    layers: {
      overview:
        'The diameter of a tree is the length of the longest path between any two nodes, measured in edges (or nodes—clarify in interviews). The path need not pass through the root. A naive approach runs DFS from every node—O(n²). The efficient method uses one postorder DFS: for each node, compute the longest downward paths in left and right subtrees; the best path through this node is their sum; update global maximum. Return to parent only the longer single-branch depth plus one. This is the same framework as maximum path sum and often called "height DP on trees." For undirected graphs that are trees, identical logic applies. When edges have weights, accumulate weights instead of counting edges. Diameter contrasts with height: height is root-centric longest downward path; diameter is global longest any-to-any route. Two-pass BFS from a farthest node works on trees but DFS postorder is more general for weighted variants. Watch integer overflow on deep trees in some languages. In interviews, explain why combining left and right depths at each node captures every possible diameter.',
      explain:
        'Tree diameter is the length of the longest path between any two nodes, measured in edges unless the problem specifies nodes. The path need not pass through the root—this catches candidates who only compute root-to-leaf height. Clarify the metric with your interviewer before writing code.\n\nThe standard approach is two-pass DFS or a single postorder with a global maximum. Postorder at each node: compute longest downward paths in left and right subtrees; the best path through this node is leftDepth + rightDepth; update global max; return 1 + max(leftDepth, rightDepth) upward to parent. Time O(n), space O(h). Two-pass alternative: DFS from arbitrary node A to farthest node B, then DFS from B to farthest node C; distance B to C is diameter. Two DFS passes from arbitrary node works on edge-list tree representation. Postorder single pass tracks best diameter through each node. Height from root differs from diameter when longest path avoids root. Weighted edges sum weights along path for weighted diameter.\n\nThis pattern appears in binary tree diameter, tree center problems, and "longest path in an undirected tree" given as edge list. Convert edge list to adjacency list first, pick any node, BFS to farthest, repeat. Weighted trees sum edge weights instead of counting edges. Weighted diameter sums edge weights; unweighted counts edges unless stated otherwise. Comb-shaped tree demonstrates diameter not through root. Iterative DFS avoids stack overflow on deep skewed trees if interviewer raises depth concerns.\n\nPitfalls: counting nodes versus edges changes answer by one. Negative edge weights on trees still work with similar DFS but watch sign handling. For n-ary trees, track the two largest child depths instead of left and right. Trace postorder on a V-shaped tree: left depth 2, right depth 3, diameter through root is 5 edges. Mention BFS-from-arbitrary-node twice as alternative when tree given as edge list not pointer structure. If values on edges not nodes, add edge weight to depth accumulation. Global variable for best path length is common pattern—initialize to zero and update during DFS.\n\nDraw a tree where diameter skips the root to show you understand the geometry. State O(n) time clearly. Mention that two DFS passes also work on general trees represented as adjacency lists. Global max from leftDepth+rightDepth at each node. Two BFS passes work on edge-list trees. Clarify edges vs nodes in answer.',
      links: [
        {
          title: 'Tree diameter — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/diameter-of-a-binary-tree/',
          type: 'article',
        },
        {
          title: 'Diameter of Binary Tree — NeetCode',
          url: 'https://www.youtube.com/watch?v=bkxqA8xEW5I',
          type: 'youtube',
        },
        {
          title: 'Diameter of Binary Tree — LeetCode',
          url: 'https://leetcode.com/problems/diameter-of-binary-tree/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'heaps-and-top-k',
    title: 'Heaps and Top K',
    category: 'DSA',
    tags: ['priority queue', 'heap'],
    layers: {
      overview:
        'A binary heap is a complete binary tree stored in an array where parent-child order is maintained—min-heap parents are smaller than children, max-heap parents are larger. Insert and extract-min/max are O(log n); peek is O(1). Heaps power priority queues, Dijkstra\'s algorithm, heap sort, and top-K problems. Finding K largest elements in a stream: maintain a size-K min-heap; if a new value exceeds the heap minimum, pop and push. This beats sorting the full array when K is small—O(n log K) vs O(n log n). Merge K sorted lists uses a heap of list heads. Two-heap technique balances a max-heap of lower half and min-heap of upper half for running medians. JavaScript lacks native heap—use a library or implement with array sift-up/sift-down. Index starts at 0: parent at (i-1)/2, children at 2i+1 and 2i+2. Build-heap is O(n) via bottom-up heapify. In interviews, justify heap size and ordering (min vs max) based on whether you evict the smallest among candidates or keep the largest losers.',
      explain:
        'Reach for a heap when you need repeated access to the smallest or largest element without fully sorting—priority queues, merge K sorted lists, Dijkstra\'s algorithm, and streaming top-K problems. JavaScript lacks a native heap; use a library or implement sift-up and sift-down on an array. If K is much smaller than n, a heap often beats O(n log n) full sort.\n\nMin-heap: parent at index i has children at 2i+1 and 2i+2; parent is smaller than children. Insert sift-up; extract-min swap root with last element, sift-down. Build-heap from array is O(n) via bottom-up sift-down—better than n successive inserts. Top K largest: maintain min-heap of size K; if new element exceeds heap minimum, replace. Time O(n log K), space O(K). Quickselect finds Kth element in average O(n)—mention when K is large and in-place matters. Kth largest in array: min-heap size K or quickselect O(n) average. Merge K sorted: heap always holds K current heads. Find median stream: two heaps partition values at middle. Last stone weight: max-heap repeatedly combine two largest.\n\nK-way merge uses a min-heap holding the current head of each list—pop smallest, push next from that list. Median from data stream uses two heaps: max-heap for lower half, min-heap for upper half, rebalance sizes. Dijkstra\'s priority queue is the canonical graph application. Task scheduler with cooldown places most frequent tasks in max-heap with idle fill logic. Last stone weight repeatedly pops two largest. Two-heap median pattern rebalances after each insert so sizes differ by at most one. Build-heap bottom-up O(n) beats n successive inserts—a common trick question.\n\nPitfalls: off-by-one in child index formulas for 0-based arrays. Using max-heap when you need min-heap for top-K smallest. Forgetting that heap sort is in-place O(n log n) but not stable. Write siftDown on paper: compare with smaller child in min-heap, swap and continue down. For top-K, clarify if output needs sorted order—heap gives K elements not sorted unless extra sort. Merge K lists: when one list empties, stop pushing from that list index. If interviewer prohibits built-in heap, array-based binary heap with siftUp/siftDown is expected implementation.\n\nState heap size invariant for top-K problems. Compare O(n log K) heap versus O(n log n) sort versus O(n) quickselect and pick based on constraints.  siftDown: compare with smaller child in min-heap. Top-K frequent: map count + min-heap size K. Merge K lists: heap of current heads.',
      links: [
        {
          title: 'Heap (data structure) — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Heap_(data_structure)',
          type: 'article',
        },
        {
          title: 'Heaps — Visualgo',
          url: 'https://visualgo.net/en/heap',
          type: 'article',
        },
        {
          title: 'Kth Largest Element in an Array — LeetCode',
          url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'trie',
    title: 'Trie (Prefix Tree)',
    category: 'DSA',
    tags: ['strings', 'trees'],
    layers: {
      overview:
        'A trie stores strings character by character in a tree of nodes, each edge labeled with a letter. Shared prefixes share paths, making prefix search, autocomplete, and dictionary lookups efficient—O(m) per operation where m is key length, independent of how many words are stored. Each node may mark word endings and hold children maps or fixed-size arrays (26 for lowercase English). Tries excel at startsWith queries and word search on boards; hash sets are simpler for exact membership only. Space can be heavy with sparse alphabets unless compressed (radix trees). Insert walks/creates nodes per character; search follows edges or fails. Delete unwinds marking isEnd and pruning dead branches. Variants include XOR tries for maximum bitwise XOR pairs. Compare to hash tables: tries offer prefix operations and ordered traversal; hashes win on average exact lookup with less pointer overhead. In interviews, implement TrieNode with children map and boolean isEnd; mention when input is lowercase a-z for array children optimization.',
      explain:
        'Use a trie when operations depend on prefixes—autocomplete, dictionary search, startsWith queries, or word search on a board where pruning by prefix eliminates exponential branching. For exact membership only, a hash set is simpler; tries earn their space when prefix structure matters or when you must enumerate all words sharing a prefix efficiently.\n\nEach node maps characters to child nodes plus an isEnd flag. Insert and search walk character by character—O(L) per operation where L is word length. Space is O(total characters stored) with shared prefixes compressed. startsWith checks existence of a path without requiring isEnd at the terminal node. Delete may require pruning leaf nodes backward when no other word shares the prefix. Autocomplete suggests next characters from trie node children. Word dictionary problems prune search early with trie prefix check. Space proportional to total characters stored with prefix sharing. Compare to hash set when only exact membership needed.\n\nWord search II on a grid inserts all dictionary words into a trie, then DFS from each cell following trie edges—prune when the current prefix is not in the trie. Replace words uses a trie to find longest valid root from each position. XOR maximum on binary numbers uses a binary trie inserting bit strings MSB-first. Maximum XOR pair inserts each number bit-by-bit MSB-first, greedily choosing opposite bit branch when available. Replace words scans from each index for longest dictionary prefix—trie beats naive string compare. Array-of-26 children faster for lowercase English; Map children for sparse or Unicode alphabets.\n\nPitfalls: not marking isEnd separately from having children—"app" and "apple" coexist. Forgetting to prune on delete leading to memory leaks in long-running systems. Case sensitivity and non-ASCII alphabets may require explicit charset arrays versus Map children. Draw trie for "cat", "car", "card" showing shared "ca" prefix. Explain when hash set wins (exact lookup only) versus trie (prefix queries). For word search II, state pruning: if current path prefix not in trie, backtrack immediately. Node structure: Map or array of 26 children plus boolean isEnd—trade memory for speed.\n\nCompare trie versus hash set tradeoffs: trie gives prefix queries and ordered enumeration; hash gives O(1) exact lookup with less pointer overhead. State O(L) time per operation and space proportional to stored characters. Shared prefixes compress space. Word search II prunes dead trie branches on board DFS. startsWith stops at prefix node without isEnd.',
      links: [
        {
          title: 'Trie — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Trie',
          type: 'article',
        },
        {
          title: 'Trie Data Structure — NeetCode',
          url: 'https://www.youtube.com/watch?v=oobqoCJlHA0',
          type: 'youtube',
        },
        {
          title: 'Implement Trie — LeetCode',
          url: 'https://leetcode.com/problems/implement-trie-prefix-tree/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'union-find',
    title: 'Union-Find (Disjoint Set)',
    category: 'DSA',
    tags: ['graphs', 'connectivity'],
    layers: {
      overview:
        'Union-Find maintains a partition of elements into disjoint sets supporting find (which set?) and union (merge two sets) near-constant amortized time with path compression and union by rank or size. Represent each set as a tree with parent pointers; find walks to root compressing paths; union attaches smaller tree under larger root. It solves dynamic connectivity, counting connected components, detecting cycles in undirected graphs, and Kruskal\'s MST. Number of islands can use Union-Find instead of DFS when cells unite incrementally. Redundant connection finds the first edge closing a cycle. Offline queries benefit when edges arrive over time. Complexity is nearly O(α(n)) per operation—inverse Ackermann, effectively constant. Simpler than BFS when you only need component counts without paths. Initialize parent[i]=i and rank 0. In interviews, spell out find with path compression and union by rank; mention when it beats BFS/DFS (incremental unions, undirected cycle detection).',
      explain:
        'Union-Find (Disjoint Set Union) solves dynamic connectivity—merging sets and asking whether two elements share a component—in nearly constant amortized time. Trigger words: connected components, redundant connection, accounts merge, islands forming incrementally, Kruskal\'s MST edge processing. When edges arrive over time and you only need component counts, Union-Find often beats repeated BFS.\n\nMaintain parent array and rank or size array. Find with path compression: while finding root, point every node along the path directly to root. Union by rank attaches smaller tree under larger. Together they yield inverse Ackermann amortized time—effectively constant. Template: find(x) returns root; union(a,b) merges roots if different; connected(a,b) checks find(a)==find(b). Connected components in undirected graph can use BFS once or Union-Find incrementally as edges arrive—state which fits the problem. Dynamic connectivity online queries favor Union-Find; static graph single scan favors BFS/DFS. When implementing find iteratively, path compression flattens tree during traversal. Size array tracks component size for union by size variant.\n\nKruskal\'s MST sorts edges by weight, unions endpoints if not already connected, adds edge until V−1 edges chosen. Number of provinces counts components by unioning adjacent cities. Redundant connection finds first edge connecting already-connected nodes. Accounts merge unions emails belonging to the same person. Accounts merge groups emails sharing a row by unioning all pairs in that row. Surrounded regions unions border \'O\' with virtual node—interior \'O\' not connected to border gets flipped. Amortized analysis uses inverse Ackermann—say \'near constant\' in interviews unless asked for formal proof.\n\nPitfalls: forgetting path compression or union by rank and claiming O(1) without amortization. Off-by-one on 0-indexed versus 1-indexed node labels. Using Union-Find on directed reachability—it handles undirected connectivity only unless you extend with additional structure. Walk find with path compression on paper: nodes point directly to root after find. For Kruskal, edges must be sorted—mention O(E log E) dominated by sort. Redundant connection: return last edge that closes a cycle when processing in given order. If asked iterative vs recursive find, iterative with path compression is standard in interviews.\n\nState find/union/connected API clearly. Mention path compression and union by rank when claiming near-constant time. Contrast with BFS for static graphs where one traversal suffices. Path compression in find. Union by rank. Kruskal adds edge when find(u)≠find(v). Find returns component representative root id. Union merges two sets if different roots. Path compression during find amortizes future queries. Kruskal processes edges in ascending weight order.',
      links: [
        {
          title: 'Disjoint-set data structure — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Disjoint-set_data_structure',
          type: 'article',
        },
        {
          title: 'Union Find — William Lin',
          url: 'https://www.youtube.com/watch?v=ibjEGG7ylHk',
          type: 'youtube',
        },
        {
          title: 'Number of Connected Components — LeetCode',
          url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'graph-representation',
    title: 'Graph Representation',
    category: 'DSA',
    tags: ['graphs', 'fundamentals'],
    layers: {
      overview:
        'Graphs model relationships between entities—nodes (vertices) and edges (connections). Representation choice affects every algorithm. Adjacency list: array of lists or hash map from node to neighbors—space O(V+E), ideal for sparse graphs and BFS/DFS/Dijkstra. Adjacency matrix: V×V boolean or weight table—O(1) edge lookup, O(V²) space, suited for dense graphs or Floyd-Warshall. Edge list: simple list of pairs, useful for Kruskal\'s MST sorting edges. Directed vs undirected: undirected edges appear twice in adjacency lists unless stored once with convention. Weighted graphs store (neighbor, weight) tuples. Implicit graphs treat grids, states, or strings as nodes with movement-defined edges—no explicit storage needed. Building the graph is often half the interview problem: parsing prerequisites, converting 2D cells to indices, or mapping strings to integers ids. In interviews, state V and E, pick list vs matrix with justification, and clarify directedness and weights before coding traversal.',
      explain:
        'Before any graph algorithm runs, choose how to store the graph—representation affects every subsequent step and is often half the interview problem. Building the graph correctly means parsing prerequisites, mapping grid cells to indices, or assigning integer IDs to string labels before traversal begins.\n\nAdjacency list: array of lists or Map from node to neighbors—space O(V+E), ideal for sparse graphs and BFS/DFS/Dijkstra. Adjacency matrix: V×V boolean or weight table—O(1) edge lookup, O(V²) space, suited for dense graphs or Floyd-Warshall. Edge list: simple list of (u,v,w)—compact for Kruskal\'s MST. Implicit graphs: grids use (row,col) as nodes; functional graphs use index→next mapping. Edge list input for Kruskal is natural; adjacency list for BFS/Dijkstra. Weighted directed graph stores (neighbor, weight) tuples in adjacency list entries. Bipartite check uses BFS coloring with two colors—representation as adjacency list required. In interviews, spend first two minutes building correct graph before writing traversal algorithm.\n\nCourse schedule builds adjacency list from prerequisites, often reversing edge direction depending on whether you track dependents or prerequisites. Word ladder maps words to nodes, edges connect words differing by one letter—use a hash map for word→index. Network delay may come as edge list requiring adjacency list conversion for Dijkstra. Implicit complete graphs on points avoid storing all edges—generate Manhattan distance on the fly for MST. Twitter follower graph uses adjacency list; news feed merges k sorted lists from followees. Bidirectional word ladder BFS halves search space—representation as hash-set membership plus neighbor generation.\n\nPitfalls: directed versus undirected—undirected needs two entries per edge in adjacency list. Self-loops and multi-edges—clarify whether they exist. Forgetting to handle disconnected components by iterating all nodes as BFS/DFS sources. For course schedule, explicitly state edge direction: prerequisite must come before dependent course. Grid problems: 4-dir vs 8-dir changes neighbor count and answer. When nodes are strings, hash map string→index before building adjacency list. State space complexity: O(V+E) for list versus O(V²) for matrix before choosing representation.\n\nState representation choice and space complexity. Draw a tiny graph showing adjacency list versus matrix. Mention when implicit graphs avoid building explicit adjacency altogether. Build adjacency before BFS/DFS. Directed edges one-way. Grid (r,c) as node id r*cols+c. Directed edge u to v one adjacency entry unless undirected doubles. Course schedule prerequisite direction consistency critical. Grid cell index formula r times cols plus c. State representation before traversal algorithm choice.',
      links: [
        {
          title: 'Adjacency list — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Adjacency_list',
          type: 'article',
        },
        {
          title: 'Graph Representation — William Lin',
          url: 'https://www.youtube.com/watch?v=5hPfmvKU5aM',
          type: 'youtube',
        },
        {
          title: 'Graph — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'topological-sort',
    title: 'Topological Sort',
    category: 'DSA',
    tags: ['graphs', 'DAG'],
    layers: {
      overview:
        'Topological ordering linearizes a directed acyclic graph (DAG) so every edge goes from earlier to later in the order—prerequisites before courses, build steps before dependents. It exists only for DAGs; cycles make sorting impossible. Kahn\'s algorithm: compute in-degrees, enqueue zero-in-degree nodes, dequeue, reduce neighbor in-degrees, enqueue new zeros—BFS style. DFS postorder collects nodes after visiting dependencies, then reverse (or prepend) for order. Use for course schedule, alien dictionary, parallel task scheduling, and detecting cycles in directed graphs. If Kahn processes fewer than V nodes, a cycle exists. Multiple valid orderings are common. Longest path in DAG reduces to DP on topo order. Do not confuse with sorting weights. Implicit DAGs appear in recursion with dependencies. In interviews, identify directed edges, verify acyclicity need, pick Kahn when you want explicit level processing, DFS when already doing graph exploration.',
      explain:
        'Topological ordering linearizes a directed acyclic graph (DAG) so every edge goes from earlier to later in the order—prerequisites before courses, build steps before dependents. It exists only on DAGs; a cycle means no valid ordering exists. Trigger: course schedule, alien dictionary, parallel task scheduling, dependency resolution.\n\nKahn\'s algorithm (BFS): compute indegree for each node, enqueue indegree-zero nodes, repeatedly dequeue and decrement neighbor indegrees, enqueue new zeros. If processed count < V, cycle exists. DFS approach: mark white/gray/black; gray node revisited means back edge and cycle; collect nodes in postorder then reverse. Both are O(V+E). Course schedule builds graph then runs topo—building wrong edge direction inverts valid order. Parallel courses with in-degree queue tracks ready courses each semester. DFS postorder reverse gives topo order; Kahn BFS gives order directly. Both detect cycles; pick based on which you implement cleaner under pressure.\n\nCourse schedule I asks if ordering exists—detect cycle. Course schedule II returns the order or empty if impossible. Alien dictionary builds graph from adjacent character pairs in sorted words, then topologically sorts characters. Longest path in DAG: process in topo order relaxing edges—O(V+E) versus NP-hard on general graphs. Minimum height trees peel leaves layer by layer until ≤2 nodes remain—topological pealing variant. Longest path in DAG relaxes edges in topo order—O(V+E) versus NP-hard on general graphs. Parallel job scheduling with machines adds resource constraints beyond basic topo ordering.\n\nPitfalls: building edges in wrong direction for prerequisites. Not handling disconnected DAG components—all nodes with indegree zero must eventually enter the queue. Alien dictionary edge cases: invalid input when prefix word appears before extension. If Kahn queue empties before all nodes processed, cycle exists—return empty order for course schedule II. Alien dictionary: verify invalid input when shorter word is prefix of longer earlier word. For DFS topo, collect nodes in postorder then reverse—do not confuse with preorder. Mention both O(V+E) approaches and pick one you can code faster.\n\nState cycle detection explicitly. Compare Kahn versus DFS topo and pick one you can implement cleanly. Give O(V+E) time and space. Kahn: indegree queue. DFS colors detect cycle. Alien dict: compare adjacent words char by char. Processed node count less than V implies cycle in Kahn algorithm. DFS gray back edge equivalent cycle detection. Longest path DAG relax edges in topological order. Course schedule II outputs order or empty if cyclic.',
      links: [
        {
          title: 'Topological sorting — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Topological_sorting',
          type: 'article',
        },
        {
          title: 'Topological Sort — William Lin',
          url: 'https://www.youtube.com/watch?v=73sneFXuTEg',
          type: 'youtube',
        },
        {
          title: 'Course Schedule — LeetCode',
          url: 'https://leetcode.com/problems/course-schedule/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'dijkstra',
    title: "Dijkstra's Algorithm",
    category: 'DSA',
    tags: ['graphs', 'shortest path'],
    layers: {
      overview:
        'Dijkstra\'s algorithm finds shortest paths from a single source in a graph with non-negative edge weights. It maintains a priority queue of (distance, node), greedily settling the closest unvisited node and relaxing its outgoing edges—if dist[u]+w < dist[v], update v and push to heap. With a binary heap, complexity is O((V+E) log V). Unlike BFS which handles unweighted graphs, Dijkstra respects edge costs. It fails with negative edges—use Bellman-Ford instead. Variants track parent pointers for path reconstruction and stop early when target is popped for single-pair queries. Grid problems with diagonal moves or varying terrain costs map cells to nodes. Lazy deletion in heaps is common: push updated distances without removing stale entries; skip when popped distance exceeds recorded dist. Compare to BFS on 0-1 weighted graphs where deque suffices. In interviews, emphasize non-negative weights, use min-heap, initialize dist[start]=0 and others to infinity, and explain relaxation as improving best known path.',
      explain:
        'Dijkstra\'s algorithm finds shortest paths from a single source in graphs with non-negative edge weights. Use it when edge costs vary and all weights are ≥ 0—network delay, cheapest flights with non-negative fares, grids with terrain costs. It fails with negative edges; negative cycles make shortest paths undefined and require Bellman-Ford instead.\n\nMaintain dist array initialized to infinity except source at 0, plus min-heap of (distance, node). Pop smallest unprocessed distance, relax each neighbor: if dist[u]+w < dist[v], update and push. Lazy deletion—skip stale heap entries when popped distance exceeds dist[u]. Time O((V+E) log V) with binary heap; O(V²) with array scan for dense graphs. Priority queue stores (distance, node); pop minimum each iteration. Stale entries skipped when popped dist exceeds current dist array value. Grid problems map cell to index or use (dist, r, c) tuple in heap. Compare to BFS: unweighted graphs always use BFS, weighted non-negative use Dijkstra, negative edges use Bellman-Ford.\n\nGrid Dijkstra treats cells as nodes with 4 or 8 neighbors and edge weights from movement cost. Network delay time is direct application. Path with minimum effort uses Dijkstra on effort as edge weight. Cheapest flights within K stops is Bellman-Ford or modified BFS with stop count—not pure Dijkstra. Reconstruct shortest path with parent pointers updated during relaxation. Multi-source initializes all sources at dist 0 in heap together—rotting oranges style on graphs. 0-1 BFS uses deque not binary heap when weights only 0 or 1—simpler and O(V+E).\n\nPitfalls: using Dijkstra with negative weights produces wrong answers. Not marking visited or skipping stale heap entries causes redundant work but lazy deletion still yields correct results. Confusing unweighted BFS (O(V+E)) with weighted Dijkstra. Trace tiny graph: source 0, edges 0→1 weight 5, 0→2 weight 1, 2→1 weight 2—dist[1] improves to 3 via 2. State why negative edges break: a longer path with negative edge could become shorter after extraction. Use lazy deletion: skip pop when dist>dist[u]. Grid Dijkstra uses (dist,r,c) in heap.\n\nState non-negative weight requirement upfront. Walk relaxation on a tiny graph. Give heap complexity and mention when BFS suffices instead. Non-negative weights only. Lazy skip stale heap entries. Relax neighbors when dist improves. Dist array infinity except source zero at initialization. Heap pop min process relax push improved neighbors. Grid Dijkstra 4 or 8 neighbor cells as graph nodes. Cannot handle negative weights—use Bellman-Ford instead.',
      links: [
        {
          title: "Dijkstra's algorithm — Wikipedia",
          url: 'https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm',
          type: 'article',
        },
        {
          title: "Dijkstra's Algorithm — William Lin",
          url: 'https://www.youtube.com/watch?v=Eaphydqss40',
          type: 'youtube',
        },
        {
          title: 'Network Delay Time — LeetCode',
          url: 'https://leetcode.com/problems/network-delay-time/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'bellman-ford',
    title: 'Bellman-Ford Algorithm',
    category: 'DSA',
    tags: ['graphs', 'shortest path'],
    layers: {
      overview:
        'Bellman-Ford computes shortest paths from a source in graphs that may contain negative edge weights—something Dijkstra cannot handle safely. Relax every edge V-1 times: if dist[u]+w < dist[v], update dist[v]. Each pass allows paths one edge longer, so after V-1 passes all shortest paths are found when no negative cycles exist. A Vth relaxation that still improves distance signals a negative cycle reachable from source. Complexity O(VE), slower than Dijkstra but more general. Used in currency arbitrage detection, difference constraints, and SPFA optimizations in competitive programming. Path reconstruction stores predecessors like Dijkstra. On graphs without negative edges, prefer Dijkstra. Negative cycles mean shortest path is undefined (can loop forever decreasing cost). In interviews, state when negative weights appear, run V-1 relax rounds, then one extra cycle check, and contrast with Dijkstra\'s greedy assumption.',
      explain:
        'Bellman-Ford computes single-source shortest paths when negative edge weights may exist—something Dijkstra cannot handle safely. Reach for it when the problem mentions negative costs, currency arbitrage detection, or finding negative cycles reachable from a source.\n\nRelax all edges V−1 times: for each edge (u,v,w), if dist[u]+w < dist[v], update dist[v]. After V−1 rounds, one more pass detecting any improvement reveals a negative cycle reachable from source. Time O(VE), space O(V). Cheapest flights within K stops runs K relaxation rounds over all edges—Bellman-Ford with early stop. Handles negative weights that break Dijkstra greedy invariant. Detect negative cycle reachable from source with V-th relaxation round. Difference constraints linear inequalities to shortest paths reduction. Cheapest flights K stops limits edge count not total weight.\n\nCurrency arbitrage models exchange rates as −log(rate) edges; negative cycle means profitable round trip. Shortest path in graph with at most K edges uses K iterations, not full V−1. SPFA (queue-based optimization) is average faster but worst case still O(VE)—mention cautiously. Difference constraints model linear inequalities as shortest paths—infeasible system means negative cycle reachable from super-source. Currency arbitrage detects negative cycle in −log rate graph. SPFA average-case faster but worst O(VE)—mention cautiously if asked about optimizations. V−1 relaxation rounds because longest simple path has at most V−1 edges—state this intuition clearly. Vth round detecting improvement means negative cycle reachable from source. Cheapest flights K stops uses K rounds not full V−1. Compare O(VE) to Dijkstra and state when each applies based on negative edge presence.\n\nPitfalls: running only one relaxation pass. Applying to graphs with negative cycles when the problem asks for shortest simple path—unbounded negative loops make distance −∞. Forgetting that unreachable nodes stay at infinity. Relaxation round k guarantees shortest paths using at most k edges—foundation for K-stops variant. Negative cycle detection: if V-th round still relaxes, cycle reachable from source. Compare O(VE) to Dijkstra and state when each applies. Difference constraints example: x2−x1≤3 becomes edge 1→2 weight 3.\n\nContrast with Dijkstra: Bellman-Ford handles negative edges at higher cost. State O(VE) clearly. Explain the V−1 relaxation intuition: longest simple path has at most V−1 edges. V−1 relax rounds. Vth round detects negative cycle. K stops = K relax passes. State V−1 rounds clearly and why one more detects negative cycle. Compare O(VE) to Dijkstra when edges non-negative. K stops flights variant runs K rounds not V−1. Difference constraints graph construction from linear inequalities.',
      links: [
        {
          title: 'Bellman–Ford algorithm — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Bellman%E2%80%93Ford_algorithm',
          type: 'article',
        },
        {
          title: 'Bellman-Ford — CP-Algorithms',
          url: 'https://cp-algorithms.com/graph/bellman_ford.html',
          type: 'article',
        },
        {
          title: 'Cheapest Flights Within K Stops — LeetCode',
          url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'floyd-warshall',
    title: 'Floyd-Warshall Algorithm',
    category: 'DSA',
    tags: ['graphs', 'all-pairs'],
    layers: {
      overview:
        'Floyd-Warshall finds shortest paths between all pairs of vertices in O(V³) time using dynamic programming. Maintain dist[i][j], the best known distance from i to j; iterate intermediate node k from 0 to V-1, updating dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j]). Order of k loops matters—outer k considers whether routing through k improves paths. Works with negative weights if no negative cycles; detect cycles by checking dist[i][i]<0 after completion. Space can be optimized with rolling layers but full matrix is standard. Ideal for dense graphs with many pair queries where running Dijkstra from every node costs O(V(V+E) log V). Also solves transitive closure by replacing min with logical OR over reachability. Reconstruct paths via next[i][j] matrix updated alongside distances. In interviews, use when all-pairs needed and V is modest (≤400 typical), mention O(V³) time O(V²) space, and contrast single-source Dijkstra for sparse large graphs.',
      explain:
        'Floyd-Warshall computes all-pairs shortest paths in O(V³) time using dynamic programming over intermediate nodes. Use when you need distance between every pair and V is modest (typically ≤ 400 in competitive programming constraints). Running Dijkstra from every node costs O(V(V+E) log V)—Floyd wins on dense graphs with many pair queries when V is small.\n\nInitialize dist[i][j] from adjacency matrix—direct edge weight or infinity if no edge, zero on diagonal. For each intermediate k from 0 to V−1, for all pairs (i,j), relax dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j]). Negative cycles detected if any dist[i][i] < 0 after completion. Transitive closure variant uses boolean OR-AND logic instead of min-plus. Dynamic programming over intermediate nodes k between i and j. All-pairs shortest path when V moderate in constraints. Negative cycle if dist[i][i] negative after completion. Transitive closure variant for reachability without distances.\n\nFind the city with smallest number of reachable neighbors in threshold distance applies Floyd or repeated Dijkstra. Graph with negative edges but no negative cycles still works—unlike Dijkstra per source. Reconstruct paths by maintaining next[i][j] during relaxation. Transitive closure boolean variant ORs through intermediate nodes. Find the city with smallest reachable count within threshold applies Floyd then row counts. When graph dense and V moderate, Floyd simpler to code than V Dijkstra runs under time pressure. Triple loop order k outermost is mandatory—state this when writing nested loops. dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j]) is the entire recurrence. Negative cycle detection via dist[i][i] < 0 after completion. Prefer when V≤400 dense all-pairs queries.\n\nPitfalls: using on large V when V³ exceeds time limits. Wrong loop order—k must be outermost for correctness. Not initializing diagonal to zero. Triple loop k,i,j in that order—k must be outermost. Example V=3: show how routing through k=1 updates dist[0][2]. Detect negative cycle with dist[i][i]<0 after loops complete. When V=300 and dense, Floyd is often intended solution in contest constraints.\n\nState O(V³) time and O(V²) space. Explain the DP recurrence: can routing through node k improve the current best path from i to j? k outermost loop. dist[i][i]<0 → negative cycle. O(V³) all-pairs. Write triple loop order k then i then j on board. Example 3-node graph showing improvement through intermediate node. O(V³) acceptable when V near 400 in constraints. Transitive closure boolean variant for reachability only. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Floyd–Warshall algorithm — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm',
          type: 'article',
        },
        {
          title: 'Floyd-Warshall — CP-Algorithms',
          url: 'https://cp-algorithms.com/graph/all-pair-shortest-path-floyd-warshall.html',
          type: 'article',
        },
        {
          title: 'Find the City With the Smallest Number of Neighbors — LeetCode',
          url: 'https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'minimum-spanning-tree',
    title: 'Minimum Spanning Tree',
    category: 'DSA',
    tags: ['graphs', 'greedy'],
    layers: {
      overview:
        'A minimum spanning tree (MST) connects all vertices in a weighted undirected graph with minimum total edge weight and no cycles—exactly V-1 edges. Kruskal\'s algorithm sorts edges by weight, greedily adding edges that do not form cycles, using Union-Find to detect cycles—O(E log E). Prim\'s algorithm grows a tree from a start node, repeatedly adding the cheapest edge to an unvisited vertex via a min-heap—O((V+E) log V) with binary heap. Both are greedy and optimal. MST differs from shortest path tree: MST minimizes total wire length connecting all cities; shortest path minimizes route from one city. Applications include network design, clustering, and approximation algorithms. If graph is disconnected, you get a minimum spanning forest. Edge weights can be duplicated; tie-breaking does not affect correctness. In interviews, pick Kruskal when edges are given as list, Prim when adjacency list is natural; state undirected weighted graph and connectivity assumption.',
      explain:
        'A minimum spanning tree (MST) connects all vertices in a weighted undirected graph with minimum total edge weight and no cycles—exactly V−1 edges when the graph is connected. Applications include network design, connecting points at minimum cost, and clustering. MST differs from shortest path tree: MST minimizes total wire connecting all nodes; shortest path minimizes route cost from one source.\n\nKruskal\'s algorithm sorts edges by weight ascending, unions endpoints with Union-Find if not already connected, adds edge until V−1 edges chosen. Time O(E log E), dominated by sort. Prim\'s algorithm grows a tree from a start node using a min-heap of crossing edges—O(E log V) with binary heap. For dense graphs Prim with matrix scan is O(V²).\n\nMin cost to connect all points treats coordinates as complete graph with Manhattan or Euclidean edge weights—Kruskal or Prim on implicit edges, or use optimized variants. MST is unique when all edge weights are distinct; ties allow multiple valid trees with same total weight. Min cost connect points is complete graph MST with Manhattan metric—Kruskal on sorted edge list generated from pairs or Prim with implicit edges. Boruvka merges best edge per component in rounds—parallel MST intro. Do not confuse MST total weight with shortest path distance from a source. Kruskal sorts edges, unions endpoints if different components, stops at V−1 edges. Prim grows tree from arbitrary start using min-heap of crossing edges. Min cost connect points generates O(n²) edges from coordinates. Cut property justifies greedy edge selection in one sentence.\n\nPitfalls: running MST on disconnected graphs yields a forest—clarify whether full connectivity is guaranteed. Using shortest path algorithms instead of MST when the problem asks to connect all nodes. Forgetting that complete graphs with coordinate points may have O(V²) edges implicitly. Trace Kruskal on 4-node square with crossing diagonals—pick lighter edges without cycles. Prim from node 0 grows tree adding cheapest crossing edge each step. Min cost connect points: generate all O(n²) edges or use Prim with implicit complete graph. State cut property in one sentence if asked why greedy works.\n\nCompare Kruskal (edge-centric, needs Union-Find) versus Prim (vertex-centric, needs heap). State O(E log E) or O(E log V) depending on algorithm. Mention cut property: minimum weight edge crossing any cut belongs to some MST. V−1 edges when connected. Kruskal + Union-Find. Prim + heap. Cut property justifies greedy. Connect all nodes minimum total edge weight exactly V−1 edges. Kruskal sort edges Union-Find merge. Prim grow tree from start with cheapest crossing edge heap. Cut property justifies greedy edge selection.',
      links: [
        {
          title: 'Minimum spanning tree — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Minimum_spanning_tree',
          type: 'article',
        },
        {
          title: 'Minimum Spanning Tree — William Lin',
          url: 'https://www.youtube.com/watch?v=f7JOBJIC-NA',
          type: 'youtube',
        },
        {
          title: 'Min Cost to Connect All Points — LeetCode',
          url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'strongly-connected-components',
    title: 'Strongly Connected Components',
    category: 'DSA',
    tags: ['graphs', 'directed'],
    layers: {
      overview:
        'In a directed graph, a strongly connected component (SCC) is a maximal set of vertices where every node can reach every other node along directed paths. Kosaraju\'s algorithm runs DFS to fill finish order, reverses graph, DFS again in decreasing finish order—each DFS tree is an SCC, O(V+E). Tarjan\'s algorithm finds SCCs in one DFS using low-link values and a stack—also O(V+E), preferred in competitive programming. Condensing SCCs into a DAG enables topo sort on macro graph. Applications include dependency cycle grouping, 2-SAT, and analyzing web link structure. A directed graph may have many SCCs; single-node SCCs are common. Unlike undirected connected components, direction matters—mutual reachability required. In interviews, SCC is less common than BFS/DFS but appears in "can reach all nodes" variants and advanced graph decomposition. Know Kosaraju at high level: two passes, reverse edges between passes.',
      explain:
        'In a directed graph, a strongly connected component (SCC) is a maximal set of vertices where every node reaches every other node along directed paths. Unlike undirected connected components, direction matters—mutual reachability is required. SCC appears in dependency grouping, 2-SAT, and analyzing web link structure—less common than BFS/DFS but important for advanced graph decomposition.\n\nKosaraju\'s algorithm: DFS to fill finish order stack, reverse all edges, DFS again popping nodes in reverse finish order—each second-pass DFS yields one SCC. Time O(V+E), two passes plus graph reversal. Tarjan\'s algorithm: single DFS with low-link values, pop SCC when low[v] ≥ disc[u]. Both are O(V+E). Every vertex in SCC reaches every other in same component via directed paths. Kosaraju two-pass intuitive; Tarjan one-pass efficient. 2-SAT satisfiability reduces to SCC non-conflict check. Web page groups and dependency cycles use SCC conceptually.\n\nCritical connections finds bridges in undirected graphs—different problem, uses low-link without SCC grouping. Course schedule detects cycles in DAG, not SCC decomposition. 2-SAT reduces to SCC on implication graph—advanced but shows SCC utility. 2-SAT implication graph assigns literals by SCC membership—if x and ¬x same SCC, unsatisfiable. Web graph SCC finds strongly linked page groups. Critical connections (bridges) uses Tarjan low-link on undirected graph—related but distinct output from SCC partition. Kosaraju: first DFS finish order, reverse graph, second DFS assigns component ids. Tarjan single pass with low-link values pops stack when low[v]≥disc[u]. Condensation graph of SCCs is always DAG. Do not apply undirected BFS to directed reachability without modification.\n\nPitfalls: confusing SCC with weakly connected components in directed graphs. Applying undirected connected-component BFS to directed reachability. Off-by-one in Tarjan\'s stack management. Kosaraju: first DFS order, reverse edges, second DFS assigns ids—each root of second DFS is new SCC. Tarjan: low-link update when back edge to gray node found. Do not use undirected Union-Find for directed SCC. Count SCCs by incrementing component counter on second-pass roots.\n\nState O(V+E) for both Kosaraju and Tarjan. Sketch Kosaraju\'s two-pass intuition—second pass on reversed graph cannot escape the SCC bubble. Mention when SCC count matters versus listing members. Kosaraju two passes. Tarjan one pass with low-link. SCC condensation is DAG. Sketch directed graph with two SCCs and one-way between them. Kosaraju: finish order stack then reverse graph DFS. Tarjan low-link pop condition low[v]≥disc[u]. SCC count increments on each second-pass root in Kosaraju.',
      links: [
        {
          title: 'Strongly connected component — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Strongly_connected_component',
          type: 'article',
        },
        {
          title: 'Strongly Connected Components — CP-Algorithms',
          url: 'https://cp-algorithms.com/graph/scc.html',
          type: 'article',
        },
        {
          title: 'Critical Connections — LeetCode',
          url: 'https://leetcode.com/problems/critical-connections-in-a-network/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'cycle-detection',
    title: 'Cycle Detection',
    category: 'DSA',
    tags: ['graphs', 'DFS'],
    layers: {
      overview:
        'Cycle detection asks whether a graph contains a closed path revisiting nodes. In undirected graphs, DFS with parent tracking finds back edges to non-parent visited nodes; Union-Find detects cycles when union finds same root. Directed graphs need three-color DFS (unvisited, visiting, done) or Kahn\'s topo sort failing to process all nodes. Linked lists use fast/slow pointers. Functional graphs and array-based cycles (duplicate number) use Floyd\'s algorithm. Course prerequisites map to directed cycle detection. Distinguish finding any cycle vs finding a specific cycle node list. Self-loops and parallel edges are edge cases. Time is O(V+E) for graph DFS. In interviews, first clarify directed vs undirected, then pick the right tool—parent check undirected, recursion stack state directed. Cycle presence blocks topological sort and some scheduling problems.',
      explain:
        'Cycle detection asks whether a graph or sequence contains a closed path that revisits a node. First clarify: directed or undirected? Linked list? Functional graph on arrays? Each variant uses a different tool, and applying the wrong one gives false positives or misses cycles entirely.\n\nUndirected graph: DFS with parent tracking—if neighbor is visited and not parent, cycle exists. Or Union-Find: if union finds already-connected nodes, adding this edge creates cycle. Directed graph: DFS three-color (white/gray/black)—gray neighbor means back edge and cycle. Topological sort failure (not all nodes processed) also signals cycle in DAG context. Prerequisite graph cycle means no valid course order. Undirected redundant connection finds extra edge in spanning tree context. Array cycle with Floyd uses O(1) space versus O(n) hash set. Always confirm graph type before selecting algorithm.\n\nLinked list: Floyd\'s fast/slow pointers—O(1) space. Array as linked list (duplicate number): treat index as next pointer, same Floyd approach. Course schedule is directed cycle detection via topo or DFS colors. Functional graph on 0..n−1 where i→nums[i] detects cycle with Floyd—find duplicate number. Iteration limit on happy number is cycle detection on sequence state. Topological failure (processed < n) implies directed cycle in prerequisite graph. Directed: DFS gray neighbor means back edge and cycle. Undirected: visited neighbor not parent means cycle. Linked list and array functional graph: Floyd fast/slow O(1) space. Course schedule cycle means no valid topological order.\n\nPitfalls: treating undirected edge (A,B) as two directed edges in parent-check DFS without excluding parent correctly. Using BFS alone for directed cycle detection—it does not replace color marking. Confusing cycle existence with finding the cycle nodes—different follow-up depth. Directed gray neighbor = cycle. Undirected visited neighbor not parent = cycle. Course schedule I is boolean cycle detection; II requires full topo order. Functional graph nums[i]→i uses Floyd same as linked list. Always ask directed or undirected first—wrong choice fails silently.\n\nName the variant before coding. State O(V+E) for graph DFS or O(n) for Floyd. Explain why gray/black coloring detects back edges in directed graphs. Undirected: parent DFS. Directed: gray node. List: Floyd. Tool selection depends on graph type and representation. Undirected parent check versus directed color marking. Linked list Floyd two phases detection and entrance. Functional array graph identical cycle mathematics. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Cycle (graph theory) — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Cycle_(graph_theory)',
          type: 'article',
        },
        {
          title: 'Detect Cycle in Directed Graph — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/detect-cycle-in-a-graph/',
          type: 'article',
        },
        {
          title: 'Course Schedule — LeetCode',
          url: 'https://leetcode.com/problems/course-schedule/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'number-of-islands',
    title: 'Number of Islands',
    category: 'DSA',
    tags: ['graphs', 'grid'],
    layers: {
      overview:
        'Number of islands is the canonical grid-as-graph problem: count connected components of land cells (marked 1) where adjacency is 4-directional (sometimes 8). Each unseen land cell starts a new island; DFS or BFS floods the component marking visited cells. Time O(rows×cols), space O(rows×cols) worst case for recursion stack or queue. Variants change rules—distinct islands by shape, max area, surround regions, count after flipping. Union-Find unions adjacent lands when processing incrementally. Multi-source BFS differs—rotting oranges spreads from many oranges. Use in-place marking (0 or #) to avoid extra visited set when mutation allowed. Iterative DFS avoids stack overflow on large grids. Similar patterns: count provinces in adjacency matrix, friend circles, connected components in binary images. In interviews, confirm 4 vs 8 connectivity, whether to mutate input, and choose DFS for simplicity or BFS if depth is a concern.',
      explain:
        'Number of islands is the canonical grid-as-graph problem: count connected components of land cells (\'1\') where adjacency is 4-directional unless stated otherwise. Every unseen land cell starts a new island; DFS or BFS floods the component marking visited cells. Variants change rules—max area, distinct shapes, surround regions—but the flood-fill skeleton stays the same.\n\nTemplate: iterate all cells; when grid[r][c]==\'1\' and unvisited, increment count and flood fill from (r,c) marking visited or sinking to \'0\'. DFS uses recursion or explicit stack; BFS uses queue. Time O(rows×cols), space O(rows×cols) for visited or O(min(r,c)) for iterative DFS stack in narrow grids. Grid 1/0 representation treats cells as graph nodes. Flood fill marks entire component before incrementing island count. Surrounded regions problem floods from border first. Distinct island shapes need canonical encoding during DFS.\n\nMax area of island tracks flood fill size. Surrounded regions flips border-connected \'O\' first, then remaining \'O\' become \'X\'. Number of distinct island shapes requires encoding shape during flood fill or normalizing coordinates. Union-Find can count dynamically as cells convert from water to land. Max area tracks component size during DFS. Distinct shapes normalize coordinates or encode shape string during flood fill. Union-Find supports dynamic land addition counting components incrementally—parsing addLand operations online. Each unseen land cell starts new flood fill incrementing island count. Sink to zero during DFS avoids separate visited array if mutation allowed. Max area tracks component size during flood. Four-direction default unless problem explicitly includes diagonals.\n\nPitfalls: modifying grid in place without clarifying—interviewer may expect separate visited array. 8-directional adjacency when problem says diagonal connections. Integer overflow on area count for huge grids—rare but mention if using accumulated size. Trace 3×3 grid: single DFS from first land increments count once per component. Surrounded regions: flood fill border \'O\' first, then flip remaining. Distinct shapes require normalizing coordinates to canonical form. Union-Find addLand processes dynamic land addition online.\n\nState 4 versus 8 directions explicitly. Mark visited on enqueue for BFS to avoid duplicate queue entries. Give O(rows×cols) time and discuss space tradeoffs between visited array and in-place sinking. Flood fill on each unvisited land. 4-dir default. Mark visited on BFS enqueue. Increment count only when starting DFS from unvisited land cell. Sink visited cells to avoid separate visited array optionally. BFS queue alternative to DFS recursion same complexity. Variants modify neighbor rules or counting metric.',
      links: [
        {
          title: 'Connected-component labeling — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Connected-component_labeling',
          type: 'article',
        },
        {
          title: 'Number of Islands — NeetCode',
          url: 'https://www.youtube.com/watch?v=pV2kpY66dyE',
          type: 'youtube',
        },
        {
          title: 'Number of Islands — LeetCode',
          url: 'https://leetcode.com/problems/number-of-islands/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'merge-sort',
    title: 'Merge Sort',
    category: 'DSA',
    tags: ['sorting', 'divide and conquer'],
    layers: {
      overview:
        'Merge sort divides an array in half recursively until singletons, then merges sorted halves in O(n) per level—total O(n log n) time and O(n) auxiliary space for the merge buffer. It is stable (equal elements keep order) and predictable unlike quicksort\'s worst case. The merge step uses two pointers comparing heads of left and right subarrays, appending the smaller. Bottom-up iterative merge sort avoids recursion depth. External sorting on large files uses multi-way merge. Merge sort guarantees O(n log n) regardless of input distribution—valuable for real-time systems needing consistent latency. Comparison-based sorting lower bound is Ω(n log n); merge sort matches it. In interviews, write the merge helper clearly, mention stability when sorting objects by multiple keys, and note space tradeoff. Often combined with inversion count (merge and count cross pairs) and sorting linked lists (merge without extra array).',
      explain:
        'Merge sort guarantees O(n log n) time regardless of input distribution—predictable latency that quicksort cannot promise without careful pivot selection. It is stable: equal elements keep their relative order, valuable when sorting by multiple keys. The merge step is the heart of the algorithm and the part interviewers ask you to write cleanly.\n\nDivide array in half recursively until singletons, merge sorted halves with two pointers comparing heads, append remainder. Recurrence T(n)=2T(n/2)+O(n) yields O(n log n). Space O(n) for auxiliary merge buffer; in-place variants exist but are rarely required in interviews. Bottom-up iterative merge sort avoids recursion depth concerns. Divide until size 1 then merge pairs up the recursion tree. O(n log n) guaranteed regardless of input order. Inversion count application in merge step when taking from right half. Linked list merge sort achieves O(1) extra space with in-place merge.\n\nMerge sort backs external sorting on disk—sequential reads of runs. Inversion count uses modified merge: when taking from right half, add count of remaining left elements. Linked list merge sort uses slow/fast split and merge in O(n log n) with O(1) extra space if you merge in place. Bottom-up iterative merge sort avoids recursion stack depth on huge arrays. External sort on disk merges sorted runs with k-way heap merge—production sort at scale. Linked list merge sort reuses merge subroutine after slow/fast split—O(1) extra space excluding stack. Stable O(n log n) regardless of input distribution—contrast with quicksort worst case. Merge step two pointers linear in combined size. Inversion count adds remaining left count when taking from right during merge. Linked list merge sort achieves O(1) extra space with in-place merge.\n\nPitfalls: off-by-one in mid calculation causing infinite recursion—use mid = left + (right-left)/2. Forgetting to copy back from auxiliary array in iterative implementations. Allocating new array every merge level versus one reusable buffer. Write merge of [1,3] and [2,4] on board: output [1,2,3,4]. State stable property explicitly. Inversion count: when popping from right half, add remaining left count to answer. Linked list merge sort: O(1) extra space if merge in place after split.\n\nWrite the merge function first—it is reusable across problems. State stability and O(n log n) guaranteed time. Contrast with quicksort\'s average-case speed versus worst-case risk. Stable O(n log n). Merge two sorted halves with two pointers. Inversion count on merge from right. Merge function two pointers linear in combined size. T(n)=2T(n/2)+O(n) recurrence solution O(n log n). Linked list merge sort O(1) space with in-place merge after split. Stable property preserves relative order equal elements.',
      links: [
        {
          title: 'Merge sort — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Merge_sort',
          type: 'article',
        },
        {
          title: 'Merge Sort — Khan Academy',
          url: 'https://www.khanacademy.org/computing/computer-science/algorithms/merge-sort/a/divide-and-conquer-algorithms',
          type: 'article',
        },
        {
          title: 'Sort an Array — LeetCode',
          url: 'https://leetcode.com/problems/sort-an-array/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'quick-sort',
    title: 'Quick Sort',
    category: 'DSA',
    tags: ['sorting', 'divide and conquer'],
    layers: {
      overview:
        'Quicksort picks a pivot, partitions array so elements ≤ pivot are left and > pivot are right, then recursively sorts partitions. Average time O(n log n), worst O(n²) on adversarial or sorted input with bad pivot choice—mitigate with random pivot or median-of-three. In-place partitioning uses Lomuto or Hoare schemes; Lomuto is simpler, Hoare fewer swaps. Quicksort is usually faster in practice than merge sort due to cache locality and less auxiliary memory—O(log n) stack space average. Not stable by default. Used in language runtimes (often hybrid with insertion sort for small subarrays). Quickselect finds kth smallest in average O(n) using partition only one side. Dutch national flag extends partition to three groups for sort colors. In interviews, implement partition, state average vs worst complexity, and mention pivot strategy. Avoid equal-element worst cases with three-way partition when many duplicates.',
      explain:
        'Quicksort is the practical sorting workhorse: average O(n log n), in-place partitioning, excellent cache locality. Worst case O(n²) on sorted input with naive pivot choice—mitigate with random pivot or median-of-three. Language runtimes often hybridize with insertion sort for small subarrays and use quicksort variants internally.\n\nPartition: choose pivot, rearrange so elements ≤ pivot are left and > pivot are right—Lomuto (single pointer) or Hoare (two pointers from ends). Recurse on left and right partitions. Quickselect finds Kth smallest in average O(n) by recursing only the partition containing K—essential for top-K and median problems. In-place partition rearranges array around pivot value. Expected O(n log n) with random pivot selection. Quickselect finds order statistic without full sort. Three-way partition handles duplicate-heavy inputs efficiently.\n\n3-way partition (Dutch national flag) handles many duplicates efficiently—pivot, less, equal, greater regions. Sort colors and sort array with many repeated values use this. Worst-case O(n²) still possible with adversarial input but rare with random pivot. Introsort switches to heap sort when recursion depth exceeds 2 log n—C++ std::sort guarantee. Three-way partition essential when many duplicates—single pivot partition degrades to O(n²) on all-equal input. Dual-pivot quicksort (Java) reduces comparisons—mention as trivia if discussion goes deep. Random pivot expected O(n log n); mention worst O(n²) on sorted input with naive pivot. Quickselect recurses only partition side containing k—average O(n). Three-way Dutch flag partition for duplicate-heavy inputs. In-place O(log n) stack space average for recursion depth.\n\nPitfalls: infinite recursion when pivot equals min or max every time—randomize or use median-of-three. Off-by-one in partition boundary indices. Not recognizing quickselect as partial quicksort—saves log factor when only Kth element needed. Partition [3,1,2] with pivot 2: elements ≤2 left. Quickselect: after partition, if pivot index equals k, done. Worst case sorted input with first-element pivot—mention randomization. Three-way partition for [2,2,2,2] avoids quadratic partition loops.\n\nState average O(n log n) and worst O(n²) honestly. Mention random pivot for expected guarantee. Compare with merge sort stability tradeoff—quicksort is typically not stable in place. Partition then recurse. Quickselect one-side recurse. Random pivot for expected O(n log n). Worst case O(n²) mention alongside average O(n log n). Partition places pivot in sorted position each recursion level. In-place sorting with O(log n) stack space average. Hybrid sorts combine quicksort with insertion sort on small subarrays. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Quicksort — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Quicksort',
          type: 'article',
        },
        {
          title: 'Quick Sort — Khan Academy',
          url: 'https://www.khanacademy.org/computing/computer-science/algorithms/quick-sort/a/overview-of-quicksort',
          type: 'article',
        },
        {
          title: 'Kth Largest Element — Quickselect — LeetCode',
          url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'heap-sort',
    title: 'Heap Sort',
    category: 'DSA',
    tags: ['sorting', 'heap'],
    layers: {
      overview:
        'Heap sort builds a max-heap from the array, then repeatedly swaps root (maximum) with end of heap, shrinks heap, and sift-down to restore heap property—producing ascending order. Time O(n log n) worst and average, space O(1) in-place if heap stored in array. Not stable. Guarantees O(n log n) without merge sort\'s extra memory, though often slower than tuned quicksort in practice. Build-heap via bottom-up sift-down is O(n). Heap sort illustrates heap operations clearly and appears when in-place O(n log n) is required with limited memory. Compare to priority-queue sorting: push all then pop—O(n log n) with O(n) heap space. In interviews, describe build-heap then extract-max loop; sift-down parent index, compare children, swap with larger child. Useful follow-up: find k largest in O(n log k) with min-heap instead of full sort.',
      explain:
        'Heap sort delivers guaranteed O(n log n) worst-case sorting in O(1) extra space—valuable when memory is tight and predictable performance matters more than raw constant-factor speed. It also serves as a clear demonstration of heap operations in interviews.\n\nBuild max-heap from array bottom-up in O(n). Repeatedly swap root (maximum) with end of unsorted region, shrink heap boundary, sift-down root. After n−1 extractions, array is sorted ascending. Each sift-down is O(log n); total O(n log n). Not stable—equal elements may reorder. Guaranteed O(n log n) worst case in O(1) auxiliary space. Build-heap O(n) bottom-up versus O(n log n) top-down insert. Extract-max repeated n−1 times completes sort. Priority queue interview questions often need heap operations not full heap sort.\n\nContrast with quicksort: heap sort avoids O(n²) worst case but with larger constant factors and poor cache behavior on modern CPUs. Priority queue simulation often uses heaps rather than heap sort directly. Knowing sift-up and sift-down transfers directly to top-K and Dijkstra implementations. Priority queue simulation often needs heap push/pop without full sort—k extractions O(k log n). Sift-down compares node with larger child in max-heap during extraction phase. Almost-sorted input insertion sort may beat heap sort on tiny n—hybrid sorts combine both. Build-heap bottom-up O(n) then extract-max n−1 times. Guaranteed O(n log n) worst case O(1) extra space. Not stable—equal keys may reorder. Priority queue problems often need heap operations without full sort.\n\nPitfalls: using min-heap when max-heap is needed for ascending sort—swap roles or reverse comparison. Off-by-one in heap size during extraction phase. Confusing build-heap O(n) with n insertions O(n log n). Trace build-heap on [3,1,4]: sift-down from parent indices. After build, swap root with last and sift-down repeatedly. Compare guaranteed O(n log n) to quicksort average case. Not stable—mention if interviewer asks about equal elements preserving order.\n\nDemonstrate sift-down on a small array. State O(n log n) time and O(1) extra space. Mention when interviewers prefer heap sort over quicksort—guaranteed bounds or space constraints. Build heap O(n), extract n−1 times. O(1) extra space. Not stable. Worst-case O(n log n) guarantee versus quicksort risk. Not stable sort—equal elements may reorder. Demonstrates heap sift operations applicable to priority queue problems. In-place aside from implicit heap on array indices. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Heapsort — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Heapsort',
          type: 'article',
        },
        {
          title: 'Heap Sort — mycodeschool',
          url: 'https://www.youtube.com/watch?v=MtGHU8Hl46g',
          type: 'youtube',
        },
        {
          title: 'Heap Sort — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/heap-sort/',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'counting-sort',
    title: 'Counting Sort',
    category: 'DSA',
    tags: ['sorting', 'linear time'],
    layers: {
      overview:
        'Counting sort is a non-comparison sort for integers in a bounded range [0, k]. Count occurrences of each value, prefix-sum counts to get positions, then place elements into output stably. Time O(n+k), space O(k). When k is O(n), linear time beats comparison lower bound Ω(n log n)—because it is not comparison-based. Works poorly when k is huge relative to n (e.g. 32-bit integers). Stable variant preserves input order for equal keys—important for radix sort passes. Simplifies to frequency array problems without full output array when only sorted order of unique values needed. Negative numbers require offsetting index by min value. In interviews, state value range assumption, walk through count then prefix then place steps, and contrast with comparison sorts. Often asked as building block for radix sort or anagram grouping by character counts.',
      explain:
        'Counting sort beats the comparison-based Ω(n log n) lower bound by not comparing elements—it counts occurrences in a bounded integer range [0, k]. Use when k is O(n); it fails when k is huge relative to n, such as arbitrary 32-bit integers with sparse values.\n\nCount frequencies in count array of size k+1, prefix-sum to get positions, stable scatter elements to output array. Time O(n+k), space O(n+k). Stable when scattering from right to left using decremented prefix positions. Sort characters by frequency often uses counting on 26-letter alphabet. Non-comparison sort when keys bounded integer range. Prefix sum on count array gives stable positions for scatter. Radix sort uses counting sort as stable sub-routine per digit. Fails when k vastly larger than n wasting memory.\n\nWhen k is large but value range is small per pass, radix sort extends counting sort across digits. Negative numbers require offsetting indices or separate handling. Comparison sorts remain necessary for general objects without integer keys. Sort characters by frequency outputs by descending count from 26-bucket array. When values sparse but range huge, coordinate compression maps to dense rank before counting. Negative integers offset indices by subtracting minimum value before counting pass. O(n+k) when integer range k is O(n). Stable scatter right-to-left preserves order for radix sub-pass. Sort colors is counting with three buckets or Dutch flag alternative. Fails when k vastly exceeds n.\n\nPitfalls: allocating count array of size max element value when max is 10⁹—space blowup. Forgetting stability requirement in problems needing preserved relative order. Using counting sort when k >> n making O(n+k) dominated by k. Example nums in [0,5]: count array size 6, prefix sum, scatter stable. When max=10⁶ and n=100, counting wastes space—use comparison sort. Sort colors (0,1,2) is counting sort with 3 buckets—Dutch flag alternative. State O(n+k) and require k reasonable.\n\nState O(n+k) and verify k is reasonable before proposing. Contrast with O(n log n) comparison sorts. Mention stability as a key advantage over heap sort. O(n+k) when k bounded. Stable scatter right-to-left. Radix sub-routine. Count then prefix then stable scatter three phases. Integer keys in bounded range required for validity. Radix sort builds on stable counting per digit. When range explodes relative to n use comparison sort instead. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Counting sort — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Counting_sort',
          type: 'article',
        },
        {
          title: 'Counting Sort — Khan Academy',
          url: 'https://www.khanacademy.org/computing/computer-science/algorithms/counting-sort/a/counting-sort',
          type: 'article',
        },
        {
          title: 'Sort Characters By Frequency — LeetCode',
          url: 'https://leetcode.com/problems/sort-characters-by-frequency/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'radix-sort',
    title: 'Radix Sort',
    category: 'DSA',
    tags: ['sorting', 'linear time'],
    layers: {
      overview:
        'Radix sort processes digits or fixed-width chunks from least significant digit (LSD) to most (MSD), using a stable sub-sort (usually counting sort) per digit. For d digits and base b, complexity is O(d×(n+b)). LSD radix sort suits fixed-width integers; MSD can short-circuit on prefixes. Requires stable digit sorting to preserve order across passes. Works on strings with fixed alphabet ordering per character position. Not in-place typically. Beats comparison sorts when d is small and n is large—e.g. 32-bit integers with base 256 need four passes. Bucket sort by digit groups is related. In interviews, explain digit-by-digit stability, why counting sort fits as subroutine, and when range per digit stays bounded. Contrast with hash-based grouping. Classic interview angle: sort an array of strings with same length lexicographically using radix on characters.',
      explain:
        'Radix sort processes digits or fixed-width chunks from least significant digit (LSD) to most, using a stable sub-sort—usually counting sort—per digit. Complexity O(d×(n+b)) where d is digit count and b is base. Beats comparison sorts when d is small and n is large, such as 32-bit integers with base 256 needing only four passes.\n\nLSD radix: for each digit position from right to left, stable count-sort on that digit. MSD radix recurses on digit buckets—can be faster with early termination on small ranges. Maximum gap on unsorted array sometimes expects radix or bucket sort insight for O(n) when range is O(n). LSD processes least significant digit first with stable passes. MSD processes most significant first with recursion. Fixed-width keys simplify digit extraction. Performance wins when digit count d is small relative to log n.\n\nString radix sorts on character positions with fixed alphabet size. Floating point requires careful bit manipulation or scaled integers. Hybrid: radix for large n with bounded digits, fall back to insertion sort for tiny subarrays. Maximum gap expects linear-time sort insight when bucket/radix applies to integer gaps. MSD radix recurses into buckets with early termination when bucket small—hybrid with insertion sort. Phone numbers and fixed-width strings fit radix naturally. LSD radix stable digit passes from least to most significant. 32-bit int with base 256 needs four passes. Stability between passes mandatory for correctness. O(d×(n+b)) complexity when d digits base b.\n\nPitfalls: unstable sub-sort breaking radix correctness—stability is mandatory between passes. Wrong base choice affecting constant factors. Applying to values with huge digit count d. Sort [170,45,75,90]: three digit passes for base 10 LSD. Stability demo: why equal digits must keep order from prior pass. When d is small (4 byte passes for 32-bit int), beats O(n log n). MSD can skip empty buckets early.\n\nExplain why stability between passes matters—earlier digit ordering must survive later passes. State O(d×(n+b)) and compare with O(n log n) merge sort crossover point. Stable digit passes LSD. O(d×(n+b)). Needs stable sub-sort. Stable digit-by-digit processing from LSD to MSD. Base choice affects number of passes and constants. Maximum gap problem sometimes expects linear time sort insight. Hybrid with insertion sort on small buckets. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Radix sort — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Radix_sort',
          type: 'article',
        },
        {
          title: 'Radix Sort — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/radix-sort/',
          type: 'article',
        },
        {
          title: 'Maximum Gap — LeetCode',
          url: 'https://leetcode.com/problems/maximum-gap/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'greedy-algorithms',
    title: 'Greedy Algorithms',
    category: 'DSA',
    tags: ['algorithms', 'optimization'],
    layers: {
      overview:
        'Greedy algorithms build a solution step by step, always choosing the locally optimal option hoping it leads to a global optimum. They work when the problem has greedy choice property (local optimum is part of some global optimum) and optimal substructure. Classic examples: activity selection, interval scheduling, Huffman coding, fractional knapsack, and minimum coins when denominations are canonical. Greedy fails on 0/1 knapsack and arbitrary coin change—DP required. Proof techniques include exchange argument and staying ahead. Interval problems sort by end time or start time depending on variant. Jump game asks if farthest reach covers end. Gas station circuit needs total gas ≥ total cost with single pass tracking deficit. Greedy often yields O(n log n) from sorting plus linear scan. In interviews, propose greedy, then justify why local choice is safe—interviewers want proof sketch, not hope. If greedy fails a counterexample, pivot to DP or binary search.',
      explain:
        'Greedy algorithms build a solution step by step, always choosing the locally best option hoping it leads to a global optimum. They work only when the problem has greedy choice property (local optimum belongs to some global optimum) and optimal substructure. Classic successes: activity selection, interval scheduling, Huffman coding, fractional knapsack. Classic failures: 0/1 knapsack, arbitrary coin change.\n\nActivity selection: sort by finish time, take next compatible interval—proves optimal via exchange argument. Jump game II: track furthest reach, increment jumps when index hits current boundary. Non-overlapping intervals: sort by end, greedily keep intervals that free earliest. Minimum arrows to burst balloons is interval variant. Fractional knapsack greedy by value/weight ratio succeeds; 0/1 fails greedy. Activity selection proves optimal by exchange argument on finish times. Minimum arrows on balloons transforms to interval non-overlap. Recognize when local choice lacks global proof and switch to DP.\n\nProve or cite greedy correctness—interviewers ask why greedy works. Exchange argument: show swapping greedy choice into any optimal solution does not worsen it. For scheduling, finishing early leaves maximum room for future intervals. Partition labels assigns letter to latest partition end to minimize count. Gas station circuit requires total gas ≥ total cost; starting point where tank never negative found in one pass. Fractional knapsack sorts by value/weight ratio—greedy optimal unlike 0/1 version. Exchange argument for activity selection: replacing interval with earlier finish never reduces compatible count. Jump game II tracks boundary jumps when index reaches current end. Non-overlapping intervals sort by end greedy. State when greedy fails: 0/1 knapsack and arbitrary coin change need DP.\n\nPitfalls: applying greedy to 0/1 knapsack where DP is required. Wrong sort key—sorting intervals by start instead of end breaks activity selection. Not recognizing when greedy fails and DP is needed. Activity selection exchange argument: replacing first chosen interval with one that ends earlier never reduces count of compatible intervals. Jump game I checks reachability; II minimizes jumps—different greedy. When greedy fails, say \'I\'ll use DP\' and cite 0/1 knapsack counterexample.\n\nState the greedy choice and sorting key before coding. Give O(n log n) when dominated by sort. Contrast fractional versus 0/1 knapsack to show greedy limits. Prove exchange argument. Activity selection sort by end. Know when DP replaces greedy. Local optimum must belong to some global optimum—prove or cite. Scheduling problems often sort by start or end time first. Huffman coding optimal prefix code greedy merge on frequencies. Recognize 0/1 knapsack requires DP not greedy.',
      links: [
        {
          title: 'Greedy algorithm — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Greedy_algorithm',
          type: 'article',
        },
        {
          title: 'Greedy Algorithms — William Lin',
          url: 'https://www.youtube.com/watch?v=ARvQcqJ--NY',
          type: 'youtube',
        },
        {
          title: 'Non-overlapping Intervals — LeetCode',
          url: 'https://leetcode.com/problems/non-overlapping-intervals/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'backtracking',
    title: 'Backtracking',
    category: 'DSA',
    tags: ['recursion', 'search'],
    layers: {
      overview:
        'Backtracking explores decision trees depth-first, building candidates incrementally and abandoning paths that cannot lead to valid solutions—systematic trial with pruning. Template: choose, explore, unchoose (undo). Classic problems: subsets, permutations, combinations, N-Queens, Sudoku, word search, and palindrome partitioning. Represent state with current path plus indices or board; copy path when recording answers. Pruning cuts branches early—e.g. skip duplicate permutations by sorting and skipping equal choices at same depth. Constraint propagation in Sudoku eliminates invalid digits before recursing deeper. Time is often exponential in input size; pruning and ordering choices (most constrained variable first) dramatically reduce search space. Distinguish backtracking from pure DFS on graphs—here you construct solutions and undo modifications. In interviews, always mention base case, loop over choices, recurse, then backtrack to restore state. State whether duplicates allowed and how to handle them.',
      explain:
        'Backtracking explores a decision tree depth-first, building candidates incrementally and pruning paths that cannot lead to valid solutions. Template: choose, explore, unchoose (undo state). Triggers: subsets, permutations, combinations, N-Queens, Sudoku, word search, palindrome partitioning. Time is often exponential; pruning and choice ordering dramatically reduce search space.\n\nSubsets: at each index, include or exclude element—O(2^n). Permutations: swap or use used array, fix position i with each unused element—O(n!). Combinations: choose k from n with start index to avoid duplicates—C(n,k). N-Queens: place queen row by row, check column and diagonal conflicts, backtrack on failure. Word search: mark cell visited, explore 4 directions, unmark on return. Decision tree exploration with explicit undo on backtrack. Subsets 2^n, permutations n!, combinations C(n,k)—state complexity. Constraint satisfaction prunes branches early before deep recursion. Template identical across combinatorial problems with different choose options.\n\nPruning is the interview differentiator: sort candidates to fail early, check constraints before recursing, cap depth. Palindrome partitioning checks palindrome before recursing on remainder. Sudoku eliminates invalid digits before deeper search. Combination sum allows reuse versus combination sum II skips duplicates at same recursion depth by sorting and skipping equal neighbors. Word search II inserts all words in trie before board DFS—prunes dead prefixes early. Sudoku validates row, column, and 3×3 box before recursing to next empty cell. Choose explore unchoose with explicit undo on all state mutations. Subsets 2^n, permutations n!, combinations C(n,k)—state complexity honestly. N-Queens track column and diagonal conflicts with sets. Prune Sudoku when cell has zero valid digits before deeper recursion.\n\nPitfalls: forgetting to undo state—visited flags, path lists, board modifications must revert. Duplicate permutations when input has repeats—sort and skip equal choices at same level. Stack overflow on deep recursion—mention iterative approaches if depth is large. Template on board: choose, explore, unchoose with explicit undo. Subsets vs permutations vs combinations—state which you are building. N-Queens diagonal check: row+col and row−col constants. Prune Sudoku when cell has zero valid digits before recursing deeper.\n\nDraw the decision tree for subsets of three elements. State exponential time honestly and explain your prune conditions. Write choose/explore/unchoose structure explicitly so the interviewer can follow state changes. Undo all mutations on return. Prune invalid partial states early. Choose explore unchoose template universal for combinatorial search. Time often exponential—pruning reduces practical runtime. N-Queens diagonal sets col row+col row-col track conflicts. Word search board marking must revert on backtrack return.',
      links: [
        {
          title: 'Backtracking — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Backtracking',
          type: 'article',
        },
        {
          title: 'Backtracking — NeetCode',
          url: 'https://www.youtube.com/watch?v=A80YzvNwqXA',
          type: 'youtube',
        },
        {
          title: 'Subsets — LeetCode',
          url: 'https://leetcode.com/problems/subsets/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'knapsack-dp',
    title: 'Knapsack DP',
    category: 'DSA',
    tags: ['DP', 'optimization'],
    layers: {
      overview:
        'The knapsack family asks how to select items with weights and values to maximize value without exceeding capacity. 0/1 knapsack: each item once—dp[i][w] or optimized 1D dp[w] iterating weights backward per item. Unbounded knapsack: unlimited copies—inner loop forward on same row. Subset sum is knapsack with value=weight checking feasibility. Space optimize from O(n×W) to O(W) using one dimension when only previous row needed; iterate capacity descending for 0/1 to avoid reuse. Partition equal subset reduces to can we fill half sum. Target sum with +/- signs is subset sum variant. Pseudo-polynomial in capacity W—not polynomial in input bits. Recognize knapsack when choices are take/skip per item with weight constraint. In interviews, define dp meaning, write transition, clarify 0/1 vs unbounded loop direction, and mention reconstruction via parent pointers if asked.',
      explain:
        'The knapsack family asks how to select items with weights and values to maximize value without exceeding capacity—or decide if a target sum is reachable. Recognize it when choices are take-or-skip per item with a weight constraint, or unlimited copies with unbounded variant.\n\n0/1 knapsack: dp[i][w] = max value using first i items at capacity w. Transition: skip item i or take it if weight fits. Space optimize to 1D array iterating w downward to avoid reusing item twice. Partition equal subset sum is 0/1 knapsack on target sum/2. Target sum with +/- signs reduces to subset sum. Take-or-skip 0/1 recurrence: dp[i][w]=max(skip, take if fits). Unbounded: inner loop forward allows item reuse. Target sum and partition problems reduce to subset sum variants. Pseudo-polynomial in capacity—not polynomial in input bit length.\n\nUnbounded knapsack: iterate w forward—same item reusable. Coin change minimum coins and coin change II ways are unbounded variants with different objectives. Bounded knapsack with limited copies per item uses binary splitting or multi-dimensional DP. Target sum with +/- signs reduces to subset sum on absolute values with sign assignment tracked separately. Word break II returns all sentences—backtracking on top of boolean dp. Profit job scheduling with deadlines uses greedy by deadline not knapsack—do not misclassify. 0/1 knapsack iterate capacity downward in 1D optimization to prevent item reuse. Unbounded iterate forward allowing reuse. Partition equal subset sum checks target total/2 reachability. Define dp state in words before writing nested loops.\n\nPitfalls: iterating 0/1 knapsack capacity forward allows infinite reuse. Wrong base case initialization—dp[0]=0 for min coins, dp[0]=1 for counting ways. Confusing maximize value with can we reach exact weight—boolean versus integer DP. Fill 0/1 table on board for small example with 3 items. Space optimize: single row, iterate capacity downward. Partition equal subset sum: if total odd, return false immediately. Unbounded coin change: forward capacity loop allows reuse.\n\nDefine dp state in words before filling table. State O(n×W) pseudo-polynomial time. Mention space optimization to O(W) when only previous row needed. 0/1: capacity loop downward. Unbounded: forward. State dp in words first. Boolean reachability versus max value different table semantics. Coin change minimum versus counting ways different recurrences. Iterate capacity direction distinguishes 0/1 from unbounded. State O(n×W) pseudo-polynomial clearly. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Knapsack problem — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Knapsack_problem',
          type: 'article',
        },
        {
          title: '0/1 Knapsack — CP-Algorithms',
          url: 'https://cp-algorithms.com/dynamic_programming/knapsack.html',
          type: 'article',
        },
        {
          title: 'Partition Equal Subset Sum — LeetCode',
          url: 'https://leetcode.com/problems/partition-equal-subset-sum/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'longest-common-subsequence',
    title: 'Longest Common Subsequence',
    category: 'DSA',
    tags: ['DP', 'strings'],
    layers: {
      overview:
        'Longest Common Subsequence (LCS) finds the longest sequence appearing in both strings in order but not necessarily contiguously. Classic 2D DP: if chars match, dp[i][j]=dp[i-1][j-1]+1; else max of dp[i-1][j] and dp[i][j-1]. Answer at dp[m][n], time O(mn), space optimizable to O(min(m,n)) using rolling row. LCS length differs from longest common substring which requires contiguity—substring resets on mismatch. Applications include diff tools, bioinformatics rough alignment, and shortest common supersequence (m+n-LCS). Print LCS by backtracking table choosing diagonal on match. Related: edit distance adds insert/delete/replace costs. When strings are huge, Hirschberg or hashing tricks help but rarely in interviews. In interviews, write 2D recurrence on paper, handle empty base rows/columns as zero, and note space optimization if follow-up.',
      explain:
        'Longest Common Subsequence (LCS) finds the longest sequence appearing in both strings in order but not necessarily contiguously—the foundation for diff tools, bioinformatics alignment, and several related string DP problems.\n\ndp[i][j] = LCS length of s[0..i) and t[0..j). If s[i-1]==t[j-1], dp[i][j]=dp[i-1][j-1]+1; else dp[i][j]=max(dp[i-1][j], dp[i][j-1]). Answer at dp[m][n]. Time O(mn), space O(mn) or O(min(m,n)) with rolling array. Reconstruct by backtracking from dp[m][n] following match versus max branches. Subsequence allows gaps; substring requires contiguity—different problems. DP table dimensions (m+1)×(n+1) with empty string base row and column. Match diagonal increment; mismatch max of up and left. Bioinformatics and diff tools use LCS conceptually.\n\nLongest common substring requires contiguous match—reset dp[i][j] to 0 on mismatch and track global max. Edit distance extends LCS with insert/delete/replace costs. Shortest common supersequence length is m+n−LCS. Print LCS backtrack: if match go diagonal i−1,j−1; else move toward larger dp neighbor. Longest palindromic subsequence is LCS of s and reverse(s)—reduces to same table. Minimum deletions to make string palindrome equals n minus LPS length. Fill the DP table row-by-row on whiteboard for strings of length 3—interviewers watch index alignment closely. Emphasize that LCS length differs from longest common substring because substring resets on mismatch. When asked to print LCS, backtrack from dp[m][n] preferring diagonal on character match. Space optimization to two rows works when only length is required, not reconstruction path.\n\nPitfalls: confusing subsequence with substring—contiguity changes recurrence. Off-by-one in index alignment when comparing s[i-1] with t[j-1]. Forgetting space optimization direction when using two rows. Fill 3×3 table for "ace" and "abc" showing dp values. Reconstruct path from bottom-right following match or max neighbor. Distinguish LCS length from longest common substring—substring resets dp on mismatch. Space: two rows when only length required.\n\nDraw small 3×3 DP table on whiteboard. State O(mn) time clearly. Mention reconstruction only if problem asks for the actual subsequence, not just length. Mismatch takes max of up/left. Match takes diagonal+1. Substring resets on mismatch. Interview tip: draw small table on whiteboard filling diagonals on match. Mention O(mn) time explicitly and O(min(m,n)) space optimization if probed. Reconstruction follow-up: backtrack from dp[m][n] preferring diagonal on match. Related problems: longest palindromic subsequence via LCS trick, shortest common supersequence length formula. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Longest common subsequence — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Longest_common_subsequence',
          type: 'article',
        },
        {
          title: 'Longest Common Subsequence — NeetCode',
          url: 'https://www.youtube.com/watch?v=Ua0GhsJSlWM',
          type: 'youtube',
        },
        {
          title: 'Longest Common Subsequence — LeetCode',
          url: 'https://leetcode.com/problems/longest-common-subsequence/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'edit-distance',
    title: 'Edit Distance',
    category: 'DSA',
    tags: ['DP', 'strings'],
    layers: {
      overview:
        'Edit distance (Levenshtein) measures minimum operations—insert, delete, replace—to transform one string into another. DP table dp[i][j] is cost for prefixes word1[0..i) and word2[0..j). If chars match, dp[i][j]=dp[i-1][j-1]; else 1+min(insert, delete, replace neighbors). Base cases fill first row/column as incremental inserts/deletes. Answer dp[m][n], O(mn) time and space. One-row optimization possible. Variants weight operations differently or allow only insert/delete (LCS relation: m+n-2*LCS for delete+insert only). Used in spell check, DNA approximate matching, and fuzzy dedup. Follow-ups: return sequence of operations via backtracking, or optimize space. In interviews, define dp precisely, handle empty string bases, and mention relationship to LCS when only insert/delete allowed.',
      explain:
        'Edit distance (Levenshtein) measures minimum insert, delete, or replace operations to transform one string into another. Applications include spell check, DNA approximate matching, and fuzzy deduplication. Define operations and costs clearly before building the table.\n\ndp[i][j] = min edits to convert word1[0..i) to word2[0..j). Base: dp[i][0]=i deletions, dp[0][j]=j insertions. If chars match, dp[i][j]=dp[i-1][j-1]; else 1+min(delete dp[i-1][j], insert dp[i][j-1], replace dp[i-1][j-1]). Answer dp[m][n]. Time O(mn), space optimizable to O(min(m,n)). Three operations insert delete replace with unit cost standard. DP builds optimal edit sequence cost bottom-up. Space O(mn) table or O(min(m,n)) rolling rows. Word ladder BFS finds shortest edit chain—related but different algorithm.\n\nOne edit distance checks if exactly one operation suffices—early exit or specialized logic. Delete operation for two strings uses LCS relationship. Follow one edit distance pattern for interview speed on easy variants. Interleaving string checks if s3 is edit-distance merge of s1 and s2—2D DP variant. Min ASCII delete sum for two strings deletes without replace cost—only delete ops with char values. DP table visualization on whiteboard sells the recurrence to interviewer. Initialize row zero and column zero before nested loops—common bug to forget. Walk transforming abc to adc showing replace cost one on board. Distinguish edit distance DP table from word ladder BFS which finds shortest edit chain between dictionary words. Rolling two-row optimization reduces space to O(min(m,n)) when only final distance matters.\n\nPitfalls: wrong base case initialization. Treating replace same as match when characters equal—must still take dp[i-1][j-1] without +1. Distinguishing insert/delete direction when reconstructing operations. Fill table for "ab" to "ac": cost 1 replace. Initialize first row and column with indices. One edit distance special case for follow-up easy problem. Mention O(mn) time and O(min(m,n)) space with rolling rows.\n\nState operation costs (usually unit cost). Walk one table cell computation on board. Give O(mn) and mention rolling array if space is constrained. Unit cost insert/delete/replace. dp[0][j]=j, dp[i][0]=i. Two-row space save. Walk through transforming \'abc\' to \'adc\' with one replace costing 1. Initialize first row and column before nested loops. Mention applications: spell check, DNA edit distance, fuzzy matching. If only distance needed not path, rolling two rows suffices for O(min(m,n)) space. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Levenshtein distance — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Levenshtein_distance',
          type: 'article',
        },
        {
          title: 'Edit Distance — NeetCode',
          url: 'https://www.youtube.com/watch?v=XYi2-Lsgr7g',
          type: 'youtube',
        },
        {
          title: 'Edit Distance — LeetCode',
          url: 'https://leetcode.com/problems/edit-distance/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'coin-change',
    title: 'Coin Change',
    category: 'DSA',
    tags: ['DP', 'greedy'],
    layers: {
      overview:
        'Coin change problems ask minimum coins to make an amount or count ways to combine coins. Minimum coins: dp[amount]=min over coins of 1+dp[amount-coin] if amount≥coin; initialize dp[0]=0, others inf. Unbounded supply loops amounts forward. Count ways: dp[0]=1, for each coin for a from coin to target dp[a]+=dp[a-coin] (order loops matter for permutations vs combinations). Greedy works only for canonical systems like US coins—not arbitrary denominations. 0/1 coin supply uses knapsack-style inner loop backward. Follow-ups: reconstruct chosen coins, limited coin counts. Time O(amount×coins), pseudo-polynomial. Recognize unbounded knapsack isomorphism when value is minimizing coin count. In interviews, clarify min coins vs count ways and whether order matters; test greedy counterexample {1,3,4} amount 6.',
      explain:
        'Coin change splits into minimum coins to make an amount and count ways to combine coins. Clarify which variant, whether supply is unlimited, and whether order of coins matters—combinations versus permutations use different loop orders.\n\nMinimum coins (unbounded): dp[a]=min over coins of dp[a-coin]+1, iterate amounts ascending, initialize dp[0]=0 and others to infinity. Count ways (combinations): dp[a]+=dp[a-coin], iterate coins outer loop, amounts inner ascending—prevents counting permutations twice. Count permutations: amounts outer, coins inner. Dynamic programming fills amount table from 0 to target. Minimum coins: min over denominations plus one. Count ways: sum dp[amount−coin] over coins with correct loop order. Clarify unlimited versus limited coin supply in problem statement.\n\n0/1 coin supply (each coin once): knapsack-style 0/1 DP on amounts. Exact change impossible returns −1 for minimum variant or 0 ways for counting variant—check unreachable states. Perfect square numbers minimum count treats squares as coin denominations unbounded. Change with limited coin supply each uses 0/1 knapsack per coin type duplicated by binary splitting. Return −1 or MAX_INT when amount unreachable—confirm expected sentinel with interviewer. Trace minimum coins for amount 11 with denominations [1,2,5] showing dp table fill. Emphasize loop order difference between counting combinations versus permutations. Greedy counterexample with coins {1,3,4} amount 6 should be stated proactively. Clarify dp[0] initialization: zero for minimum coins, one for counting ways.\n\nPitfalls: wrong loop order for combinations versus permutations. Using greedy on arbitrary denominations—fails for coins like {1,3,4} amount 6. Not initializing dp[0]=1 for counting or dp[0]=0 for minimum. Min coins table: dp[0]=0, dp[1..amount]=inf initially. Ways to make change: dp[0]=1 for counting. Trace amount 5 coins [1,2,5] on small table. Greedy counterexample {1,3,4} amount 6—always mention when comparing.\n\nState variant explicitly before coding. Give O(amount×coins) pseudo-polynomial time. Contrast greedy (works for canonical systems like US coins) versus DP necessity. Min coins vs count ways—different init and loops. Greedy fails arbitrary coins. Trace amount 4 coins [1,2] counting ways: combinations order coins outer loop. Minimum coins trace amount 6 coins [1,3,4]: dp fills 3 not greedy 3. State pseudo-polynomial O(amount×coins) complexity. Ask interviewer unlimited supply assumption before coding loops. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Change-making problem — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Change-making_problem',
          type: 'article',
        },
        {
          title: 'Coin Change — NeetCode',
          url: 'https://www.youtube.com/watch?v=H9bfqozjoKs',
          type: 'youtube',
        },
        {
          title: 'Coin Change — LeetCode',
          url: 'https://leetcode.com/problems/coin-change/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'longest-increasing-subsequence',
    title: 'Longest Increasing Subsequence',
    category: 'DSA',
    tags: ['DP', 'binary search'],
    layers: {
      overview:
        'Longest Increasing Subsequence (LIS) finds the longest strictly increasing subsequence—not necessarily contiguous. O(n²) DP: dp[i]=1+max(dp[j]) for j<i with nums[j]<nums[i]. O(n log n) patience sorting: maintain tails array where tails[k] is smallest ending value of increasing subsequence length k+1; binary search position for each num. LIS length is tails length; reconstruction needs parent pointers or piles. Variants: longest non-decreasing, count number of LIS, Russian doll envelopes (sort one dim, LIS other). Patience sorting insight connects to card game piles. In interviews, know O(n log n) with binary search on tails and explain why replacing tails keeps feasibility. Print LIS optional follow-up.',
      explain:
        'Longest Increasing Subsequence (LIS) finds the longest strictly increasing subsequence—not necessarily contiguous. Two approaches: O(n²) DP acceptable for n≤2000; O(n log n) patience sorting with binary search for larger constraints.\n\nO(n²) DP: dp[i]=1+max dp[j] for j<i with nums[j]<nums[i]. O(n log n): maintain tails array where tails[k] is smallest tail of increasing subsequence length k+1. For each num, binary search replace position in tails. Patience sorting analogy: each card goes on leftmost pile top ≥ card. Classic O(n²) DP acceptable for n up to few thousand. Patience sort O(n log n) standard for larger n constraints. Binary search on tails array maintains invariant for LIS length. Printing sequence harder than computing length alone.\n\nPrint LIS requires parent pointers in O(n²) or careful reconstruction in O(n log n). Number of LIS is harder—count paths in DP graph. Russian doll envelopes reduces to 2D LIS—sort one dimension, LIS on other. Minimum number of arrows to burst balloons relates to interval non-overlap after sorting by end—not LIS but often adjacent problem. Longest bitonic subsequence combines LIS forward and LIS backward on each index. Patience sort cards analogy helps interviewer remember tails array meaning. Demonstrate patience sorting with cards analogy—each new card goes on leftmost pile with top ≥ card. Binary search on tails array finds placement position; tails length equals LIS length though tails itself is not the subsequence. O(n²) DP acceptable when n≤2000; otherwise prepare O(n log n). Envelopes nesting requires sort width ascending height descending before LIS on heights.\n\nPitfalls: strict versus non-strict increasing—binary search uses lower_bound versus upper_bound accordingly. Confusing subsequence with subarray—contiguous requires Kadane-style different approach. O(n log n) gives length only; reconstruction needs extra work. O(n²) table: dp[i] best ending at i. Patience sort: process 10,9,2,5—tails becomes [2,5] after binary search placements. Envelopes: sort width asc height desc before LIS on heights. Print LIS needs extra parent tracking.\n\nState which complexity target based on n constraint. Explain tails array invariant: it is not the actual LIS, but its length is correct. Compare O(n²) versus O(n log n) tradeoffs. Patience sorting O(n log n). tails array length = LIS length. O(n²) fill dp[i] from all j<i with smaller value. Patience sort maintains tails with binary search placement. Envelopes nesting sort trick before LIS on second dimension. Length-only versus print-sequence follow-up distinction.',
      links: [
        {
          title: 'Longest increasing subsequence — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Longest_increasing_subsequence',
          type: 'article',
        },
        {
          title: 'Longest Increasing Subsequence — NeetCode',
          url: 'https://www.youtube.com/watch?v=cjWnW0hdArY',
          type: 'youtube',
        },
        {
          title: 'Longest Increasing Subsequence — LeetCode',
          url: 'https://leetcode.com/problems/longest-increasing-subsequence/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'grid-dynamic-programming',
    title: 'Grid Dynamic Programming',
    category: 'DSA',
    tags: ['DP', 'matrices'],
    layers: {
      overview:
        'Grid DP applies when movement on a 2D matrix builds optimal paths or costs step by step. Unique paths: dp[r][c]=dp[r-1][c]+dp[r][c-1] with first row/col ones. Minimum path sum: add grid values taking min from top or left. Dungeon game may require max initial health from bottom-right backward. State often dp[row][col] meaning best value to reach or from that cell. Space optimize to one row reusing previous. Obstacles block transitions; mark unreachable as infinity. Direction constraints (only right/down) define acyclic DAG enabling topo-like iteration. Count paths with memo when moves vary. Cherry pickup and similar use layered DP or state expansion. In interviews, define movement rules, base first row/column, iteration order row-major, and whether to mutate grid as dp table to save space.',
      explain:
        'Grid DP applies when movement on a 2D matrix builds optimal paths or costs—typically only right and down moves, creating an acyclic DAG structure enabling straightforward row-major iteration.\n\nUnique paths: dp[r][c]=dp[r-1][c]+dp[r][c-1], base dp[0][0]=1. Minimum path sum: dp[r][c]=grid[r][c]+min(top, left). Space optimize to single row when only previous row needed. Obstacles block cells by setting dp to 0 or skipping in recurrence. Matrix path problems with only down/right have acyclic state graph. dp[r][c] often depends on top and left neighbors only. Space compress to single row when dependencies are previous row only. Obstacles and minimum health add conditions to transitions.\n\nMaximal square of 1s: dp[r][c]=min(top, left, diagonal)+1 when cell is 1. Cherry pickup and similar multi-pass grid DP use dimension expansion for state (row, col, turns). Dungeon game fills from bottom-right because health depends on future path. Triangle minimum path sum can compress space to single row updating in place bottom-up. Maximal rectangle in histogram connects to grid DP on binary matrix where dp height accumulates consecutive ones per column. Falling path sum in triangle allows move to adjacent below cells only. Draw 3×3 grid with arrows right/down showing DAG structure enabling row-major DP order. Unique paths with obstacles sets dp=0 at blocked cells. Dungeon game requires filling from bottom-right because required health at cell depends on future path. Rolling single-row optimization works when dp[r][c] depends only on row r−1.\n\nPitfalls: wrong iteration direction—minimum health may require backward DP. Modifying grid in place when interviewer expects preserved input. Integer overflow on unique paths counts for large grids—use bigint or modulo if specified. Unique paths 2×2 grid dp table fills 1,1,1,2. Min path sum adds grid values at each step. Obstacle: dp=0 for blocked cell. Dungeon game: fill from bottom-right because future path affects current health need.\n\nDraw 3×3 grid filling order. State O(rows×cols) time and O(cols) space with rolling array. Identify acyclic move set before proposing DP—cycles need different techniques. Right/down only → DAG. Rolling row saves space. Dungeon game fills backward. Unique paths dp cell equals sum of top and left neighbors. Minimum path sum adds current cell value to min neighbor path. Rolling row when dp depends only on previous row. Acyclic movement direction enables straightforward iteration order. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Unique paths — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/count-possible-paths-top-left-bottom-right-nxm-matrix/',
          type: 'article',
        },
        {
          title: 'Grid DP — William Lin',
          url: 'https://www.youtube.com/watch?v=IlEsdxuD4lY',
          type: 'youtube',
        },
        {
          title: 'Unique Paths — LeetCode',
          url: 'https://leetcode.com/problems/unique-paths/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'bitmask-dp',
    title: 'Bitmask DP',
    category: 'DSA',
    tags: ['DP', 'bit manipulation'],
    layers: {
      overview:
        'Bitmask DP represents subsets or small state spaces as integers where bit i indicates inclusion of item i. Traveling Salesperson: dp[mask][last] minimum cost visiting set mask ending at last, transition add unvisited city. Subset DP loops masks increasing, transitions set bits. Constraints usually n≤20 because 2^n states. TSP O(n²2^n). Assignment problems, partition to equal subsets, and counting Hamiltonian paths use similar frameworks. Bit tricks: iterate submasks of mask, check (mask>>i)&1, set mask|(1<<i), clear mask^(1<<i). SOS (sum over subsets) DP accelerates some aggregations. In interviews, confirm n is small, define state (mask, optional last), precompute transitions, and mention exponential but feasible bound. Start with simpler "can partition into two equal subsets" as bitmask reachability.',
      explain:
        'Bitmask DP represents subsets as integers where bit i indicates inclusion of item i. Use when n≤20 because 2^n states is feasible—roughly one million states at n=20. Traveling salesperson, assignment, partition, and Hamiltonian path counting use this framework.\n\nState dp[mask][i] = best cost visiting set mask ending at node i. Transition: from (mask, i) try adding unvisited j, update dp[mask|(1<<j)][j]. Start dp[1<<start][start]=0. Answer min over dp[full_mask][i]. Time O(n²×2^n), space O(n×2^n). Encode subset visited as bitmask integer. TSP dynamic programming state (mask, last_node). Complexity O(n²·2^n) for n nodes in TSP. Feasible for n≤20 in typical competitive programming limits.\n\nAssignment problem: dp[mask] = min cost matching first k people in mask to jobs. Partition to equal sum subsets: dp[mask] boolean reachable sums. Shortest path visiting all nodes on small graph is TSP bitmask variant. Traveling salesperson returns to start: try all j not in mask from dp[mask][i]. Shortest path visiting all nodes LeetCode hard uses BFS on (node, mask) or Held-Karp DP. Set TSP uses bitmask when n≤12 in constraints. State compression reduces exponential brute force to manageable 2^n. Held-Karp TSP is the reference algorithm for bitmask DP—cite it when explaining state (mask, last). Draw 4-node complete graph and show mask growing from 0001 to 1111 during transitions. Assignment problem is often easier warm-up than TSP because one dimension is workers not nodes. If n exceeds 20, say bitmask is infeasible and pivot to approximation unless constraints guarantee small n.\n\nPitfalls: n>20 causes 2^n blowup—recognize constraint signals. Wrong bit operations—use (1<<i) for single bit, mask|(1<<j) to add. Off-by-one on node indexing versus bit positions. TSP mask 0111 means visited nodes 0,1,2. Transition tries unvisited j from each (mask,i). n=15 → 2^15 states—watch constraint. Assignment dp[mask] min cost for workers in mask. State mask as integer bit i = included.\n\nState O(n²×2^n) explicitly. Explain mask encoding in words. Mention Held-Karp as classic TSP application interviewers recognize. n≤20 for 2^n. mask|(1<<j) adds item j. TSP classic application. State (visited_mask, current_node) for TSP transitions. Try all unvisited next nodes from each state. Answer min over ending nodes when all visited. Constraint n≤20 signals feasibility of 2^n states. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Held–Karp algorithm — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Held%E2%80%93Karp_algorithm',
          type: 'article',
        },
        {
          title: 'Bitmask DP — CP-Algorithms',
          url: 'https://cp-algorithms.com/algebra/all-submasks.html',
          type: 'article',
        },
        {
          title: 'Shortest Path Visiting All Nodes — LeetCode',
          url: 'https://leetcode.com/problems/shortest-path-visiting-all-nodes/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'bit-manipulation',
    title: 'Bit Manipulation',
    category: 'DSA',
    tags: ['bits', 'math'],
    layers: {
      overview:
        'Bit manipulation operates on binary representations using AND, OR, XOR, NOT, and shifts. Core identities: x&1 parity, x&(x-1) clears lowest set bit, x&-x isolates lowest set bit, a^a=0 and a^0=a for canceling duplicates. Count set bits with built-in popcount or loop. Single number problems XOR all elements. Subset generation iterates mask 0..(1<<n)-1. Bitmasks pack booleans efficiently in DP. Power of two: n>0 and (n&(n-1))==0. Swap without temp using XOR cautiously. Shifts multiply/divide by powers of two. Watch signed shift semantics in Java. Problems include reverse bits, hamming distance, maximum XOR of two numbers in trie. In interviews, write operations in words, test on small 4-bit example, and mention 32-bit vs 64-bit boundaries.',
      explain:
        'Bit manipulation operates on binary representations with AND, OR, XOR, NOT, and shifts. Triggers: single number among duplicates, power-of-two checks, subset enumeration, packing state in DP, or O(1) parity and flag operations.\n\nCore identities: x&1 parity; x&(x-1) clears lowest set bit; x&-x isolates lowest set bit. Single number I: XOR all—pairs cancel. Single number II: count bits mod 3 across array. Power of two: n>0 and (n&(n-1))==0. Low-level operations for interview problems on integers. XOR properties central to duplicate detection problems. Bit masks pack boolean state in DP for small n. Shift operators extract digits and build values in radix problems.\n\nSubset enumeration: for mask from 0 to (1<<n)-1, bit i tells if element i included. Set bit: mask|(1<<i). Clear: mask&~(1<<i). Toggle: mask^(1<<i). Check: (mask>>i)&1. Brian Kernighan bit count: while n: n&=n-1; count++. Reverse bits processes 32 positions with shift and OR accumulation. Power of four checks power of two plus n mod 3==1 pattern. Maximum XOR of two numbers in array uses binary trie MSB-first greedy walk. Interviewers often chain bit problems: single number leads to single number II with mod-3 bit counting, then maximum XOR with trie. State JavaScript 32-bit signed truncation explicitly if using bitwise ops on large integers—offer BigInt or math-based alternative. Drawing 8-bit binary representation on board when explaining XOR cancellation makes the logic visible. For subset enumeration, mention that 2^n loop is feasible only when n≤20 and otherwise use meet-in-the-middle splitting.\n\nPitfalls: JavaScript bitwise ops truncate to 32-bit signed—use BigInt for large masks. Operator precedence bugs—parenthesize shifts. Confusing logical versus bitwise AND. XOR all for single number I. Count bits mod 3 for single number II. Power of two: n&(n-1)==0. Subset mask iteration 0 to (1<<n)-1. JavaScript 32-bit limit—mention BigInt for large masks if relevant.\n\nState bit trick name when using x&(x-1). Walk XOR cancellation on small example. Give O(n) or O(n×wordsize) complexity as appropriate. XOR pairs cancel. x&(x-1) clears lowest bit. 32-bit JS caveat. Practice XOR single number and power-of-two check cold. Mention JavaScript 32-bit bitwise limitation if using shifts on large numbers. Subset iteration for n≤20 combines with backtracking or DP. Count bits DP: dp[i]=dp[i&(i-1)]+1 builds table in O(n). State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Bit manipulation — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Bit_manipulation',
          type: 'article',
        },
        {
          title: 'Bit Manipulation — NeetCode',
          url: 'https://www.youtube.com/watch?v=5Km3ESxzEiI',
          type: 'youtube',
        },
        {
          title: 'Single Number — LeetCode',
          url: 'https://leetcode.com/problems/single-number/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'prefix-sums',
    title: 'Prefix Sums',
    category: 'DSA',
    tags: ['arrays', 'technique'],
    layers: {
      overview:
        'Prefix sums preprocess cumulative totals so range sum queries answer in O(1) after O(n) build. prefix[i] = sum of arr[0..i-1] with prefix[0]=0; sum(l,r)=prefix[r+1]-prefix[l]. 2D prefix sums extend to submatrix sum queries. Prefix XOR enables range XOR similarly. Combine with hash map to count subarrays with sum K—store frequency of prefix sums as you scan. Difference arrays are inverse: range updates in O(1), finalize with prefix pass. Fixed-length subarray sums slide or use prefix difference. Watch integer overflow on large accumulations. Prefix products for division problems with zero counts. In interviews, state prefix definition, build loop, query formula, and when hash map tracks "how many earlier prefixes equal target-sum."',
      explain:
        'Prefix sums preprocess cumulative totals for O(1) range sum queries after O(n) build. Combined with hash maps, they power subarray sum equals K and many counting problems on arrays.\n\nprefix[i]=sum of arr[0..i). Range sum [l,r]=prefix[r]-prefix[l-1] with prefix[-1]=0 convention. Build in O(n); query O(1). 2D prefix sums extend to rectangle sum queries in O(1) after O(mn) build. Cumulative sum array enables constant-time range queries. Hash map of prefix frequencies solves many subarray counting problems. Complement lookup currentPrefix−K for subarray sum K. Foundation combined with difference array for range updates.\n\nSubarray sum equals K: as you build running prefix, count how many earlier prefixes equal current−K in hash map. Handles negative numbers—sliding window cannot. Continuous subarray sum divisible by K uses prefix mod K counting. Range sum query immutable uses prefix array with updates requiring segment tree instead. Subarray sums divisible by k counts pairs with equal prefix mod k—negative mods normalized to [0,k). Range addition with queries offline uses difference array; range sum queries on static array uses prefix sums—pair techniques on same problem type. 2D prefix rectangle query formula uses inclusion of four corners. Build prefix array step by step on small example before stating O(1) query formula. Subarray sum K uses hash map counting prefix complements—initialize {0:1} for subarrays starting at index zero. Mod K variant counts equal prefix mod K values with normalized negative mods. Contrast static prefix with difference array when problem involves range updates.\n\nPitfalls: off-by-one on prefix index for subarray [l,r]. Forgetting to initialize map with {0:1} for subarray sum zero cases. Using prefix sums on mutating arrays without update structure. Build prefix array step by step on small nums. Subarray sum K: map stores prefix count, add count of prefix-K. Initialize {0:1}. 2D prefix: inclusion of four corners for rectangle sum. Negative numbers OK—key advantage over sliding window for sum targets.\n\nState build O(n), query O(1). Explain hash map complement pattern for equals-K. Contrast with difference array for range updates instead of queries. prefix[r]−prefix[l−1]. Map {0:1} for sum zero. Works with negatives. Walk prefix build on [1,2,3,4] yielding [1,3,6,10]. Subarray sum K: at each index add count of prefix-K seen so far. Mod K variant normalizes negative mods to [0,K). Pair with difference array when problem mixes updates and queries. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Prefix sum — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Prefix_sum',
          type: 'article',
        },
        {
          title: 'Prefix Sum — NeetCode',
          url: 'https://www.youtube.com/watch?v=fFVZt-5sgys',
          type: 'youtube',
        },
        {
          title: 'Subarray Sum Equals K — LeetCode',
          url: 'https://leetcode.com/problems/subarray-sum-equals-k/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'kadanes-algorithm',
    title: "Kadane's Algorithm",
    category: 'DSA',
    tags: ['arrays', 'DP'],
    layers: {
      overview:
        'Kadane\'s algorithm finds the maximum sum contiguous subarray in O(n) time and O(1) space. Track currentSum as max(nums[i], currentSum+nums[i])—either extend previous subarray or start fresh at i. Update global max each step. Handles all-negative arrays by picking least negative alone. Variant tracks start/end indices by resetting start when currentSum drops below zero. Circular max subarray combines kadane with total-min subarray trick. Maximum product subarray tracks both max and min because negatives flip. DP view: dp[i] best sum ending at i. In interviews, state recurrence, walk through mixed signs example, and mention empty subarray edge (usually at least one element required). Contrast with prefix-sum hash approach for count of subarrays, not max sum.',
      explain:
        'Kadane\'s algorithm finds the maximum sum contiguous subarray in O(n) time and O(1) space—the go-to when the problem asks for best subarray sum, not count of subarrays meeting a target.\n\nTrack currentSum = max(nums[i], currentSum + nums[i]) and globalMax updated each step. Starting fresh at nums[i] when prior sum is negative is the key insight—past negative baggage never helps. Maximum circular subarray handles wrap by totalSum minus minimum subarray sum, comparing with normal Kadane result. Linear scan tracking best ending-here subarray sum. Handles negative numbers naturally unlike sliding window for sum targets. Global maximum updated each step after current sum decision. Foundation for variations: product, circular, with index tracking.\n\nMaximum product subarray tracks currentMax and currentMin because negative flip can become new max. Longest turbulent subarray and degree of array are variants needing different state than pure sum. When problem asks count of max-sum subarrays, track count alongside sum when values reset. Maximum absolute sum subarray runs Kadane on both nums and negated nums. Split array largest sum uses binary search on answer not Kadane directly—know boundary between Kadane and search-on-answer. House robber is DP not Kadane—linear non-contiguous max sum. State recurrence aloud: currentSum = max(nums[i], currentSum + nums[i]); globalMax updated each step. Trace array with negative pivot showing reset when extending past negative sum. All-negative input returns max element if subarray must be nonempty. Maximum product subarray requires tracking both max and min ending here because negative values flip extremes.\n\nPitfalls: returning 0 on all-negative array when problem expects max element (most negative). Confusing with sliding window—Kadane allows negative numbers freely. Off-by-one when subarray must be non-empty—initialize with first element not zero. Trace [-2,1,-3,4,-1,2,1,-5,4]: max sum 6. currentSum resets when extending past negative. All negative: return max element. Circular: totalSum minus min subarray sum variant.\n\nState O(n) time O(1) space. Walk array with one negative pivot showing reset. Contrast with prefix sums needed for equals-K counting problems. Reset when extending past negative sum. Max product tracks min too. State recurrence aloud before coding: extend or restart at each index. Trace negative-heavy array showing reset behavior. Contrast O(n) Kadane with O(n²) brute force all subarrays. Follow-up maximum product requires tracking min and max simultaneously. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Maximum subarray problem — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Maximum_subarray_problem',
          type: 'article',
        },
        {
          title: 'Maximum Subarray — NeetCode',
          url: 'https://www.youtube.com/watch?v=5WZl3MMT0Eg',
          type: 'youtube',
        },
        {
          title: 'Maximum Subarray — LeetCode',
          url: 'https://leetcode.com/problems/maximum-subarray/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'difference-array',
    title: 'Difference Array',
    category: 'DSA',
    tags: ['arrays', 'prefix sums'],
    layers: {
      overview:
        'A difference array supports range increment updates in O(1) with final values recovered by prefix sum in O(n). diff[l]+=val, diff[r+1]-=val for range [l,r]; after all updates, prefix scan yields actual array. Inverse of prefix sums—prefix sums answer range queries on static array; difference array batches range updates then materializes once. Useful for flight booking, range add operations, and coloring intervals. 2D difference arrays extend to rectangle updates with four corner adjustments. Ensure r+1 index exists with padding or bounds check. After prefix pass, diff becomes the result array. Combine with line sweep mental model. In interviews, explain why diff[r+1] cancels effect beyond r after prefix, and when to prefer difference array vs segment tree (offline batch updates vs online queries).',
      explain:
        'Difference array batches range increment updates in O(1) each, then materializes final values with one O(n) prefix pass. It is the inverse of prefix sums: prefix sums answer range queries on static data; difference arrays apply range updates offline before a single materialization.\n\ndiff[l]+=val, diff[r+1]-=val for increment [l,r]. After all updates, prefix sum of diff yields final array. Corporate flight bookings is direct template. Range add queries with point reads after all queries use difference array between query phases. Inverse of prefix sum technique for range modifications. Constant time range increment deferred to prefix materialization. Batch processing pattern for many offline updates. 2D extension uses four-corner update trick.\n\n2D difference array supports rectangle increments with four corner updates plus 2D prefix sum to materialize. Scheduling problems batch seat reservations before computing availability. Combine with prefix sums: diff for updates, prefix for queries on static result. My calendar I/II/III escalate from overlap check to count overlaps to max concurrent using sweep or segment tree—difference array handles batch booking phase. Range add to indices l..r in O(1) each before final prefix pass is the core interview deliverable. Corporate flight bookings maps directly: diff[first]+=seats, diff[last+1]−=seats, prefix at end. Clarify offline batch updates versus online interleaved queries—difference array is offline only. 2D difference uses four corner updates for rectangle increment. Pair conceptually with prefix sums as inverse operations.\n\nPitfalls: forgetting diff[r+1] when r is last index—guard r+1 bounds. Applying point updates with diff[i]+=val only when range is length 1. Using difference array when interleaved update-and-query needs segment tree or Fenwick tree. Booking [1,2,10]: diff[1]+=10, diff[3]-=10, prefix gives seats. Range [l,r] add v in O(1). 2D: four corner updates. Offline only—interleaved queries need segment tree.\n\nState O(1) per range update, O(n) materialization. Contrast with prefix sum direction. Walk one range update showing diff array before and after prefix recovery. diff[l]+=v; diff[r+1]−=v. Prefix to materialize. Offline updates only. Show diff array before and after prefix recovery on small example. Flight bookings map directly to range increment template. Clarify offline batch versus online interleaved queries limitation. 2D variant uses four corners then 2D prefix pass. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Prefix sum — GeeksforGeeks (difference array)',
          url: 'https://www.geeksforgeeks.org/difference-array-range-update-query-o1/',
          type: 'article',
        },
        {
          title: 'Corporate Flight Bookings — LeetCode',
          url: 'https://leetcode.com/problems/corporate-flight-bookings/',
          type: 'docs',
        },
        {
          title: 'Prefix sum — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Prefix_sum',
          type: 'article',
        },
      ],
    },
  },
  {
    id: 'intervals',
    title: 'Intervals',
    category: 'DSA',
    tags: ['scheduling', 'sorting'],
    layers: {
      overview:
        'Interval problems represent ranges [start, end] and ask to merge, insert, schedule, or measure overlap. Merge intervals: sort by start, merge if current overlaps previous end else push new. Insert interval: merge in one pass tracking placement. Overlap test: a.start<=b.end && b.start<=a.end. Meeting rooms II counts max concurrent meetings via min-heap of end times or sweep line sorting starts +1 ends -1. Non-overlapping intervals greedy by earliest finish. Interval intersection walks two sorted lists with two pointers. Employee free time merges lists with heap. Sorting key choice drives correctness—by start for merging, by end for activity selection. In interviews, draw timeline, state inclusive vs exclusive endpoints, and clarify if touching intervals merge ([1,2] and [2,3] often merge). Classic merge intervals and meeting rooms are must-know patterns.',
      explain:
        'Interval problems represent ranges [start, end] and ask to merge, insert, schedule, or measure overlap. Sorting key choice drives correctness—by start for merging overlapping intervals, by end for activity selection and minimum removals.\n\nMerge intervals: sort by start, iterate merging when current overlaps previous (curr.start ≤ prev.end). Insert interval: binary search position or linear scan merge. Non-overlapping intervals minimum removal: sort by end, greedy keep earliest finishing. Meeting rooms II: sort starts and ends separately, sweep line counting concurrent meetings. Sorted intervals enable sweep and greedy algorithms. Overlap detection fundamental to scheduling problems. Merge produces minimal covering set of disjoint intervals. Key distinction: merge versus insert versus intersection operations.\n\nInterval intersection walks two sorted lists with two pointers. Employee free time merges sorted lists of intervals per employee. Range module uses ordered structure for dynamic interval management—advanced but related. Video stitching finds minimum clips to cover [0,T]—greedy after sorting by start similar to interval covering. Data stream disjoint intervals maintains merged set with TreeMap or sorted list on insert. Remove covered intervals drops intervals contained in another after sorting. Merge intervals after sorting by start: overlap when curr.start ≤ prev.end, merge by extending prev.end. Meeting Rooms II peak concurrent requires sweep on separate start and end sorted arrays. Non-overlapping maximum intervals sorts by end time greedy. Clarify closed interval overlap at shared endpoint.\n\nPitfalls: half-open versus closed interval conventions—[1,2] and [2,3] may or may not overlap depending on definition; clarify with interviewer. Wrong sort key breaks greedy scheduling. Not handling empty input. Merge: draw overlapping [1,3] and [2,6] merging to [1,6]. Meeting II: timeline sweep with start +1 end -1. Non-overlapping: sort by end, greedy keep. Car pooling: events sorted by time with passenger delta.\n\nState sort key and greedy rule before coding. Give O(n log n) dominated by sort. Draw overlapping intervals merge on number line. Sort key matters. Merge by start. Rooms II sweep starts/ends. Draw number line with overlapping intervals for merge visualization. Meeting rooms II peak concurrent is answer not merged list. Activity selection sort by end time greedy proof sketch earns points. Off-by-one on touching intervals clarify with interviewer. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Interval (mathematics) — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Interval_(mathematics)',
          type: 'article',
        },
        {
          title: 'Merge Intervals — NeetCode',
          url: 'https://www.youtube.com/watch?v=44H3cEC2fFM',
          type: 'youtube',
        },
        {
          title: 'Merge Intervals — LeetCode',
          url: 'https://leetcode.com/problems/merge-intervals/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'matrix-traversal',
    title: 'Matrix BFS and DFS',
    category: 'DSA',
    tags: ['grids', 'graphs'],
    layers: {
      overview:
        'Matrix traversal treats 2D grids as implicit graphs: cells are nodes, edges move to adjacent cells (4- or 8-directional). DFS floods components recursively or with stack—islands, max area of island, surround regions. BFS finds shortest steps in unweighted grids—word ladder on board, shortest path in binary matrix, multi-source spread. Track visited with set, in-place marks, or visited bitmap. Directions arrays DIRS=[[1,0],[-1,0],[0,1],[0,-1]] avoid repetition. Boundary checks on every move. Matrix DFS backtracks by unmarking when counting paths; BFS rarely backtracks. Diagonal movement changes distance metric. Large grids may need iterative DFS to avoid stack overflow. Problems combine traversal with state—(row, col, remaining keys) for weighted BFS. In interviews, confirm directions, obstacles, and whether to mutate grid; BFS when problem says minimum steps.',
      explain:
        'Matrix traversal treats 2D grids as implicit graphs—cells are nodes, edges connect adjacent cells. Choose DFS for flooding components and exploring all reachable cells; choose BFS when the problem asks for minimum steps in an unweighted grid.\n\nDFS flood fill: mark visited, recurse 4 or 8 neighbors passing constraints. BFS: queue (r,c,distance), mark on enqueue. Rotting oranges multi-source BFS from all rotten cells. Word search uses DFS backtracking with visited marking. Pacific Atlantic water flow DFS from borders inward. Grid as implicit graph with four or eight connectivity. DFS for exhaustive exploration BFS for shortest unweighted path. Visited tracking prevents infinite loops and duplicate work. Multi-source BFS initializes queue with all sources at once.\n\nDirection arrays dirs=[[0,1],[1,0],[0,-1],[-1,0]] avoid repetitive code. Bounds check: nr, nc within grid and constraint (not wall, not visited). Shortest path in binary matrix includes 8 directions when stated. Clone graph uses hash map old→clone during DFS/BFS on adjacency list—matrix variant rare but same visited pattern. Flood fill changes connected component color in image grid—DFS from click position. Minimum path sum in grid is DP not BFS unless unweighted shortest path requested. DFS marks visited by sinking cell to zero or separate visited array—confirm with interviewer before mutating input. BFS shortest path in unweighted grid guarantees minimum steps unlike DFS. Multi-source BFS initializes queue with all sources at distance zero simultaneously. dirs array avoids repetitive boundary checks in four-direction grids.\n\nPitfalls: modifying visited grid when path must be reconstructed separately. Stack overflow on large grid DFS—use iterative stack or BFS. Confusing minimum steps (BFS) with any path (DFS). DFS 4-direction dirs array. BFS shortest path in unweighted grid. Rotting oranges multi-source. Mark visited on enqueue in BFS. Word search backtrack with visited flag undo.\n\nState 4 versus 8 directions and visited strategy. Give O(rows×cols) time. Contrast multi-source BFS seeding all sources at once versus single-source. DFS flood, BFS min steps. dirs array for neighbors. State rows×cols time and space complexity upfront. DFS recursive versus iterative stack for large grids. Multi-source BFS template seeds queue with all sources. Word search marks visited and unmarks on backtrack—critical undo step. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Adjacency matrix — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Adjacency_matrix',
          type: 'article',
        },
        {
          title: 'Matrix DFS/BFS — NeetCode',
          url: 'https://www.youtube.com/watch?v=pV2kpY66dyE',
          type: 'youtube',
        },
        {
          title: 'Rotting Oranges — LeetCode',
          url: 'https://leetcode.com/problems/rotting-oranges/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'string-anagrams-palindromes',
    title: 'Anagrams and Palindromes',
    category: 'DSA',
    tags: ['strings', 'hashing'],
    layers: {
      overview:
        'Anagram problems compare strings by character multiset equality—sort both strings O(n log n) or count frequencies O(n). Group anagrams bucket by sorted key or 26-letter count tuple. Palindrome checks verify symmetric characters—two pointers inward or frequency counts with at most one odd letter allowed for odd-length palindromes. Longest palindromic substring uses expand-around-center O(n²) or Manacher O(n). Palindromic subsequence is DP like LCS on reversed string. Valid palindrome ignores non-alphanumeric with two pointers. Anagram search in text slides window maintaining counts. Prime questions: can string be rearranged into palindrome (at most one odd count). In interviews, pick counting vs sorting, handle Unicode by clarifying charset, and use two-pointer palindrome template on cleaned string.',
      explain:
        'Anagram problems compare character multisets; palindrome problems check symmetry or find longest symmetric substrings. Both appear constantly in string interviews with straightforward patterns once you recognize them.\n\nValid anagram: sort both strings O(n log n) or count frequencies in 26-letter array O(n). Group anagrams: hash map from sorted key or count signature to list of words. Find all anagrams in string: sliding window of fixed length k with frequency map equality check. Character frequency equality defines anagram relationship. Palindrome symmetry checked with two pointers from ends. Sliding window applies to anagram search in longer string. Sorting alternative O(n log n) versus counting O(n) for anagram check.\n\nValid palindrome: two pointers inward skipping non-alphanumeric, compare lowercase. Longest palindromic substring: expand around center O(n²) or Manacher O(n)—expand is usually enough in interviews. Palindrome partitioning: backtrack with palindrome precheck. Can permute palindrome checks at most one odd character count. Find all anagrams sliding window maintains match count against pattern frequency. Palindrome pairs trie stores reversed words to find complementary pairs. Sentence similarity uses token multiset compare—anagram variant on word bags. Group anagrams uses count signature as hash key—26-letter int array converted to tuple key. Valid palindrome two pointers skip non-alphanumeric and compare lowercase. Longest palindromic substring expand-around-center tries 2n−1 centers in O(n²). Find all anagrams uses fixed-size sliding window equal to pattern length with frequency match check.\n\nPitfalls: Unicode case folding beyond ASCII a-z. Off-by-one in anagram window when comparing maps—ensure window size equals pattern length. Confusing palindrome subsequence (DP/LCS trick) with substring (expand around center). Count[26] for valid anagram. Group anagrams key by sorted string or count signature. Palindrome two pointers skip non-alphanumeric. Expand around center for longest palindromic substring.\n\nState O(n) versus O(n log n) approach. Use fixed-size count array for lowercase English alphabet when possible. Mention expand-around-center for palindrome substring before jumping to Manacher. Count[26] for anagram. Expand center for palindrome substring. Group anagrams: use count signature string as hash key. Valid palindrome skip non-alphanumeric with two pointers. Longest palindromic substring expand around each center O(n²). Even-length palindrome checks two centers per position. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Anagram — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Anagram',
          type: 'article',
        },
        {
          title: 'Valid Anagram — NeetCode',
          url: 'https://www.youtube.com/watch?v=9UtInBqnCgU',
          type: 'youtube',
        },
        {
          title: 'Group Anagrams — LeetCode',
          url: 'https://leetcode.com/problems/group-anagrams/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'kmp-string-matching',
    title: 'KMP String Matching',
    category: 'DSA',
    tags: ['strings', 'patterns'],
    layers: {
      overview:
        'The Knuth-Morris-Pratt (KMP) algorithm searches a pattern in text in O(n+m) by preprocessing a longest proper prefix which is also suffix (LPS/failure) array to avoid re-scanning text characters on mismatch. When mismatch at pattern[j], fall back to lps[j-1] instead of restarting pattern from zero. LPS builds incrementally: if chars match extend, else jump using previous lps. KMP shines on repetitive patterns where naive backtracking is O(nm). Applications: strstr implementation, repeated substring detection, periodicity checks. Rolling hash (Rabin-Karp) offers alternative average O(n+m) with collision care. In interviews, full KMP is occasional—know high-level LPS idea and O(n+m) vs naive O(nm). Simpler problems may only need two pointers or built-in indexOf.',
      explain:
        'KMP searches pattern in text in O(n+m) by preprocessing an LPS (longest proper prefix which is also suffix) array to avoid re-scanning text characters on mismatch. Essential when repetitive patterns cause naive O(nm) backtracking.\n\nBuild lps: lps[0]=0, walk pattern with pointer j; on match extend j; on mismatch if j>0 set j=lps[j-1] else lps[i]=0. Search: advance text pointer i; on match advance both; on mismatch if j>0 j=lps[j-1] else advance i. Never move text pointer backward. Linear time string matching via preprocessing pattern. lps array captures reusable prefix structure on mismatch. Avoids re-scanning text characters unlike naive approach. Foundation for advanced string problems involving periodicity.\n\nRepeated substring detection uses KMP on s+s with offset. Shortest palindrome prefix adds chars to front—KMP on rev(s)+s. Implement strStr() is direct KMP application. Build lps in O(m) by walking pattern with j fallback pointer—never decrement i during lps build. Search phase mirrors lps logic on text index i and pattern index j. Compare to Z-algorithm for prefix function on full string—KMP more common in interviews. Build lps table on board for pattern ababa showing j fallback on mismatch. Emphasize text index never decrements—that is the entire speedup over naive. Compare worst case naive O(nm) on repeated a\'s with pattern aa...ab. State O(n+m) time and O(m) lps space as final complexity summary.\n\nPitfalls: building lps with wrong mismatch fallback—j=lps[j-1] not lps[j]. Empty pattern edge case returns 0. Confusing proper prefix (excludes full string) with border definition. Build lps for "ababaca" step by step. Search never moves text pointer back. O(n+m) total. Compare to naive O(nm) on repeated pattern like "aaaa...ab".\n\nState O(n+m) time and O(m) space for lps. Walk lps build on pattern "ababaca" showing fallback chain. Contrast with Rabin-Karp rolling hash as alternative O(n+m) average. lps[j−1] on mismatch. O(n+m). Never rewind text index. Build lps table on paper for pattern ababa step by step. Search maintains j pattern index never moves text backward. Compare naive O(nm) worst case on repeated a\'s with ab pattern. State O(n+m) time O(m) space clearly. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking. Name the pattern triggers that led you here over brute force.',
      links: [
        {
          title: 'Knuth–Morris–Pratt algorithm — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Knuth%E2%80%93Morris%E2%80%93Pratt_algorithm',
          type: 'article',
        },
        {
          title: 'KMP Algorithm — NeetCode',
          url: 'https://www.youtube.com/watch?v=GTJr8OvyEVQ',
          type: 'youtube',
        },
        {
          title: 'Implement strStr() — LeetCode',
          url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'binary-search-on-answer',
    title: 'Binary Search on Answer',
    category: 'DSA',
    tags: ['binary search', 'optimization'],
    layers: {
      overview:
        'Binary search on answer applies when the problem asks minimize the maximum or maximize the minimum and a feasibility check monotonic in the candidate answer. If allocating mid pages works for all books, try smaller; if not, need larger—search the answer space not the array. Template: lo=minimum possible, hi=maximum possible, while lo<hi, mid=(lo+hi)/2, if feasible(mid) hi=mid else lo=mid+1. Examples: split array largest sum, Koko eating bananas, ship packages within days, minimize maximum distance to gas stations. Feasibility function is usually greedy O(n). Requires monotonic predicate: if x works, all larger x work (for minimization). Distinct from searching sorted array—here no array of answers exists explicitly. In interviews, identify monotonic structure, define check(mid), and prove search bounds.',
      explain:
        'Binary search on answer applies when you minimize the maximum or maximize the minimum and a feasibility check monotonic in the candidate value. No explicit sorted array of answers exists—you search the answer space directly with a predicate function.\n\nTemplate: lo=minimum possible, hi=maximum possible; while lo<hi, mid=lo+(hi-lo)/2; if feasible(mid) hi=mid else lo=mid+1 for minimize. Split array largest sum, minimum capacity to ship packages, koko eating bananas, aggressive cows—all share this skeleton. Answer space search when feasibility monotonic in candidate value. Separate predicate function can(mid) from search loop structure. Common in minimize-maximum partition and resource allocation problems. Bounds derived from problem constraints on answer range.\n\nFeasibility often greedy: can we partition into m subarrays with max sum ≤ mid? Can all packages ship in D days at speed mid? Monotonicity: if mid works, any larger mid works (for minimize-max problems)—verify direction before coding. Capacity to ship packages within D days: feasible if greedy load-split into days ≤ D. Minimum limit of balls in bags binary searches max bag load. Aggressive cows maximizes minimum distance between placed cows—binary search on distance with feasibility check. Write can(mid) function before binary search loop—interviewers want separation of feasibility from search. Split array largest sum: greedy pack validates if array splits into m parts each sum ≤ mid. State lo and hi bounds explicitly. Monotonicity of can(mid) is the proof obligation—sketch why larger mid is easier for minimize-max problems.\n\nPitfalls: wrong monotonic direction causing infinite loop—test with lo/hi update pattern. Integer overflow on mid in other languages—use lo+(hi-lo)/2. Not recognizing feasibility as separate function—write can(mid) clearly. Split array largest sum: can(mid) greedy packs parts with sum limit mid. lo= max element, hi= sum nums. Minimize maximum template. Write can() before binary search loop.\n\nState search space bounds and monotonicity proof sketch. Give O(n log range) typical complexity. Separate feasibility check from binary search loop for clarity. can(mid) monotonic. Minimize max: hi=mid when feasible. Identify minimize-maximum versus maximize-minimum before choosing lo/hi updates. Split array largest sum: greedy pack validates feasibility. Bounds: lo at least max(nums), hi at most sum(nums) for partition problems. Write can(mid) function first then binary search shell. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Binary search — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Binary_search',
          type: 'article',
        },
        {
          title: 'Binary Search on Answer — NeetCode',
          url: 'https://www.youtube.com/watch?v=GU7DpgHINWQ',
          type: 'youtube',
        },
        {
          title: 'Split Array Largest Sum — LeetCode',
          url: 'https://leetcode.com/problems/split-array-largest-sum/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'rotated-array-search',
    title: 'Rotated Array Search',
    category: 'DSA',
    tags: ['binary search', 'arrays'],
    layers: {
      overview:
        'Searching in a rotated sorted array (no duplicates) uses modified binary search: one half is always sorted. Compare target with nums[lo] and nums[mid] to decide which side holds target. If left sorted and target in range, search left; else right. Find minimum pivots similarly—compare mid with hi. With duplicates, worst case O(n) when lo==mid==hi shrink bounds. Rotation point is where order breaks; array is two ascending segments. Find rotation count equals index of minimum. Peak element in mountain array shares binary partition logic. In interviews, state which side is sorted each iteration and why one half can be discarded. Practice find minimum and search target as paired problems.',
      explain:
        'Searching in a rotated sorted array uses modified binary search: one half is always sorted—identify which half and whether target lies in that sorted range.\n\nCompare mid with left bound: if left half sorted (nums[l]≤nums[mid]), target must be in [l,mid) if nums[l]≤target<nums[mid], else go right. Else right half sorted—symmetric logic. No duplicates: O(log n). With duplicates, worst case O(n)—nums[l]==nums[mid]==nums[r] shrink bounds. Rotation pivot splits array into two sorted segments. Binary search identifies sorted half each iteration. Target range check against sorted half bounds guides left or right choice. Find minimum element locates rotation pivot index.\n\nFind minimum in rotated array: compare mid with right, if nums[mid]>nums[r] min is right of mid else min includes mid. Search rotated with duplicates requires while nums[l]==nums[r] l++ r-- worst case linear. Find rotation count equals index of minimum element in rotated sorted array. Peak element in mountain array is binary search on slope direction—not rotation but related modified binary search. Search insert position is standard binary search warm-up before rotation variant. When presenting modified binary search, always identify which half remains sorted after computing mid—this single invariant drives the correct branch. Practice find-minimum-in-rotated-array as warm-up before search-target variant because pivot location unlocks both. If interviewer adds duplicates, acknowledge O(n) worst case and demonstrate boundary shrink when nums[lo]==nums[hi]. Compare with standard binary search to highlight what changed: the range check uses sorted half bounds rather than global array bounds.\n\nPitfalls: using nums[mid] compared to nums[r] versus nums[l] inconsistently—pick one side comparison and stick to it. Off-by-one in inclusive bounds. Forgetting duplicate handling degrades to O(n). One half always sorted—identify which and if target in range. Find min compares mid with right. Duplicates worst O(n). Consistent compare with left or right half.\n\nState O(log n) without duplicates. Walk one rotation showing which half is sorted. Mention find-min as related warm-up problem. One half always sorted. Duplicates → O(n) worst case. Binary search variant eliminating half each step O(log n) without duplicates. Compare mid element with left bound to find sorted segment. Target in sorted range check guides search direction. Minimum element search related pivot finding problem. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence. Note edge cases—empty input, single element, duplicates, and maximum constraint boundaries—and how your approach handles each without breaking.',
      links: [
        {
          title: 'Binary search algorithm — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Binary_search_algorithm',
          type: 'article',
        },
        {
          title: 'Search in Rotated Sorted Array — NeetCode',
          url: 'https://www.youtube.com/watch?v=U8XENwhyeOY',
          type: 'youtube',
        },
        {
          title: 'Search in Rotated Sorted Array — LeetCode',
          url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    category: 'DSA',
    tags: ['arrays', 'two pointers'],
    layers: {
      overview:
        'Trapping rain water computes how much water elevation map bars can hold. Brute force per index takes min max left and max right minus height—O(n²). Prefix max arrays left-to-right and right-to-left give O(n) time O(n) space. Two-pointer optimal: lo/hi with leftMax and rightMax, process smaller side because water trapped depends on shorter boundary. Monotonic stack approach processes horizontal layers when popping shorter bars. Each bar water is min(maxLeft,maxRight)-height at index, ignoring ends. Variants: trapping rain water II in 3D uses priority queue BFS from border. Container with most water is different—maximize area not volume. In interviews, explain why two pointers move from shorter side and update running max on that side.',
      explain:
        'Trapping rain water computes volume held between elevation bars. Each bar\'s contribution is min(maxLeft, maxRight) − height, ignoring end bars that cannot hold water. Brute force per index is O(n²)—interview expects O(n) time.\n\nTwo pointers: left and right with maxLeft and maxRight. Process smaller side—water at pointer += maxSide − height, update maxSide. O(n) time O(1) space. Prefix max arrays: precompute maxLeft and maxRight arrays, sum water per index—O(n) time O(n) space, easier to explain. Elevation map trapping computes water above each bar. Two-pointer technique achieves O(n) time O(1) space optimal. Prefix maximum alternative trades space for simpler per-index formula. Distinct from container with most water maximizing area between two bars.\n\nMonotonic stack processes horizontal layers on pop when finding shorter bar—O(n) but harder to implement under pressure. Container with most water is two-pointer different problem—maximize area not trap volume. Product of array except self uses prefix/suffix not trapping water logic—do not conflate. Remove stones to minimize total uses heap or DP depending on variant. Rain water trapping 1D bar problem is among most cited two-pointer problems after container with most water. Draw histogram bars and shade trapped water to make two-pointer logic visual. Explain why processing smaller pointer side is safe: the opposite side already has a boundary at least as tall. Prefix max arrays alternative is easier to explain but uses O(n) extra space. Distinguish clearly from container with most water which maximizes area between two bars.\n\nPitfalls: counting water on end bars that cannot trap. Using sliding window incorrectly—height not sum constraint. Off-by-one in width calculations for container versus trapping. Two pointers: process smaller side, add water from min(leftMax,rightMax)-height. O(n) time O(1) space. Prefix max alternative easier to explain. Container with most water is different problem.\n\nState O(n) two-pointer approach as primary. Explain why processing smaller side is safe—the other side already has a taller boundary. Compare three approaches and pick one you can code cleanly. Process smaller pointer side. Prefix max alternative O(n) space. Draw elevation bars and shade trapped water for visual explanation. Two-pointer leftMax and rightMax track boundaries while converging. Each step processes smaller side because other side has taller bound. O(n) one pass optimal for interview expectations. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Trapping rain water problem — GeeksforGeeks',
          url: 'https://www.geeksforgeeks.org/trapping-rain-water/',
          type: 'article',
        },
        {
          title: 'Trapping Rain Water — NeetCode',
          url: 'https://www.youtube.com/watch?v=ZI2lm5LSvFA',
          type: 'youtube',
        },
        {
          title: 'Trapping Rain Water — LeetCode',
          url: 'https://leetcode.com/problems/trapping-rain-water/',
          type: 'docs',
        },
      ],
    },
  },
  {
    id: 'meeting-rooms',
    title: 'Meeting Rooms',
    category: 'DSA',
    tags: ['intervals', 'scheduling'],
    layers: {
      overview:
        'Meeting room problems schedule intervals on a timeline. Meeting Rooms I: sort by start, check overlaps by comparing each start with previous end. Meeting Rooms II: find minimum rooms—sort starts, min-heap of end times, if meeting starts after earliest ending room reuse else add room. Alternative sweep line on events. Insert/delete meeting variants use balanced trees or heaps. Can attend meetings if no overlap after sort. Maximum meetings in one room is activity selection greedy by finish time. Employee calendar intersection merges k sorted lists. Real-world mapping: conference rooms, CPU task scheduling, runway allocation. In interviews, clarify if end==start counts as overlap (usually no conflict if one ends when next starts). Draw timeline for heap intuition—active meetings are those not yet ended.',
      explain:
        'Meeting room problems schedule intervals on a timeline—detect overlap, count concurrent meetings, or maximize attendance. Real-world mapping: conference rooms, CPU scheduling, runway allocation.\n\nMeeting Rooms I: sort by start, check if any interval[i].start < interval[i-1].end. Meeting Rooms II: min rooms = peak concurrent meetings—sort starts and ends, sweep with two pointers counting overlap when start < end. Non-overlapping intervals: sort by end, greedy count compatible intervals. Maximum events attended: sort by end, take next non-overlapping. Interval scheduling fundamentals for timeline problems. Sorting strategy determines which greedy algorithm applies. Sweep line counts concurrent events for resource counting. Non-overlapping maximum uses earliest-finish greedy optimality.\n\nInsert interval merges overlapping sorted list. Employee free time merges per-employee calendars then finds gaps. Car pooling checks capacity on merged timeline after sorting events by time with +passengers at start −passengers at end. Partition labels greedy interval coloring on letter last occurrence—related scheduling thinking. Minimum number of arrows to burst balloons equals non-overlapping interval count on transformed intervals. Booking calendar range query needs TreeMap or segment tree beyond static meeting room I/II. Timeline sweep with separate start and end arrays is the cleanest Meeting Rooms II explanation—increment count on start event, decrement on end event, track peak. Meeting Rooms I is simpler overlap check after sorting by start. Non-overlapping interval maximum uses sort-by-end greedy. Car pooling converts to timeline events with passenger delta at each time point.\n\nPitfalls: treating touching intervals [1,2] and [2,3] as overlapping—clarify closed versus half-open. Wrong sort key for room count—need separate start/end sweep not just merge. Off-by-one in concurrent count during sweep. I: sort starts, overlap if curr.start<prev.end. II: sweep starts and ends separately. Non-overlapping max: sort by end greedy. Distinguish one room feasibility vs min room count.\n\nState sort strategy and O(n log n) time. Draw timeline sweep for Meeting Rooms II. Distinguish minimum rooms from merge intervals—different outputs from similar input. I checks overlap. II counts peak concurrent. Sort drives both. Sort intervals before any merge or overlap algorithm. Meeting I linear scan overlap check after sort by start. Meeting II two-pointer on starts and ends arrays. Car pooling adds passenger delta events on timeline after sorting. State time and space complexity before coding and walk a small example on the whiteboard so the interviewer can follow your invariant or recurrence.',
      links: [
        {
          title: 'Interval scheduling — Wikipedia',
          url: 'https://en.wikipedia.org/wiki/Interval_scheduling',
          type: 'article',
        },
        {
          title: 'Meeting Rooms II — NeetCode',
          url: 'https://www.youtube.com/watch?v=FdzJmIgDy34',
          type: 'youtube',
        },
        {
          title: 'Meeting Rooms II — LeetCode',
          url: 'https://leetcode.com/problems/meeting-rooms-ii/',
          type: 'docs',
        },
      ],
    },
  },
]
