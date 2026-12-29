document.querySelectorAll('button[aria-haspopup="dialog"]').forEach(button => {
    const dialog = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => dialog.showModal());
});

document.querySelectorAll('dialog > button').forEach(button => {
    button.addEventListener('click', () => button.closest('dialog').close());
});
