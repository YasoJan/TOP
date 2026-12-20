//Create three variables that hold references to the list (<ul>), <input>, and <button> elements.

const unorderedListElement = document.querySelector("ul");
const inputElement = document.querySelector("input");
const addButton = document.querySelector("button");

// Create a function that will run in response to the button being clicked.
// Inside the function body, start by calling preventDefault(). 
// Since the input is wrapped in a form element, pressing the Enter key will trigger the form to submit. 
// The call to preventDefault() will prevent the form from refreshing the page so a new item can be added to the list instead.
const buttonClick = (event) => {
    event.preventDefault();
    // Continue by storing the current value of the input in a variable.
    const currInput = inputElement.value;
    if(currInput == "") return;
    // Next, clear the input element by setting its value to an empty string ("").
    inputElement.value = "";
    // Create three new elements — a list item (<li>), a <span>, and a <button> — and store them in variables
    const listElement = document.createElement("li");
    const spanElement = document.createElement("span");
    const deleteButton = document.createElement("button");
    // Append the span and button as children of the list item.
    listElement.appendChild(spanElement);
    listElement.appendChild(deleteButton);
    // Set the text content of the span to the input value you saved earlier, 
    // and set the text content of the button to Delete.
    spanElement.textContent = currInput;
    deleteButton.textContent = "Delete";
    // Append the list item to the list.
    unorderedListElement.appendChild(listElement);
    // Attach an event handler to the Delete button so that, when clicked, it removes the entire list item (<li>...</li>).
    deleteButton.addEventListener("click", () => listElement.remove());
    // Finally, use the focus() method to focus the input element, so it's ready for entering the next shopping list item.
    inputElement.focus();
};


addButton.addEventListener("click", buttonClick);