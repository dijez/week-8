// const display = document.getElementById("display");

// function appendToDisplay(value) {
//   display.value += value;
// }

// function clearDisplay() {
//   display.value = "";
// }

// function deleteLast() {
//   display.value = display.value.slice(0, -1);
// }

// function calculate() {
//   try {
//     display.value = eval(display.value);
//   } catch (error) {
//     display.value = "Error";
//   }
// }

let display = document.getElementById("display");
let currentInput = "";

function appendToDisplay(value) {
  // Prevent multiple operators in a row
  if (/[+\-*/]$/.test(currentInput) && /[+\-*/]/.test(value)) {
    currentInput = currentInput.slice(0, -1) + value;
  } else {
    currentInput += value;
  }
  display.textContent = currentInput;
}

function clearDisplay() {
  currentInput = "";
  display.textContent = "0";
}

function calculate() {
  try {
    let result = eval(currentInput);
    display.textContent = result;
    currentInput = result.toString();
  } catch {
    display.textContent = "Error";
    currentInput = "";
  }
}
