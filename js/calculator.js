/* --- CALCULATOR LOGIC ONLY --- */

function calculatePrice() {
    // 1. Get the Dropdown Elements from HTML
    var sizeInput = document.getElementById('size');
    var qualityInput = document.getElementById('quality');
    
    // 2. Get the Result Display Elements
    var resultText = document.getElementById('final-price');
    var resultBox = document.getElementById('result-box');

    // 3. Get the numbers (Values) from the dropdowns
    // We use parseInt for whole numbers (Size)
    // We use parseFloat for decimals (Quality 1.5)
    var sizeValue = parseInt(sizeInput.value);
    var qualityValue = parseFloat(qualityInput.value);

    // 4. VALIDATION: Check if user left it at "-- Select --" (Value 0)
    if (sizeValue === 0 || qualityValue === 0) {
        alert("Please select both an Apartment Size and a Finish Quality.");
        return; // Stops the code here so it doesn't calculate 0
    }

    // 5. THE MATH: Multiply Size * Quality
    var totalCost = sizeValue * qualityValue;

    // 6. FORMATTING: Make it look like Rupees (e.g., ₹ 5,00,000)
    var formattedCost = totalCost.toLocaleString('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    });

    // 7. DISPLAY: Update the text and un-hide the box
    resultText.innerText = formattedCost;
    resultBox.style.display = 'block'; 
}