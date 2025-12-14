
import productInfo from "../json/products.json" with { type: "json"};
import { addToCart, addToWishlist } from "./shop&wishlist.js";

const products = productInfo;

document.addEventListener('DOMContentLoaded', () => {
    // Determine which product this page represents
    const currentPath = window.location.pathname;
    const currentFilename = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    const decodedFilename = decodeURIComponent(currentFilename);

    const product = products.find(p => p.url.endsWith(decodedFilename));

    if (!product) {
        console.error("Product not found for filename:", decodedFilename);
        return;
    }

    // Attach listeners to buttons
    const wishlistBtn = document.getElementById('addToWishlistBtn');
    const cartBtn = document.getElementById('addToCartBtn');

    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', () => {
            addToWishlist(product);
            alert(`Added ${product.name} to Favorites!`);
        });
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            addToCart(product);
            alert(`Added ${product.name} to Cart!`);
        });
    }
});
