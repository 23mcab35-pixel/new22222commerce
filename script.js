console.log("NEXORA WEBSITE LOADED");

const cartButtons = document.querySelectorAll('.add-cart');

cartButtons.forEach(button => {
button.addEventListener('click', () => {
button.innerHTML = 'Added ✓';
button.classList.remove('btn-dark');
button.classList.add('btn-success');

setTimeout(() => {
button.innerHTML = 'Add';
button.classList.remove('btn-success');
button.classList.add('btn-dark');
},2000);
});
});