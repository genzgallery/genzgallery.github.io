const grid = document.getElementById('grid');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');
const modal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');

let currentCategory = 'all';

// ১. রেন্ডার ফাংশন
function renderProducts(list) {
  grid.innerHTML = '';
  if (list.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No products found.</p>';
    return;
  }

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.onclick = () => openModal(p);
    
    // চেক করা হচ্ছে ছবি আছে কিনা, না থাকলে প্লেসহোল্ডার দেখাবে
    const imgSrc = p.images && p.images.length > 0 ? p.images[0] : 'https://via.placeholder.com/300?text=No+Image';

    card.innerHTML = `
      <img src="${imgSrc}" alt="${p.name}" loading="lazy">
      <div class="card-body">
        <span class="category-tag">${p.category}</span>
        <h3>${p.name}</h3>
        <div class="price">৳${p.price}</div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ২. মডাল ওপেন
function openModal(product) {
  document.getElementById('modalImg').src = (product.images && product.images.length > 0) ? product.images[0] : 'https://via.placeholder.com/400?text=No+Image';
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalPrice').textContent = `৳${product.price}`;
  document.getElementById('modalDesc').textContent = product.desc;
  
  // সাইজ এবং স্ট্যাটাস
  document.getElementById('modalSizes').textContent = product.sizes ? product.sizes.join(', ') : 'N/A';
  const statusEl = document.getElementById('modalStatus');
  statusEl.textContent = product.status || 'In Stock';
  statusEl.className = product.status === 'Out of Stock' ? 'status-outstock' : 'status-instock';

  // হোয়াটসঅ্যাপ ও মেসেঞ্জার লিংক তৈরি
  const text = `Hi GenZ Gallery, I want to order:\n\nProduct: ${product.name}\nPrice: ৳${product.price}\n\nMy details:\nName: \nPhone: \nAddress: `;
  document.getElementById('modalWaBtn').href = `https://wa.me/${contacts.whatsapp}?text=${encodeURIComponent(text)}`;
  document.getElementById('modalMsgBtn').href = `https://m.me/${contacts.messenger}`;

  modal.classList.add('show');
}

// ৩. ফিল্টারিং এবং সর্টিং
function applyFilters() {
  let filtered = [...products];

  // ক্যাটাগরি ফিল্টার
  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  // সার্চ ফিল্টার
  const query = searchInput.value.toLowerCase();
  if (query) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(query));
  }

  // সর্টিং
  const sortBy = sortSelect.value;
  if (sortBy === 'price_asc') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'price_desc') filtered.sort((a, b) => b.price - a.price);

  renderProducts(filtered);
}

// ৪. ইভেন্ট লিসেনার
searchInput.addEventListener('input', applyFilters);
sortSelect.addEventListener('change', applyFilters);
closeModal.onclick = () => modal.classList.remove('show');
modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('show'); };

// ক্যাটাগরি কার্ডে ক্লিক করলে
function filterByCategory(cat) {
  currentCategory = cat;
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  applyFilters();
}

// ফুটার হোয়াটসঅ্যাপ লিংক
document.getElementById('footerWaBtn').href = `https://wa.me/${contacts.whatsapp}`;

// ৫. প্রথমবার লোড
renderProducts(products);