// your JavaScript file
const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

// Add the following:
// 1. a <p> with red text that says “Hey I’m red!”
const p = [document.createElement("p")];
p[0].classList.add("redPara");
p[0].textContent = "Hey I'm red!";
p[0].style.color = "red";
container.appendChild(p[0]);

// 2. an <h3> with blue text that says “I’m a blue h3!”

const blueHeader3 = document.createElement("h3");
blueHeader3.classList.add("blue-header-3");
blueHeader3.textContent = "I'm a blue h3!";
blueHeader3.style.color = "blue";
container.appendChild(blueHeader3); 

// 3. a <div> with a black border and pink background color with the following elements inside of it: 

const blackBorderDiv = document.createElement("div");
blackBorderDiv.style.border="2px solid black";
blackBorderDiv.style.backgroundColor = "pink";
const body = document.querySelector("body");
body.appendChild(blackBorderDiv);

/*
another <h1> that says “I’m in a div”
a <p> that says “ME TOO!”
Hint for this one: after creating the <div> with createElement, append the <h1> and <p> to it before adding it to the container.
*/

const h1 = [document.createElement("h1")];
h1[0].classList.add("imInADivH1");
h1[0].textContent = "I'm in a div";
blackBorderDiv.appendChild(h1[0]);

p.push(document.createElement("p"));
p[1].classList.add("meTooPara");
p[1].textContent = "ME TOO!";
blackBorderDiv.appendChild(p[1]);


