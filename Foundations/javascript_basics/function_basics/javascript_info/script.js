// Is "else" required?
console.log("No Difference");

// Rewrite the function using '?' or '||'
function checkAge(age) {
  return age > 18 ? true : confirm("Did parents allow you?");
}
console.log(checkAge(19));

// Function min(a, b)
// Write a function min(a,b) which returns the least of two numbers a and b.

function min(a, b) {
  return a > b ? b : a;
}

console.log(min(3, -1));
