const admissions = (() => {
  const people = [
    "Chris",
    "Anne",
    "Colin",
    "Terri",
    "Phil",
    "Lola",
    "Sam",
    "Kay",
    "Bruce",
  ];

  const admitted = document.querySelector(".admitted");
  const refused = document.querySelector(".refused");
  admitted.textContent = "Admit: ";
  refused.textContent = "Refuse: ";

  const lastAdmittedPerson = (person) =>
    person == people[people.length - 1] ? person + "." : person + ", ";

  const lastRefusedPerson = (person, refuseList) =>
    (person == "Phil" || person == "Lola") &&
    (refuseList.includes("Phil") || refuseList.includes("Lola"))
      ? person + "."
      : person + ", ";

  let person = null;
  const refuseList = [];
  for (let i = 0; i < people.length; i++) {
    person = people[i];
    person == "Phil" || person == "Lola"
      ? refuseList.push(person) &&
        (refused.textContent += lastRefusedPerson(person, refuseList))
      : (admitted.textContent += lastAdmittedPerson(person));
  }
})();

// Use the for loop to output even numbers from 2 to 10.

for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

/*
Rewrite the code changing the for loop to while without altering its behavior (the output should stay same).
output: 0 >> 1 >> 2
for (let i = 0; i < 3; i++) {
  alert( `number ${i}!` );
}
*/

/*
let i = -1;
while (++i <= 2) {
  alert(`number ${i}!`);
}
*/

/*
Write a loop which prompts for a number greater than 100. If the visitor enters another number – ask them to input again.

The loop must ask for a number until either the visitor enters a number greater than 100 or cancels the input/enters an empty line.

Here we can assume that the visitor only inputs numbers. There’s no need to implement a special handling for a non-numeric input in this task.
*/

const isGreaterThan100 = (() => {
  let isValidNum = null;
  let cancelProgram = null;
  do {
    cancelProgram = prompt("type CANCEL to cancel the program: ");
    if (cancelProgram == "cancel") {
      console.log("TERMINATING PROGRAM");
      return;
    }
    let num = prompt("Enter a number greater than 100: ");
    isValidNum = num > 100;
    isValidNum ? console.log("Great!") : console.log("ERROR!");
  } while (!isValidNum && cancelProgram.toLowerCase() != "cancel");
})();

/*
An integer number greater than 1 is called a prime if it cannot be divided without a remainder by anything except 1 and itself.

In other words, n > 1 is a prime if it can’t be evenly divided by anything except 1 and n.

For example, 5 is a prime, because it cannot be divided without a remainder by 2, 3 and 4.

Write the code which outputs prime numbers in the interval from 2 to n.

For n = 10 the result will be 2,3,5,7.

P.S. The code should work for any n, not be hard-tuned for any fixed value.
*/

const primeNums = (() => {
  const isPrime = (num) => {
    let isPrime = true;
    if (num < 2) return false;
    for (let i = 2; i < num; i++) {
      if (num % i == 0) isPrime = false;
    }
    return isPrime;
  };
  let num = prompt(
    "Enter a number (n) from 2-n to see if its a prime number: ",
  );
  for (let i = 2; i <= num; i++) {
    isPrime(i) ? console.log(`Number: ${i} is a prime number`) : "";
  }
})();
