/**
 * Product Detail Page Interactive Logic
 * Handles image gallery switching and Add to Cart quantity multiplier
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Image Gallery ---
    const mainImg = document.getElementById('mainProductImg');
    const thumbs = document.querySelectorAll('.thumbnail-strip .thumb');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function () {
            // Remove active class from all
            thumbs.forEach(t => t.classList.remove('active'));
            // Add to clicked
            this.classList.add('active');

            // Swap out the main image source smoothly
            mainImg.style.opacity = 0;
            setTimeout(() => {
                mainImg.src = this.src;
                mainImg.style.opacity = 1;
            }, 300);
        });
    });

    // --- Quantity & Price Controller ---
    const qtyInput = document.getElementById('prodQty');
    const btnMinus = document.getElementById('prodMinus');
    const btnPlus = document.getElementById('prodPlus');

    const addToCartBtn = document.getElementById('mainAddToCartBtn');
    const btnPriceTotal = document.getElementById('btnPriceTotal');

    const basePrice = parseFloat(addToCartBtn.dataset.price);

    function updateDisplay() {
        const qty = parseInt(qtyInput.value);
        const total = (basePrice * qty).toFixed(2);
        btnPriceTotal.textContent = `$${total}`;
    }

    btnMinus.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val > 1) {
            qtyInput.value = val - 1;
            updateDisplay();
        }
    });

    btnPlus.addEventListener('click', () => {
        let val = parseInt(qtyInput.value);
        if (val < parseInt(qtyInput.max)) {
            qtyInput.value = val + 1;
            updateDisplay();
        }
    });

    // Handle Custom Add To Cart injection
    addToCartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const qty = parseInt(qtyInput.value);

        // Grab from dataset
        const product = {
            id: addToCartBtn.dataset.id,
            name: addToCartBtn.dataset.name,
            price: basePrice,
            img: addToCartBtn.dataset.img,
            quantity: qty // Note: the cart.js addToCart currently auto-adds 1 if new, or +=1 if exists. 
            // We need to bypass cart.js default single-add behavior for this specific button.
        };

        // Custom Add to Cart Logic since we need a specific quantity
        let cart = JSON.parse(localStorage.getItem('myTeaWorldCart')) || [];
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += product.quantity;
        } else {
            cart.push(product);
        }

        localStorage.setItem('myTeaWorldCart', JSON.stringify(cart));

        // Force cart.js to recognize the change and open the drawer
        // We do this by triggering a storage event or reloading the UI directly
        const cartOverlay = document.getElementById('cartOverlay');
        const cartDrawer = document.getElementById('cartDrawer');

        if (cartOverlay && cartDrawer && typeof window.updateCartCount !== 'undefined') {
            // If cart.js exposes these (it doesn't globally). 
            // Workaround: reload the page to show the open cart, 
            // OR set a flag in localStorage to open cart on load.
            sessionStorage.setItem('myTeaWorldOpenCart', 'true');
            window.location.reload();
        } else {
            // Easiest seamless way without refactoring cart.js scoping:
            sessionStorage.setItem('myTeaWorldOpenCart', 'true');
            window.location.reload();
        }
    });
});
