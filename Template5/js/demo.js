document.querySelectorAll('button[aria-haspopup="dialog"]').forEach(button => {
    const dialog = document.getElementById(button.getAttribute('aria-controls'));
    button.addEventListener('click', () => {
        const article = button.closest('article');
        if (article) {
            const title = article.querySelector('h2, h3').textContent;
            dialog.querySelector('h2').textContent = title + ' · Demo';
        }
        dialog.showModal();
    });
});

document.querySelectorAll('dialog > button').forEach(button => {
    button.addEventListener('click', () => button.closest('dialog').close());
});
