// VoltKit frontend logic - fetches products from the backend API and renders them.

async function fetchProducts() {
  const res = await fetch('/api/products');
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}

function productCard(p) {
  return `
    <article class="product-card">
      <div class="product-media">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="product-body">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-footer">
          <span class="product-price">$${p.price.toFixed(2)}</span>
          <button class="add-btn" onclick="addToCart(${p.id})">Add to cart</button>
        </div>
      </div>
    </article>`;
}

// Products page: render the full catalogue
async function renderAllProducts() {
  const grid = document.getElementById('product-grid');
  try {
    const products = await fetchProducts();
    grid.innerHTML = products.map(productCard).join('');
  } catch (e) {
    grid.innerHTML = '<p>Sorry, products could not be loaded right now.</p>';
  }
}

// Home page: render first 3 products as "popular"
async function renderFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;
  try {
    const products = await fetchProducts();
    grid.innerHTML = products.slice(0, 3).map(productCard).join('');
  } catch (e) {
    grid.innerHTML = '<p>Featured products unavailable.</p>';
  }
}

// Simple cart placeholder (no checkout - keeps the demo simple per brief)
function addToCart(id) {
  alert('Added product #' + id + ' to your cart (demo).');
}

// Contact form handler (front-end only confirmation)
function handleContact(event) {
  event.preventDefault();
  const status = document.getElementById('contact-status');
  status.textContent = 'Thank you! Your message has been received.';
  event.target.reset();
}
