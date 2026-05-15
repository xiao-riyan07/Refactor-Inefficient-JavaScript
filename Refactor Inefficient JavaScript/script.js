// =========================
// Step 1: Identify Inefficient Code
// =========================

function getEvenNumbersOld(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      result.push(arr[i]);
    }
  }

  return result;
}

console.log("Old Version:");
console.log(getEvenNumbersOld([1, 2, 3, 4, 5, 6]));

// =========================
// Step 2: Refactor Using Modern JavaScript
// =========================

function getEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

console.log("Optimized Version:");
console.log(getEvenNumbers([1, 2, 3, 4, 5, 6]));

// =========================
// Step 3: Optimize DOM Manipulation
// =========================

// HTML Example:
// <ul id="list"></ul>

const list = document.getElementById("list");

let items = "";

for (let i = 0; i < 100; i++) {
  items += `<li>Item ${i}</li>`;
}

list.innerHTML = items;

// =========================
// Step 4: Improve Nested Loop Example
// =========================

// Inefficient Version
function findDuplicatesOld(arr) {
  let duplicates = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        duplicates.push(arr[i]);
      }
    }
  }

  return duplicates;
}

console.log("Old Duplicate Finder:");
console.log(findDuplicatesOld([1, 2, 3, 2, 4, 5, 1]));

// Optimized Version Using Set
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();

  arr.forEach((item) => {
    if (seen.has(item)) {
      duplicates.add(item);
    } else {
      seen.add(item);
    }
  });

  return [...duplicates];
}

console.log("Optimized Duplicate Finder:");
console.log(findDuplicates([1, 2, 3, 2, 4, 5, 1]));
