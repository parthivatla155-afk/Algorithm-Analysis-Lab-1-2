import { ComparisonRow, CourseOutcome, TheoryPoint } from '../types';

export const COURSE_META = {
  institution: "ITER, Siksha 'O' Anusandhan (Deemed to be University)",
  courseName: 'Algorithm Analysis and Design-1',
  courseCode: 'CSE 2631',
  programme: 'B.Tech',
  semester: '3rd Semester',
  branch: 'CSE, CS&IT, Data Science, AI&ML, IoT, Cyber Security',
  marksNote: 'Each question carries 5 marks',
  exp1Year: '2026-2027',
  exp2Year: '2024-2025',
  exp1Objective:
    'Implement iterative algorithms while understanding algorithm fundamentals, problem-solving steps, and their time–space complexities.',
  exp2Objective:
    'Implement recursive solutions for the given set of problems.',
};

export const COURSE_OUTCOMES: CourseOutcome[] = [
  {
    code: 'CO1',
    description: 'Design algorithms using principles of computing and mathematics.',
  },
  {
    code: 'CO2',
    description: 'Construct basic and advanced data structures for efficient problem solving.',
  },
  {
    code: 'CO3',
    description: 'Analyze engineering problems using graph algorithms for optimal solution design.',
  },
  {
    code: 'CO4',
    description: 'Formulate solutions for optimization problems using greedy algorithm technique.',
  },
  {
    code: 'CO5',
    description: 'Design an algorithm to solve problems using divide and conquer technique.',
  },
  {
    code: 'CO6',
    description: 'Develop dynamic programming solutions for overlapping subproblems and optimal substructure.',
  },
];

export const ALGORITHM_PROPERTIES = [
  {
    name: 'Input',
    description: 'Accepts zero or more well-defined external inputs before execution begins.',
  },
  {
    name: 'Output',
    description: 'Produces at least one meaningful result that satisfies the problem specification.',
  },
  {
    name: 'Definiteness',
    description: 'Every instruction is clear, precise, and unambiguous—free from vague phrasing.',
  },
  {
    name: 'Finiteness',
    description: 'Must always terminate after a finite number of steps for every valid input.',
  },
  {
    name: 'Effectiveness',
    description: 'Each operation is basic enough to be executed accurately in finite time using available resources.',
  },
];

export const IMPORTANCE_OF_ALGORITHMS = [
  {
    title: 'Scalability & Performance',
    body: 'Hardware speed grows modestly, whereas input sizes explode from hundreds to billions of records. Choosing an O(log n) algorithm over an O(n) scan—or O(n log n) over O(n²)—cuts runtime from hours to milliseconds.',
  },
  {
    title: 'Predictable Resource Planning',
    body: 'Asymptotic time and space analysis lets engineers forecast CPU cycles and memory usage before deployment, avoiding timeouts and out-of-memory failures in production systems.',
  },
  {
    title: 'Problem Decomposition & Clarity',
    body: 'Designing an algorithm forces you to isolate constraints, invariants, and edge cases first. This removes ad-hoc guessing and produces cleaner, easier-to-debug software.',
  },
  {
    title: 'Correctness Guarantee',
    body: 'Well-formed algorithms can be verified through mathematical induction, loop invariants, and proof by contradiction so solutions remain reliable across boundary inputs.',
  },
  {
    title: 'Cost & Energy Efficiency',
    body: 'In cloud, mobile, and embedded environments, fewer computational steps directly reduce battery drain, infrastructure billing, and thermal load.',
  },
  {
    title: 'Foundation Across Computing',
    body: 'Databases, compilers, networking protocols, cryptography, operating-system schedulers, and machine learning models all rely on foundational searching, sorting, graph, and optimization algorithms.',
  },
];

export const HEMANT_JAIN_STEPS: TheoryPoint[] = [
  {
    title: '01. Understanding the Problem & Constraints',
    summary: 'Clarify exact inputs, expected outputs, value ranges, and edge cases before thinking about code.',
    detail:
      'In Hemant Jain (Chapter 2), the first discipline is extracting every constraint: is the array sorted? Can numbers be negative or zero? Will n! overflow a 32-bit integer? Are duplicates allowed? Skipping this stage leads to bugs that look like coding mistakes but are actually misunderstood requirements.',
    example:
      'For Binary Search: verify the array is sorted in non-decreasing order, note whether 0-based or 1-based indexing is required, and check n = 0 (empty array).',
  },
  {
    title: '02. Ideas Generation',
    summary: 'Start with a straightforward brute-force solution, then refine it using patterns or mathematical properties.',
    detail:
      'Generating multiple approaches prevents locking into the first workable thought. Ask whether extra memory removes nested loops, whether sorting unlocks binary search, or whether a recurrence or closed-form identity eliminates repeated work.',
    example:
      'For Sum of 1..n: the brute-force idea loops from 1 to n in O(n) time, while Gauss’s identity n(n + 1)/2 computes it directly in O(1) time.',
  },
  {
    title: '03. Complexity Analysis',
    summary: 'Quantify both time complexity and auxiliary space complexity in Big-O, Omega (Ω), and Theta (Θ) terms.',
    detail:
      'Compare candidate ideas independent of machine speed or compiler flags. Evaluate best case (Ω), average case (Θ), and worst case (O) runtime alongside extra memory (variables, arrays, or recursion call stack depth).',
    example:
      'For nth Fibonacci: naive recursion takes O(2ⁿ) time and O(n) stack space, whereas iteration solves it in O(n) time and O(1) space.',
  },
  {
    title: '04. Coding',
    summary: 'Translate the verified logic into clean, readable, bug-resistant code in the target language.',
    detail:
      'Use descriptive variable names, guard against integer overflow (such as mid = low + (high - low) / 2), separate core algorithmic logic from input/output code, and handle base/boundary conditions explicitly.',
    example:
      'In Factorial, choosing 64-bit long long (C) / long (Java) avoids silent overflow past 12!, cleanly supporting up to 20!.',
  },
  {
    title: '05. Testing & Verification',
    summary: 'Validate against normal inputs, boundary values, edge cases, and failure conditions.',
    detail:
      'Never rely on a single happy-path example. Design a deliberate matrix covering minimum input (0 or 1), empty structures, target at first/last index, absent elements, negative values, and maximum safe inputs.',
    example:
      'For Linear Search: test empty array, single-element match, single-element miss, target at index 0, target at index n-1, duplicates, and target not present.',
  },
];

