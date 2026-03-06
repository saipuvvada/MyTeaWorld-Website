/**
 * Checkout Logic
 * Reads from localStorage to display order summary.
 * Handles the mock checkout form submission.
 */

document.addEventListener('DOMContentLoaded', () => {

    const cart = JSON.parse(localStorage.getItem('myTeaWorldCart')) || [];

    // Redirect if cart is empty
    if (cart.length === 0) {
        window.location.href = 'browse.html';
        return;
    }

    const itemsContainer = document.getElementById('checkoutItems');
    const chkSubtotal = document.getElementById('chkSubtotal');
    const chkTax = document.getElementById('chkTax');
    const chkShipping = document.getElementById('chkShipping');
    const chkTotal = document.getElementById('chkTotal');

    const TAX_RATE = 0.08;
    const FLAT_SHIPPING = 5.00;

    let subtotal = 0;
    let html = '';

    cart.forEach(item => {
        subtotal += (item.price * item.quantity);
        html += `
            <div class="checkout-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="chk-item-info">
                    <h4>${item.name}</h4>
                    <p>Qty: ${item.quantity} | $${(item.price * item.quantity).toFixed(2)}</p>
                </div>
            </div>
        `;
    });

    itemsContainer.innerHTML = html;

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax + FLAT_SHIPPING;

    chkSubtotal.innerText = `$${subtotal.toFixed(2)}`;
    chkTax.innerText = `$${tax.toFixed(2)}`;
    chkShipping.innerText = `$${FLAT_SHIPPING.toFixed(2)}`;
    chkTotal.innerText = `$${total.toFixed(2)}`;

    // Handle Form Submission
    const checkoutForm = document.getElementById('checkoutForm');
    const successModal = document.getElementById('successModal');
    const returnHomeBtn = document.getElementById('returnHomeBtn');

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show success modal
        successModal.classList.add('active');

        // Clear the cart
        localStorage.removeItem('myTeaWorldCart');
    });

    returnHomeBtn.addEventListener('click', (e) => {
        // Normal navigation to index.html handles the rest
    });
});
