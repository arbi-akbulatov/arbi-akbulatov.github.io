const shopDialog = document.querySelector('#shop-demo');
const shopMessages = {
    category: 'This category has no product list in the demo.',
    sale: 'There are no live offers or discounts in this demo.',
    cart: 'This is a sample product card. No item was added to a cart.',
    checkout: 'Checkout is unavailable. This demo cannot take orders or payments.',
    service: 'Payments, refunds and order tracking are unavailable in this demo.'
};

// Handle menu actions after the mobile menu has closed.
document.addEventListener('click', event => {
    const button = event.target.closest('button[data-shop-demo]');
    if (!button) return;
    const action = button.dataset.shopDemo;
    const prefix = action === 'category' ? button.textContent + ': ' : '';
    shopDialog.querySelector('#shop-message').textContent = prefix + shopMessages[action];
    shopDialog.showModal();
});

shopDialog.querySelector('button').addEventListener('click', () => shopDialog.close());
