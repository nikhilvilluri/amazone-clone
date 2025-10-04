
const products = [
  {
    "id": 1,
    "title": "Smartphone",
    "desc": "High quality Smartphone ready for daily use.",
    "price": 44999,
    "rating": 4.6,
    "category": "electronics",
    "prime": true,
    "img": "assets/smartphone.png"
  },
  {
    "id": 2,
    "title": "Laptop",
    "desc": "High quality Laptop ready for daily use.",
    "price": 89999,
    "rating": 4.5,
    "category": "electronics",
    "prime": true,
    "img": "assets/laptop.png"
  },
  {
    "id": 3,
    "title": "Wireless Headphones",
    "desc": "High quality Wireless Headphones ready for daily use.",
    "price": 2499,
    "rating": 4.4,
    "category": "electronics",
    "prime": true,
    "img": "assets/headphones.png"
  },
  {
    "id": 4,
    "title": "Bluetooth Speaker",
    "desc": "High quality Bluetooth Speaker ready for daily use.",
    "price": 3499,
    "rating": 4.3,
    "category": "electronics",
    "prime": false,
    "img": "assets/bluetooth-speaker.png"
  },
  {
    "id": 5,
    "title": "Smartwatch",
    "desc": "High quality Smartwatch ready for daily use.",
    "price": 1299,
    "rating": 4.2,
    "category": "electronics",
    "prime": true,
    "img": "assets/smart-watch.png"
  },
  {
    "id": 6,
    "title": "DSLR Camera",
    "desc": "High quality DSLR Camera ready for daily use.",
    "price": 54999,
    "rating": 4.7,
    "category": "electronics",
    "prime": false,
    "img": "assets/DSLR-camera.png"
  },
  {
    "id": 7,
    "title": "PlayStation-5",
    "desc": "High quality Gaming Console ready for daily use.",
    "price": 59999,
    "rating": 4.8,
    "category": "electronics",
    "prime": false,
    "img": "assets/PS-5.png"
  },
  {
    "id": 8,
    "title": "Wireless Mouse",
    "desc": "High quality Wireless Mouse ready for daily use.",
    "price": 699,
    "rating": 4.0,
    "category": "electronics",
    "prime": true,
    "img": "assets/mouse.png"
  },
  {
    "id": 9,
    "title": "Mechanical Keyboard",
    "desc": "High quality Mechanical Keyboard ready for daily use.",
    "price": 3999,
    "rating": 4.5,
    "category": "electronics",
    "prime": true,
    "img": "assets/keyboard.png"
  },
  {
    "id": 10,
    "title": "4K Monitor",
    "desc": "High quality 4K Monitor ready for daily use.",
    "price": 18999,
    "rating": 4.4,
    "category": "electronics",
    "prime": false,
    "img": "assets/4k-monitor.png"
  },
  {
    "id": 11,
    "title": "Running Shoes",
    "desc": "High quality Running Shoes ready for daily use.",
    "price": 4999,
    "rating": 4.2,
    "category": "fashion",
    "prime": true,
    "img": "assets/shoes.png"
  },
  {
    "id": 12,
    "title": "Casual T-Shirt",
    "desc": "High quality Casual T-Shirt ready for daily use.",
    "price": 799,
    "rating": 4.1,
    "category": "fashion",
    "prime": false,
    "img": "assets/t-shirt.png"
  },
  {
    "id": 13,
    "title": "Leather Jacket",
    "desc": "High quality Leather Jacket ready for daily use.",
    "price": 6999,
    "rating": 4.6,
    "category": "fashion",
    "prime": true,
    "img": "assets/jacket.png"
  },
  {
    "id": 14,
    "title": "Sunglasses",
    "desc": "High quality Sunglasses ready for daily use.",
    "price": 1299,
    "rating": 4.0,
    "category": "accessories",
    "prime": false,
    "img": "assets/sunglasses.png"
  },
  {
    "id": 15,
    "title": "Backpack",
    "desc": "High quality Backpack ready for daily use.",
    "price": 2599,
    "rating": 4.3,
    "category": "accessories",
    "prime": true,
    "img": "assets/backpack.png"
  },
  {
    "id": 16,
    "title": "Cookware Set",
    "desc": "High quality Cookware Set ready for daily use.",
    "price": 3999,
    "rating": 4.1,
    "category": "home",
    "prime": false,
    "img": "assets/kitchen-set.png"
  },
  {
    "id": 17,
    "title": "Stainless Kettle",
    "desc": "High quality Stainless Kettle ready for daily use.",
    "price": 1299,
    "rating": 4.2,
    "category": "home",
    "prime": false,
    "img": "assets/kettel.png"
  },
  {
    "id": 18,
    "title": "Vacuum Cleaner",
    "desc": "High quality Vacuum Cleaner ready for daily use.",
    "price": 8999,
    "rating": 4.3,
    "category": "home",
    "prime": true,
    "img": "assets/vaccum.png"
  },
  {
    "id": 19,
    "title": "Desk Lamp",
    "desc": "High quality Desk Lamp ready for daily use.",
    "price": 1499,
    "rating": 4.0,
    "category": "home",
    "prime": false,
    "img": "assets/lamp.png"
  },
  {
    "id": 20,
    "title": "Notebook Pack",
    "desc": "High quality Notebook Pack ready for daily use.",
    "price": 299,
    "rating": 3.9,
    "category": "books",
    "prime": false,
    "img": "assets/books.png"
  }
];

