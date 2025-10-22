let cart = JSON.parse(localStorage.getItem('cart')) || [];
function addProductDirect(name, price, qty = 1) {
    if (isNaN(qty) || qty < 1) qty = 1;
    let existing = cart.find(item => item.name === name);
    if (existing) existing.qty += qty;
    else cart.push({ name, price, qty });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart!`);
    if (document.getElementById('cart-items')) loadCart();
}
function loadCart() {
    const cartDiv = document.getElementById('cart-items');
    const totalEl = document.getElementById('total');
    const waBtn = document.getElementById('whatsapp-order');
    if (!cartDiv) return;
    cartDiv.innerHTML = '';
    let total = 0;
    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty.</p>";
        totalEl.innerText = '';
        waBtn.style.display = 'none';
        return;
    }
    cart.forEach((item, index) => {
        let qty = parseInt(item.qty);
        if (isNaN(qty) || qty < 1) qty = 1;
        item.qty = qty;
        const itemTotal = item.price * qty;
        total += itemTotal;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `<span>${item.name}</span> - ₹${item.price} x <input type="number" min="1" value="${item.qty}" class="qty-input" data-index="${index}"> = <span class="item-total">₹${itemTotal}</span>`;
        cartDiv.appendChild(div);
    });
    totalEl.innerText = `Total: ₹${total}`;
    waBtn.style.display = 'inline-block';
    const whatsappNumber = '916281190519';
    let message = '🧺 New Milk Order\n\n';
    cart.forEach(item => {
        message += `${item.name} x ${item.qty} = ₹${item.price * item.qty}\n`;
    });
    message += `\nTotal: ₹${total}\nThank you! Please confirm my order.`;
    waBtn.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    document.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', e => {
            const idx = parseInt(e.target.dataset.index);
            let newQty = parseInt(e.target.value);
            if (isNaN(newQty) || newQty < 1) newQty = 1;
            cart[idx].qty = newQty;
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
        });
    });
    localStorage.setItem('cart', JSON.stringify(cart));
}
document.addEventListener('DOMContentLoaded', loadCart);
// Clear Cart button
const clearBtn = document.getElementById('clear-cart');
if (clearBtn) {
    clearBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear the cart?')) {
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
        }
    });
}
