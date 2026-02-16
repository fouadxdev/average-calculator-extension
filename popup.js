// Get DOM elements
const numbersInput = document.getElementById("numbers-input");
const calculateBtn = document.getElementById("calculate-btn");
const errorMessage = document.getElementById("error-message");
const resultsDiv = document.getElementById("results");
const countSpan = document.getElementById("count");
const sumSpan = document.getElementById("sum");
const averageSpan = document.getElementById("average");

// Add event listener to calculate button
calculateBtn.addEventListener("click", calculateAverage);

// Function to calculate average
function calculateAverage() {
  // Clear previous results and errors
  hideError();
  hideResults();

  // Get input value and trim whitespace
  const input = numbersInput.value.trim();

  // Check if input is empty
  if (!input) {
    showError("Please enter some numbers.");
    return;
  }

  // Parse numbers from input
  const numbers = parseNumbers(input);

  // Validate numbers
  if (numbers.length === 0) {
    showError(
      "No valid numbers found. Please enter numbers separated by commas or spaces."
    );
    return;
  }

  // Calculate results
  const count = numbers.length;
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  const average = sum / count;

  // Display results
  showResults(count, sum, average);
}

// Function to parse numbers from input string
function parseNumbers(input) {
  // Split by commas first, then by spaces, then flatten and filter
  const parts = input
    .split(",")
    .map((part) => part.split(/\s+/)) // Split each comma-separated part by whitespace
    .flat() // Flatten the array
    .map((num) => num.trim()) // Trim whitespace
    .filter((num) => num.length > 0); // Remove empty strings

  const numbers = [];

  for (const part of parts) {
    const num = parseFloat(part);
    // Check if it's a valid number (not NaN and finite)
    if (!isNaN(num) && isFinite(num)) {
      numbers.push(num);
    } else {
      // If any part is invalid, return empty array to trigger error
      return [];
    }
  }

  return numbers;
}

// Function to show error message
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
  resultsDiv.classList.add("hidden");
}

// Function to hide error message
function hideError() {
  errorMessage.classList.add("hidden");
}

// Function to show results
function showResults(count, sum, average) {
  countSpan.textContent = count;
  sumSpan.textContent = sum.toFixed(2);
  averageSpan.textContent = average.toFixed(2);
  resultsDiv.classList.remove("hidden");
}

// Function to hide results
function hideResults() {
  resultsDiv.classList.add("hidden");
}
