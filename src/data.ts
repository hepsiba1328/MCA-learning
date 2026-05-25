export interface CodingQuestion {
  id: string;
  title: string;
  company: string;
  category: "DSA" | "DBMS & SQL" | "OOPs" | "OS/Networks";
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  constraints?: string[];
  inputSample?: string;
  outputSample?: string;
  starterCode: string;
  hint: string;
  correctAnswerSummary: string;
}

export interface ConceptualQuestion {
  id: string;
  title: string;
  company: string;
  category: "OOPs" | "DBMS" | "OS" | "Computer Networks";
  importance: "High" | "Medium" | "Critical";
  question: string;
  shortAnswer: string;
  detailedPoints: string[];
}

export interface FresherOpportunity {
  id: string;
  title: string;
  company: string;
  role: string;
  eligibility: string;
  batch: string;
  platform: string;
  link: string;
  status: "Active" | "Announced Annually" | "Always Open" | "Upcoming";
  recruitmentPeriod: string;
  icon: string;
  tips: string[];
}

export interface CompanySyllabus {
  companyName: string;
  shortTag: string;
  difficulty: string;
  selectionRatio: string;
  rounds: {
    roundName: string;
    duration: string;
    description: string;
    topics: string[];
  }[];
  prepAdvice: string;
  codingDifficulty: string;
}

