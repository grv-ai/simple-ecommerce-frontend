let cart = JSON.parse(localStorage.getItem("cart")) || [];
let darkMode = localStorage.getItem("darkMode") === "true";

if (darkMode) document.body.classList.add("dark");

function toggleDarkMode() {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark")
    );
}

function addToCart(product, price) {
    cart.push({ product, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function displayCart() {
    let cartList = document.getElementById("cart");
    let totalPrice = document.getElementById("total");

    cartList.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = `
            ${item.product} - ₹${item.price}
            <button class="remove" onclick="removeItem(${index})">X</button>
        `;
        cartList.appendChild(li);
        total += item.price;
    });

    totalPrice.textContent = total;
}

function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    displayCart();
}

displayCart();
