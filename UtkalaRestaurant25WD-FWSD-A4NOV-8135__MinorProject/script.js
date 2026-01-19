// ================= FILTER MENU =================
function filterMenu(category, clickedButton) {
    const menuItems = document.querySelectorAll('.menu-item');
    const filterButtons = document.querySelectorAll('.filter-bar button');

    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));

    // Add active class to clicked button
    clickedButton.classList.add('active');

    // Show / hide menu items
    menuItems.forEach(item => {
        if (category === 'all') {
            item.style.display = 'block';
        } else if (item.classList.contains(category)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// ================= ADD TO CART (STATIC) =================
let cart = [];

function addToCart(itemName, price) {
    cart.push({ name: itemName, price: price });
    alert(itemName + " added to cart");
    console.log(cart);
}