export const CODING_QUESTIONS: CodingQuestion[] = [
  {
    id: "q1",
    title: "Find Pair With Target Sum (Two Sum)",
    company: "Accenture / Cognizant",
    category: "DSA",
    difficulty: "Easy",
    description: "Given an array of integers `nums` and an integer `target`, return `true` if there exist two unique elements in the array such that they add up to `target`, or `false` otherwise.",
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9"
    ],
    inputSample: "nums = [2, 7, 11, 15], target = 9",
    outputSample: "true (because 2 + 7 = 9)",
    starterCode: `function hasTargetPair(nums, target) {
  // Write your code here
  const seen = new Set();
  for (let num of nums) {
    let complement = target - num;
    if (seen.has(complement)) {
      return true;
    }
    seen.add(num);
  }
  return false;
}`,
    hint: "Use a Hash Set to store previously seen numbers. For every number, check if (target - num) is already present in the Set. This solves the problem in O(N) time!",
    correctAnswerSummary: "An optimized O(N) approach uses a Hash Set to track the numbers we have traversed. For each element `x`, we check if `target - x` is present in our set. If yes, a pair exists. Otherwise, we add `x` to the set and continue. This is superior to the naive O(N^2) nested loop."
  },
  {
    id: "q2",
    title: "Reverse a Linked List",
    company: "TCS Ninja / Wipro Elite",
    category: "DSA",
    difficulty: "Easy",
    description: "Given the head of a singly linked list, reverse the list, and return its new head. (Represent lists as arrays in this template, e.g., mapping [1,2,3,4] to [4,3,2,1]).",
    constraints: [
      "The number of nodes in the list is in the range [0, 5000].",
      "-5000 <= Node.val <= 5000"
    ],
    inputSample: "head = [1, 2, 3, 4, 5]",
    outputSample: "[5, 4, 3, 2, 1]",
    starterCode: `function reverseLinkedList(headArray) {
  // Write your code here
  // In a real linked list, you adjust pointers (prev, curr, next).
  // For simplicity here, reverse the given sequence array.
  return [...headArray].reverse();
}`,
    hint: "For a real Linked List, maintain three pointers: 'prev' (initialized to null), 'curr' (initialized to head), and 'next' (temporary pointer). Iterate and flip curr.next = prev.",
    correctAnswerSummary: "In pointer representation, we maintain `prev` (starts as NULL), `curr` (starts as head). While `curr` is not NULL, store `curr->next` in a temporary `next` pointer, update `curr->next = prev`, then move `prev = curr` and `curr = next`. Return `prev` as the new head."
  },
  {
    id: "q3",
    title: "Find second highest salary in SQL",
    company: "TCS Digital / Infosys DSE",
    category: "DBMS & SQL",
    difficulty: "Medium",
    description: "Write an SQL query to retrieve the second highest salary from the `Employee` table. If there is no second highest salary, the query should return `NULL`.",
    constraints: [
      "Table has columns: id (INT, Primary Key) and salary (INT)."
    ],
    inputSample: "Employee table:\n+----+--------+\n| id | salary |\n+----+--------+\n| 1  | 100    |\n| 2  | 200    |\n| 3  | 300    |\n+----+--------+",
    outputSample: "200",
    starterCode: `SELECT MAX(salary) AS SecondHighestSalary
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);`,
    hint: "Use a subquery to find the maximum salary first, then write an outer query to fetch the maximum salary that is strictly less than the absolute maximum salary.",
    correctAnswerSummary: "The SQL query can be written either using a subquery: 'SELECT MAX(Salary) FROM Employee WHERE Salary < (SELECT MAX(Salary) FROM Employee)' or using LIMIT OFFSET (for MySQL): 'SELECT DISTINCT Salary FROM Employee ORDER BY Salary DESC LIMIT 1 OFFSET 1'. The subquery handles the case where there is no second salary by returning NULL gracefully."
  },
  {
    id: "q4",
    title: "Balanced Parentheses Validator",
    company: "Infosys / Capgemini",
    category: "DSA",
    difficulty: "Medium",
    description: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if brackets close in correct order and kinds match.",
    constraints: [
      "1 <= s.length <= 10^4",
      "s consists of parentheses only."
    ],
    inputSample: "s = \"{[()]}\"",
    outputSample: "true",
    starterCode: `function isValidBrackets(s) {
  const stack = [];
  const map = {
    ')': '(',
    '}': '{',
    ']': '['
  };
  for (let char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      if (stack.length === 0 || stack.pop() !== map[char]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}`,
    hint: "Use a Stack. For opening brackets, push them. For closing brackets, pop and check if they match. If the stack is empty at the end, it is balanced!",
    correctAnswerSummary: "We traverse the string, pushing opening brackets onto a stack. When a closing bracket is met, we pop from the stack and compare. If it doesn't match or the stack is empty, return false. After parsing the entire string, the stack must be empty for the sequence to be balanced."
  },
  {
    id: "q5",
    title: "Merge Overlapping Intervals",
    company: "TCS Prime / Amazon / Tech Mahindra",
    category: "DSA",
    difficulty: "Medium",
    description: "Given an array of intervals where `intervals[i] = [start, end]`, merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the input intervals.",
    constraints: [
      "1 <= intervals.length <= 10^4",
      "intervals[i].length == 2",
      "0 <= start <= end <= 10^4"
    ],
    inputSample: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
    outputSample: "[[1,6],[8,10],[15,18]]",
    starterCode: `function mergeIntervals(intervals) {
  if (intervals.length <= 1) return intervals;
  // Sort by start times
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const lastMerged = merged[merged.length - 1];
    if (current[0] <= lastMerged[1]) {
      // Overlap exist, merge
      lastMerged[1] = Math.max(lastMerged[1], current[1]);
    } else {
      merged.push(current);
    }
  }
  return merged;
}`,
    hint: "First sort the intervals based on their start coordinates. This guarantees overlapping segments sit adjacent to each other, allowing a simple single-pass merge.",
    correctAnswerSummary: "1. Sort intervals by start time O(N log N).\n2. Insert the first interval into the merged list.\n3. Iterate over the remaining items: if the current element's start is less than or equal to the predecessor's end, modify the predecessor's end to be the maximum of both. Else, insert the current element as a new interval."
  },
  {
    id: "q6",
    title: "SQL query to find Duplicate Emails",
    company: "Cognizant / Wipro",
    category: "DBMS & SQL",
    difficulty: "Easy",
    description: "Write an SQL query to report all the duplicate emails in an `Person` table. Column: `email` (VARCHAR).",
    constraints: [
      "Each row in this table contains an email address. The email values will not be NULL."
    ],
    inputSample: "Person Table:\n+----+------------------+\n| id | email            |\n+----+------------------+\n| 1  | test@example.com |\n| 2  | abc@example.com  |\n| 3  | test@example.com |\n+----+------------------+",
    outputSample: "test@example.com",
    starterCode: `SELECT email
FROM Person
GROUP BY email
HAVING COUNT(email) > 1;`,
    hint: "Group the rows by the `email` column, then use the `HAVING` clause to filter out groups where the aggregate count of elements exceeds 1.",
    correctAnswerSummary: "Grouping rows via 'GROUP BY email' aggregates duplicate lines. Applying the filter 'HAVING COUNT(email) > 1' screens out any emails that appear exactly once, yielding the list of duplicate records cleanly and securely."
  },
  {
    id: "q7",
    title: "K-th Largest Element in an Array",
    company: "MNC Premium / Amazon / Google",
    category: "DSA",
    difficulty: "Medium",
    description: "Given an integer array `nums` and an integer `k`, return the `k`-th largest element in the array. Note that it is the `k`-th largest element in the sorted order, not the `k`-th distinct element.",
    constraints: [
      "1 <= k <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    inputSample: "nums = [3,2,1,5,6,4], k = 2",
    outputSample: "5",
    starterCode: `function findKthLargest(nums, k) {
  // Write your code here
  // A simple sort solves this in O(N log N)
  nums.sort((a, b) => b - a);
  return nums[k - 1];
}`,
    hint: "While sorting takes O(N log N) time, we can optimize this to O(N log K) using a Min-Heap of size k, or O(N) average time using the QuickSelect algorithm.",
    correctAnswerSummary: "An optimal solution uses a Min-Heap. We push elements onto a min-heap of size K. For each new element, if it is larger than the root of the heap, we pop the root and push the new element. At the end of the traversal, the root of the heap is the k-th largest element. Time efficiency: O(N log K)."
  }
];

