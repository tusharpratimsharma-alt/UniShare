const bundledResourceUrl = (fileName) => `${import.meta.env.BASE_URL}resources/${fileName}`;

export const initialResources = [
  {
    id: "res-1",
    title: "Operating Systems - Complete Handwritten Exam Revision Notes",
    department: "Computer Science & Engineering",
    semester: "Semester 5",
    subject: "Operating Systems",
    academicYear: "2024-2025",
    resourceType: "Notes",
    author: {
      name: "Aarav Sharma",
      rollNo: "CS21B042",
      department: "CSE",
      semester: "Sem 5"
    },
    uploadDate: "2026-03-15",
    fileName: "OS_Unit1-5_Complete_Revision.pdf",
    fileSize: "14.2 MB",
    fileType: "pdf",
    tags: ["Process Scheduling", "Semaphores", "Virtual Memory", "Deadlocks"],
    description: "Comprehensive handwritten notes covering all 5 units according to university syllabus. Includes previous year question solutions and quick reference mind maps.",
    downloads: 342,
    rating: 4.9,
    ratingCount: 38,
    isTopRanked: true,
    ratings: [
      { id: "r-1", userName: "Pooja Hegde", rollNo: "CS21B012", rating: 5, comment: "Lifesaver for the midterms! The diagrams on paging and segmentation are crystal clear.", date: "2026-03-20" },
      { id: "r-2", userName: "Karan Verma", rollNo: "CS21B088", rating: 5, comment: "Direct questions came from the solved problems at the end of Unit 3.", date: "2026-03-24" }
    ],
    reported: false,
    contentPreview: {
      totalPages: 48,
      readTime: "25 min read",
      sections: [
        {
          heading: "Unit 1: Process Management & CPU Scheduling",
          summary: "Core concepts of process states, PCB (Process Control Block), context switching overhead, and dispatch latency.",
          content: `1. Process State Transition:
   • New -> Ready -> Running -> Terminated (with Blocked/Waiting state on I/O).
   • PCB contains: Process ID (PID), Program Counter (PC), CPU Registers, Memory Allocation Limits, Open File Lists.

2. CPU Scheduling Algorithms & Comparison:
   • FCFS (First-Come, First-Served): Simple queue, but suffers from 'Convoy Effect' where short processes wait behind long ones.
   • SJF / SRTF (Shortest Job First / Preemptive): Mathematically optimal for minimum average waiting time. Proof: Reordering jobs by duration minimizes accumulated waiting intervals.
   • Round Robin (RR): Time quantum (q). If q is excessively high, degrades to FCFS. If q is too small, context switch overhead dominates CPU cycles. Rule of thumb: 80% of CPU bursts should be shorter than q.
   • Multi-level Feedback Queue (MLFQ): High priority for interactive I/O jobs, aging mechanism to prevent starvation of CPU-bound jobs.`
        },
        {
          heading: "Unit 2: Process Synchronization & Concurrency",
          summary: "The Critical Section Problem, Peterson's Algorithm, Counting & Binary Semaphores, Classic Dining Philosophers.",
          content: `1. 3 Mandatory Requirements for Critical Section:
   • Mutual Exclusion: Only one process inside critical section at any moment.
   • Progress: If no process is executing in its critical section, only processes not in remainder section participate in deciding who enters next.
   • Bounded Waiting: A limit must exist on number of times other processes are allowed to enter after a process requested entry.

2. Counting Semaphores vs Binary Semaphores (Mutex):
   • wait(S) / P(S): while (S <= 0); S--;
   • signal(S) / V(S): S++;
   • Solved Exam Problem (2023 Endsem): Producer-Consumer with bounded buffer size N.
     - Semaphore mutex = 1, empty = N, full = 0;
     - Producer: wait(empty); wait(mutex); add_item(); signal(mutex); signal(full);
     - Consumer: wait(full); wait(mutex); remove_item(); signal(mutex); signal(empty);`
        },
        {
          heading: "Unit 3: Deadlocks — Prevention, Avoidance & Recovery",
          summary: "Coffman conditions, Resource Allocation Graphs, and step-by-step Banker's Safety Algorithm.",
          content: `1. The 4 Necessary Coffman Conditions for Deadlock:
   • Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.

2. Banker's Algorithm Data Structures:
   • Available[m], Max[n][m], Allocation[n][m], Need[n][m] = Max[n][m] - Allocation[n][m].
   • Safety Algorithm: Work = Available; Finish[i] = false for all i.
   • Find process i such that Finish[i] == false and Need[i] <= Work.
   • Work = Work + Allocation[i]; Finish[i] = true; Repeat.
   • If all Finish[i] == true, system is in a Safe State (No Deadlock possible).`
        },
        {
          heading: "Unit 4: Memory Management & Paging",
          summary: "Address translation, TLB hits/misses, Effective Memory Access Time (EMAT), Inverted Page Tables.",
          content: `1. Paging Hardware & EMAT Calculation:
   • Logical Address: [ Page Number (p) | Offset (d) ].
   • Physical Address: [ Frame Number (f) | Offset (d) ].
   • Formula for EMAT with TLB:
     EMAT = Hit_Ratio * (TLB_access_time + Memory_access_time) + (1 - Hit_Ratio) * (TLB_access_time + 2 * Memory_access_time).
   • Example: Hit Ratio = 90%, TLB time = 10ns, RAM time = 100ns -> EMAT = 0.9*(110) + 0.1*(210) = 99 + 21 = 120ns.`
        }
      ]
    }
  },
  {
    id: "res-2",
    title: "Data Structures & Algorithms - Endsem PYQs (2019-2024 Solved)",
    department: "Information Technology",
    semester: "Semester 3",
    subject: "Data Structures",
    academicYear: "2024-2025",
    resourceType: "Previous Year Question Papers (PYQs)",
    author: {
      name: "Sneha Patel",
      rollNo: "IT22B019",
      department: "IT",
      semester: "Sem 3"
    },
    uploadDate: "2026-02-10",
    fileName: "DSA_Endsem_Solved_5Years.pdf",
    fileSize: "8.6 MB",
    fileType: "pdf",
    tags: ["Trees", "Graphs", "Dynamic Programming", "Sorting Algorithms"],
    description: "5 years of solved university question papers with step-by-step trace tables, time complexity proofs, and C++ code implementations.",
    downloads: 512,
    rating: 4.8,
    ratingCount: 54,
    isTopRanked: true,
    ratings: [
      { id: "r-3", userName: "Rohan Deshmukh", rollNo: "IT22B005", rating: 5, comment: "The graph Dijkstra and Prim's algorithm tracing is flawless.", date: "2026-02-18" },
      { id: "r-4", userName: "Meera Nair", rollNo: "CS22B104", rating: 4, comment: "Great compilation. Would love if AVL rotations had 1 more example, but overall 10/10.", date: "2026-03-02" }
    ],
    reported: false,
    contentPreview: {
      totalPages: 32,
      readTime: "30 min read",
      sections: [
        {
          heading: "Question 1 (Endsem 2024): AVL Tree Insertions & Double Rotations (10 Marks)",
          summary: "Insert sequence [14, 17, 11, 7, 53, 4, 13] and show balancing with balance factors at each step.",
          content: `Step-by-step solution:
1. Balance Factor (BF) = Height(Left_Subtree) - Height(Right_Subtree). Valid range: {-1, 0, +1}.
2. Insert 14 -> BF = 0.
3. Insert 17 -> 14.right = 17 (BF of 14 = -1).
4. Insert 11 -> 14.left = 11 (BF of 14 = 0).
5. Insert 7 -> 11.left = 7 (BF of 11 = 1).
6. Insert 53 -> 17.right = 53 (BF of 17 = -1).
7. Insert 4 -> 7.left = 4 (BF of 11 = 2 -> Left-Left (LL) Heavy at node 11!).
   • Action: Perform Right Rotation on node 11.
   • 7 becomes local root with children 4 and 11.
8. Final Inorder Traversal verification: [4, 7, 11, 13, 14, 17, 53] (Strictly Sorted).`
        },
        {
          heading: "Question 2 (Endsem 2023): Dijkstra's Shortest Path Trace Table (12 Marks)",
          summary: "Find shortest distance from source vertex S to all other vertices with priority queue steps.",
          content: `Graph Adjacency: (S-A: 4), (S-B: 2), (B-A: 1), (B-C: 5), (A-C: 2), (C-D: 1).
1. Distance Array initial state: dist[S]=0, dist[A]=inf, dist[B]=inf, dist[C]=inf, dist[D]=inf.
2. Extract Min S (dist 0):
   • Relax S-B: dist[B] = min(inf, 0+2) = 2.
   • Relax S-A: dist[A] = min(inf, 0+4) = 4.
3. Extract Min B (dist 2):
   • Relax B-A: dist[A] = min(4, 2+1) = 3 (Updated!).
   • Relax B-C: dist[C] = min(inf, 2+5) = 7.
4. Extract Min A (dist 3):
   • Relax A-C: dist[C] = min(7, 3+2) = 5 (Updated!).
5. Extract Min C (dist 5):
   • Relax C-D: dist[D] = min(inf, 5+1) = 6.
Result: Shortest distances from S -> { A:3, B:2, C:5, D:6 }. Total cost to D = 6.`
        }
      ]
    }
  },
  {
    id: "res-3",
    title: "Engineering Mathematics III - Formula Sheet & High Yield Theorems",
    department: "Mechanical Engineering",
    semester: "Semester 3",
    subject: "Engineering Mathematics III",
    academicYear: "2025-2026",
    resourceType: "Notes",
    author: {
      name: "Vikram Rathore",
      rollNo: "ME22B071",
      department: "Mechanical",
      semester: "Sem 3"
    },
    uploadDate: "2026-03-28",
    fileName: "Engg_Maths3_Formula_CheatSheet.pdf",
    fileSize: "3.4 MB",
    fileType: "pdf",
    tags: ["Fourier Series", "Laplace Transforms", "PDE", "Complex Variables"],
    description: "Compact 12-page cheat-sheet with every single formula, standard integral substitutions, Laplace transform tables, and Fourier expansion tricks.",
    downloads: 289,
    rating: 4.7,
    ratingCount: 29,
    isTopRanked: true,
    ratings: [
      { id: "r-5", userName: "Harish Iyer", rollNo: "EE22B044", rating: 5, comment: "Printed this out and laminated it. Must have for exam night.", date: "2026-04-01" }
    ],
    reported: false,
    contentPreview: {
      totalPages: 12,
      readTime: "15 min read",
      sections: [
        {
          heading: "Table 1: Standard Laplace Transforms & Properties",
          summary: "Quick look-up table for time-domain f(t) to frequency-domain F(s).",
          content: `1. L{ 1 } = 1 / s  (s > 0)
2. L{ t^n } = n! / s^(n+1)
3. L{ e^(at) } = 1 / (s - a)
4. L{ sin(at) } = a / (s^2 + a^2)
5. L{ cos(at) } = s / (s^2 + a^2)
6. First Shifting Theorem: If L{f(t)} = F(s), then L{ e^(at) f(t) } = F(s - a).
7. Transform of Derivatives: L{ f'(t) } = s*F(s) - f(0). L{ f''(t) } = s^2*F(s) - s*f(0) - f'(0).`
        },
        {
          heading: "Table 2: Fourier Series Expansion in (-L, +L)",
          summary: "Euler's formulas for coefficients a0, an, and bn with even/odd shortcuts.",
          content: `f(x) = a0/2 + Sum_{n=1 to inf} [ an * cos(n*pi*x / L) + bn * sin(n*pi*x / L) ]
Where:
• a0 = (1/L) * Integral_{-L to +L} f(x) dx
• an = (1/L) * Integral_{-L to +L} f(x) * cos(n*pi*x / L) dx
• bn = (1/L) * Integral_{-L to +L} f(x) * sin(n*pi*x / L) dx
Exam Shortcut: If f(x) is EVEN, bn = 0 (Only cosine terms). If f(x) is ODD, a0 = 0 and an = 0 (Only sine terms).`
        }
      ]
    }
  },
  {
    id: "res-4",
    title: "Analog Electronics - Full Crash Course Video Lecture Archive",
    department: "Electronics & Communication",
    semester: "Semester 4",
    subject: "Analog Electronics",
    academicYear: "2024-2025",
    resourceType: "Video Links",
    author: {
      name: "Tanya Sen",
      rollNo: "EC22B030",
      department: "ECE",
      semester: "Sem 4"
    },
    uploadDate: "2026-01-22",
    fileName: "https://youtu.be/7jaa1rlW7Ak",
    fileSize: "Curated Playlist (18 Videos)",
    fileType: "link",
    tags: ["BJT Amplifiers", "Op-Amps", "Feedback Oscillators", "Frequency Response"],
    description: "Timestamped and curated YouTube video lectures matching the professor's syllabus, with marked derivation timestamps and problem walk-throughs.",
    downloads: 198,
    rating: 4.6,
    ratingCount: 22,
    isTopRanked: false,
    ratings: [
      { id: "r-6", userName: "Aditya Roy", rollNo: "EC22B091", rating: 5, comment: "Video 4 explains small signal models way better than lecture hall slides.", date: "2026-02-05" }
    ],
    reported: false,
    contentPreview: {
      totalPages: 18,
      readTime: "Video Course",
      sections: [
        {
          heading: "Module 1: BJT Small Signal Hybrid-pi Analysis",
          summary: "Input impedance, output impedance, and voltage gain Av calculation.",
          content: `Lecture Video 1: DC Biasing and Q-Point Stability (Duration: 28 mins)
Lecture Video 2: Small Signal Hybrid-pi Parameters (gm, r_pi, ro) (Duration: 34 mins)
Lecture Video 3: Common Emitter (CE) Amplifier with Emitter Degeneration (Duration: 42 mins)
Key Takeaway: Voltage gain Av = -gm * (Rc || RL) / (1 + gm * Re).`
        },
        {
          heading: "Module 2: Operational Amplifiers (Op-Amps) & Filters",
          summary: "Inverting, non-inverting, integrator, differentiator, and Active Butterworth filters.",
          content: `Lecture Video 4: Virtual Ground Concept & Ideal Op-Amp Characteristics (Duration: 25 mins)
Lecture Video 5: Summing Amplifier & Instrumentation Amplifier (Duration: 31 mins)
Lecture Video 6: Active Bandpass and Lowpass Filter Design (Duration: 39 mins)`
        }
      ]
    }
  },
  {
    id: "res-mock-1",
    title: "Mock Test Sample - General Engineering Practice Paper",
    department: "Computer Science & Engineering",
    semester: "Semester 4",
    subject: "General Engineering",
    academicYear: "2026-2027",
    resourceType: "Mock Tests",
    author: {
      name: "UniShare Test Team",
      rollNo: "TEST0001",
      department: "CSE",
      semester: "Sem 4"
    },
    uploadDate: "2026-11-01",
    fileName: "Mock_Test_Sample.pdf",
    fileSize: "1.2 MB",
    fileType: "pdf",
    tags: ["Mock Test", "Practice", "Sample", "Engineering"],
    description: "A sample mock test added for testing the mock-test category, resource card, filters, and online viewer.",
    durationSeconds: 1200,
    mockQuestions: [
      {
        id: "q1",
        type: "mcq",
        prompt: "Which data structure follows the First In, First Out (FIFO) rule?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: "Queue",
        explanation: "A queue removes elements in the same order in which they were inserted."
      },
      {
        id: "q2",
        type: "fill",
        prompt: "The process of converting source code into machine code is called ____.",
        acceptedAnswers: ["compilation", "compiling", "compile"],
        answer: "Compilation",
        explanation: "A compiler translates source code written in a high-level language into executable code."
      },
      {
        id: "q3",
        type: "mcq",
        prompt: "Which HTTP method is normally used to retrieve a resource?",
        options: ["POST", "GET", "DELETE", "PATCH"],
        answer: "GET",
        explanation: "GET requests are used to retrieve representations of resources."
      },
      {
        id: "q4",
        type: "written",
        prompt: "Explain the purpose of a primary key in a database in your own words.",
        answer: "A primary key uniquely identifies each record in a database table.",
        explanation: "Its values must be unique, and it helps establish reliable record identity and relationships."
      }
    ],
    downloads: 12,
    rating: 5.0,
    ratingCount: 2,
    isTopRanked: false,
    ratings: [
      { id: "r-mock-1", userName: "Test Student", rollNo: "TEST0002", rating: 5, comment: "Sample mock test for verifying the resource flow.", date: "2026-11-01" }
    ],
    reported: false,
    contentPreview: {
      totalPages: 4,
      readTime: "20 min test",
      sections: [
        {
          heading: "Section A: Quick Multiple Choice Questions",
          summary: "Sample questions for testing the mock-test resource viewer.",
          content: `1. Which data structure uses FIFO ordering?
Answer: Queue

2. What does CPU stand for?
Answer: Central Processing Unit

3. Which HTTP method is used to retrieve a resource?
Answer: GET`
        },
        {
          heading: "Section B: Short Answer Questions",
          summary: "Practice answers and test content for this sample resource.",
          content: `1. Define an algorithm.
Answer: A finite sequence of steps used to solve a problem.

2. Explain the purpose of a database.
Answer: To store, organize, retrieve, and manage structured data efficiently.`
        }
      ]
    }
  },
  {
    id: "res-5",
    title: "Database Management Systems - Endsem Mock Test Paper with Key",
    department: "Computer Science & Engineering",
    semester: "Semester 4",
    subject: "Database Management Systems",
    academicYear: "2025-2026",
    resourceType: "Mock Tests",
    author: {
      name: "Priya Sundaram",
      rollNo: "CS22B056",
      department: "CSE",
      semester: "Sem 4"
    },
    uploadDate: "2026-04-05",
    fileName: "DBMS_Practice_Mock_Exam_Solutions.pdf",
    fileSize: "4.1 MB",
    fileType: "pdf",
    tags: ["SQL Queries", "Normal Forms", "B+ Trees", "Transactions & ACID"],
    description: "Self-assessment mock test modeled on the actual examination grading blueprint. Contains 50 marks descriptive + 20 marks query writing with answer key.",
    downloads: 165,
    rating: 4.9,
    ratingCount: 19,
    isTopRanked: false,
    ratings: [
      { id: "r-7", userName: "Gaurav Joshi", rollNo: "CS22B033", rating: 5, comment: "Normalisation 3NF vs BCNF practice questions are top tier.", date: "2026-04-12" }
    ],
    reported: false,
    contentPreview: {
      totalPages: 16,
      readTime: "45 min test",
      sections: [
        {
          heading: "Mock Section A: Relational Algebra & SQL Writing (20 Marks)",
          summary: "Complex joins, correlated subqueries, and GROUP BY HAVING constraints.",
          content: `Problem 1: Given Schema: Student(SID, SName, Dept), Enrolled(SID, CID), Course(CID, CName).
Write SQL to find students who have enrolled in all courses offered by the 'CSE' department.
Answer:
SELECT S.SName
FROM Student S
WHERE NOT EXISTS (
    SELECT C.CID FROM Course C WHERE C.Dept = 'CSE'
    EXCEPT
    SELECT E.CID FROM Enrolled E WHERE E.SID = S.SID
);`
        },
        {
          heading: "Mock Section B: Functional Dependencies & Normalization (3NF vs BCNF)",
          summary: "Decomposition lossless join test and dependency preservation proof.",
          content: `Relation R(A, B, C, D, E) with FDs: { A -> BC, CD -> E, B -> D, E -> A }.
Candidate Keys: (A), (E), (CD), (BC).
1. Check 3NF: For every X -> Y, either X is a Superkey OR Y is a Prime attribute.
   • B -> D: B is not superkey, but D is part of candidate key (CD). Hence satisfies 3NF!
2. Check BCNF: For every X -> Y, X MUST be a Superkey.
   • B -> D violates BCNF because B is not a superkey.
Decomposition into BCNF: R1(B, D) and R2(A, B, C, E). Lossless and verified.`
        }
      ]
    }
  },
  {
    id: "res-6",
    title: "Fluid Mechanics & Thermodynamics - Official Course Syllabus & Grading Scheme",
    department: "Civil Engineering",
    semester: "Semester 3",
    subject: "Fluid Mechanics",
    academicYear: "2025-2026",
    resourceType: "Syllabus",
    author: {
      name: "Devendra Verma",
      rollNo: "CE22B014",
      department: "Civil",
      semester: "Sem 3"
    },
    uploadDate: "2026-01-08",
    fileName: "FM_Thermo_Official_Syllabus_Breakdown.pdf",
    fileSize: "1.2 MB",
    fileType: "pdf",
    tags: ["Bernoulli", "Laminar Flow", "Recommended Textbooks", "Lab Experiments"],
    description: "Detailed syllabus breakdown including internal test distribution, recommended textbook chapters, and past questions mapping.",
    downloads: 94,
    rating: 4.3,
    ratingCount: 11,
    isTopRanked: false,
    ratings: [
      { id: "r-8", userName: "Samir K.", rollNo: "CE22B050", rating: 4, comment: "Helpful for knowing which chapters have maximum weightage.", date: "2026-01-15" }
    ],
    reported: false,
    contentPreview: {
      totalPages: 8,
      readTime: "10 min read",
      sections: [
        {
          heading: "Grading Blueprint & Exam Weightage",
          summary: "Distribution of marks between Midterms (30%), Practical Labs (20%), and Endsem (50%).",
          content: `• Unit 1: Fluid Properties & Hydrostatics (Weightage: 18%)
• Unit 2: Fluid Kinematics & Bernoulli Equation (Weightage: 24%)
• Unit 3: Viscous Flow & Pipe Friction (Moody Chart) (Weightage: 22%)
• Unit 4: Dimensional Analysis & Model Similitude (Weightage: 16%)
• Unit 5: Thermodynamics First & Second Laws applied to open systems (Weightage: 20%)`
        },
        {
          heading: "Mandatory Prescribed Reference Textbooks",
          summary: "Recommended books by Board of Studies.",
          content: `1. Fluid Mechanics & Hydraulic Machines — Dr. R.K. Bansal (Laxmi Publications)
2. Engineering Thermodynamics — P.K. Nag (Tata McGraw-Hill)
3. Fluid Mechanics: Fundamentals and Applications — Yunus A. Çengel and John M. Cimbala`
        }
      ]
    }
  },
  {
    id: "res-7",
    title: "Waves and Oscillations - Physics Notes",
    department: "Computer Science & Engineering",
    semester: "Semester 1",
    subject: "Physics",
    academicYear: "2026-2027",
    resourceType: "Notes",
    author: {
      name: "Student Contributor",
      rollNo: "N/A",
      department: "Computer Science & Engineering",
      semester: "Semester 1"
    },
    uploadDate: "2026-12-13",
    fileName: "Oscillation and Waves.pdf",
    fileSize: "797 KB",
    fileType: "pdf",
    fileUrl: bundledResourceUrl("oscillation-and-waves.pdf"),
    pdfUrl: bundledResourceUrl("oscillation-and-waves.pdf"),
    tags: ["Physics", "Waves", "Oscillations", "B.Tech", "Semester 1", "CSE"],
    description: "Physics notes on waves and oscillations for B.Tech first-semester Computer Science and Engineering students.",
    downloads: 0,
    rating: 0,
    ratingCount: 0,
    isTopRanked: false,
    ratings: [],
    reported: false,
    contentPreview: {
      totalPages: "PDF document",
      readTime: "PDF notes",
      sections: [
        {
          heading: "Waves and Oscillations",
          summary: "Physics notes for B.Tech Semester 1, Computer Science and Engineering.",
          content: "Open the attached PDF to read the complete notes."
        }
      ]
    }
  },
  {
    id: "res-8",
    title: "Sequence and Series - Mathematics I Notes",
    department: "Computer Science & Engineering",
    semester: "Semester 1",
    subject: "Mathematics I",
    academicYear: "2026-2027",
    resourceType: "Notes",
    author: {
      name: "Student Contributor",
      rollNo: "N/A",
      department: "Computer Science & Engineering",
      semester: "Semester 1"
    },
    uploadDate: "2026-12-13",
    fileName: "Sequence and Series.pdf",
    fileSize: "659 KB",
    fileType: "pdf",
    fileUrl: bundledResourceUrl("sequence-and-series.pdf"),
    pdfUrl: bundledResourceUrl("sequence-and-series.pdf"),
    tags: ["Mathematics", "Sequence", "Series", "B.Tech", "Semester 1", "CSE"],
    description: "Mathematics I notes on sequences and series for B.Tech first-semester Computer Science and Engineering students.",
    downloads: 0,
    rating: 0,
    ratingCount: 0,
    isTopRanked: false,
    ratings: [],
    reported: false,
    contentPreview: {
      totalPages: "PDF document",
      readTime: "PDF notes",
      sections: [
        {
          heading: "Sequences and Series",
          summary: "Mathematics I notes for B.Tech Semester 1, Computer Science and Engineering.",
          content: "Open the attached PDF to read the complete notes."
        }
      ]
    }
  },
  {
    id: "res-9",
    title: "Biomolecules - Biology Notes",
    department: "Computer Science & Engineering",
    semester: "Semester 1",
    subject: "Biology",
    academicYear: "2026-2027",
    resourceType: "Notes",
    author: {
      name: "Student Contributor",
      rollNo: "N/A",
      department: "Computer Science & Engineering",
      semester: "Semester 1"
    },
    uploadDate: "2026-12-13",
    fileName: "Module 4 Biomolecules SoE.pdf",
    fileSize: "4.9 MB",
    fileType: "pdf",
    fileUrl: bundledResourceUrl("biomolecules.pdf"),
    pdfUrl: bundledResourceUrl("biomolecules.pdf"),
    tags: ["Biology", "Biomolecules", "B.Tech", "Semester 1", "CSE"],
    description: "First-semester Biology notes on biomolecules for B.Tech Computer Science and Engineering students.",
    downloads: 0,
    rating: 0,
    ratingCount: 0,
    isTopRanked: false,
    ratings: [],
    reported: false,
    contentPreview: {
      totalPages: "PDF document",
      readTime: "PDF notes",
      sections: [
        {
          heading: "Biomolecules",
          summary: "Biology notes for B.Tech Semester 1, Computer Science and Engineering.",
          content: "Open the attached PDF to read the complete notes."
        }
      ]
    }
  }
];

export const DEPARTMENTS = [
  "Computer Science & Engineering",
  "Information Technology",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical & Electronics",
  "Biotechnology",
  "Chemical Engineering"
];

export const SEMESTERS = [
  "Semester 1",
  "Semester 2",
  "Semester 3",
  "Semester 4",
  "Semester 5",
  "Semester 6",
  "Semester 7",
  "Semester 8"
];

export const RESOURCE_TYPES = [
  "Notes",
  "Previous Year Question Papers (PYQs)",
  "Syllabus",
  "Mock Tests",
  "Video Links"
];

export const ACADEMIC_YEARS = [
  "2026-2027",
  "2025-2026",
  "2024-2025",
  "2023-2024",
  "2022-2023"
];
