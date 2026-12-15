/*
1. Translate border-left-width to borderLeftWidth

importance: 5
Write the function camelize(str) that changes dash-separated words like “my-short-string” into camel-cased “myShortString”.

That is: removes all dashes, each word after dash becomes uppercased.

Examples:

camelize("background-color") == 'backgroundColor';
camelize("list-style-image") == 'listStyleImage';
camelize("-webkit-transition") == 'WebkitTransition';
P.S. Hint: use split to split the string into an array, transform it and join back.
*/
const exercise1 = () => {
  const camelize = (str) => {
    let strArray = str.split("-");
    for (let i = 1; i < strArray.length; i++) {
      let currWord = strArray[i];
      strArray[i] = currWord.charAt(0).toUpperCase() + currWord.slice(1);
    }
    return strArray.join("");
  };
  alert(camelize("background-color"));
};
/*
2. Filter range
importance: 4
Write a function filterRange(arr, a, b) that gets an array arr, looks for elements with values higher or equal to a and lower or equal to b and return a result as an array.

The function should not modify the array. It should return the new array.

For instance:

let arr = [5, 3, 8, 1];

let filtered = filterRange(arr, 1, 4);

alert( filtered ); // 3,1 (matching values)

alert( arr ); // 5,3,8,1 (not modified)

*/

const exercise2 = () => {
  const filterRange = (arr, a, b) =>
    arr.filter((element) => element >= a && element <= b);

  let arr = [5, 3, 8, 1];
  let filtered = filterRange(arr, 1, 4);
  alert(filtered);
};
/*
Filter range "in place"
importance: 4
Write a function filterRangeInPlace(arr, a, b) that gets an array arr and removes from it all values except those that are between a and b. The test is: a ≤ arr[i] ≤ b.

The function should only modify the array. It should not return anything.

For instance:

let arr = [5, 3, 8, 1];

filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4

alert( arr ); // [3
*/

const exercise3 = () => {
  const filterRangeInPlace = (arr, a, b) => {
    for (let i = 0; i < arr.length; i++) {
      let element = arr[i];
      if (element < a || element > b) {
        arr.splice(i, 1); // delete the element
      }
    }
  };

  let arr = [5, 3, 8, 1];
  filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4
  alert(arr); // [3
};

/*
Sort in decreasing order
importance: 4
let arr = [5, 2, 1, -10, 8];

// ... your code to sort it in decreasing order

alert( arr ); // 8, 5, 2, 1, -10
*/

const exercise4 = () => {
  let arr = [5, 2, 1, -10, 8];
  alert(arr.sort((a, b) => b - a));
};

/*
Copy and sort array
importance: 5
We have an array of strings arr. We’d like to have a sorted copy of it, but keep arr unmodified.

Create a function copySorted(arr) that returns such a copy.

let arr = ["HTML", "JavaScript", "CSS"];

let sorted = copySorted(arr);

alert( sorted ); // CSS, HTML, JavaScript
alert( arr ); // HTML, JavaScript, CSS (no changes)
*/

const exercise5 = () => {
  const copySorted = (arr) =>
    arr.slice(0, arr.length).sort((a, b) => a.localeCompare(b));
  let arr = ["HTML", "JavaScript", "CSS"];
  let sorted = copySorted(arr);
  alert("Original Array: " + arr);
  alert("New array: " + sorted);
};

/*
Shuffle an array
importance: 3
Write the function shuffle(array) that shuffles (randomly reorders) elements of the array.

Multiple runs of shuffle may lead to different orders of elements. For instance:

let arr = [1, 2, 3];

shuffle(arr);
// arr = [3, 2, 1]

shuffle(arr);
// arr = [2, 1, 3]

shuffle(arr);
// arr = [3, 1, 2]
// ...
All element orders should have an equal probability. 
For instance, [1,2,3] can be reordered as [1,2,3] or [1,3,2] or [3,1,2] etc, with equal probability of each case.
*/

const exercise6 = () => {
  const getRandomInt = (max) => Math.floor(Math.random() * max);
  const shuffle = (array) => {
    const length = array.length;
    let indexNums = [];
    for (let i = 0; i < length; i++) {
      indexNums.push(i);
    }
    let randInt = null;
    for (let i = 0; i < length; i++) {
      if (indexNums.length == 1) break;
      do {
        randInt = getRandomInt(length);
      } while (!indexNums.includes(randInt)); // generate a random number that hasn't been used yet

      indexNums.splice(indexNums.indexOf(randInt), 1); // delete the number (random generated) from the index number registry
      indexNums.splice(indexNums.indexOf(i), 1); // delete the number (to be switched) from the index number registry
      let temp = array[i]; // switch the current array number with the randomly chosen element
      array[i] = array[randInt];
      array[randInt] = temp;
    }
    return array;
  };
  let arr = [1, 2, 3];
  for (let i = 0; i < 10; i++) console.log(shuffle(arr));
};

/*
Filter unique array members
importance: 4
Let arr be an array.

Create a function unique(arr) that should return an array with unique items of arr.

For instance:

function unique(arr) {
// your code
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

alert( unique(strings) ); // Hare, Krishna, :-O
*/

const exercise7 = () => {
  const unique = (arr) => {
    let originals = [];
    arr.map((element) => {
      if (!originals.includes(element)) {
        originals.push(element);
      }
    });
    return originals;
  };
  let strings = [
    "Hare",
    "Krishna",
    "Hare",
    "Krishna",
    "Krishna",
    "Krishna",
    "Hare",
    "Hare",
    ":-O",
  ];
  alert(unique(strings)); // Hare, Krishna, :-O
};