export const CONCEPTUAL_QUESTIONS: ConceptualQuestion[] = [
  {
    id: "c1",
    title: "Difference Between Method Overloading and Method Overriding",
    company: "Accenture / Wipro / Capgemini",
    category: "OOPs",
    importance: "Critical",
    question: "Explain Method Overloading vs Method Overriding with respect to polymorphism.",
    shortAnswer: "Overloading is Compile-time polymorphism (same method name, different signatures in the same class). Overriding is Run-time polymorphism (same method name and signature in a subclass, redefining the base class logic).",
    detailedPoints: [
      "Method Overloading increases program readability. Method Overriding is used to provide the specific implementation of a technique already provided by its superclass.",
      "Overloading is resolved during compilation (Early binding), whereas Overriding is resolved during runtime (Late/Dynamic binding).",
      "In Overloading, methods must have different signatures (number/type of arguments). In Overriding, they must have the exact same signature and return type.",
      "Inheritance is not required for Overloading, but is absolutely mandatory for Overriding."
    ]
  },
  {
    id: "c2",
    title: "Explain ACID Properties in DBMS",
    company: "TCS Ninja / TCS Digital / Cognizant",
    category: "DBMS",
    importance: "Critical",
    question: "What are ACID properties in a database, and why are they important for transactions?",
    shortAnswer: "ACID stands for Atomicity, Consistency, Isolation, and Durability. They are a set of properties that guarantee database transactions are processed reliably, preserving data integrity even under failures.",
    detailedPoints: [
      "Atomicity: 'All or nothing' property. Either the entire transaction succeeds, or the database is rolled back to its pre-transaction state.",
      "Consistency: Ensures that a transaction can only bring the database from one valid state to another, maintaining all schema constraints and rules.",
      "Isolation: Compares parallel transactions. Executing multiple transactions concurrently must result in the same state as executing them sequentially.",
      "Durability: Guarantees that once a transaction has committed, it will remain committed even in the event of power loss, system crashes, or disk damage."
    ]
  },
  {
    id: "c3",
    title: "Process vs Thread in Operating Systems",
    company: "Infosys / Wipro / Amazon",
    category: "OS",
    importance: "High",
    question: "What is the difference between an OS process and an OS thread?",
    shortAnswer: "A process is an independent execution unit with its own dedicated memory space allocated by the OS. A thread is a lightweight sub-unit of execution within a process that shares its parent process's memory space and resources.",
    detailedPoints: [
      "Processes take more time to create, terminate, and switch context because of memory mapping allocations. Threads are lightweight and fast.",
      "Processes are fully isolated from each other. If one process crashes, it does not affect others. Threads share memory, so if a thread crashes/corrupts memory, the entire parent process can crash.",
      "Processes do not share memory unless explicitly using Inter-Process Communication (IPC) pipes. Threads share a common stack and global state, allowing easy communication but requiring synchronization (locks/semaphores)."
    ]
  },
  {
    id: "c4",
    title: "TCP vs UDP in Networking",
    company: "Cognizant / Accenture",
    category: "Computer Networks",
    importance: "High",
    question: "Compare TCP (Transmission Control Protocol) and UDP (User Datagram Protocol).",
    shortAnswer: "TCP is a connection-oriented protocol that guarantees delivery, ordering, and error correction. UDP is a connectionless, lightweight protocol that sends packets immediately without acknowledgment, prioritizing speed over reliability.",
    detailedPoints: [
      "TCP performs a 3-way handshake (SYN, SYN-ACK, ACK) to establish a link. UDP has no handshake and sends data directly.",
      "TCP guarantees that packets are received in order and re-transmits lost ones. UDP has zero recovery, meaning packets might drop or arrive out of sequence.",
      "TCP has flow control and congestion control checking. UDP lacks congestion control and blasts data as fast as possible.",
      "TCP is used in Web Browsing (HTTP), Email (SMTP), and File Transfers (FTP). UDP is used in Live Video Streaming, VoIP calls, and Multiplayer Games."
    ]
  },
  {
    id: "c5",
    title: "What is a Joins in SQL? Explain Outer Joins.",
    company: "TCS Digital / Infosys SE/DSE",
    category: "DBMS",
    importance: "Critical",
    question: "Explain the types of SQL JOINs, specifically highlighting Left, Right, and Full Outer Joins.",
    shortAnswer: "SQL JOINs are used to combine rows from two or more tables based on a related column. Outer Joins guarantee that rows from at least one of the tables are returned even if there is no match on the join condition.",
    detailedPoints: [
      "LEFT OUTER JOIN: Returns all records from the left table, and matching records from the right table. If there is no match, NULL values are filled for right table columns.",
      "RIGHT OUTER JOIN: Returns all records from the right table, and matching records from the left. Missing left matches are filled with NULLs.",
      "FULL OUTER JOIN: Returns all records when there is a match in either left or right table. If there is no match, NULL is returned for unmatched side components.",
      "INNER JOIN: Returns records ONLY when there is a matching value in both tables."
    ]
  }
];

