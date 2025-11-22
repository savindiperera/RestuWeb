
    
document.addEventListener("DOMContentLoaded", function () {
    console.log("JavaScript Loaded!");

    const form = document.getElementById("orderForm");
    if (!form) {
        console.error("Form not found!");
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent page reload
        submitOrder();
    });
});

function submitOrder() {
    console.log("Submit button clicked!");

    // Collect form data
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const paymentMethod = document.getElementById("Payment").value;
    const cardType = document.getElementById("Card").value;
    const cardNumber = document.getElementById("cardNumber").value.trim();
    const cardName = document.getElementById("CardName").value.trim();

    // Basic validation
    if (!name || !email || !address || !phone || !paymentMethod || !cardType || !cardNumber || !cardName) {
        alert("Please fill in all required fields.");
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Invalid email format.");
        return;
    }

    // Phone number validation
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Invalid phone number (must be 10 digits).");
        return;
    }

    // Card number validation
    if (isNaN(cardNumber) || cardNumber.length < 12 || cardNumber.length > 19) {
        alert("Invalid card number (must be between 12-19 digits).");
        return;
    }

    // Hide form and show confirmation message
    document.getElementById("orderForm").style.display = "none";
    document.getElementById("orderConfirmation").style.display = "block";

    console.log("Order submitted successfully!");
}
