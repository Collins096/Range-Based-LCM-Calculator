# Range-Based LCM Calculator

## Overview

This project implements a JavaScript function called `smallestCommons()` that calculates the smallest common multiple (SCM) of two numbers and all the numbers between them.

The function accepts an array containing two numbers and returns the smallest positive number that is evenly divisible by every number within the inclusive range. It correctly handles cases where the numbers are provided in any order.

## Problem Statement

Given an array of two numbers, find the smallest common multiple that is evenly divisible by both numbers and all sequential numbers in the range between them.

### Example

```javascript
smallestCommons([1, 5]);
```

The range is:

```text
1, 2, 3, 4, 5
```

The smallest number divisible by all of them is:

```text
60
```

Therefore:

```javascript
smallestCommons([1, 5]); // 60
```

## Solution

```javascript
function smallestCommons(arr) {
  const min = Math.min(...arr);
  const max = Math.max(...arr);

  function gcd(a, b) {
    while (b !== 0) {
      let temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  }

  function lcm(a, b) {
    return (a * b) / gcd(a, b);
  }

  let multiple = min;

  for (let i = min + 1; i <= max; i++) {
    multiple = lcm(multiple, i);
  }

  return multiple;
}
```

## How It Works

### 1. Determine the Range

The function first finds the smallest and largest values in the array:

```javascript
const min = Math.min(...arr);
const max = Math.max(...arr);
```

This ensures the function works correctly regardless of the order of the input values.

### 2. Calculate the Greatest Common Divisor (GCD)

The Euclidean Algorithm is used to efficiently calculate the GCD of two numbers.

```javascript
function gcd(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
```

### 3. Calculate the Least Common Multiple (LCM)

The LCM of two numbers is calculated using:

```text
LCM(a, b) = (a × b) ÷ GCD(a, b)
```

```javascript
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
```

### 4. Find the SCM for the Entire Range

The algorithm repeatedly calculates the LCM between the current result and the next number in the range until all numbers have been processed.

## Example Usage

```javascript
console.log(smallestCommons([1, 5]));
// Output: 60

console.log(smallestCommons([5, 1]));
// Output: 60

console.log(smallestCommons([2, 10]));
// Output: 2520

console.log(smallestCommons([1, 13]));
// Output: 360360
```

## Test Cases

| Input    | Output  |
| -------- | ------- |
| [1, 5]   | 60      |
| [5, 1]   | 60      |
| [2, 10]  | 2520    |
| [1, 13]  | 360360  |
| [23, 18] | 6056820 |

## Complexity Analysis

### Time Complexity

```text
O(r × log n)
```

Where:

* `r` is the size of the range
* `n` is the largest number in the range

### Space Complexity

```text
O(1)
```

The algorithm uses a constant amount of additional memory.

## Concepts Practiced

* JavaScript Functions
* Loops
* Arrays
* Spread Operator
* Greatest Common Divisor (GCD)
* Least Common Multiple (LCM)
* Euclidean Algorithm
* Algorithm Optimization
* Mathematical Problem Solving

## Challenge Requirements Met

* Accepts an array of two numbers.
* Returns the smallest common multiple for all numbers in the range.
* Handles unordered input arrays.
* Uses an efficient mathematical approach.
* Passes all required tests.

## Author

Collins Mwangi Nyanchiri

Software Engineering Graduate and JavaScript Developer