export const FRESHER_OPPORTUNITIES: FresherOpportunity[] = [
  {
    id: "opp1",
    title: "TCS National Qualifier Test (NQT)",
    company: "Tata Consultancy Services (TCS)",
    role: "Ninja / Digital / Prime Software Engineer",
    eligibility: "MCA, B.E./B.Tech, M.E./M.Tech, M.Sc",
    batch: "2025 & 2026 Graduating Batches",
    platform: "TCS iON Portal",
    link: "https://learning.tcsionhub.in/hub/national-qualifier-test/",
    status: "Active",
    recruitmentPeriod: "Quarterly Selection Rounds (Major drives in Sep - Dec)",
    icon: "Briefcase",
    tips: [
      "Prepare thoroughly for Foundation Section (Aptitude, Verbal, Logical). It determines Ninja status.",
      "Advanced section has higher math questions and 2 coding questions. Solving both coding questions gets you the Prime/Digital roles (9 LPA / 7 LPA).",
      "MCA students are frequently queried on OS, DBMS, and SDLC models in TCS technical rounds."
    ]
  },
  {
    id: "opp2",
    title: "Infosys Specialty Programmer & DSE Roles",
    company: "Infosys",
    role: "Specialist Programmer (SP) / Digital Specialist Engineer (DSE)",
    eligibility: "MCA, M.Sc (CS/IT), B.Tech, M.Tech",
    batch: "2025 / 2026 Batches",
    platform: "Infosys Career Portal & HackWithInfy",
    link: "https://www.infosys.com/careers.html",
    status: "Announced Annually",
    recruitmentPeriod: "Every year during June - August via national hackathons & drives",
    icon: "Award",
    tips: [
      "This is one of the highest paying jobs for MCA freshers in service companies (6.25 LPA - 9.5 LPA).",
      "Requires extreme competence in Dynamic Programming, Graph Algorithms, and Greedy Approaches.",
      "Brush up on SQL query writing since Infosys interviews always double-check database design."
    ]
  },
  {
    id: "opp3",
    title: "Accenture Graduate Off-Campus Drive",
    company: "Accenture India",
    role: "Associate Software Engineer (ASE) / Full Stack Engineer (FSE)",
    eligibility: "MCA, B.Tech, M.Tech, M.Sc (CS/IT)",
    batch: "2024 / 2025 / 2026 Batches",
    platform: "Accenture Careers India Portal",
    link: "https://www.accenture.com/in-en/careers",
    status: "Always Open",
    recruitmentPeriod: "Year-Round Off-Campus Hiring Windows",
    icon: "Globe",
    tips: [
      "Accenture has an elimination-based assessment. You must clear the Cognitive and Tech rounds to unlock the Coding test.",
      "Cognitive focuses on English ability and Critical thinking. Technical section covers Pseudocode, Cloud fundamentals, MS Office, and Networking.",
      "FSE role package is 6.5 LPA, while ASE role offers 4.5 LPA."
    ]
  },
  {
    id: "opp4",
    title: "Cognizant GenC Elevate Assessment",
    company: "Cognizant (CTS)",
    role: "GenC Pro / Elevate Graduate Program",
    eligibility: "MCA, B.Sc+M.Sc, B.Tech",
    batch: "2025 & 2026 Batches",
    platform: "Superset / Cognizant Careers",
    link: "https://www.cognizant.com/in/en/careers",
    status: "Upcoming",
    recruitmentPeriod: "Off-campus announcements seasonally in winter & spring",
    icon: "Zap",
    tips: [
      "Cognizant separates testing into GenC (4 LPA) and GenC Elevate/Pro (5.4 LPA) consisting of coding.",
      "Prepare basic computer fundamentals well (DB administration, OOPs properties, software engineering models).",
      "Communication test (voice/accent matching, reading sentences aloud) is extremely important and occurs after the coding round."
    ]
  },
  {
    id: "opp5",
    title: "Wipro Elite National Talent Hunt (NTH)",
    company: "Wipro",
    role: "Project Engineer",
    eligibility: "MCA, B.Tech, M.Tech",
    batch: "2025 / 2026 Batches",
    platform: "Wipro Careers Portal",
    link: "https://careers.wipro.com/pages/india",
    status: "Announced Annually",
    recruitmentPeriod: "Annual drive starting usually around August",
    icon: "Code",
    tips: [
      "NTH test includes: Quantitative Aptitude, Logical Ability, Verbal English, Online Essay Writing, and 2 Coding Questions.",
      "The essay writing section is evaluated by AI, so keep standard punctuation, grammar, and formal vocabulary intact.",
      "Coding focuses on basic algorithms (String manipulation, arrays sorting, matrix problems)."
    ]
  },
  {
    id: "opp6",
    title: "Unstop Youth Hackathons & Direct Jobs",
    company: "Unstop Platform",
    role: "MNC Freshers Drive, Competitions & Internships Tracker",
    eligibility: "All Postgraduates (MCA, MBA, MTech) & Undergraduates",
    batch: "All Batches Active",
    platform: "Unstop.com Job Portal",
    link: "https://unstop.com/job-portal",
    status: "Always Open",
    recruitmentPeriod: "Daily postings from startups, mid-tiers, and global giants",
    icon: "Terminal",
    tips: [
      "A goldmine for MCA students. Top tech companies like Walmart, Uber, Flipkart, and L'Oreal host hacker cups here that bypass resumes directly.",
      "Maintain a strong contest ranking. Scoring highly in practice challenges unlocks fast-tracked applications.",
      "Regularly apply to recruitment opportunities listed under 'Jobs & Internships' categories."
    ]
  }
];

