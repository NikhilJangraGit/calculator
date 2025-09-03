const display = document.getElementById("display");

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

let lastExpression = ""; 
let lastOperator = "";
let lastNumber = "";

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
    lastExpression = "";
    lastOperator = "";
    lastNumber = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value.trim();
        if (expression === "" && lastExpression) {
            expression = lastExpression + lastOperator + lastNumber;
        }
        

        let result = Function('"use strict"; return (' + expression + ')')();

        if (!isNaN(result)) {
            display.value = result;
            const match = expression.match(/^(\d+)([+\-*/])(\d*)$/);
            if (match) {
                lastExpression = match[1];
                lastOperator = match[2];
                lastNumber = match[3] || match[1];
            } else {
                lastExpression = "";
            }
        } else {
            display.value = "";
        }
    } catch {
        display.value = "Error";
        setTimeout(clearDisplay,1000)
    }
}


document.addEventListener("keydown", (e) => {
    const key = e.key;
    const allowedKeys = "0123456789./*-+";

    if (allowedKeys.includes(key)) {
        append(key);
    }
    if (key === "Enter" || key === "=") {
        e.preventDefault(); // Prevent form submission (if inside form)
        calculate();
    }
    if (key === "Backspace") {
        e.preventDefault();
        backspace();
    }
    if (key.toLowerCase() === "c") {
        clearDisplay();
    }
});