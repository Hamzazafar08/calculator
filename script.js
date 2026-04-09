// ===== BASIC CALCULATOR WITH FULL FUNCTIONALITY =====

// DOM Elements
const display = document.getElementById('display');
const historyDisplay = document.getElementById('historyDisplay');

// Calculator State
let currentInput = '0';
let previousInput = null;
let operator = null;
let waitingForOperand = false;
let shouldResetDisplay = false;

// Update display
function updateDisplay() {
  display.value = currentInput;
}

// Update history display
function updateHistory() {
  if (operator && previousInput !== null && !waitingForOperand) {
    historyDisplay.textContent = `${formatNumber(previousInput)} ${getOperatorSymbol(operator)} ${formatNumber(currentInput)}`;
  } else if (operator && previousInput !== null && waitingForOperand) {
    historyDisplay.textContent = `${formatNumber(previousInput)} ${getOperatorSymbol(operator)}`;
  } else {
    historyDisplay.textContent = '';
  }
}

// Format number for display (remove unnecessary decimals)
function formatNumber(num) {
  if (num === null || num === undefined) return '';
  const numStr = num.toString();
  if (numStr.length > 12) {
    return parseFloat(num).toExponential(8);
  }
  return numStr;
}

// Get operator symbol for display
function getOperatorSymbol(op) {
  switch(op) {
    case '+': return '+';
    case '-': return '−';
    case '*': return '×';
    case '/': return '÷';
    default: return op;
  }
}

// Input digit
function inputDigit(digit) {
  if (waitingForOperand) {
    currentInput = digit;
    waitingForOperand = false;
    shouldResetDisplay = false;
  } else {
    // Prevent multiple leading zeros
    if (currentInput === '0' && digit !== '.') {
      currentInput = digit;
    } else {
      // Limit length to prevent overflow
      if (currentInput.replace(/\./g, '').length < 15) {
        currentInput += digit;
      }
    }
  }
  updateDisplay();
  updateHistory();
}

// Input decimal point
function inputDecimal() {
  if (waitingForOperand) {
    currentInput = '0.';
    waitingForOperand = false;
    shouldResetDisplay = false;
    updateDisplay();
    updateHistory();
    return;
  }
  
  if (!currentInput.includes('.')) {
    currentInput += '.';
    updateDisplay();
    updateHistory();
  }
}

// Clear last entry (C)
function clearEntry() {
  currentInput = '0';
  updateDisplay();
  updateHistory();
}

// Reset everything (AC)
function resetCalculator() {
  currentInput = '0';
  previousInput = null;
  operator = null;
  waitingForOperand = false;
  shouldResetDisplay = false;
  updateDisplay();
  updateHistory();
}

// Handle percentage
function calculatePercentage() {
  let value = parseFloat(currentInput);
  
  if (isNaN(value)) {
    currentInput = '0';
  } else {
    value = value / 100;
    currentInput = value.toString();
  }
  
  waitingForOperand = false;
  updateDisplay();
  updateHistory();
}

// Perform calculation
function calculate() {
  if (operator === null || previousInput === null || waitingForOperand) {
    return;
  }
  
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  
  if (isNaN(prev) || isNaN(current)) {
    resetCalculator();
    return;
  }
  
  let result;
  
  switch(operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      if (current === 0) {
        alert('❌ Error: Division by zero!');
        resetCalculator();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }
  
  // Round to avoid floating point issues (max 10 decimal places)
  result = Math.round(result * 10000000000) / 10000000000;
  
  currentInput = result.toString();
  operator = null;
  previousInput = null;
  waitingForOperand = true;
  shouldResetDisplay = true;
  
  updateDisplay();
  updateHistory();
}

// Handle operator
function handleOperator(op) {
  const inputValue = parseFloat(currentInput);
  
  if (isNaN(inputValue)) {
    return;
  }
  
  if (operator !== null && !waitingForOperand) {
    calculate();
    previousInput = currentInput;
  } else {
    previousInput = currentInput;
  }
  
  operator = op;
  waitingForOperand = true;
  shouldResetDisplay = true;
  updateHistory();
}

// Handle equals
function handleEquals() {
  if (operator === null) {
    return;
  }
  calculate();
  operator = null;
  waitingForOperand = true;
}

// Handle backspace (bonus feature)
function backspace() {
  if (waitingForOperand) {
    return;
  }
  
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = '0';
  }
  
  updateDisplay();
  updateHistory();
}

// ===== EVENT LISTENERS =====

// Number buttons
document.getElementById('btn0').addEventListener('click', () => inputDigit('0'));
document.getElementById('btn00').addEventListener('click', () => inputDigit('00'));
document.getElementById('btn1').addEventListener('click', () => inputDigit('1'));
document.getElementById('btn2').addEventListener('click', () => inputDigit('2'));
document.getElementById('btn3').addEventListener('click', () => inputDigit('3'));
document.getElementById('btn4').addEventListener('click', () => inputDigit('4'));
document.getElementById('btn5').addEventListener('click', () => inputDigit('5'));
document.getElementById('btn6').addEventListener('click', () => inputDigit('6'));
document.getElementById('btn7').addEventListener('click', () => inputDigit('7'));
document.getElementById('btn8').addEventListener('click', () => inputDigit('8'));
document.getElementById('btn9').addEventListener('click', () => inputDigit('9'));

// Operator buttons
document.getElementById('addBtn').addEventListener('click', () => handleOperator('+'));
document.getElementById('subtractBtn').addEventListener('click', () => handleOperator('-'));
document.getElementById('multiplyBtn').addEventListener('click', () => handleOperator('*'));
document.getElementById('divideBtn').addEventListener('click', () => handleOperator('/'));

// Function buttons
document.getElementById('clearBtn').addEventListener('click', clearEntry);
document.getElementById('resetBtn').addEventListener('click', resetCalculator);
document.getElementById('percentBtn').addEventListener('click', calculatePercentage);

// Decimal and equals
document.getElementById('decimalBtn').addEventListener('click', inputDecimal);
document.getElementById('equalsBtn').addEventListener('click', handleEquals);

// ===== KEYBOARD SUPPORT =====
document.addEventListener('keydown', (e) => {
  const key = e.key;
  
  // Numbers
  if (/[0-9]/.test(key)) {
    e.preventDefault();
    inputDigit(key);
  }
  // Decimal point
  else if (key === '.') {
    e.preventDefault();
    inputDecimal();
  }
  // Operators
  else if (key === '+') {
    e.preventDefault();
    handleOperator('+');
  }
  else if (key === '-') {
    e.preventDefault();
    handleOperator('-');
  }
  else if (key === '*') {
    e.preventDefault();
    handleOperator('*');
  }
  else if (key === '/') {
    e.preventDefault();
    handleOperator('/');
  }
  // Equals
  else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    handleEquals();
  }
  // Clear / Reset
  else if (key === 'Escape') {
    e.preventDefault();
    resetCalculator();
  }
  else if (key === 'c' || key === 'C') {
    e.preventDefault();
    clearEntry();
  }
  // Backspace
  else if (key === 'Backspace') {
    e.preventDefault();
    backspace();
  }
  // Percentage
  else if (key === '%') {
    e.preventDefault();
    calculatePercentage();
  }
});

// Initialize display
resetCalculator();

console.log('✅ Calculator initialized!');
console.log('📱 Features: +, -, ×, ÷, %, clear, reset, keyboard support');