// Global variable to hold the current count state
let count = 0;

// 1. Select the necessary DOM elements
const countDisplay = document.getElementById('count');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');

// Initial check to disable the decrement button if count is 0
updateButtonState();

// 2. Function to update the DOM and button state
function updateCounter() {
    countDisplay.textContent = count;
    updateButtonState();
}

// Function to handle button disabled state (Required: count should never go below 0)
function updateButtonState() {
    if (count <= 0) {
        decrementBtn.disabled = true;
    } else {
        decrementBtn.disabled = false;
    }
}

// 3. Add Event Listeners for interactive functionality
incrementBtn.addEventListener('click', () => {
    count++; // Increment the count
    updateCounter(); // Update the display and button state
});

decrementBtn.addEventListener('click', () => {
    // Check to ensure the count does not go below 0
    if (count > 0) {
        count--; // Decrement the count
        updateCounter(); // Update the display and button state
    }
});

resetBtn.addEventListener('click', () => {
    count = 0; // Reset the count
    updateCounter(); // Update the display and button state
});
