import { ProblemSolution } from '../types';

export const EXP1_PROBLEMS: ProblemSolution[] = [
  {
    id: 'iter-sum',
    number: '2.1',
    title: 'Sum of n Numbers',
    subtitle: 'Compute the sum of the first n natural numbers iteratively.',
    co: 'CO1',
    ll: 'L3',
    constraints: [
      'Input n is a non-negative integer (n ≥ 0).',
      'Sum of first 0 natural numbers is defined as 0.',
      'For large n (e.g., n > 65,535 on 32-bit int), use 64-bit integer types (long long in C, long in Java) to prevent overflow.',
      'Negative input should be rejected or treated as invalid.',
    ],
    idea:
      'Initialize an accumulator variable sum = 0. Iterate a counter i from 1 to n, adding i to sum on each pass. (Optimal alternative: Gauss’s closed-form formula n × (n + 1) / 2 computes the same result in O(1) time; here we implement the iterative loop as required by the experiment.)',
    algorithmSteps: [
      'Read integer n.',
      'If n < 0, report invalid input and stop.',
      'Initialize sum = 0.',
      'Repeat for i = 1 to n: set sum = sum + i.',
      'Return / print sum.',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(n)', reason: 'The loop always executes n times for any n ≥ 0.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(n)', reason: 'Exact count of additions is always n.' },
      { caseLabel: 'Worst Case (O)', value: 'O(n)', reason: 'Single loop grows linearly with n.' },
    ],
    spaceComplexity: {
      value: 'O(1)',
      reason: 'Only two scalar variables (sum and i) are allocated regardless of n.',
    },
    code: {
      c: `#include <stdio.h>

long long sumOfN(int n) {
    long long sum = 0;
    for (int i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}

int main(void) {
    int n;
    printf("Enter a non-negative integer n: ");
    if (scanf("%d", &n) != 1 || n < 0) {
        printf("Invalid input. Please enter n >= 0.\\n");
        return 1;
    }
    printf("Sum of first %d natural numbers = %lld\\n", n, sumOfN(n));
    return 0;
}`,
      java: `import java.util.Scanner;

public class SumOfNIterative {
    static long sumOfN(int n) {
        long sum = 0;
        for (int i = 1; i <= n; i++) {
            sum += i;
        }
        return sum;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer n: ");
        int n = sc.nextInt();
        if (n < 0) {
            System.out.println("Invalid input. Please enter n >= 0.");
            return;
        }
        System.out.println("Sum of first " + n + " natural numbers = " + sumOfN(n));
    }
}`,
      python: `def sum_of_n(n: int) -> int:
    total = 0
    for i in range(1, n + 1):
        total += i
    return total


if __name__ == "__main__":
    n = int(input("Enter a non-negative integer n: "))
    if n < 0:
        print("Invalid input. Please enter n >= 0.")
    else:
        print(f"Sum of first {n} natural numbers = {sum_of_n(n)}")`,
    },
    testCases: [
      { id: 'T1', input: 'n = 0', expected: '0', note: 'Boundary: zero iterations' },
      { id: 'T2', input: 'n = 1', expected: '1', note: 'Smallest positive natural number' },
      { id: 'T3', input: 'n = 5', expected: '15', note: 'Standard case (1+2+3+4+5)' },
      { id: 'T4', input: 'n = 100', expected: '5050', note: 'Classic Gauss verification' },
      { id: 'T5', input: 'n = -3', expected: 'Invalid input', note: 'Negative input guard' },
    ],
    sampleOutput: `Enter a non-negative integer n: 10\nSum of first 10 natural numbers = 55`,
    notes: ['Loop invariant: Before iteration i, sum equals 1 + 2 + … + (i − 1).'],
  },
  {
    id: 'iter-fact',
    number: '2.2',
    title: 'Factorial of a Number',
    subtitle: 'Compute n! = 1 × 2 × … × n iteratively with overflow awareness.',
    co: 'CO1',
    ll: 'L3',
    constraints: [
      'Input n is a non-negative integer (n ≥ 0); factorial is undefined for negative integers.',
      'By mathematical convention, 0! = 1 and 1! = 1.',
      'Signed 32-bit int overflows after 12! (479,001,600); signed 64-bit long/long long holds up to 20! (2,432,902,008,176,640,000).',
      'Python integers have arbitrary precision, so larger n values remain exact.',
    ],
    idea:
      'Initialize fact = 1. Multiply fact by every integer i from 2 through n in a loop. Starting at 2 skips the redundant multiplication by 1 while automatically returning 1 when n = 0 or n = 1.',
    algorithmSteps: [
      'Read integer n.',
      'If n < 0, print error message and stop.',
      'Initialize fact = 1.',
      'For i = 2 to n: set fact = fact × i.',
      'Return / print fact.',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'When n = 0 or n = 1, the loop executes zero times.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(n)', reason: 'Performs n − 1 multiplications for n ≥ 2.' },
      { caseLabel: 'Worst Case (O)', value: 'O(n)', reason: 'Linear growth with input value n (assuming fixed-width multiplication).' },
    ],
    spaceComplexity: {
      value: 'O(1)',
      reason: 'Uses only a constant number of scalar variables (fact, i).',
    },
    code: {
      c: `#include <stdio.h>

long long factorial(int n) {
    long long fact = 1;
    for (int i = 2; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

int main(void) {
    int n;
    printf("Enter a non-negative integer (0..20): ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {
        printf("Invalid input. Enter an integer between 0 and 20.\\n");
        return 1;
    }
    printf("%d! = %lld\\n", n, factorial(n));
    return 0;
}`,
      java: `import java.util.Scanner;

public class FactorialIterative {
    static long factorial(int n) {
        long fact = 1;
        for (int i = 2; i <= n; i++) {
            fact *= i;
        }
        return fact;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer (0..20): ");
        int n = sc.nextInt();
        if (n < 0 || n > 20) {
            System.out.println("Invalid input. Enter an integer between 0 and 20.");
            return;
        }
        System.out.println(n + "! = " + factorial(n));
    }
}`,
      python: `def factorial(n: int) -> int:
    fact = 1
    for i in range(2, n + 1):
        fact *= i
    return fact


if __name__ == "__main__":
    n = int(input("Enter a non-negative integer n: "))
    if n < 0:
        print("Invalid input. Factorial is undefined for negative numbers.")
    else:
        print(f"{n}! = {factorial(n)}")`,
    },
    testCases: [
      { id: 'T1', input: 'n = 0', expected: '1', note: 'Base mathematical identity: 0! = 1' },
      { id: 'T2', input: 'n = 1', expected: '1', note: 'Loop skipped cleanly' },
      { id: 'T3', input: 'n = 5', expected: '120', note: 'Standard case (1×2×3×4×5)' },
      { id: 'T4', input: 'n = 12', expected: '479001600', note: 'Largest factorial fitting 32-bit signed int' },
      { id: 'T5', input: 'n = 20', expected: '2432902008176640000', note: 'Largest factorial fitting 64-bit signed long' },
    ],
    sampleOutput: `Enter a non-negative integer (0..20): 6\n6! = 720`,
    notes: ['For values beyond 20! in C or Java, use BigInteger (Java) or arbitrary-precision arrays (C).'],
  },
  {
    id: 'iter-fib',
    number: '2.3',
    title: 'Generating nth Fibonacci Number',
    subtitle: 'Generate F(n) using two rolling variables in O(n) time and O(1) space.',
    co: 'CO1',
    ll: 'L3',
    constraints: [
      'Uses standard 0-indexed definition: F(0) = 0, F(1) = 1, and F(n) = F(n − 1) + F(n − 2) for n ≥ 2.',
      'Input n must be a non-negative integer (n ≥ 0).',
      'Signed 64-bit integer holds Fibonacci values cleanly up to F(92) = 7,540,113,804,746,346,429.',
      'Storing the entire array is unnecessary when only the nth term is requested.',
    ],
    idea:
      'Because each Fibonacci number depends only on the previous two terms, maintain two rolling variables: prev = F(i − 2) and curr = F(i − 1). In each step, compute next = prev + curr, shift prev = curr, and curr = next. This replaces exponential recursion with a single linear pass.',
    algorithmSteps: [
      'If n == 0 return 0; if n == 1 return 1.',
      'Initialize prev = 0, curr = 1.',
      'For i = 2 to n: set next = prev + curr, prev = curr, curr = next.',
      'Return curr.',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'For n = 0 or n = 1, returns immediately.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(n)', reason: 'Single loop executes n − 1 times.' },
      { caseLabel: 'Worst Case (O)', value: 'O(n)', reason: 'Strictly linear in n—dramatically faster than O(2ⁿ) recursion.' },
    ],
    spaceComplexity: {
      value: 'O(1)',
      reason: 'Only prev, curr, next, and loop counter i are stored.',
    },
    code: {
      c: `#include <stdio.h>

long long fibonacci(int n) {
    if (n == 0) return 0;
    if (n == 1) return 1;

    long long prev = 0, curr = 1;
    for (int i = 2; i <= n; i++) {
        long long next = prev + curr;
        prev = curr;
        curr = next;
    }
    return curr;
}

int main(void) {
    int n;
    printf("Enter index n (0..92): ");
    if (scanf("%d", &n) != 1 || n < 0 || n > 92) {
        printf("Invalid input. Enter n between 0 and 92.\\n");
        return 1;
    }
    printf("F(%d) = %lld\\n", n, fibonacci(n));
    return 0;
}`,
      java: `import java.util.Scanner;

public class FibonacciIterative {
    static long fibonacci(int n) {
        if (n == 0) return 0;
        if (n == 1) return 1;

        long prev = 0, curr = 1;
        for (int i = 2; i <= n; i++) {
            long next = prev + curr;
            prev = curr;
            curr = next;
        }
        return curr;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter index n (0..92): ");
        int n = sc.nextInt();
        if (n < 0 || n > 92) {
            System.out.println("Invalid input. Enter n between 0 and 92.");
            return;
        }
        System.out.println("F(" + n + ") = " + fibonacci(n));
    }
}`,
      python: `def fibonacci(n: int) -> int:
    if n == 0:
        return 0
    if n == 1:
        return 1

    prev, curr = 0, 1
    for _ in range(2, n + 1):
        prev, curr = curr, prev + curr
    return curr


if __name__ == "__main__":
    n = int(input("Enter index n (>= 0): "))
    if n < 0:
        print("Invalid input. Enter n >= 0.")
    else:
        print(f"F({n}) = {fibonacci(n)}")`,
    },
    testCases: [
      { id: 'T1', input: 'n = 0', expected: '0', note: 'First base case F(0)' },
      { id: 'T2', input: 'n = 1', expected: '1', note: 'Second base case F(1)' },
      { id: 'T3', input: 'n = 2', expected: '1', note: 'First loop iteration (0 + 1)' },
      { id: 'T4', input: 'n = 7', expected: '13', note: 'Sequence: 0,1,1,2,3,5,8,13' },
      { id: 'T5', input: 'n = 10', expected: '55', note: 'Common exam checkpoint' },
    ],
    sampleOutput: `Enter index n (0..92): 7\nF(7) = 13`,
    notes: ['Both Experiment 01 and Experiment 02 use 0-based indexing so F(n) outputs match identically.'],
  },
  {
    id: 'iter-linear',
    number: '2.4',
    title: 'Linear Search',
    subtitle: 'Sequentially scan an array to find the first occurrence of a target key.',
    co: 'CO1',
    ll: 'L3',
    constraints: [
      'Works on any array—sorted or unsorted—containing n ≥ 0 elements.',
      'Returns the 0-based index of the first matching element, or -1 if the key is absent.',
      'Empty array (n = 0) must safely return -1 without out-of-bounds access.',
      'Duplicate values are allowed; the lowest matching index is returned.',
    ],
    idea:
      'Because no ordering assumption is guaranteed, every element may potentially hold the target. Traverse the array from index 0 to n − 1, compare arr[i] with key, and return i immediately on the first match. If the loop finishes with no match, return -1.',
    algorithmSteps: [
      'Start at index i = 0.',
      'While i < n: if arr[i] == key, return i.',
      'Increment i by 1.',
      'Return -1 (element not found).',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'Target is located at index 0 (single comparison).' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(n)', reason: 'Assuming uniform position, scans ≈ (n + 1) / 2 elements.' },
      { caseLabel: 'Worst Case (O)', value: 'O(n)', reason: 'Target is at index n − 1 or not present in the array.' },
    ],
    spaceComplexity: {
      value: 'O(1)',
      reason: 'Searches in place using only the loop index i.',
    },
    code: {
      c: `#include <stdio.h>

int linearSearch(const int arr[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    int arr[] = {14, 7, 23, 9, 42, 7, 18};
    int n = sizeof(arr) / sizeof(arr[0]);
    int key;

    printf("Enter element to search: ");
    scanf("%d", &key);

    int idx = linearSearch(arr, n, key);
    if (idx != -1) {
        printf("Element %d found at index %d.\\n", key, idx);
    } else {
        printf("Element %d not found in the array.\\n", key);
    }
    return 0;
}`,
      java: `import java.util.Scanner;

public class LinearSearchIterative {
    static int linearSearch(int[] arr, int key) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == key) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {14, 7, 23, 9, 42, 7, 18};
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter element to search: ");
        int key = sc.nextInt();

        int idx = linearSearch(arr, key);
        if (idx != -1) {
            System.out.println("Element " + key + " found at index " + idx + ".");
        } else {
            System.out.println("Element " + key + " not found in the array.");
        }
    }
}`,
      python: `def linear_search(arr: list[int], key: int) -> int:
    for i, value in enumerate(arr):
        if value == key:
            return i
    return -1


if __name__ == "__main__":
    arr = [14, 7, 23, 9, 42, 7, 18]
    key = int(input("Enter element to search: "))
    idx = linear_search(arr, key)
    if idx != -1:
        print(f"Element {key} found at index {idx}.")
    else:
        print(f"Element {key} not found in the array.")`,
    },
    testCases: [
      { id: 'T1', input: 'arr = [14,7,23,9,42], key = 14', expected: '0', note: 'Best case: match at first index' },
      { id: 'T2', input: 'arr = [14,7,23,9,42], key = 42', expected: '4', note: 'Worst case present: match at last index' },
      { id: 'T3', input: 'arr = [14,7,23,9,42], key = 99', expected: '-1', note: 'Target absent after full scan' },
      { id: 'T4', input: 'arr = [14,7,23,7], key = 7', expected: '1', note: 'Duplicates: returns first match' },
      { id: 'T5', input: 'arr = [], key = 5', expected: '-1', note: 'Empty array boundary' },
    ],
    sampleOutput: `Enter element to search: 23\nElement 23 found at index 2.`,
  },
  {
    id: 'iter-binary',
    number: '2.5',
    title: 'Binary Search',
    subtitle: 'Halve the search interval on a sorted array to find a key in O(log n) time.',
    co: 'CO1',
    ll: 'L3',
    constraints: [
      'Precondition: the input array MUST be sorted in non-decreasing (ascending) order.',
      'Array size n ≥ 0; empty array must return -1.',
      'Compute mid = low + (high - low) / 2 rather than (low + high) / 2 to avoid integer overflow on huge arrays.',
      'Returns a 0-based index where arr[index] == key, or -1 if absent.',
    ],
    idea:
      'Maintain two pointers low = 0 and high = n − 1 bounding the active search space. Compare key with the middle element arr[mid]. If equal, return mid. If key < arr[mid], discard the right half (high = mid − 1); otherwise discard the left half (low = mid + 1). Each comparison cuts the remaining range in half.',
    algorithmSteps: [
      'Initialize low = 0, high = n − 1.',
      'While low ≤ high:',
      '  Compute mid = low + (high − low) / 2.',
      '  If arr[mid] == key, return mid.',
      '  Else if key < arr[mid], set high = mid − 1.',
      '  Else set low = mid + 1.',
      'Return -1 (element not found).',
    ],
    timeComplexities: [
      { caseLabel: 'Best Case (Ω)', value: 'Ω(1)', reason: 'Target is found at the very first midpoint.' },
      { caseLabel: 'Average Case (Θ)', value: 'Θ(log n)', reason: 'Search range halves on each unsuccessful comparison.' },
      { caseLabel: 'Worst Case (O)', value: 'O(log n)', reason: 'At most ⌊log₂ n⌋ + 1 comparisons before low > high.' },
    ],
    spaceComplexity: {
      value: 'O(1)',
      reason: 'Iterative pointer updates require only low, high, and mid.',
    },
    code: {
      c: `#include <stdio.h>

int binarySearch(const int arr[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) {
            return mid;
        } else if (key < arr[mid]) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return -1;
}

int main(void) {
    int arr[] = {3, 8, 12, 19, 25, 34, 47, 56, 68};
    int n = sizeof(arr) / sizeof(arr[0]);
    int key;

    printf("Enter element to search: ");
    scanf("%d", &key);

    int idx = binarySearch(arr, n, key);
    if (idx != -1) {
        printf("Element %d found at index %d.\\n", key, idx);
    } else {
        printf("Element %d not found in the array.\\n", key);
    }
    return 0;
}`,
      java: `import java.util.Scanner;

public class BinarySearchIterative {
    static int binarySearch(int[] arr, int key) {
        int low = 0, high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == key) {
                return mid;
            } else if (key < arr[mid]) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] arr = {3, 8, 12, 19, 25, 34, 47, 56, 68};
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter element to search: ");
        int key = sc.nextInt();

        int idx = binarySearch(arr, key);
        if (idx != -1) {
            System.out.println("Element " + key + " found at index " + idx + ".");
        } else {
            System.out.println("Element " + key + " not found in the array.");
        }
    }
}`,
      python: `def binary_search(arr: list[int], key: int) -> int:
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == key:
            return mid
        elif key < arr[mid]:
            high = mid - 1
        else:
            low = mid + 1
    return -1


if __name__ == "__main__":
    arr = [3, 8, 12, 19, 25, 34, 47, 56, 68]
    key = int(input("Enter element to search: "))
    idx = binary_search(arr, key)
    if idx != -1:
        print(f"Element {key} found at index {idx}.")
    else:
        print(f"Element {key} not found in the array.")`,
    },
    testCases: [
      { id: 'T1', input: 'arr = [3,8,12,19,25,34,47], key = 19', expected: '3', note: 'Best case: found at initial mid' },
      { id: 'T2', input: 'arr = [3,8,12,19,25,34,47], key = 3', expected: '0', note: 'Leftmost boundary element' },
      { id: 'T3', input: 'arr = [3,8,12,19,25,34,47], key = 47', expected: '6', note: 'Rightmost boundary element' },
      { id: 'T4', input: 'arr = [3,8,12,19,25,34,47], key = 20', expected: '-1', note: 'Absent element between two values' },
      { id: 'T5', input: 'arr = [], key = 10', expected: '-1', note: 'Empty array boundary' },
    ],
    sampleOutput: `Enter element to search: 47\nElement 47 found at index 6.`,
    notes: ['Invariant: If key exists in arr, it always lies within the closed interval arr[low..high].'],
  },
];
