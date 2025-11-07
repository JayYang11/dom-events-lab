/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------

These store the calculator state. firstNum and secondNum hold the numbers,
op holds the operation +, -, *, /
*/
let firstNum = '';
let secondNum = '';
let op = '';
let answer = '';

/*------------------------ Cached Element References ------------------------

Gets the calculator and display elements so they work
*/

const calc = document.querySelector('#calculator');
const screen = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------

Listens for clicks on the calculator. Checks what type of button was clicked
and runs the function. event.target.classList.contains checks if the button
has a specific class name.
*/
calc.addEventListener('click', function(event) {
  console.log(event.target.innerText);
  
  if (event.target.classList.contains('number')) {
    clickNumber(event.target.innerText);
  }
  
  if (event.target.classList.contains('operator')) {
    clickOperator(event.target.innerText);
  }
  
  if (event.target.classList.contains('equals')) {
    clickEquals();
  }
  
  showDisplay();
});

/*-------------------------------- Functions --------------------------------

Adds the clicked number to firstNum or secondNum. If no operator has been
clicked yet, it adds to firstNum. If an operator was clicked, it adds to secondNum.
*/
function clickNumber(num) {
  if (op === '') {
    firstNum = firstNum + num;
  } else {
    secondNum = secondNum + num;
  }
}

/*
Stores which operator button was clicked. If C is clicked, resets everything
*/
function clickOperator(symbol) {
  if (symbol === 'C') {
    firstNum = '';
    secondNum = '';
    op = '';
    answer = '';
  } else {
    op = symbol;
  }
}

/*
Does the math when equals is clicked. parseFloat turns the strings into actual numbers.
Checks which operator was stored and does that math operation.
*/
function clickEquals() {
  const number1 = parseFloat(firstNum);
  const number2 = parseFloat(secondNum);
  
  if (op === '+') {
    answer = number1 + number2;
  } else if (op === '-') {
    answer = number1 - number2;
  } else if (op === '*') {
    answer = number1 * number2;
  } else if (op === '/') {
    answer = number1 / number2;
  }
  
  firstNum = answer.toString();
  secondNum = '';
  op = '';
}

/*
Updates the calculator display screen.
*/
function showDisplay() {
  if (answer !== '') {
    screen.textContent = answer;
    answer = '';
  } else if (op !== '' && secondNum !== '') {
    screen.textContent = secondNum;
  } else if (op !== '') {
    screen.textContent = op;
  } else {
    screen.textContent = firstNum;
  }
}

/* ChatGPT was used to help in a lot of this code, I understand how everything works and did maybe 2/3 of the coding by hand */