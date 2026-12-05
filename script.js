// ================= CART =================

let cart = [];


// Add product to cart
function addToCart(name, price) {

    const existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(name + " added to your cart!");
}


// Update cart
function updateCart() {

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    document.getElementById("cartCount").textContent = count;

    displayCart();
}


// Display cart
function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        cartTotal.textContent = "UGX 0";

        return;
    }


    let html = "";

    let total = 0;


    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;


        html += `

            <div class="cart-item">

                <div>

                    <strong>${item.name}</strong>

                    <br>

                    <small>
                        ${item.quantity} ×
                        UGX ${item.price.toLocaleString()}
                    </small>

                </div>

                <div>

                    <strong>
                        UGX ${itemTotal.toLocaleString()}
                    </strong>

                    <br>

                    <button
                        onclick="removeFromCart(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    cartItems.innerHTML = html;

    cartTotal.textContent =
        "UGX " + total.toLocaleString();

}


// Remove product
function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


// Open cart
function openCart() {

    updateCart();

    document.getElementById("cartModal")
        .style.display = "flex";

}


// Close cart
function closeCart() {

    document.getElementById("cartModal")
        .style.display = "none";

}


// ================= SEARCH =================

function searchProducts() {

    const search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();


    const products =
        document.querySelectorAll(".product-card");


    products.forEach(product => {

        const name =
            product
            .querySelector("h3")
            .textContent
            .toLowerCase();


        if (name.includes(search)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


// ================= FILTER =================

function filterProducts(category, button) {

    const products =
        document.querySelectorAll(".product-card");


    // Remove active state
    document.querySelectorAll(".category")
        .forEach(btn => {
            btn.classList.remove("active");
        });


    button.classList.add("active");


    products.forEach(product => {

        if (
            category === "all" ||
            product.dataset.category === category
        ) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


// ================= LOGIN =================

function openLogin() {

    document.getElementById("loginModal")
        .style.display = "flex";

}


function closeLogin() {

    document.getElementById("loginModal")
        .style.display = "none";

}


function login() {

    alert(
        "Login will be connected to the Node.js + MySQL backend."
    );

}


// ================= REGISTER =================

function openRegister() {

    closeLogin();

    document.getElementById("registerModal")
        .style.display = "flex";

}


function closeRegister() {

    document.getElementById("registerModal")
        .style.display = "none";

}


function register() {

    alert(
        "Registration will be connected to the Node.js + MySQL backend."
    );

}


// ================= CHECKOUT =================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }


    alert(
        "Checkout will be connected to the PoultryConnect payment system."
    );

}


// ================= CLOSE MODAL WHEN CLICKING OUTSIDE =================

window.onclick = function(event) {

    const modals =
        document.querySelectorAll(".modal");


    modals.forEach(modal => {

        if (event.target === modal) {

            modal.style.display = "none";

        }

    });

};