let cart = {};

function $(sel){ return document.querySelector(sel) }
function $all(sel){ return Array.from(document.querySelectorAll(sel)) }

function renderProducts(list){
  const grid = $('#productsGrid');
  grid.innerHTML = '';
  const tpl = document.getElementById('productCardTpl');
  list.forEach(p=>{
    const node = tpl.content.cloneNode(true);
    node.querySelector('.card-img').src = p.img;
    node.querySelector('.card-title').textContent = p.title;
    node.querySelector('.card-desc').textContent = p.desc;
    node.querySelector('.price').textContent = p.price;
    node.querySelector('.rating').textContent = p.rating;
    const addBtn = node.querySelector('.addBtn');
    addBtn.addEventListener('click', ()=> addToCart(p.id));
    const detailBtn = node.querySelector('.detailBtn');
    detailBtn.addEventListener('click', ()=> showDetails(p));
    grid.appendChild(node);
  });
}

function showDetails(p){
  alert(p.title + "\n\n" + p.desc + "\nPrice: ₹" + p.price + "\nRating: " + p.rating);
}

function addToCart(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  cart[id] = cart[id] || { ...p, qty:0 };
  cart[id].qty += 1;
  updateCartUI();
}

function updateCartUI(){
  const itemsDiv = $('#cartItems');
  itemsDiv.innerHTML = '';
  let total = 0, count=0;
  Object.values(cart).forEach(item=>{
    count += item.qty;
    total += item.qty * item.price;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" />
      <div style="flex:1">
        <div><strong>${item.title}</strong></div>
        <div class="small">₹${item.price} x ${item.qty}</div>
        <div style="margin-top:6px">
          <button data-id="${item.id}" class="inc">+</button>
          <button data-id="${item.id}" class="dec">-</button>
          <button data-id="${item.id}" class="rem">Remove</button>
        </div>
      </div>
    `;
    itemsDiv.appendChild(div);
  });
  $('#cartTotal').textContent = total;
  $('#cartCount').textContent = count;
  $all('.inc').forEach(b=> b.addEventListener('click', e=> { const id=+e.target.dataset.id; cart[id].qty++; updateCartUI(); }));
  $all('.dec').forEach(b=> b.addEventListener('click', e=> { const id=+e.target.dataset.id; cart[id].qty--; if(cart[id].qty<=0) delete cart[id]; updateCartUI(); }));
  $all('.rem').forEach(b=> b.addEventListener('click', e=> { const id=+e.target.dataset.id; delete cart[id]; updateCartUI(); }));
}

function initEvents(){
  renderProducts(products);
  document.getElementById('categories').addEventListener('click', (e)=>{ if(e.target && e.target.matches('li')){ $all('#categories li').forEach(li=>li.classList.remove('active')); e.target.classList.add('active'); applyFilters(); } });
  $('#searchBtn').addEventListener('click', applyFilters);
  $('#searchInput').addEventListener('keyup', (e)=> { if(e.key==='Enter') applyFilters(); });
  $('#cartBtn').addEventListener('click', ()=> $('#cartDrawer').classList.toggle('hidden'));
  $('#closeCartBtn').addEventListener('click', ()=> $('#cartDrawer').classList.add('hidden'));
  $('#checkoutBtn').addEventListener('click', ()=> alert('Checkout — demo only.'));
  $('#sortSelect').addEventListener('change', applyFilters);
  $('#primeOnly').addEventListener('change', applyFilters);
}

function applyFilters(){
  const active = document.querySelector('#categories li.active');
  const cat = active ? active.dataset.cat : 'all';
  const q = $('#searchInput').value.trim().toLowerCase();
  const primeOnly = $('#primeOnly').checked;
  let list = products.filter(p=>{
    if(cat!=='all' && p.category !== cat) return false;
    if(primeOnly && !p.prime) return false;
    if(q && !(p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))) return false;
    return true;
  });

  const sort = $('#sortSelect').value;
  if(sort==='price-asc') list.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc') list.sort((a,b)=>b.price-a.price);
  if(sort==='rating-desc') list.sort((a,b)=>b.rating-b.rating);

  renderProducts(list);
}

document.addEventListener('DOMContentLoaded', ()=> { initEvents(); });