export const COMPANY_SYLLABUS: CompanySyllabus[] = [
  {
    companyName: "TCS (Ninja, Digital & Prime)",
    shortTag: "TCS",
    difficulty: "Medium",
    selectionRatio: "15% - 20%",
    codingDifficulty: "Easy to Medium (Digital requires basic DP/Greedy, Ninja is fundamental simulation)",
    rounds: [
      {
        roundName: "Round 1: Online Standard Qualifier Assessment (TCS NQT)",
        duration: "160 Minutes Total",
        description: "An integrated exam split into two main sections: Foundation and Advanced. Both are computer metrics handled globally on TCS iON platforms.",
        topics: [
          "Foundation - Numerical Ability (Simplifications, Percentages, Profit/Loss, Time & Work, Speed/Distance)",
          "Foundation - Verbal English (Sentence completion, synonyms, active/passive voice, para-jumbles)",
          "Foundation - Reasoning Ability (Blood relations, syllogism, seating arrangement, coding-decoding)",
          "Advanced - Quantitative & Reasoning (Venn Diagrams, Permutations, Probability, Advanced visual puzzles)",
          "Advanced - Coding Section: Question 1 (15 mins - simple loop/array/string) & Question 2 (35 mins - intermediate array/hashing/math/matrices)"
        ]
      },
      {
        roundName: "Round 2: Technical Interview (In-Person / Virtual on MS Teams)",
        duration: "30 - 45 Minutes",
        description: "In-depth review of academic projects (since MCA is a PG degree, they expect an actual corporate project or research theme). Interviewers focus heavily on DBMS, SQL queries, and software engineering methodologies.",
        topics: [
          "DBMS & SQL queries (Joins, indexes, grouping, difference between SQL and NoSQL)",
          "Object Oriented Programming (Abstract classes vs Interfaces, virtual functions, overrides)",
          "The candidate's MCA final semester project structural design and DBMS schemas",
          "Basic code dry-runs (e.g., checking prime factors, removing duplicates in space O(1), sorting string characters)"
        ]
      },
      {
        roundName: "Round 3: Managerial and HR Interview",
        duration: "15 - 20 Minutes",
        description: "Behavioral compatibility check, adaptability scenarios, night shift consent, and relocation agreements.",
        topics: [
          "Explain a situation where you had team conflict during your MCA projects",
          "Willingness to learn new tech stacks (SAP, Salesforce, Mainframes, Cloud or QA)",
          "Verification of academic records (No active backlogs allowed at registration time)"
        ]
      }
    ],
    prepAdvice: "TCS iON platform does not allow Backspace in the verbal coding input block. Practice dry-running your logic on paper before clicking keys. Ninja roles offer 3.36 LPA, Digital offers 7 LPA, and Prime offers 9 LPA."
  },
  {
    companyName: "Infosys (Systems Engineer, DSE & Specialist Programmer)",
    shortTag: "Infosys",
    difficulty: "Medium-High",
    selectionRatio: "10% - 12%",
    codingDifficulty: "Hard (Specialist Programmer coding questions are LeetCode Medium/Hard level)",
    rounds: [
      {
        roundName: "Round 1: Online Cognitive & Tech Assessment",
        duration: "100 Minutes",
        description: "A highly systematic test focusing on logical puzzle-solving and code snippet logical dry runs.",
        topics: [
          "Quantitative Aptitude (Symmetric arrangements, Cryptarithmetic puzzles, Probability)",
          "Reasoning Ability & Visual reasoning (Data sufficiency, deductive puzzles)",
          "Verbal Ability (Vocabulary, reading comprehensions, grammatical corrections)",
          "Pseudocode: (Tracing loops, recursion trees, basic trees/graphs dry runs in standard style)",
          "Interactive Puzzles (2 mini-games testing immediate spatial grid problems or logistics logical paths)"
        ]
      },
      {
        roundName: "Round 2: Specialist Programmer (Direct Track via HackWithInfy)",
        duration: "180 Minutes (Coding Exclusive)",
        description: "Exclusive competitive programming contest with 3 complex algorithmic problems testing deep knowledge.",
        topics: [
          "Dynamic Programming (0/1 Knapsack, Coin change combinations, Longest Common Subsequences)",
          "Graphs (Dijkstra's Shortest Path, DFS/BFS traversals, Connected Components, Kruskal's MST)",
          "Greedy algorithms and tricky range queries or binary search on search space problems"
        ]
      },
      {
        roundName: "Round 3: Technical & HR Unified Interview",
        duration: "40 Minutes",
        description: "Recruiters evaluate problem-solving frameworks. Expect live code drafting on a notepad sheet.",
        topics: [
          "Drafting clean code algorithms (e.g. Detect cycle in a linked list, find mirror of a Binary Tree)",
          "Operating System structures (Deadlocks, Semaphores, Thread scheduler, Paging vs Segmentation)",
          "Deep questions from Computer Networks (Explain what happens when you type 'google.com' in browser)"
        ]
      }
    ],
    prepAdvice: "Infosys is extremely strict about pseudocode compilation and syntax validity. For the SP role, practicing standard LeetCode Medium/Hard DFS and DP questions is highly recommended."
  },
  {
    companyName: "Accenture (Associate Software Engineer & FSE)",
    shortTag: "Accenture",
    difficulty: "Medium",
    selectionRatio: "15% - 18%",
    codingDifficulty: "Medium (2 coding questions, mostly focused on standard recursion, string sorting, or math formulas)",
    rounds: [
      {
        roundName: "Round 1: Cognitive and Technical Assessment (Elimination Round)",
        duration: "90 Minutes",
        description: "Calculated elimination round. You must pass Cognitive and Technical sections collectively to unlock the Coding test (which starts immediately after).",
        topics: [
          "Cognitive - Analytical Reasoning, Numerical Ability, Verbal Ability",
          "Technical - Tricky Pseudocoding (Logical loops, bitwise operations, array arithmetic)",
          "Technical - Common Application Technologies (MS Suite, Web Development basics, Cloud paradigms)",
          "Technical - Networking & Security (IP masks, subnets, encryption levels)"
        ]
      },
      {
        roundName: "Round 2: Online Coding Assessment (Triggered after clearing Round 1)",
        duration: "45 Minutes",
        description: "2 coding questions. Languages supported: C, C++, Java, Python. Focuses on programming syntax and edge case coverage.",
        topics: [
          "String manipulations (Balanced strings, pattern matching, converting strings to values)",
          "Averages and element sorting (Finding index of high arrays, finding second smallest in custom range)",
          "Standard Recursion or Bit manipulation problems"
        ]
      },
      {
        roundName: "Round 3: Communication Assessment (Acoustic Evaluation)",
        duration: "20 Minutes",
        description: "Non-elimination checkpoint, but marks are aggregated in the final offer dispatch. Fully automated computer-voice simulation testing auditory skills.",
        topics: [
          "Reading aloud standard sentences shown on screen",
          "Auditory sentence repetitions (Listen to a voice and repeat with matching punctuation & accent)",
          "Completing open-ended mini stories in 3-4 sentences"
        ]
      },
      {
        roundName: "Round 4: Technical & HR Interview (Video call)",
        duration: "25 Minutes",
        description: "Project discussion and resume evaluation. They will test your leadership, MCA team collaborations, and soft skills.",
        topics: [
          "Walk me through your database model of your project",
          "How did you divide tasks among your team? How did you resolve differences?",
          "Are you comfortable with modern agile software frameworks?"
        ]
      }
    ],
    prepAdvice: "Since Accenture's first round is an elimination check, do not rush. The 'MS Office and Network Security' questions are easy score-boosters. Prepare basic subnet templates and standard PowerPoint/Excel shortcuts."
  },
  {
    companyName: "Cognizant (GenC, Elevate & GenC Pro)",
    shortTag: "Cognizant",
    difficulty: "Medium",
    selectionRatio: "18% - 22%",
    codingDifficulty: "Easy to Medium (AMCAT automata standard, mostly simple data structures)",
    rounds: [
      {
        roundName: "Round 1: Aptitude & Automata Coding (AMCAT pattern)",
        duration: "100 Minutes",
        description: "Evaluates standard mathematical problem solving, reasoning logic, and direct programming syntax checks.",
        topics: [
          "Quantitative Aptitude (Percentages, Series, Permutations, Simplifications, Averages)",
          "Logical Reasoning & Verbal English matching",
          "Automata Coding: 2 coding tasks (Testing boundary checks, logical corrections, edge case values)"
        ]
      },
      {
        roundName: "Round 2: Communication & Listening Assessment",
        duration: "30 Minutes",
        description: "Assesses verbal articulation, voice clarity, grammar checks, and immediate English vocabulary recall.",
        topics: [
          "Sentence correction, reading audio blocks, auditory repeats",
          "Describing a random scenario (e.g. 'Your favorite festival' or 'Online education vs offline') in 1 minute"
        ]
      },
      {
        roundName: "Round 3: Technical Viva-Voce Voice Interview",
        duration: "30 Minutes",
        description: "Focuses deeply on core computer science subjects. This is crucial for MCA candidates because recruiters want to verify postgrad software depth.",
        topics: [
          "OOPs Pillars (Encapsulation, Polymorphism, Abstraction, Inheritance)",
          "DBMS Core Concepts (Normalization up to 3NF/BCNF, Indexing implementation, SQL constraints)",
          "Pointers, references, and standard dynamic memory allocations in C++/Java"
        ]
      }
    ],
    prepAdvice: "Cognizant recruiters love candidates who can write SQL queries flawlessly from scratch on screen. Ensure you memorize how to use standard aggregations (GROUP BY, HAVING, and aggregate functions like COUNT, SUM, AVG)."
  }
];
