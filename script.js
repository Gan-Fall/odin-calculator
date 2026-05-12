// Function definitions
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
    switch (operator) {
        case "+":
            return add(+x, +y)
        case "-":
            return subtract(+x, +y)
        case "*":
            return multiply(+x, +y)
        case "/":
            return divide(+x, +y)
    }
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

function operatorClicked(selectedOperator) {
    if (typeof operator !== "undefined") {
        operandA = operate(operator, operandA, operandB);
        operandB = "0";
        operator = selectedOperator;
        updateDisplay()
    }

    if (selectedOperator === "x") {
        operator = "*";
        updateDisplay();
    } else {
        operator = selectedOperator;
        updateDisplay();
    }
}

function pointClicked() {
    if (typeof operator === "undefined") {
        if (operandA.at(-1) === "." || operandA.includes(".")) return;
        operandA += ".";
        operandA = removeLeading0s(operandA);
    } else {
        if (operandB.at(-1) === "." || operandB.includes(".")) return;
        operandB += ".";
        operandB = removeLeading0s(operandB);
    }
    updateDisplay();
}

function undoClicked() {
    if (typeof operator === "undefined") {
        if (operandA.length === 1) operandA = "0";
        else if (!Number.isFinite(+operandA)) operandA = "0";
        else operandA = operandA.slice(0, -1);
    } else {
        if (operandB.length === 1) {
            if (operandB === "0") operator = undefined;
            else operandB = "0";
        }
        else if (!Number.isFinite(+operandB)) operandB = "0"; // Not sure its possible to have NaN or Infinity in the second operand
        else operandB = operandB.slice(0, -1);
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
    if (str[0] === "0" && !(str.length === 1) && str[1] !== ".") return removeLeading0s(str.slice(1))
    else return str
}

// Program Logic
let operator, operandA, operandB;
operandA = operandB = "0";
const display = document.querySelector("#display");

for (digit of document.querySelectorAll("#buttons .digit")) {
    digit.addEventListener("click", event => {
        digitClicked(event.target.textContent);
    });
}

for (operatorBtn of document.querySelectorAll("#buttons .operator")) {
    operatorBtn.addEventListener("click", event => {
        operatorClicked(event.target.textContent);
    });
}

document.querySelector("#equal").addEventListener("click", () => {
    if (typeof operator === "undefined") {
        return
    } else {
        operandA = operate(operator, operandA, operandB);
        operandB = "0";
        operator = undefined;
        updateDisplay();
        return
    }
});

document.querySelector("#clear").addEventListener("click", () => {
    operandA = operandB = "0";
    operator = undefined;
    updateDisplay();
});

document.querySelector("#point").addEventListener("click", () => {
    pointClicked();
});

document.querySelector("#undo").addEventListener("click", () => {
    undoClicked();
});

document.querySelector("body").addEventListener("keydown", event => {
    function isNumber(x) {
        return +x
    }

    if (isNumber(event.key)) digitClicked(event.key);
    else if (event.key === "Backspace") undoClicked();
    else if (event.key === "Delete") {
        operandA = operandB = "0";
        operator = undefined;
        updateDisplay();
    }
    else if (event.key === "+"
        || event.key === "-"
        || event.key === "*"
        || event.key === "x"
        || event.key === "/") operatorClicked(event.key);
    else if (event.key === ".") pointClicked();
    else if (event.key === "=" || event.key === "Enter") {
        if (typeof operator === "undefined") {
            return
        } else {
            operandA = operate(operator, operandA, operandB);
            operandB = "0";
            operator = undefined;
            updateDisplay();
            return
        }
    }
});
