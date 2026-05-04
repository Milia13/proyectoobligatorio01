const cart = [];
const cartEmpty = document.querySelector(".cart-empty");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const clearCart = document.getElementById("clear-cart");
const checkoutCart = document.getElementById("checkout-cart");

function formatPrice(price) {
  return "$" + price.toLocaleString("es-AR");
}

function renderCart() {
  cartItems.innerHTML = "";

  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h3 class="h6 mb-1">${item.name}</h3>
        <p class="small mb-0">${formatPrice(item.price)} x ${item.quantity}</p>
      </div>
      <strong>${formatPrice(item.price * item.quantity)}</strong>
    `;
    cartItems.appendChild(row);
  });

  cartEmpty.classList.toggle("hidden", cart.length > 0);
  cartTotal.textContent = formatPrice(total);
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const product = cart.find((item) => item.name === name);

    if (product) {
      product.quantity += 1;
    } else {
      cart.push({
        name: name,
        price: Number(button.dataset.price),
        image: button.dataset.image,
        quantity: 1,
      });
    }

    renderCart();
  });
});

clearCart.addEventListener("click", () => {
  cart.length = 0;
  renderCart();
});

checkoutCart.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Tu carrito esta vacio.");
    return;
  }

  alert("Gracias por tu compra. Pendulo se comunicara para coordinar la entrega.");
});

renderCart();
