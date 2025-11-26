// /* --- ASSETS/JS/MAIN.JS --- */

// // 1. Sticky Navbar Logic
// window.addEventListener('scroll', function() {
//     const navbar = document.querySelector('.navbar');
//     if(window.scrollY > 50) {
//         navbar.classList.add('shadow-lg');
//     } else {
//         navbar.classList.remove('shadow-lg');
//     }
// });

// // 2. Calculator Logic
// function calculatePrice() {
//     const size = document.getElementById('size').value;
//     const quality = document.getElementById('quality').value;
    
//     // Prevent empty clicks
//     if(size == "0" || quality == "0") {
//         alert("Please select both Apartment Size and Quality.");
//         return;
//     }

//     const total = parseInt(size) * parseFloat(quality);
    
//     // Format to Indian Currency
//     const formatted = total.toLocaleString('en-IN', {
//         style: 'currency',
//         currency: 'INR',
//         maximumSignificantDigits: 3
//     });

//     document.getElementById('final-price').innerText = formatted;
//     document.getElementById('result-box').style.display = 'block';
// }
// /* ADD THIS TO BOTTOM OF MAIN.JS */

// function sendLeadToWhatsApp(event) {
//     event.preventDefault(); // Stops the page from refreshing

//     // 1. Get values from the inputs
//     var name = document.getElementById('clientName').value;
//     var phone = document.getElementById('clientPhone').value;

//     // 2. Your WhatsApp Number (Change this!)
//     var myNumber = "919876543210"; 

//     // 3. Create the message
//     var message = "New Callback Request!%0A" + 
//                   "Name: " + name + "%0A" + 
//                   "Phone: " + phone;

//     // 4. Open WhatsApp
//     window.open("https://wa.me/" + myNumber + "?text=" + message, '_blank');
// }
/* --- ASSETS/JS/MAIN.JS (COMPLETE VERSION) --- */

// --------------------------------------------------
// 1. STICKY NAVBAR & FLOATING LOGO LOGIC
// --------------------------------------------------
window.addEventListener('scroll', function() {
    var navbar = document.querySelector('.navbar');
    // If we scroll down more than 50px, add the shadow class
    if(window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
    } else {
        navbar.classList.remove('shadow-lg');
    }
});

// --------------------------------------------------
// 2. PRICE CALCULATOR LOGIC (For calculator.html)
// --------------------------------------------------
function calculatePrice() {
    // A. Get the HTML elements
    var sizeInput = document.getElementById('size');
    var qualityInput = document.getElementById('quality');
    var resultText = document.getElementById('final-price');
    var resultBox = document.getElementById('result-box');

    // B. Check if these elements exist (to avoid errors on other pages)
    if(sizeInput && qualityInput) {
        
        // Get values as numbers
        var sizeValue = parseInt(sizeInput.value);
        var qualityValue = parseFloat(qualityInput.value);

        // C. Validation: Did the user select options?
        if(sizeValue === 0 || qualityValue === 0) {
            alert("Please select both Apartment Size and Finish Quality.");
            return; // Stop the function here
        }

        // D. The Math
        var totalCost = sizeValue * qualityValue;

        // E. Format to Indian Currency (e.g., ₹ 5,00,000)
        var formattedCost = totalCost.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        });

        // F. Show the result
        resultText.innerText = formattedCost;
        resultBox.style.display = 'block'; // Un-hide the box
    }
}

// --------------------------------------------------
// 3. WHATSAPP LEAD FORM (For index.html)
// --------------------------------------------------
function sendLeadToWhatsApp(event) {
    // Stop the page from refreshing
    event.preventDefault(); 

    // A. Get values from the inputs
    var nameInput = document.getElementById('clientName');
    var phoneInput = document.getElementById('clientPhone');

    if(nameInput && phoneInput) {
        var name = nameInput.value;
        var phone = phoneInput.value;

        // B. Your WhatsApp Number (Update this!)
        var myNumber = "919876543210"; 

        // C. Create the message
        var message = "Hello, I am interested in an Interior Estimate.%0A" + 
                      "Name: " + name + "%0A" + 
                      "Phone: " + phone;

        // D. Open WhatsApp
        var url = "https://wa.me/" + myNumber + "?text=" + message;
        window.open(url, '_blank');
    }
}