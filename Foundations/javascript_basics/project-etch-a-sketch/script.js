/*
* Author: Yasin Zahir
* Project: Etch-a-Sketch
* Date: 12/25/2026
*/

const main = (() => {
const body = document.querySelector("body");
const modifyGridBtn = document.createElement("button");
body.appendChild(modifyGridBtn);
modifyGridBtn.classList.add("modify-grid-btn");
modifyGridBtn.textContent = "change grid size";
const grid = [];
let currGridSize = 16
modifyGridBtn.addEventListener("click", () => {
    let oldGridSize = currGridSize;
    do{
        currGridSize = parseInt(prompt("Enter new size of grid (enter one number no larger than 100)"));
    }while(currGridSize > 100 || currGridSize < 1 ||typeof currGridSize !== "number" || Number.isNaN(currGridSize));

    gridDestroyer(oldGridSize);
    gridBuilder(currGridSize);
});

const containerDiv = document.createElement("div");
containerDiv.classList.add("container");
body.appendChild(containerDiv);

function gridBuilder(gridSize) {
    for(let i = 0; i < gridSize * gridSize; i++){
        grid.push(document.createElement("div"));
        grid[i].classList.add("cell");
        grid[i].style.opacity = "1";
        containerDiv.appendChild(grid[i]);
        //grid[i].addEventListener("mouseover", changeColor);
    }
    containerDiv.addEventListener("mouseover", changeColor);
    document.querySelectorAll(".cell").forEach((element) => {
        element.style.width = `${100/ currGridSize}%`;
        element.style.height = `${100 / currGridSize}%`;
});
}
gridBuilder(currGridSize);

function gridDestroyer(currGridSize) {
    grid.splice(0, grid.length);
    for(let i = 0; i < currGridSize * currGridSize; i++){
        containerDiv.removeChild(document.querySelector(".cell"));
    }
}

function changeColor(e){
    let colorValue = [];
    for(let i = 0; i < 3; i++){
        colorValue.push(Math.floor(Math.random() * (256))); // rgb colors
    }
    if(e.target.classList.contains("cell")){
    e.target.style.backgroundColor = `rgb(${colorValue[0]}, ${colorValue[1]}, ${colorValue[2]})`;
    e.target.style.opacity -= .10;
    }
}
})();
