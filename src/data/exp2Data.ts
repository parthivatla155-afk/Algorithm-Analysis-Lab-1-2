import { ProblemSolution } from '../types';

export const EXP2_Q1_PROBLEMS: ProblemSolution[] = [
  {
    id: 'rec-sum',
    number: '1.1',
    title: 'Sum of n Numbers',
    subtitle: 'Recursively reduce sum(n) to n + sum(n − 1) until reaching 0.',
    co: 'CO1',
    ll: 'L3',
    constraints: ['n ≥ 0 integer.', 'Deep recursion for huge n (e.g., n > 100,000) can trigger stack overflow.'],
    baseCase: 'sum(0) = 0',
    recurrence: 'sum(n) = n + sum(n − 1)   |   T(n) = T(n − 1) + O(1)',
    idea:
      'The sum of the first n natural numbers is n plus the sum of the first (n − 1) natural numbers. Each call pushes one frame onto the call stack until hitting n = 0, then unwinds while adding each n back up.',
    algorithmSteps: [
      'Base case: if n <= 0, return 0.',
      'Recursive step: return n + sum(n − 1).',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(n)', reason: 'Always makes n + 1 recursive calls.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(n)', reason: 'Constant work per call across n levels.' },
      { caseLabel: 'Worst Case (O)', value: 'O(n)', reason: 'Linear recursion chain.' },
    ],
    spaceComplexity: {
      value: 'O(n)',
      reason: 'Call stack grows to depth n + 1 before unwinding.',
    },
    code: {
      c: `#include <stdio.h>

long long sumRecursive(int n) {
    if (n <= 0) return 0;
    return n + sumRecursive(n - 1);
}

int main(void) {
    int n;
    printf("Enter a non-negative integer n: ");
    if (scanf("%d", &n) != 1 || n < 0) {
        printf("Invalid input.\\n");
        return 1;
    }
    printf("Sum of first %d natural numbers = %lld\\n", n, sumRecursive(n));
    return 0;
}`,
      java: `import java.util.Scanner;

public class SumOfNRecursive {
    static long sumRecursive(int n) {
        if (n <= 0) return 0;
        return n + sumRecursive(n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer n: ");
        int n = sc.nextInt();
        if (n < 0) {
            System.out.println("Invalid input.");
            return;
        }
        System.out.println("Sum of first " + n + " natural numbers = " + sumRecursive(n));
    }
}`,
      python: `def sum_recursive(n: int) -> int:
    if n <= 0:
        return 0
    return n + sum_recursive(n - 1)


if __name__ == "__main__":
    n = int(input("Enter a non-negative integer n: "))
    if n < 0:
        print("Invalid input.")
    else:
        print(f"Sum of first {n} natural numbers = {sum_recursive(n)}")`,
    },
    testCases: [
      { id: 'T1', input: 'n = 0', expected: '0', note: 'Hits base case immediately' },
      { id: 'T2', input: 'n = 1', expected: '1', note: '1 + sum(0) = 1' },
      { id: 'T3', input: 'n = 5', expected: '15', note: '5+4+3+2+1+0 = 15' },
      { id: 'T4', input: 'n = 10', expected: '55', note: 'Matches iterative result' },
    ],
    sampleOutput: `Enter a non-negative integer n: 5\nSum of first 5 natural numbers = 15`,
  },
  {
    id: 'rec-fact',
    number: '1.2',
    title: 'Factorial of a Number',
    subtitle: 'Compute n! = n × (n − 1)! directly from its recursive mathematical definition.',
    co: 'CO1',
    ll: 'L3',
    constraints: ['n ≥ 0 integer.', 'C/Java 64-bit signed integer safely supports 0 ≤ n ≤ 20.'],
    baseCase: 'fact(0) = fact(1) = 1',
    recurrence: 'fact(n) = n × fact(n − 1)   |   T(n) = T(n − 1) + O(1)',
    idea:
      'Factorial is naturally self-similar: n! equals n multiplied by (n − 1)!. The recursion halts at n ≤ 1, returning 1, and each suspended frame multiplies its own n on the way back up.',
    algorithmSteps: [
      'Base case: if n <= 1, return 1.',
      'Recursive step: return n × fact(n − 1).',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'For n = 0 or n = 1, returns immediately.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(n)', reason: 'n − 1 multiplications along a single chain.' },
      { caseLabel: 'Worst Case (O)', value: 'O(n)', reason: 'Linear recursion depth.' },
    ],
    spaceComplexity: {
      value: 'O(n)',
      reason: 'Stores up to n activation frames on the call stack.',
    },
    code: {
      c: `#include <stdio.h>

long long factorialRecursive(int n) {
    if (n <= 1) return 1;
    return n * factorialRecursive(n - 1);
}

int main(void) {
    int n;
    printf("Enter a non-negative integer (0..20): ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {
        printf("Invalid input.\\n");
        return 1;
    }
    printf("%d! = %lld\\n", n, factorialRecursive(n));
    return 0;
}`,
      java: `import java.util.Scanner;

public class FactorialRecursive {
    static long factorialRecursive(int n) {
        if (n <= 1) return 1;
        return n * factorialRecursive(n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer (0..20): ");
        int n = sc.nextInt();
        if (n < 0 || n > 20) {
            System.out.println("Invalid input.");
            return;
        }
        System.out.println(n + "! = " + factorialRecursive(n));
    }
}`,
      python: `def factorial_recursive(n: int) -> int:
    if n <= 1:
        return 1
    return n * factorial_recursive(n - 1)


if __name__ == "__main__":
    n = int(input("Enter a non-negative integer n: "))
    if n < 0:
        print("Invalid input.")
    else:
        print(f"{n}! = {factorial_recursive(n)}")`,
    },
    testCases: [
      { id: 'T1', input: 'n = 0', expected: '1', note: 'Base case 0! = 1' },
      { id: 'T2', input: 'n = 1', expected: '1', note: 'Base case 1! = 1' },
      { id: 'T3', input: 'n = 5', expected: '120', note: '5 × 4 × 3 × 2 × 1' },
      { id: 'T4', input: 'n = 8', expected: '40320', note: 'Matches iterative implementation' },
    ],
    sampleOutput: `Enter a non-negative integer (0..20): 5\n5! = 120`,
  },
  {
    id: 'rec-fib',
    number: '1.3',
    title: 'Generating nth Fibonacci Number',
    subtitle: 'Naive two-branch recursion illustrating overlapping subproblems.',
    co: 'CO1',
    ll: 'L3',
    constraints: [
      '0-indexed convention: F(0) = 0, F(1) = 1.',
      'Naive recursion slows drastically past n ≈ 35 due to exponential redundant calls.',
    ],
    baseCase: 'F(0) = 0, F(1) = 1',
    recurrence: 'F(n) = F(n − 1) + F(n − 2)   |   T(n) = T(n − 1) + T(n − 2) + O(1)',
    idea:
      'Every term after F(1) splits into two smaller recursive calls: F(n − 1) and F(n − 2). While remarkably clear mathematically, subproblems like F(2) and F(3) are recomputed exponentially many times—motivating Dynamic Programming (memoization) later in the course.',
    algorithmSteps: [
      'Base case: if n == 0 return 0; if n == 1 return 1.',
      'Recursive step: return fib(n − 1) + fib(n − 2).',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'Only when n = 0 or n = 1.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(φⁿ)', reason: 'Grows with golden ratio φ ≈ 1.618 raised to n.' },
      { caseLabel: 'Worst Case (O)', value: 'O(2ⁿ)', reason: 'Standard upper bound for a binary recursion tree of height n.' },
    ],
    spaceComplexity: {
      value: 'O(n)',
      reason: 'Maximum active call-stack height is n (depth-first evaluation).',
    },
    code: {
      c: `#include <stdio.h>

long long fibRecursive(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;
    return fibRecursive(n - 1) + fibRecursive(n - 2);
}

int main(void) {
    int n;
    printf("Enter index n (0..40): ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 40) {
        printf("Invalid input.\\n");
        return 1;
    }
    printf("F(%d) = %lld\\n", n, fibRecursive(n));
    return 0;
}`,
      java: `import java.util.Scanner;

public class FibonacciRecursive {
    static long fibRecursive(int n) {
        if (n == 0) return 0;
        if (n == 1) return 1;
        return fibRecursive(n - 1) + fibRecursive(n - 2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter index n (0..40): ");
        int n = sc.nextInt();
        if (n < 0 || n > 40) {
            System.out.println("Invalid input.");
            return;
        }
        System.out.println("F(" + n + ") = " + fibRecursive(n));
    }
}`,
      python: `def fib_recursive(n: int) -> int:
    if n == 0:
        return 0
    if n == 1:
        return 1
    return fib_recursive(n - 1) + fib_recursive(n - 2)


if __name__ == "__main__":
    n = int(input("Enter index n (0..35): "))
    if n < 0:
        print("Invalid input.")
    else:
        print(f"F({n}) = {fib_recursive(n)}")`,
    },
    testCases: [
      { id: 'T1', input: 'n = 0', expected: '0', note: 'Base case' },
      { id: 'T2', input: 'n = 1', expected: '1', note: 'Base case' },
      { id: 'T3', input: 'n = 5', expected: '5', note: '15 total recursive calls made' },
      { id: 'T4', input: 'n = 7', expected: '13', note: '41 total recursive calls made' },
    ],
    sampleOutput: `Enter index n (0..40): 7\nF(7) = 13`,
    notes: ['Adding a memoization array drops time complexity from O(2ⁿ) down to O(n).'],
  },
  {
    id: 'rec-linear',
    number: '1.4',
    title: 'Linear Search',
    subtitle: 'Check element at index i, then recursively search the remainder starting at i + 1.',
    co: 'CO1',
    ll: 'L3',
    constraints: ['Works on unsorted or sorted arrays.', 'Returns first matching 0-based index or -1 if absent.'],
    baseCase: 'i == n → return -1  |  arr[i] == key → return i',
    recurrence: 'T(n) = T(n − 1) + O(1)',
    idea:
      'Pass the current index i into each call. If i reaches n, the array is exhausted so return -1. If arr[i] matches key, return i immediately. Otherwise delegate to linearSearch(arr, n, key, i + 1).',
    algorithmSteps: [
      'Base case 1: if index == n, return -1.',
      'Base case 2: if arr[index] == key, return index.',
      'Recursive step: return linearSearch(arr, n, key, index + 1).',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'Target is at index 0.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(n)', reason: 'Inspects roughly half the array on average.' },
      { caseLabel: 'Worst Case (O)', value: 'O(n)', reason: 'Target at end or missing.' },
    ],
    spaceComplexity: {
      value: 'O(n)',
      reason: 'Call stack stores up to n recursive frames.',
    },
    code: {
      c: `#include <stdio.h>

int linearSearchRecursive(const int arr[], int n, int key, int index) {
    if (index >= n) return -1;
    if (arr[index] == key) return index;
    return linearSearchRecursive(arr, n, key, index + 1);
}

int main(void) {
    int arr[] = {14, 7, 23, 9, 42, 7, 18};
    int n = sizeof(arr) / sizeof(arr[0]);
    int key;

    printf("Enter element to search: ");
    scanf("%d", &key);

    int idx = linearSearchRecursive(arr, n, key, 0);
    if (idx != -1) {
        printf("Element %d found at index %d.\\n", key, idx);
    } else {
        printf("Element %d not found.\\n", key);
    }
    return 0;
}`,
      java: `import java.util.Scanner;

public class LinearSearchRecursive {
    static int linearSearchRecursive(int[] arr, int key, int index) {
        if (index >= arr.length) return -1;
        if (arr[index] == key) return index;
        return linearSearchRecursive(arr, key, index + 1);
    }

    public static void main(String[] args) {
        int[] arr = {14, 7, 23, 9, 42, 7, 18};
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter element to search: ");
        int key = sc.nextInt();

        int idx = linearSearchRecursive(arr, key, 0);
        if (idx != -1) {
            System.out.println("Element " + key + " found at index " + idx + ".");
        } else {
            System.out.println("Element " + key + " not found.");
        }
    }
}`,
      python: `def linear_search_recursive(arr: list[int], key: int, index: int = 0) -> int:
    if index >= len(arr):
        return -1
    if arr[index] == key:
        return index
    return linear_search_recursive(arr, key, index + 1)


if __name__ == "__main__":
    arr = [14, 7, 23, 9, 42, 7, 18]
    key = int(input("Enter element to search: "))
    idx = linear_search_recursive(arr, key)
    if idx != -1:
        print(f"Element {key} found at index {idx}.")
    else:
        print(f"Element {key} not found.")`,
    },
    testCases: [
      { id: 'T1', input: 'arr = [14,7,23,9,42], key = 14', expected: '0', note: 'Immediate base-case hit' },
      { id: 'T2', input: 'arr = [14,7,23,9,42], key = 9', expected: '3', note: '4 recursive calls' },
      { id: 'T3', input: 'arr = [14,7,23,9,42], key = 50', expected: '-1', note: 'Exhausts array' },
      { id: 'T4', input: 'arr = [], key = 5', expected: '-1', note: 'index >= n immediately' },
    ],
    sampleOutput: `Enter element to search: 9\nElement 9 found at index 3.`,
  },
  {
    id: 'rec-binary',
    number: '1.5',
    title: 'Binary Search',
    subtitle: 'Divide-and-conquer recursion discarding half the sorted interval per call.',
    co: 'CO1',
    ll: 'L3',
    constraints: [
      'Input array must be sorted in ascending order.',
      'Uses mid = low + (high - low) / 2 to avoid integer overflow.',
    ],
    baseCase: 'low > high → return -1  |  arr[mid] == key → return mid',
    recurrence: 'T(n) = T(n / 2) + O(1)  ⇒  O(log n)',
    idea:
      'Compare key against the middle element arr[mid] of the current range [low, high]. Recurse exclusively on the left sub-array [low, mid − 1] when key is smaller, or the right sub-array [mid + 1, high] when key is larger.',
    algorithmSteps: [
      'Base case 1: if low > high, return -1.',
      'Compute mid = low + (high − low) / 2.',
      'Base case 2: if arr[mid] == key, return mid.',
      'If key < arr[mid], return binarySearch(arr, low, mid − 1, key).',
      'Else return binarySearch(arr, mid + 1, high, key).',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'Target is at the initial midpoint.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(log n)', reason: 'Each call halves remaining elements.' },
      { caseLabel: 'Worst Case (O)', value: 'O(log n)', reason: 'Depth bounded by ⌊log₂ n⌋ + 1.' },
    ],
    spaceComplexity: {
      value: 'O(log n)',
      reason: 'One stack frame per halving step (logarithmic depth).',
    },
    code: {
      c: `#include <stdio.h>

int binarySearchRecursive(const int arr[], int low, int high, int key) {
    if (low > high) return -1;

    int mid = low + (high - low) / 2;
    if (arr[mid] == key) return mid;
    if (key < arr[mid]) {
        return binarySearchRecursive(arr, low, mid - 1, key);
    }
    return binarySearchRecursive(arr, mid + 1, high, key);
}

int main(void) {
    int arr[] = {3, 8, 12, 19, 25, 34, 47, 56, 68};
    int n = sizeof(arr) / sizeof(arr[0]);
    int key;

    printf("Enter element to search: ");
    scanf("%d", &key);

    int idx = binarySearchRecursive(arr, 0, n - 1, key);
    if (idx != -1) {
        printf("Element %d found at index %d.\\n", key, idx);
    } else {
        printf("Element %d not found.\\n", key);
    }
    return 0;
}`,
      java: `import java.util.Scanner;

public class BinarySearchRecursive {
    static int binarySearchRecursive(int[] arr, int low, int high, int key) {
        if (low > high) return -1;

        int mid = low + (high - low) / 2;
        if (arr[mid] == key) return mid;
        if (key < arr[mid]) {
            return binarySearchRecursive(arr, low, mid - 1, key);
        }
        return binarySearchRecursive(arr, mid + 1, high, key);
    }

    public static void main(String[] args) {
        int[] arr = {3, 8, 12, 19, 25, 34, 47, 56, 68};
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter element to search: ");
        int key = sc.nextInt();

        int idx = binarySearchRecursive(arr, 0, arr.length - 1, key);
        if (idx != -1) {
            System.out.println("Element " + key + " found at index " + idx + ".");
        } else {
            System.out.println("Element " + key + " not found.");
        }
    }
}`,
      python: `def binary_search_recursive(arr: list[int], low: int, high: int, key: int) -> int:
    if low > high:
        return -1

    mid = low + (high - low) // 2
    if arr[mid] == key:
        return mid
    if key < arr[mid]:
        return binary_search_recursive(arr, low, mid - 1, key)
    return binary_search_recursive(arr, mid + 1, high, key)


if __name__ == "__main__":
    arr = [3, 8, 12, 19, 25, 34, 47, 56, 68]
    key = int(input("Enter element to search: "))
    idx = binary_search_recursive(arr, 0, len(arr) - 1, key)
    if idx != -1:
        print(f"Element {key} found at index {idx}.")
    else:
        print(f"Element {key} not found.")`,
    },
    testCases: [
      { id: 'T1', input: 'arr = [3,8,12,19,25,34,47,56,68], key = 25', expected: '4', note: 'Found at root midpoint' },
      { id: 'T2', input: 'arr = [3,8,12,19,25,34,47,56,68], key = 3', expected: '0', note: 'Minimum element' },
      { id: 'T3', input: 'arr = [3,8,12,19,25,34,47,56,68], key = 68', expected: '8', note: 'Maximum element' },
      { id: 'T4', input: 'arr = [3,8,12,19,25,34,47,56,68], key = 30', expected: '-1', note: 'Absent key' },
    ],
    sampleOutput: `Enter element to search: 34\nElement 34 found at index 5.`,
  },
];

