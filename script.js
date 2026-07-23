// Name:
// Section:

const products = [
    {
        name: "Laptop",
        price: 35000,
        image: "images/laptop.jpg"
    },
    {
        name: "Smartphone",
        price: 15000,
        image: "images/phone.jpg"
    },
    {
        name: "Keyboard",
        price: 1200,
        image: "images/keyboard.jpg"
    },
    {
        name: "Mouse",
        price: 800,
        image: "images/mouse.jpg"
    },
    {
        name: "Headset",
        price: 1800,
        image: "images/headset.jpg"
    },
    {
        name: "Monitor",
        price: 7000,
        image: "images/monitor.jpg"
    }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const total = document.getElementById("total");

function createCard(product) {

    return `
        <div class="card">
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>₱${product.price}</p>

            <button class="add-button">
                Add to Cart
            </button>
        </div>
    `;

}

function renderProducts() {

    let html = "";

    for (let i = 0; i < products.length; i++) {

        html += createCard(products[i]);

    }

    productList.innerHTML = html;

    const buttons = document.querySelectorAll(".add-button");

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].addEventListener("click", function () {

            addToCart(products[i]);

        });

    }

}

function addToCart(product) {

    cart.push(product);

    renderCart();

}

function renderCart() {

    if (cart.length === 0) {

        cartList.textContent = "Your cart is empty.";
        total.textContent = "Total: ₱0";

    } else {

        let html = "";
        let totalPrice = 0;

        cart.forEach(function (product) {

            html += `<p class="cart-item">${product.name} - ₱${product.price}</p>`;

            totalPrice = totalPrice + product.price;

        });

        cartList.innerHTML = html;
        total.textContent = `Total: ₱${totalPrice}`;

    }

}

renderProducts();
renderCart();