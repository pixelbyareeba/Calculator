const display = document.getElementById("display");

let currentInput = "0";
let previousInput = "";
let operator = null;
let resetScreen = false;

function updateDisplay() {
  display.value = currentInput;
}

function addNumber(number) {
  if (currentInput === "Error") {
    currentInput = "0";
  }

  if (resetScreen) {
    currentInput = number === "." ? "0." : number;
    resetScreen = false;
    updateDisplay();
    return;
  }

  if (number === "." && currentInput.includes(".")) {
    return;
  }

  if (currentInput === "0" && number !== ".") {
    currentInput = number;
  } else {
    currentInput += number;
  }

  updateDisplay();
}

function chooseOperator(selectedOperator) {
  if (currentInput === "Error") return;

  if (operator !== null && !resetScreen) {
    calculate();
  }

  previousInput = currentInput;
  operator = selectedOperator;
  resetScreen = true;
}

function calculate() {
  if (operator === null || previousInput === "") return;

  const firstNumber = parseFloat(previousInput);
  const secondNumber = parseFloat(currentInput);

  let result;

  switch (operator) {
    case "+":
      result = firstNumber + secondNumber;
      break;

    case "-":
      result = firstNumber - secondNumber;
      break;

    case "*":
      result = firstNumber * secondNumber;
      break;

    case "/":
      if (secondNumber === 0) {
        currentInput = "Error";
        previousInput = "";
        operator = null;
        resetScreen = true;
        updateDisplay();
        return;
      }
      result = firstNumber / secondNumber;
      break;
  }

  currentInput = String(Number(result.toPrecision(12)));
  previousInput = "";
  operator = null;
  resetScreen = true;

  updateDisplay();
}

function clearCalculator() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  resetScreen = false;
  updateDisplay();
}

function deleteNumber() {
  if (currentInput === "Error" || resetScreen) {
    currentInput = "0";
    resetScreen = false;
  } else {
    currentInput = currentInput.slice(0, -1) || "0";
  }

  updateDisplay();
}

// Button click events
document.querySelectorAll("[data-number]").forEach((button) => {
  button.addEventListener("click", () => {
    addNumber(button.dataset.number);
  });
});

document.querySelectorAll("[data-operator]").forEach((button) => {
  button.addEventListener("click", () => {
    chooseOperator(button.dataset.operator);
  });
});

document
  .querySelector('[data-action="calculate"]')
  .addEventListener("click", calculate);

document
  .querySelector('[data-action="clear"]')
  .addEventListener("click", clearCalculator);

document
  .querySelector('[data-action="delete"]')
  .addEventListener("click", deleteNumber);

// Keyboard support
document.addEventListener("keydown", (event) => {
  if (/^[0-9.]$/.test(event.key)) {
    addNumber(event.key);
  }

  if (["+", "-", "*", "/"].includes(event.key)) {
    chooseOperator(event.key);
  }

  if (event.key === "Enter" || event.key === "=") {
    calculate();
  }

  if (event.key === "Backspace") {
    deleteNumber();
  }

  if (event.key === "Escape") {
    clearCalculator();
  }
});

updateDisplay();
