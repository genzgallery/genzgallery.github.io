const grid = document.getElementById('grid');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');

// মডাল এলিমেন্ট
const imageModal = document.getElementById('imageModal');
const detailsModal = document.getElementById('detailsModal');
const mainModalImg = document.getElementById('mainModalImg');
const orderWaBtn = document.getElementById('orderWaBtn');
const orderMsgBtn = document.getElementById('orderMsgBtn');
const orderFbBtn = document.getElementById('orderFbBtn');
const detailsBtn = document.getElementById('detailsBtn');

let currentCategory = 'all';
let currentProduct = null;

// ১. রেন্ডার প্রোডাক্ট
function renderProducts(list) {
  grid.innerHTML = '';
  
  if (!list || list.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No products found in this category.</p>';
    return;
  }

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.onclick = () => openImageModal(p);
    
    let imgSrc = 'https://via.placeholder.com/300?text=No+Image';
    if (p.images && p.images.length > 0) {
      imgSrc = p.images[0];
    }

    card.innerHTML = `
      <img src="${imgSrc}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/300?text=No+Image'">
      <div class="card-body">
        <h3>${p.name}</h3>
        <div class="price">৳${p.price}</div>
        <button class="view-details-btn">View Details</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ২. ছবির মডাল ওপেন (মাল্টিপল ইমেজ স্লাইডারসহ)
function openImageModal(product) {
  currentProduct = product;
  const images = (product.images && product.images.length > 0) ? product.images : ['https://via.placeholder.com/400?text=No+Image'];
  
  const mainImg = document.getElementById('mainModalImg');
  const thumbContainer = document.getElementById('thumbnailContainer');
  
  // প্রথম ছবি সেট করা
  mainImg.src = images[0]; 
  
  // থাম্বনেইল তৈরি করা
  if (thumbContainer) {
    thumbContainer.innerHTML = ''; // আগের থাম্বনেইল মুছে ফেলা
    if (images.length > 1) {
      images.forEach((imgSrc, index) => {
        const thumb = document.createElement('img');
        thumb.src = imgSrc;
        if (index === 0) thumb.classList.add('active'); // প্রথম ছবিটি হাইলাইট
        
        // থাম্বনেইলে ক্লিক করলে বড় ছবি পরিবর্তন হবে
        thumb.onclick = (e) => {
          e.stopPropagation(); // মডাল বন্ধ হওয়া রোধ করতে
          mainImg.src = imgSrc;
          
          // অ্যাক্টিভ ক্লাস পরিবর্তন
          const allThumbs = thumbContainer.querySelectorAll('img');
          allThumbs.forEach(t => t.classList.remove('active'));
          thumb.classList.add('active');
        };
        thumbContainer.appendChild(thumb);
      });
    }
  }

  setupOrderLinks(product);
  imageModal.classList.add('show');
}
// ৩. অর্ডার বাটনের লিংক তৈরি
function setupOrderLinks(product) {
  const text = `Hi GenZ Gallery, I want to order:\n\nProduct: ${product.name}\nPrice: ৳${product.price}\n\nMy details:\nName: \nPhone: \nAddress: `;
  
  if(orderWaBtn) orderWaBtn.href = `https://wa.me/${contacts.whatsapp}?text=${encodeURIComponent(text)}`;
  if(orderMsgBtn) orderMsgBtn.href = `https://m.me/${contacts.messenger}`;
  if(orderFbBtn) orderFbBtn.href = `https://www.facebook.com/GenZGallery.bd`;
}

// ৪. ডিটেইলস বাটনে ক্লিক করলে
if (detailsBtn) {
  detailsBtn.onclick = () => {
    if (!currentProduct) return;
    
    document.getElementById('detailTitle').textContent = currentProduct.name;
    document.getElementById('detailPrice').textContent = `৳${currentProduct.price}`;
    document.getElementById('detailDesc').textContent = currentProduct.desc || 'No description available.';
    
    let sizesText = 'N/A';
    if (currentProduct.sizes && currentProduct.sizes.length > 0) {
      sizesText = currentProduct.sizes.join(', ');
    }
    document.getElementById('detailSizes').textContent = sizesText;
    
    const statusEl = document.getElementById('detailStatus');
    statusEl.textContent = currentProduct.status || 'In Stock';
    statusEl.className = currentProduct.status === 'Out of Stock' ? 'status-outstock' : 'status-instock';

    imageModal.classList.remove('show');
    detailsModal.classList.add('show');
  };
}

// ৫. ফিল্টারিং
function applyFilters() {
  let filtered = [...products];

  // ক্যাটাগরি ফিল্টার (সবকিছু ছোট হাতের অক্ষরে মিলানো হবে)
  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category && p.category.toLowerCase() === currentCategory.toLowerCase());
  }
  
  // সার্চ ফিল্টার
  if (searchInput) {
    const query = searchInput.value.toLowerCase();
    if (query) {
      filtered = filtered.filter(p => p.name && p.name.toLowerCase().includes(query));
    }
  }

  // সর্টিং
  if (sortSelect) {
    const sortBy = sortSelect.value;
    if (sortBy === 'price_asc') filtered.sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

// ৬. ইভেন্ট লিসেনার
if (searchInput) searchInput.addEventListener('input', applyFilters);
if (sortSelect) sortSelect.addEventListener('change', applyFilters);

const closeImgModal = document.getElementById('closeImgModal');
const closeDetailsModal = document.getElementById('closeDetailsModal');
if (closeImgModal) closeImgModal.onclick = () => imageModal.classList.remove('show');
if (closeDetailsModal) closeDetailsModal.onclick = () => detailsModal.classList.remove('show');

window.onclick = (e) => { 
  if (e.target === imageModal) imageModal.classList.remove('show'); 
  if (e.target === detailsModal) detailsModal.classList.remove('show'); 
};

// ⭐️⭐️⭐️ ক্যাটাগরি ফিল্টার ফাংশন (গ্লোবাল)
window.filterByCategory = function(cat) {
  console.log("Category clicked:", cat); // ব্রাউজারের Console-এ দেখা যাবে
  
  currentCategory = cat;
  
  // ফিল্টার অ্যাপ্লাই করা
  let filtered = [...products];
  if (currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category && p.category.toLowerCase() === currentCategory.toLowerCase());
  }
  
  // সার্চ বক্স যদি কিছু লেখা থাকে, সেটাও মিলিয়ে দেখা
  const searchInput = document.getElementById('search');
  if (searchInput && searchInput.value) {
    const query = searchInput.value.toLowerCase();
    filtered = filtered.filter(p => p.name && p.name.toLowerCase().includes(query));
  }
  
  // রেন্ডার করা
  renderProducts(filtered);
  
  // প্রোডাক্ট সেকশনে স্ক্রল করে নিয়ে যাওয়া
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
};

// ৭. প্রথমবার লোড
applyFilters();

// =========================================
// PREMIUM MOUSE TRACKING ANIMATION
// =========================================
document.addEventListener('mousemove', (e) => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const x = e.clientX;
    const y = e.clientY;
    hero.style.setProperty('--mouse-x', `${x}px`);
    hero.style.setProperty('--mouse-y', `${y}px`);
  }
});

// মোবাইলে টাচ করার সময়ও গ্লো মুভ করবে
document.addEventListener('touchmove', (e) => {
  const hero = document.querySelector('.hero');
  if (hero && e.touches.length > 0) {
    const x = e.touches[0].clientX;
    const y = e.touches[0].clientY;
    hero.style.setProperty('--mouse-x', `${x}px`);
    hero.style.setProperty('--mouse-y', `${y}px`);
  }
}, { passive: true });