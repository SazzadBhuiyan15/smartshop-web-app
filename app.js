const PRODUCTS = [
  {id:1,name:'Wireless Headphones',category:'Audio',price:3499},
  {id:2,name:'Bluetooth Speaker',category:'Audio',price:2799},
  {id:3,name:'Smart Watch',category:'Wearables',price:4999},
  {id:4,name:'Fitness Band',category:'Wearables',price:1999},
  {id:5,name:'USB-C Fast Charger',category:'Accessories',price:899},
  {id:6,name:'Laptop Stand',category:'Accessories',price:1499},
  {id:7,name:'Mechanical Keyboard',category:'Computing',price:5499},
  {id:8,name:'Wireless Mouse',category:'Computing',price:1299}
];
let cart = JSON.parse(localStorage.getItem('smartshop_cart') || '{}');
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem('smartshop_cart', JSON.stringify(cart));

function renderProducts() {
  const q = $('search').value.toLowerCase(), cat = $('category').value;
  $('products').innerHTML = PRODUCTS
    .filter(p => p.name.toLowerCase().includes(q) && (!cat || p.category === cat))
    .map(p => `<article class="card"><h3>${p.name}</h3><p>${p.category}</p><p><strong>BDT ${p.price.toLocaleString()}</strong></p><button onclick="addToCart(${p.id})">Add to cart</button></article>`)
    .join('') || '<p>No products found.</p>';
}
function renderCart() {
  const entries = Object.entries(cart);
  $('cartCount').textContent = entries.reduce((s,[,qty]) => s + qty, 0);
  let total = 0;
  $('cartItems').innerHTML = entries.map(([id, qty]) => {
    const p = PRODUCTS.find(x => x.id == id); total += p.price * qty;
    return `<p>${p.name} x ${qty} = BDT ${(p.price*qty).toLocaleString()}
      <button onclick="changeQty(${id},1)">+</button>
      <button onclick="changeQty(${id},-1)">-</button></p>`;
  }).join('') || '<p>Cart is empty.</p>';
  $('cartTotal').textContent = total.toLocaleString();
}
function addToCart(id) { cart[id] = (cart[id] || 0) + 1; save(); renderCart(); }
function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  save(); renderCart();
}
[...new Set(PRODUCTS.map(p => p.category))].forEach(c => {
  const o = document.createElement('option'); o.value = o.textContent = c; $('category').appendChild(o);
});
$('search').addEventListener('input', renderProducts);
$('category').addEventListener('change', renderProducts);
$('cartBtn').addEventListener('click', () => { $('cartPanel').hidden = !$('cartPanel').hidden; });
$('checkoutBtn').addEventListener('click', () => {
  if (!Object.keys(cart).length) { $('checkoutMsg').textContent = 'Your cart is empty.'; return; }
  $('checkoutMsg').textContent = 'Order placed (demo). Thank you for shopping with SmartShop.';
  cart = {}; save(); renderCart();
});
renderProducts(); renderCart();
