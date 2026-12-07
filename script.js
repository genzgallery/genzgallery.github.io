// ====== গ্রিড রেন্ডার ======
const grid = document.getElementById('grid');
const empty = document.getElementById('empty');
const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const sortSelect = document.getElementById('sort');

// ক্যাটাগরি অপশন তৈরি
const categories = [...new Set(products.map(p => p.category))];
categories.forEach(cat => {
  const opt = document.createElement('option');
  opt.value = cat;
  opt.textContent = cat;
  categorySelect.appendChild(opt);
});

// ====== রেন্ডার ফাংশন ======
function render(list) {
  grid.innerHTML = '';
  if (list.length === 0) {
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  list.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.animationDelay = `${i * 0.06}s`;

    const waText = encodeURIComponent(
      `আসসালামু আলাইকুম, আমি "${p.name}" (৳${p.price}) অর্ডার করতে চাই।`
    );
    const waLink = `https://wa.me/${contacts.whatsapp}?text=${waText}`;

    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}"
        onerror="this.src='https://via.placeholder.com/400x400/E8E0D5/6B7F5E?text=No+Image'">
      <div class="card-body">
        <span class="category">${p.category}</span>
        <h3>${p.name}</h3>
        <div class="price">৳${p.price}</div>
        <p>${p.description}</p>
        <a href="${waLink}" target="_blank" class="order-btn">WhatsApp-এ অর্ডার করুন</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ====== ফিল্টার + সার্চ + সর্ট ======
function applyFilters() {
  let list = [...products];

  const q = searchInput.value.trim().toLowerCase();
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q));

  if (categorySelect.value) list = list.filter(p => p.category === categorySelect.value);

  const sort = sortSelect.value;
  if (sort === 'price_asc')  list.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'name')       list.sort((a, b) => a.name.localeCompare(b.name));

  render(list);
}

searchInput.addEventListener('input', applyFilters);
categorySelect.addEventListener('change', applyFilters);
sortSelect.addEventListener('change', applyFilters);

// ====== যোগাযোগের লিংক ======
document.getElementById('waBtn').href =
  `https://wa.me/${contacts.whatsapp}?text=${encodeURIComponent('আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।')}`;
document.getElementById('igBtn').href = `https://instagram.com/${contacts.instagram}`;
document.getElementById('msgBtn').href = `https://m.me/${contacts.messenger}`;
document.getElementById('callBtn').href = `tel:${contacts.phone}`;
// স্টিকি বাটন লিংক
document.getElementById('stickyWaBtn').href = 
  `https://wa.me/${contacts.whatsapp}?text=${encodeURIComponent('আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।')}`;
document.getElementById('stickyCallBtn').href = `tel:${contacts.phone}`;
// ====== প্রথমবার রেন্ডার ======
render(products);


