
const products = [
    {
        id: 1,
        name: "Women's Stylish Kurti",
        price: 499,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e8?w=500"
    },
    {
        id: 2,
        name: "Men's Casual Shirt",
        price: 599,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500"
    },
    {
        id: 3,
        name: "Wireless Headphones",
        price: 899,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 1299,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 5,
        name: "Home Decoration",
        price: 399,
        category: "Home",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500"
    },
    {
        id: 6,
        name: "Beauty Products",
        price: 299,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500"
    }
];

let cart = [];

const productList = document.getElementById("product-list");

// Display products
function displayProducts(items) {
    productList.innerHTML = "";

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}"
                     alt="${product.name}">

                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">₹${product.price}</p>

                    <button onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

// Add to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

// Update cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    totalElement.textContent = total;
    cartCount.textContent = count;
}

// Change quantity
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// Remove product
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Category filter
function filterCategory(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            p => p.category === category
        );

        displayProducts(filtered);
    }
}

// Search products
document.getElementById("search").addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filtered);
});

// Checkout demo
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully! (Demo only)");

    cart = [];
    updateCart();
}

// Initial display
displayProducts(products);
