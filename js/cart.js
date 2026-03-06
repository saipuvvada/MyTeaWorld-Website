/**
 * Shopping Cart Logic
 * Uses localStorage to persist cart state.
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- State ---
    let cart = JSON.parse(localStorage.getItem('myTeaWorldCart')) || [];

    // --- DOM Elements ---
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartNavIcon = document.getElementById('cartNavIcon');
    const cartCountNodes = document.querySelectorAll('.cart-count');
    const cartBody = document.getElementById('cartBody');
    const subtotalNode = document.getElementById('cartSubtotal');
    const taxNode = document.getElementById('cartTax');
    const shippingNode = document.getElementById('cartShipping');
    const totalNode = document.getElementById('cartTotal');

    const TAX_RATE = 0.08; // 8% Default state tax roughly
    const FLAT_SHIPPING = 5.00;

    // --- UI Logic ---
    function openCart() {
        cartOverlay.classList.add('active');
        cartDrawer.classList.add('active');
        renderCart();
    }

    function closeCart() {
        cartOverlay.classList.remove('active');
        cartDrawer.classList.remove('active');
    }

    if (cartNavIcon) cartNavIcon.addEventListener('click', (e) => { e.preventDefault(); openCart(); });
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // --- Cart Actions ---
    function updateStorageAndUI() {
        localStorage.setItem('myTeaWorldCart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }

    function addToCart(product) {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateStorageAndUI();
        openCart(); // Show cart when added
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateStorageAndUI();
    }

    function updateQuantity(id, delta) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateStorageAndUI();
            }
        }
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountNodes.forEach(node => {
            node.innerText = totalItems;
            node.style.display = totalItems > 0 ? 'flex' : 'none';
        });
    }

    // --- Rendering ---
    function renderCart() {
        if (!cartBody) return;

        if (cart.length === 0) {
            cartBody.innerHTML = '<p class="empty-cart-msg">Your tea cart is empty.</p>';
            updateTotals(0);
            return;
        }

        let html = '';
        let subtotal = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            html += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <span class="price">$${item.price.toFixed(2)}</span>
                        <div class="qty-controls">
                            <button class="qty-btn minus" data-id="${item.id}">-</button>
                            <span class="qty">${item.quantity}</span>
                            <button class="qty-btn plus" data-id="${item.id}">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}">Remove</button>
                </div>
            `;
        });

        cartBody.innerHTML = html;
        updateTotals(subtotal);

        // Bind events to newly rendered buttons
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, -1));
        });
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, 1));
        });
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => removeFromCart(e.target.dataset.id));
        });
    }

    function updateTotals(subtotal) {
        if (!subtotalNode) return;

        const isCartEmpty = cart.length === 0;

        const tax = isCartEmpty ? 0 : subtotal * TAX_RATE;
        const shipping = isCartEmpty ? 0 : FLAT_SHIPPING;
        const total = subtotal + tax + shipping;

        subtotalNode.innerText = `$${subtotal.toFixed(2)}`;
        taxNode.innerText = `$${tax.toFixed(2)}`;
        shippingNode.innerText = `$${shipping.toFixed(2)}`;
        totalNode.innerText = `$${total.toFixed(2)}`;

        // Disable checkout if empty
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.disabled = isCartEmpty;
            checkoutBtn.style.opacity = isCartEmpty ? '0.5' : '1';
            checkoutBtn.style.cursor = isCartEmpty ? 'not-allowed' : 'pointer';
        }
    }

    // --- Bind Add To Cart Buttons on Page ---
    const addToCartButtons = document.querySelectorAll('.add-to-cart-action');
    addToCartButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Usually we stop event propagation so the wrapping link isn't clicked
            e.stopPropagation();

            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                img: btn.dataset.img
            };
            addToCart(product);
        });
    });

    // --- Bind Checkout Button ---
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                window.location.href = 'checkout.html';
            }
        });
    }

    // Initial render
    updateCartCount();
});


