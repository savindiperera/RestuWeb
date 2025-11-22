// document.addEventListener("DOMContentLoaded", function () {
//     loadCart();
// });

// function loadCart() {
//     let cart = localStorage.getItem("cart");
//     let cartItemsContainer = document.getElementById("cart-items");
//     let totalPriceElement = document.getElementById("total-price");

//     cartItemsContainer.innerHTML = ""; // Clear the cart before rendering

//     if (!cart || cart === "") {
//         cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>"; // Updated message
//         totalPriceElement.textContent = "Total: LKR 0.00"; // Initialize total price as 0
//         return;
//     }

//     let cartItems = cart.split(";").map(item => item.split("|")); // Convert string to array
//     let total = 0;

//     // Loop through each cart item to render
//     cartItems.forEach((item, index) => {
//         let [id, name, price, quantity] = item;
//         let itemTotal = parseFloat(price) * parseInt(quantity); // Price without LKR
//         total += itemTotal;

//         let row = document.createElement("div"); // Changed to div for flexibility in styling

//         row.innerHTML = `
//             <div class="cart-item">
//                 <span>${name}</span>
//                 <span>${price}</span>
//                 <div>
//                     <button onclick="updateQuantity(${index}, -1)">-</button>
//                     <span>${quantity}</span>
//                     <button onclick="updateQuantity(${index}, 1)">+</button>
//                 </div>
//                 <span>LKR ${itemTotal.toFixed(2)}</span>
//                 <button onclick="removeFromCart(${index})" class="remove-btn">X</button>
//             </div>
//         `;

//         cartItemsContainer.appendChild(row);
//     });

//     totalPriceElement.textContent = `Total: LKR ${total.toFixed(2)}`;
// }

// function updateQuantity(index, change) {
//     let cart = localStorage.getItem("cart").split(";");
//     let itemParts = cart[index].split("|");
//     let newQuantity = parseInt(itemParts[3]) + change;

//     if (newQuantity <= 0) {
//         removeFromCart(index); // Remove the item if quantity reaches 0
//     } else {
//         itemParts[3] = newQuantity;
//         cart[index] = itemParts.join("|");
//         localStorage.setItem("cart", cart.join(";"));
//         loadCart(); // Reload the cart after update
//     }
// }

// function removeFromCart(index) {
//     let cart = localStorage.getItem("cart").split(";");
//     cart.splice(index, 1); // Remove the item at the given index
//     localStorage.setItem("cart", cart.join(";"));
//     loadCart(); // Reload the cart after removal
// }

// document.getElementById("checkout-btn").addEventListener("click", function () {
//     let cart = localStorage.getItem("cart");

//     if (!cart || cart === "") {
//         alert("Your cart is empty. Add some items before checking out!");
//         return;
//     }

//     window.location.href = "restuform.html"; // Redirect to checkout page
// });

document.addEventListener("DOMContentLoaded", function () {
    loadCart();
});

function loadCart() {
    let cart = localStorage.getItem("cart");
    let cartItemsContainer = document.getElementById("cart-items");
    let totalPriceElement = document.getElementById("total-price");

    cartItemsContainer.innerHTML = ""; // Clear the cart before rendering

    if (!cart || cart === "") {
        cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
        totalPriceElement.textContent = "Total: LKR 0.00"; // Initialize total price as 0
        return;
    }

    let cartItems = cart.split(";").map(item => item.split("|"));
    let total = 0;

    // Loop through each cart item to render
    cartItems.forEach((item, index) => {
        let [id, name, price, quantity] = item;

        // Remove "LKR " from price and parse it as a float
        let priceValue = parseFloat(price.replace("LKR ", "").trim());
        let quantityValue = parseInt(quantity);
        
        // Ensure price and quantity are valid numbers
        if (isNaN(priceValue) || isNaN(quantityValue)) {
            console.error("Invalid price or quantity for item:", item);
            return;
        }

        let itemTotal = priceValue * quantityValue;
        total += itemTotal;

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${name}</td>
            <td>${price}</td>
            <td>
                <button onclick="updateQuantity(${index}, -1)">-</button>
                <span>${quantity}</span>
                <button onclick="updateQuantity(${index}, 1)">+</button>
            </td>
            <td>LKR ${itemTotal.toFixed(2)}</td>
            <td><button onclick="removeFromCart(${index})" class="remove-btn">X</button></td>
        `;

        cartItemsContainer.appendChild(row);
    });

    totalPriceElement.textContent = `Total: LKR ${total.toFixed(2)}`;
}

function updateQuantity(index, change) {
    let cart = localStorage.getItem("cart").split(";");
    let itemParts = cart[index].split("|");
    let newQuantity = parseInt(itemParts[3]) + change;

    if (newQuantity <= 0) {
        removeFromCart(index); // Remove the item if quantity reaches 0
    } else {
        itemParts[3] = newQuantity;
        cart[index] = itemParts.join("|");
        localStorage.setItem("cart", cart.join(";"));
        loadCart(); // Reload the cart after update
    }
}

function removeFromCart(index) {
    let cart = localStorage.getItem("cart").split(";");
    cart.splice(index, 1); // Remove the item at the given index
    localStorage.setItem("cart", cart.join(";"));
    loadCart(); // Reload the cart after removal
}

document.getElementById("checkout-btn").addEventListener("click", function () {
    let cart = localStorage.getItem("cart");

    if (!cart || cart === "") {
        alert("Your cart is empty. Add some items before checking out!");
        return;
    }

    window.location.href = "restuform.html"; // Redirect to checkout page
});

