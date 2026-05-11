function add(x, y) {
    return x + y
}

function subtract(x, y) {
    return x - y
}

function multiply(x, y) {
    return x * y
}

function divide(x, y) {
    return x / y
}

function operate(operator, x, y) {
}

function digitClicked(digit) {
    if (typeof operator === "undefined") {
        operandA += digit;
        operandA = removeLeading0s(operandA);
    } else {
        operandB += digit;
        operandB = removeLeading0s(operandB);
    }
    updateDisplay();
}

function updateDisplay() {
    if (typeof operator === "undefined") {
        display.textContent = operandA;
    }
    else {
    display.textContent = operandA + " " + operator + " " + operandB;
    }
}

function removeLeading0s(str) {
    if (str[0] === "0" && !(str.length === 1)) return removeLeading0s(str.slice(1))
    else return str
}

let operator, operandA, operandB;
operandA = operandB = "0";
const display = document.querySelector("#display");

for (digit of document.querySelectorAll("#buttons .digit")) {
    digit.addEventListener("click", event => {
        digitClicked(event.target.textContent);
    });
}
