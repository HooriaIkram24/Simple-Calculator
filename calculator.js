var choice = Number(prompt(
"Enter a Choice:\n for Addition press: 1 \n for Subtraction press: 2 \n for Multiplication press: 3 \n for Division press: 4"
));

function add() {
    let var1 = Number(prompt("Enter Number 1:"));
    let var2 = Number(prompt("Enter Number 2:"));
    let result = var1 + var2;
    console.log("Addition Result: " + result);
}

function sub() {
    let var1 = Number(prompt("Enter Number 1:"));
    let var2 = Number(prompt("Enter Number 2:"));
    let result = var1 - var2;
    console.log("Subtraction Result: " + result);
}

function mul() {
    let var1 = Number(prompt("Enter Number 1:"));
    let var2 = Number(prompt("Enter Number 2:"));
    let result = var1 * var2;
    console.log("Multiplication Result: " + result);
}

function div() {
    let var1 = Number(prompt("Enter Number 1:"));
    let var2 = Number(prompt("Enter Number 2:"));
    
    if (var2 === 0) {
        console.log("Cannot divide by zero!");
    } else {
        let result = var1 / var2;
        console.log("Division Result: " + result);
    }
}

// Calling functions based on choice
if (choice === 1) {
    add();
} else if (choice === 2) {
    sub();
} else if (choice === 3) {
    mul();
} else if (choice === 4) {
    div();
} else {
    console.log("Invalid Choice");
}