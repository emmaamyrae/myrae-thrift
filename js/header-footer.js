document.addEventListener("DOMContentLoaded", () => {
  // Render Header
  const headerContainer = document.getElementById("main-header");
  if (headerContainer) {
    headerContainer.innerHTML = `
      <nav class="bg-amber-900 text-amber-50 sticky top-0 z-50 shadow-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="index.html" class="flex items-center gap-2 font-bold text-xl tracking-wide">
            <span class="bg-amber-500 text-amber-950 px-2 py-1 rounded text-sm uppercase">Myrae</span>
            <span>Thrift</span>
          </a>

          <div class="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="index.html" class="hover:text-amber-300">Home</a>
            <a href="shop.html?cat=all" class="hover:text-amber-300">All Thrift Finds</a>
            <a href="shop.html?cat=seniors" class="hover:text-amber-300">Seniors & Adaptive</a>
            <a href="shop.html?cat=adults" class="hover:text-amber-300">Adults</a>
            <a href="shop.html?cat=youth" class="hover:text-amber-300">Youth & Teens</a>
            <a href="shop.html?cat=kids" class="hover:text-amber-300">Kids & Toddlers</a>
            <a href="about.html" class="hover:text-amber-300">About Us</a>
          </div>

          <div class="flex items-center gap-4">
            <a href="cart.html" class="relative p-2 text-amber-100 hover:text-amber-300">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
              <span id="cart-badge" class="absolute -top-1 -right-1 bg-amber-500 text-amber-950 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">0</span>
            </a>
          </div>
        </div>
      </nav>
    `;
  }

  // Render Footer
  const footerContainer = document.getElementById("main-footer");
  if (footerContainer) {
    footerContainer.innerHTML = `
      <footer class="bg-amber-950 text-amber-200 mt-16 border-t border-amber-900 py-10">
        <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-white font-bold text-lg mb-2">Myrae Thrift</h3>
            <p class="text-xs text-amber-300 leading-relaxed">Quality, inclusive, mid-range thrift clothing for every age group and gender—from infants and youth to working adults and seniors.</p>
          </div>
          <div>
            <h4 class="text-white font-semibold text-sm mb-3">Quick Links</h4>
            <ul class="space-y-1 text-xs text-amber-300">
              <li><a href="shop.html?cat=all" class="hover:underline">Shop All Products</a></li>
              <li><a href="shop.html?cat=seniors" class="hover:underline">Adaptive & Senior Wear</a></li>
              <li><a href="about.html" class="hover:underline">About Myrae Thrift</a></li>
              <li><a href="cart.html" class="hover:underline">View Shopping Cart</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-semibold text-sm mb-3">Customer Support</h4>
            <p class="text-xs text-amber-300">Email: support@myraethrift.com</p>
            <p class="text-xs text-amber-300 mt-1">Phone: <a href="tel:+254716943350" class="hover:underline">+254 716 943 350</a></p>
            <p class="text-xs text-amber-300 mt-1"><a href="https://wa.me/254716943350" target="_blank" rel="noopener noreferrer" class="hover:underline">Chat with us on WhatsApp</a></p>
            <p class="text-xs text-amber-300 mt-1">Pay with M-Pesa, Card, or Mobile Wallet</p>
          </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 mt-8 pt-4 border-t border-amber-900 text-center text-xs text-amber-400">
          © ${new Date().getFullYear()} Myrae Thrift. All rights reserved.
        </div>
      </footer>
    `;
  }

  // Update Cart Count
  updateCartBadge();
});

function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("myrae_cart") || "[]");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById("cart-badge");
  if (badge) badge.textContent = count;
}