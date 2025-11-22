let ProductStorage = [];

console.log("Fetching XML data...");

fetch("http://127.0.0.1:5500/menu.xml") 
    .then(response => response.text())
    .then(xmlText => {
        let parser = new DOMParser();
        let xmlDoc = parser.parseFromString(xmlText, "text/xml");

        let categories = xmlDoc.querySelectorAll("category");

        categories.forEach(category => {
            let categoryName = category.getAttribute("name"); 
            let items = category.querySelectorAll("item"); 

            let categoryProducts = Array.from(items).map(item => ({
                Name: item.getElementsByTagName("name")[0]?.textContent.trim(),
                Price: parseFloat(item.getElementsByTagName("price")[0]?.textContent.trim()),
                Image: item.getElementsByTagName("image")[0]?.textContent.trim(),
                Ingredients: item.getElementsByTagName("ingredients")[0]?.textContent.trim(),
                Addtocart: item.getElementsByTagName("addtocart")[0]?.textContent.trim(),
            }));

            ProductStorage.push({ category: categoryName, products: categoryProducts });
        });

        console.log("Products loaded:", ProductStorage);
        renderProducts(ProductStorage);
    })
    .catch(error => console.error("Error loading XML:", error));

function addToCart(item) {
    let cart = localStorage.getItem("cart") || "";
    let newItem = `${item.Name}|${item.Name}|LKR ${item.Price.toFixed(2)}|1`;

    let items = cart.split(";").filter(Boolean);
    let found = false;

    items = items.map(existingItem => {
        let parts = existingItem.split("|");
        if (parts[0] === item.Name) {
            parts[3] = parseInt(parts[3]) + 1;
            found = true;
            return parts.join("|");
        }
        return existingItem;
    });

    if (!found) {
        items.push(newItem);
    }

    localStorage.setItem("cart", items.join(";"));
    updateCartCounter();
}

function updateCartCounter() {
    let cart = localStorage.getItem("cart");
    let count = 0;
    
    if (cart && cart !== "") {
        count = cart.split(";").filter(Boolean)
                   .reduce((total, item) => total + parseInt(item.split("|")[3]), 0);
    }
    
    let counter = document.getElementById("cart-counter");
    if (counter) {
        counter.textContent = count;
    }
}

function renderProducts(productsData) {
    document.querySelectorAll(".product-grid").forEach(grid => grid.innerHTML = "");

    productsData.forEach(categoryData => {
        let categoryName = categoryData.category;
        let productGrid;

        switch (categoryName) {
            case "Hot Beverages":
                productGrid = document.querySelector("#hot-beverages .product-grid");
                break;
            case "Cold Beverages":
                productGrid = document.querySelector("#cold-beverages .product-grid");
                break;
            case "Fresh Juices":
                productGrid = document.querySelector("#fresh-juices .product-grid");
                break;
            case "Soups":
                productGrid = document.querySelector("#soups .product-grid");
                break;
            case "Burgers":
                productGrid = document.querySelector("#burgers .product-grid");
                break;
            case "Pasta Board":
                productGrid = document.querySelector("#pasta-board .product-grid");
                break;
            case "Fried Rice Bar":
                productGrid = document.querySelector("#friedrice-bar .product-grid");
                break;
            case "Noodles Bar":
                productGrid = document.querySelector("#noodles-bar .product-grid");
                break;
            case "Roti Board":
                productGrid = document.querySelector("#roti-board .product-grid");
                break;
            case "Sri Lankan Curry":
                productGrid = document.querySelector("#srilankan-curry .product-grid");
                break;
            case "Indian Curry":
                productGrid = document.querySelector("#indian-curry .product-grid");
                break;
            case "Pizza Corner":
                productGrid = document.querySelector("#pizza-corner .product-grid");
                break;
            case "Chinese Corner":
                productGrid = document.querySelector("#chinese-corner .product-grid");
                break;
            case "Desserts":
                productGrid = document.querySelector("#desserts .product-grid");
                break;
            default:
                return;
        }

        categoryData.products.forEach(item => {
            let productDiv = document.createElement("div");
            productDiv.classList.add("productDiv");

            let ProductImage = document.createElement("img");
            ProductImage.classList.add("productimg");
            ProductImage.src = item.Image;
            ProductImage.alt = item.Name;

            let ProductName = document.createElement("p");
            ProductName.classList.add("productname");
            ProductName.textContent = item.Name;

            let ProductDescription = document.createElement("p");
            ProductDescription.classList.add("productdescription");
            ProductDescription.textContent = item.Ingredients;

            let ProductPrice = document.createElement("p");
            ProductPrice.classList.add("productprice");
            ProductPrice.textContent = "LKR " + item.Price.toFixed(2);

            let ProductAddtocart = document.createElement("p");
            ProductAddtocart.classList.add("productaddtocart");
            ProductAddtocart.textContent = "Add to Cart";
            ProductAddtocart.addEventListener("click", function() {
                let confirmAdd = confirm(`Add ${item.Name} to cart?`);
                if (confirmAdd) {
                    addToCart(item);
                    alert(`${item.Name} added to cart!`);
                }
            });

            productDiv.appendChild(ProductName);
            productDiv.appendChild(ProductImage);
            productDiv.appendChild(ProductDescription);
            productDiv.appendChild(ProductPrice);
            productDiv.appendChild(ProductAddtocart);

            productGrid.appendChild(productDiv);
        });
    });
}

document.addEventListener("DOMContentLoaded", function() {
    updateCartCounter();
    
    const categoryFilter = document.querySelector("#categoryFilter");
    if (categoryFilter) {
        categoryFilter.addEventListener("change", function() {
            let selectedCategory = this.value;
            document.querySelectorAll("section").forEach(section => {
                section.style.display = (selectedCategory === "all" || section.id === selectedCategory) 
                    ? "block" 
                    : "none";
            });
        });
    }
});