"use strict";

import productInfo from "../json/products.json" with { type: "json"};
const products = productInfo;

let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let shoppingCart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

function showItems() {
    const container = document.getElementById('product-grid');

    if (!container) {
        console.error("Container element 'product-grid' not found!");
        return;
    }

    container.innerHTML = '';

    products.forEach((product) => {
        const articleItem = document.createElement('article');
        articleItem.className = 'itemCard';
        articleItem.style.backgroundImage = `url('${product.backgroundImage}')`;

        articleItem.innerHTML = `
            <button class="add-wishlist-btn">Favorite</button>
            <button class="add-cart-btn">Winkelwagen</button>
            <a href="${product.url}" class="product-link">
                <div class="containerItem">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <p>${product.price} GP</p>
                </div>
            </a>
        `;

        articleItem.querySelector('.add-wishlist-btn').addEventListener('click', () => addToWishlist(product));
        articleItem.querySelector('.add-cart-btn').addEventListener('click', () => addToCart(product));

        container.appendChild(articleItem);
    });
}

export function addToWishlist(product) {
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderWishlist();
}

export function addToCart(product) {
    shoppingCart.push(product);
    localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
    renderCart();
}

function renderWishlist() {
    const container = document.getElementById('wishListContainer');
    if (!container) return;

    container.innerHTML = '';
    wishlist.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item'; // CSS class for styling

        div.innerHTML = `
            <img src="${item.backgroundImage}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <span>${item.name}</span>
                <span>${item.price} GP</span>
            </div>
            <button class="remove-btn" data-index="${index}" data-type="wishlist">X</button>
        `;

        // Add event listener for remove button
        div.querySelector('.remove-btn').addEventListener('click', () => removeFromWishlist(index));

        container.appendChild(div);
    });

    // Calculate and display total
    const totalContainer = document.getElementById('wishlistTotal');
    if (totalContainer) {
        const total = wishlist.reduce((sum, item) => sum + parseFloat(item.price), 0);
        totalContainer.textContent = `Totaal: ${total.toFixed(2)} GP`;
    }
}

// Update renderCart to include image and remove button
function renderCart() {
    const container = document.getElementById('ShoppingCartContainer');
    if (!container) return;

    container.innerHTML = '';
    shoppingCart.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';

        div.innerHTML = `
            <img src="${item.backgroundImage}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <span>${item.name}</span>
                <span>${item.price} GP</span>
            </div>
            <button class="remove-btn" data-index="${index}" data-type="cart">X</button>
        `;

        // Add event listener for remove button
        div.querySelector('.remove-btn').addEventListener('click', () => removeFromCart(index));

        container.appendChild(div);
    });

    // Calculate and display total
    const totalContainer = document.getElementById('cartTotal');
    if (totalContainer) {
        const total = shoppingCart.reduce((sum, item) => sum + parseFloat(item.price), 0);
        totalContainer.textContent = `Totaal: ${total.toFixed(2)} GP`;
    }
}

function removeFromWishlist(index) {
    wishlist.splice(index, 1);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderWishlist();
}

function removeFromCart(index) {
    shoppingCart.splice(index, 1);
    localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
    renderCart();
}

function setupClearButtons() {
    const wishlistBtn = document.getElementById('wishListButton');
    const cartBtn = document.getElementById('ShoppingCartButton');

    if (wishlistBtn) {
        wishlistBtn.textContent = "Clear Favorites";
        wishlistBtn.addEventListener('click', () => {
            wishlist = [];
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            renderWishlist();
        });
    }

    if (cartBtn) {
        cartBtn.textContent = "Clear Cart";
        cartBtn.addEventListener('click', () => {
            shoppingCart = [];
            localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
            renderCart();
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    showItems();
    setupClearButtons();
    renderWishlist();
    renderCart();
});