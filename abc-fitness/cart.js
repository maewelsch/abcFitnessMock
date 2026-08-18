//cart js//

function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(id, name, price) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, qty: 1 });
  }

  saveCart(cart);
  renderCart();
  updateCartCount();
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
  renderCart();
  updateCartCount();
}

function updateCartCount() {
  const countEl = document.querySelector('.cart-count');
  if (!countEl) return;
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  countEl.textContent = totalItems;
}

function renderCart() {
  const listEl = document.querySelector('.cart-panel ul');
  const totalEl = document.querySelector('.cart-total');
  if (!listEl) return;

  const cart = getCart();
  listEl.innerHTML = '';

  if (cart.length === 0) {
    listEl.innerHTML = '<li>Your cart is empty.</li>';
  } else {
    cart.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${item.name} (x${item.qty})</span>
        <span>$${(item.price * item.qty).toFixed(2)}
          <button aria-label="Remove ${item.name} from cart" data-id="${item.id}" class="remove-item-btn">&times;</button>
        </span>
      `;
      listEl.appendChild(li);
    });
  }

  if (totalEl) {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    totalEl.textContent = `Total: $${total.toFixed(2)}`;
  }

  document.querySelectorAll('.remove-item-btn').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
  });
}

const cartToggle = document.querySelector('.cart-button');
const cartPanel = document.querySelector('.cart-panel');

if (cartToggle && cartPanel) {
  cartToggle.addEventListener('click', () => {
    const isOpen = cartPanel.classList.toggle('open');
    cartToggle.setAttribute('aria-expanded', isOpen);
  });
}

document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const { id, name, price } = btn.dataset;
    addToCart(id, name, parseFloat(price));
  });
});

updateCartCount();
renderCart();