export const ASYMPTOTIC_NOTATIONS = [
  {
    symbol: 'O (Big-O)',
    meaning: 'Upper Bound (Worst Case)',
    definition: 'f(n) ≤ c · g(n) for all n ≥ n₀',
    usage: 'Guarantees runtime will never grow faster than g(n).',
  },
  {
    symbol: 'Ω (Omega)',
    meaning: 'Lower Bound (Best Case)',
    definition: 'f(n) ≥ c · g(n) for all n ≥ n₀',
    usage: 'Establishes the minimum effort required even on ideal inputs.',
  },
  {
    symbol: 'Θ (Theta)',
    meaning: 'Tight Bound (Exact Rate)',
    definition: 'c₁ · g(n) ≤ f(n) ≤ c₂ · g(n) for all n ≥ n₀',
    usage: 'Describes exact asymptotic growth when upper and lower bounds match.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    problem: 'Sum of n numbers',
    experiment: 'Exp 01 & 02',
    iterTime: 'O(n)',
    iterSpace: 'O(1)',
    recTime: 'O(n)',
    recSpace: 'O(n) stack',
    recurrence: 'T(n) = T(n-1) + O(1)',
    verdict: 'Iterative avoids stack frames; closed-form n(n+1)/2 is O(1).',
  },
  {
    problem: 'Factorial of n',
    experiment: 'Exp 01 & 02',
    iterTime: 'O(n)',
    iterSpace: 'O(1)',
    recTime: 'O(n)',
    recSpace: 'O(n) stack',
    recurrence: 'T(n) = T(n-1) + O(1)',
    verdict: 'Iterative is safer for large n and has zero call overhead.',
  },
  {
    problem: 'nth Fibonacci number',
    experiment: 'Exp 01 & 02',
    iterTime: 'O(n)',
    iterSpace: 'O(1)',
    recTime: 'O(2ⁿ)',
    recSpace: 'O(n) stack',
    recurrence: 'T(n) = T(n-1) + T(n-2) + O(1)',
    verdict: 'Huge gap: naive recursion recomputes subproblems exponentially.',
  },
  {
    problem: 'Linear search',
    experiment: 'Exp 01 & 02',
    iterTime: 'O(n) worst, O(1) best',
    iterSpace: 'O(1)',
    recTime: 'O(n) worst, O(1) best',
    recSpace: 'O(n) stack',
    recurrence: 'T(n) = T(n-1) + O(1)',
    verdict: 'Iterative prevents stack overflow on very large arrays.',
  },
  {
    problem: 'Binary search (sorted)',
    experiment: 'Exp 01 & 02',
    iterTime: 'O(log n) worst, O(1) best',
    iterSpace: 'O(1)',
    recTime: 'O(log n) worst, O(1) best',
    recSpace: 'O(log n) stack',
    recurrence: 'T(n) = T(n/2) + O(1)',
    verdict: 'Both are fast; recursion depth is tiny (~30 for n = 10⁹).',
  },
  {
    problem: 'Decimal to Hexadecimal',
    experiment: 'Exp 02 Q2',
    iterTime: 'O(log₁₆ n)',
    iterSpace: 'O(log₁₆ n) buffer',
    recTime: 'O(log₁₆ n)',
    recSpace: 'O(log₁₆ n) stack',
    recurrence: 'T(n) = T(n/16) + O(1)',
    verdict: 'Recursion naturally prints digits MSB → LSB during unwind.',
  },
  {
    problem: 'Tower of Hanoi',
    experiment: 'Exp 02 Q3',
    iterTime: 'O(2ⁿ) (explicit stack)',
    iterSpace: 'O(n)',
    recTime: 'O(2ⁿ)',
    recSpace: 'O(n) stack',
    recurrence: 'T(n) = 2T(n-1) + 1',
    verdict: 'Exact minimum moves is 2ⁿ - 1; recursion is cleanest to express.',
  },
];
