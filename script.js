const grid = document.getElementById('grid');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');
const modal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');

let currentCategory = 'all';

// ১. রেন্ডার প্রোডাক্ট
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
    
    const imgSrc = p.images && p.images.length > 0 ? p.images[0] : 'https://via.placeholder.com/300?text=No+Image';

    card.innerHTML = `
      <img src="${imgSrc}" alt="${p.name}" loading="lazy">
      <div class="card-body">
        <span class="category-tag">${p.category}</span>
        <h3>${p.name}</h3>
        <div class="price">৳${p.price}</div>
        <button class="view-details-btn">View Details</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ২. মডাল ওপেন ও ছবির গ্যালারি
function openModal(product) {
  const mainImg = document.getElementById('modalImg');
  const thumbContainer = document.getElementById('thumbnailContainer');
  
  const images = (product.images && product.images.length > 0) ? product.images : ['https://via.placeholder.com/400?text=No+Image'];
  mainImg.src = images[0];
  mainImg.classList.remove('zoomed');

  // থাম্বনেইল তৈরি
  thumbContainer.innerHTML = '';
  if (images.length > 1) {
    images.forEach((imgSrc, index) => {
      const thumb = document.createElement('img');
      thumb.src = imgSrc;
      if (index === 0) thumb.classList.add('active');
      
      thumb.onclick = (e) => {
        e.stopPropagation();
        mainImg.src = imgSrc;
        mainImg.classList.remove('zoomed');
        document.querySelectorAll('.thumbnail-container img').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      };
      thumbContainer.appendChild(thumb);
    });
  }

  // জুম ফাংশন
  mainImg.onclick = () => {
    mainImg.classList.toggle('zoomed');
  };

  // টেক্সট ডেটা
  document.getElementById('modalTitle').textContent = product.name;
  document.getElementById('modalPrice').textContent = `৳${product.price}`;
  document.getElementById('modalDesc').textContent = product.desc;
  
  document.getElementById('modalSizes').textContent = product.sizes ? product.sizes.join(', ') : 'N/A';
  const statusEl = document.getElementById('modalStatus');
  statusEl.textContent = product.status || 'In Stock';
  statusEl.className = product.status === 'Out of Stock' ? 'status-outstock' : 'status-instock';

  // WhatsApp & Messenger লিংক
  const text = `Hi GenZ Gallery, I want to order:\n\nProduct: ${product.name}\nPrice: ৳${product.price}\n\nMy details:\nName: \nPhone: \nAddress: `;
  document.getElementById('modalWaBtn').href = `https://wa.me/${contacts.whatsapp}?text=${encodeURIComponent(text)}`;
  document.getElementById('modalMsgBtn').href = `https://m.me/${contacts.messenger}`;

  modal.classList.add('show');
}

// ৩. ফিল্টারিং
function applyFilters() {
  let filtered = [...products];

  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  const query = searchInput.value.toLowerCase();
  if (query) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(query));
  }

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

function filterByCategory(cat) {
  currentCategory = cat;
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  applyFilters();
}

document.getElementById('footerWaBtn').href = `https://wa.me/${contacts.whatsapp}`;

// ৫. লোড
renderProducts(products);