export const EXP2_Q2_DECTOHEX: ProblemSolution = {
  id: 'rec-dectohex',
  number: 'Q2',
  title: 'Decimal to Hexadecimal Conversion (Recursive)',
  subtitle: 'Convert a base-10 integer into base-16 (0–9, A–F) using post-order recursion.',
  co: 'CO1',
  ll: 'L3',
  constraints: [
    'Input is any signed integer (positive, zero, or negative).',
    'Special case n = 0 must print "0" directly (handled in wrapper before recursing).',
    'Negative numbers print a leading "-" followed by the hexadecimal representation of |n|.',
    'Hex digits map remainders 0–9 → "0"–"9" and 10–15 → "A"–"F".',
  ],
  baseCase: 'n == 0 → return (wrapper handles input 0 → "0")',
  recurrence: 'toHex(n) = toHex(⌊n / 16⌋) followed by HEX_DIGITS[n mod 16]',
  idea:
    'Repeated division by 16 extracts hexadecimal digits from least significant to most significant (reverse order). By making the recursive call on n / 16 BEFORE printing the remainder n % 16, the call stack naturally reverses the digits and prints them cleanly from most significant to least significant as frames unwind.',
  algorithmSteps: [
    'If n == 0, print "0" and return.',
    'If n < 0, print "-" and replace n with its positive magnitude.',
    'Call helper printHex(n):',
    '  If n == 0, return.',
    '  Call printHex(n / 16).',
    '  Print HEX_DIGITS[n % 16].',
  ],
  timeComplexities: [
    { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'Single-digit hex values (0..15) need at most 1 digit.' },
    { caseLabel: 'Average Case (Θ)', value: 'Θ(log₁₆ n)', reason: 'Number of base-16 digits is ⌊log₁₆ n⌋ + 1.' },
    { caseLabel: 'Worst Case (O)', value: 'O(log₁₆ n)', reason: 'At most 16 calls for any 64-bit integer.' },
  ],
  spaceComplexity: {
    value: 'O(log₁₆ n)',
    reason: 'Stack holds one frame per hexadecimal digit.',
  },
  code: {
    c: `#include <stdio.h>

void printHexHelper(unsigned long long n) {
    static const char HEX[] = "0123456789ABCDEF";
    if (n == 0) return;
    printHexHelper(n / 16);
    putchar(HEX[n % 16]);
}

void decimalToHex(long long n) {
    if (n == 0) {
        putchar('0');
        return;
    }
    if (n < 0) {
        putchar('-');
        /* Cast before negation to avoid UB on LLONG_MIN */
        printHexHelper((unsigned long long)(-(n + 1)) + 1ULL);
    } else {
        printHexHelper((unsigned long long)n);
    }
}

int main(void) {
    long long n;
    printf("Enter a decimal integer: ");
    if (scanf("%lld", &n) != 1) {
        printf("Invalid input.\\n");
        return 1;
    }
    printf("Hexadecimal: ");
    decimalToHex(n);
    putchar('\\n');
    return 0;
}`,
    java: `import java.util.Scanner;

public class DecimalToHexRecursive {
    private static final char[] HEX = "0123456789ABCDEF".toCharArray();

    static String toHexHelper(long n) {
        if (n == 0) return "";
        return toHexHelper(Long.divideUnsigned(n, 16))
                + HEX[(int) Long.remainderUnsigned(n, 16)];
    }

    static String decimalToHex(long n) {
        if (n == 0) return "0";
        if (n < 0) return "-" + toHexHelper(-n);
        return toHexHelper(n);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a decimal integer: ");
        long n = sc.nextLong();
        System.out.println("Hexadecimal: " + decimalToHex(n));
    }
}`,
    python: `HEX_DIGITS = "0123456789ABCDEF"


def _to_hex_helper(n: int) -> str:
    if n == 0:
        return ""
    return _to_hex_helper(n // 16) + HEX_DIGITS[n % 16]


def decimal_to_hex(n: int) -> str:
    if n == 0:
        return "0"
    if n < 0:
        return "-" + _to_hex_helper(-n)
    return _to_hex_helper(n)


if __name__ == "__main__":
    n = int(input("Enter a decimal integer: "))
    print(f"Hexadecimal: {decimal_to_hex(n)}")`,
  },
  testCases: [
    { id: 'T1', input: 'n = 0', expected: '0', note: 'Handled explicitly by wrapper' },
    { id: 'T2', input: 'n = 10', expected: 'A', note: 'First alphabetic hex digit' },
    { id: 'T3', input: 'n = 255', expected: 'FF', note: 'Full 8-bit unsigned max' },
    { id: 'T4', input: 'n = 2026', expected: '7EA', note: 'Multi-digit mixed numeric & letter' },
    { id: 'T5', input: 'n = 4095', expected: 'FFF', note: '16³ − 1 boundary' },
    { id: 'T6', input: 'n = -42', expected: '-2A', note: 'Negative integer sign preservation' },
  ],
  sampleOutput: `Enter a decimal integer: 2026\nHexadecimal: 7EA`,
};

