// LocalStorage Cart Helper
function getCart() {
  return JSON.parse(localStorage.getItem("myrae_cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("myrae_cart", JSON.stringify(cart));
  if (window.updateCartBadge) window.updateCartBadge();
}

function addToCart(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  let cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  alert(`Added "${product.name}" to your cart!`);
}