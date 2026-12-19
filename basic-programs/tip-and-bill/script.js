// 1. Grab elements from the HTML
const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const peopleInput = document.getElementById("people");
const calculateBtn = document.getElementById("calculate-btn");

const tipDisplay = document.getElementById("tip-amount");
const totalDisplay = document.getElementById("total-bill");
const perPersonDisplay = document.getElementById("per-person");

// 2. Listen for button click
calculateBtn.addEventListener("click", function () {
  // 3. Convert input text into numbers
  const bill = Number(billInput.value);
  const tipPercent = Number(tipInput.value);
  const people = Number(peopleInput.value);

  // Basic validation so it doesn't divide by zero or negative numbers
  if (bill <= 0 || people <= 0) {
    alert("Please enter a valid bill amount and at least 1 person.");
    return;
  }

  // 4. Do the math
  const tipAmount = (bill * tipPercent) / 100;
  const totalBill = bill + tipAmount;
  const perPerson = totalBill / people;

  // 5. Update the screen (.toFixed(2) keeps 2 decimal places)
  tipDisplay.textContent = "₹" + tipAmount.toFixed(2);
  totalDisplay.textContent = "₹" + totalBill.toFixed(2);
  perPersonDisplay.textContent = "₹" + perPerson.toFixed(2);
});
