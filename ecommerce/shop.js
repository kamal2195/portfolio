const products = [
    { 
        id: 1, 
        name: "Solar Power Bank", 
        price: 49.99, 
        image: "images/i1.jpg" // Path to your local file
    },
    { 
        id: 2, 
        name: "Smart Weather Sensor", 
        price: 25.00, 
        image: "images/i3.jpg" // Path to your local file
    },
    { 
        id: 3, 
        name: "tablet", 
        price: 120.50, 
        image: "images/i2.jpg" // Path to your local file
    }
];


let cartCount = 0;
const productGrid = document.getElementById('product-grid');
const cartDisplay = document.getElementById('cart-count');

// Clear the grid first to prevent duplicates/flickering
productGrid.innerHTML = "";

products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    
    productCard.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <button type="button">Add to Cart</button>
    `;
    
    productGrid.appendChild(productCard);
});

function addToCart() {
    cartCount++;
    if (cartDisplay) cartDisplay.innerText = cartCount;

    const cart = document.querySelector(".cart");
    if (cart) {
        cart.classList.add("shake");
        setTimeout(() => {
            cart.classList.remove("shake");
        }, 400);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const cartCounter = document.querySelector('strong');
    const buttons = document.querySelectorAll('button');
    let count = cartCount;

    if (buttons.length === 0) {
        console.error("No buttons found! Check if your buttons are actually <button> tags.");
    }

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            addToCart();
            count = cartCount;

            if (cartCounter) {
                cartCounter.innerText = count;
            }

            const originalColor = button.style.backgroundColor;
            button.style.backgroundColor = "#27ae60";
            setTimeout(() => {
                button.style.backgroundColor = originalColor;
            }, 300);
        });
    });
});