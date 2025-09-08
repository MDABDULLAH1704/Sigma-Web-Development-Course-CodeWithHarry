let random = Math.random()

let a = parseFloat(prompt("Enter first number : "));
let b = parseFloat(prompt("Enter second number : "));
let operationSymbol = prompt("Enter operation symbol : ");

if (random > 0.1) {
    // correct operation
    switch (operationSymbol) {
        case "+":
            add(a, b);
            break;
        case "-":
            subtract(a, b);
            break;
        case "*":
            multiply(a, b);
            break;
        case "/":
            divide(a, b);
            break;
    }
}
else {
    // wrong operation
    switch (operationSymbol) {
        case "+":
            subtract(a, b);
            break;
        case "-":
            divide(a, b);
            break;
        case "*":
            add(a, b);
            break;
        case "/":
            multiply(a, b);
            break;
    }
}

function add(a, b) {
    console.log(`Output = ${a + b}`);
}

function subtract(a, b) {
    console.log(`Output = ${a - b}`);
}

function multiply(a, b) {
    console.log(`Output = ${a * b}`);
}

function divide(a, b) {
    if (b !== 0) {
        console.log(`Output = ${a / b}`);
    } else {
        console.log("Cannot divide by zero.");
    }
}

