// Step 1: Declare a variable
let message = "Updated Message";

// Step 2: Look on the page for an element with a specific ID
let targetElement = document.getElementById("greeting");

// Step 3: Assign the element a value from the variable
targetElement.textContent = message;

// Step 4: Update the variable and reflect the change on the page
message = "Updated message: Thanks for visiting!";
targetElement.textContent = message;