export const EXP2_Q3_HANOI: ProblemSolution = {
  id: 'rec-hanoi',
  number: 'Q3',
  title: 'Tower of Hanoi (Recursive)',
  subtitle: 'Transfer N ordered disks from Rod A to Rod C via Rod B using minimum moves.',
  co: 'CO1',
  ll: 'L3',
  constraints: [
    'Given 3 rods: Source (A), Auxiliary (B), Destination (C) and N ≥ 0 disks stacked in decreasing size order on A.',
    'Move only one disk at a time (always the top disk of a rod).',
    'Never place a larger disk on top of a smaller disk.',
    'Total required moves grows exponentially: 2ⁿ − 1 (e.g., N = 3 → 7 moves, N = 4 → 15 moves, N = 64 → 1.84 × 10¹⁹ moves).',
  ],
  baseCase: 'n == 0 → return  |  n == 1 → move disk 1 from source to destination',
  recurrence: 'T(n) = 2T(n − 1) + 1  ⇒  2ⁿ − 1 moves',
  idea:
    'To move the largest disk n from Source (A) to Destination (C), all (n − 1) smaller disks sitting on top of it must first be moved out of the way to Auxiliary (B). Then move disk n directly from A to C. Finally, move the (n − 1) disks from Auxiliary (B) onto Destination (C) using A as the spare rod.',
  algorithmSteps: [
    'Base case: if n == 0, return. If n == 1, print "Move disk 1 from source to destination" and return.',
    'Step 1: Recursively move n − 1 disks from source → auxiliary (using destination as helper).',
    'Step 2: Print "Move disk n from source to destination".',
    'Step 3: Recursively move n − 1 disks from auxiliary → destination (using source as helper).',
  ],
  timeComplexities: [
    { caseLabel: 'Best Case (Ω)', value: 'Ω(2ⁿ)', reason: 'Mathematical lower bound: cannot complete in fewer than 2ⁿ − 1 moves.' },
    { caseLabel: 'Average Case (Θ)', value: 'Θ(2ⁿ)', reason: 'Deterministic move sequence depends strictly on N.' },
    { caseLabel: 'Worst Case (O)', value: 'O(2ⁿ)', reason: 'Every additional disk doubles the total moves plus one.' },
  ],
  spaceComplexity: {
    value: 'O(n)',
    reason: 'Maximum recursion call-stack depth equals N.',
  },
  code: {
    c: `#include <stdio.h>

void towerOfHanoi(int n, char source, char auxiliary, char destination) {
    if (n <= 0) return;
    if (n == 1) {
        printf("Move disk 1 from Rod %c to Rod %c\\n", source, destination);
        return;
    }
    towerOfHanoi(n - 1, source, destination, auxiliary);
    printf("Move disk %d from Rod %c to Rod %c\\n", n, source, destination);
    towerOfHanoi(n - 1, auxiliary, source, destination);
}

int main(void) {
    int n;
    printf("Enter number of disks N: ");
    if (scanf("%d", &n) != 1 || n < 0) {
        printf("Invalid input.\\n");
        return 1;
    }
    printf("Sequence of moves for %d disk(s):\\n", n);
    towerOfHanoi(n, 'A', 'B', 'C');
    printf("Total moves = %lld\\n", (1LL << n) - 1);
    return 0;
}`,
    java: `import java.util.Scanner;

public class TowerOfHanoi {
    static void towerOfHanoi(int n, char source, char auxiliary, char destination) {
        if (n <= 0) return;
        if (n == 1) {
            System.out.println("Move disk 1 from Rod " + source + " to Rod " + destination);
            return;
        }
        towerOfHanoi(n - 1, source, destination, auxiliary);
        System.out.println("Move disk " + n + " from Rod " + source + " to Rod " + destination);
        towerOfHanoi(n - 1, auxiliary, source, destination);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of disks N: ");
        int n = sc.nextInt();
        if (n < 0) {
            System.out.println("Invalid input.");
            return;
        }
        System.out.println("Sequence of moves for " + n + " disk(s):");
        towerOfHanoi(n, 'A', 'B', 'C');
        System.out.println("Total moves = " + ((1L << n) - 1));
    }
}`,
    python: `def tower_of_hanoi(n: int, source: str, auxiliary: str, destination: str) -> None:
    if n <= 0:
        return
    if n == 1:
        print(f"Move disk 1 from Rod {source} to Rod {destination}")
        return
    tower_of_hanoi(n - 1, source, destination, auxiliary)
    print(f"Move disk {n} from Rod {source} to Rod {destination}")
    tower_of_hanoi(n - 1, auxiliary, source, destination)


if __name__ == "__main__":
    n = int(input("Enter number of disks N: "))
    if n < 0:
        print("Invalid input.")
    else:
        print(f"Sequence of moves for {n} disk(s):")
        tower_of_hanoi(n, "A", "B", "C")
        print(f"Total moves = {(1 << n) - 1}")`,
  },
  testCases: [
    { id: 'T1', input: 'N = 1', expected: '1 move (A → C)', note: 'Base case single move' },
    { id: 'T2', input: 'N = 2', expected: '3 moves (A→B, A→C, B→C)', note: '2² − 1 = 3' },
    { id: 'T3', input: 'N = 3', expected: '7 moves', note: '2³ − 1 = 7' },
    { id: 'T4', input: 'N = 4', expected: '15 moves', note: '2⁴ − 1 = 15' },
  ],
  sampleOutput: `Enter number of disks N: 3
Sequence of moves for 3 disk(s):
Move disk 1 from Rod A to Rod C
Move disk 2 from Rod A to Rod B
Move disk 1 from Rod C to Rod B
Move disk 3 from Rod A to Rod C
Move disk 1 from Rod B to Rod A
Move disk 2 from Rod B to Rod C
Move disk 1 from Rod A to Rod C
Total moves = 7`,
};
