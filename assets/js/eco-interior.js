/* ===== ECO INTERIOR BALI SPECIFIC JAVASCRIPT ===== */

// Product data
const products = [
    {
        id: 1,
        name: "Sofa Modern L-Shape",
        category: "living",
        price: "Rp 8.500.000",
        description: "Sofa L-shape modern dengan bahan berkualitas tinggi dan desain elegan",
        image: "assets/images/download.jpg",
        features: [
            "Material kulit premium berkualitas tinggi",
            "Desain L-shape yang ergonomis",
            "Bingkai kayu solid yang tahan lama",
            "Bantal removable dengan cover yang bisa dicuci",
            "Garansi 2 tahun untuk bingkai",
            "Gratis pengiriman dan pemasangan"
        ]
    },
    {
        id: 2,
        name: "Tempat Tidur King Size",
        category: "bedroom",
        price: "Rp 12.000.000",
        description: "Tempat tidur king size dengan headboard mewah dan storage terintegrasi",
        image: "assets/images/download.jpg",
        features: [
            "Headboard dengan padding premium",
            "Storage terintegrasi di bawah tempat tidur",
            "Bingkai kayu jati solid berkualitas tinggi",
            "Ukuran 180x200 cm (King Size)",
            "Sistem penyimpanan sliding yang mudah",
            "Garansi 3 tahun untuk bingkai"
        ]
    },
    {
        id: 3,
        name: "Meja Makan Minimalis",
        category: "dining",
        price: "Rp 4.500.000",
        description: "Meja makan minimalis dengan 6 kursi, cocok untuk keluarga modern",
        image: "assets/images/download.jpg",
        features: [
            "Meja kayu solid dengan finishing natural",
            "6 kursi ergonomis dengan padding nyaman",
            "Desain minimalis yang timeless",
            "Ukuran meja 160x80 cm",
            "Kursi dengan backrest yang nyaman",
            "Gratis pengiriman dan assembly"
        ]
    },
    {
        id: 4,
        name: "Lemari Pakaian 3 Pintu",
        category: "bedroom",
        price: "Rp 6.800.000",
        description: "Lemari pakaian 3 pintu dengan sistem sliding dan pencahayaan LED",
        image: "assets/images/download.jpg",
        features: [
            "3 pintu dengan sistem sliding smooth",
            "Lampu LED otomatis saat pintu dibuka",
            "Material HPL premium anti gores",
            "Rak adjustable dan hanger stainless",
            "Laci safety dengan kunci",
            "Finishing doff anti fingerprint"
        ]
    },
    {
        id: 5,
        name: "Set Kursi Tamu",
        category: "living",
        price: "Rp 15.000.000",
        description: "Set kursi tamu lengkap dengan meja kopi dan TV stand",
        image: "assets/images/download.jpg",
        features: [
            "1 sofa 3-seater + 2 single chair",
            "Meja kopi kaca tempered premium",
            "TV stand dengan cable management",
            "Busa empuk high-density",
            "Kaki kayu solid anti rayap",
            "Cover kain premium anti noda"
        ]
    },
    {
        id: 6,
        name: "Meja Kerja Executive",
        category: "office",
        price: "Rp 3.200.000",
        description: "Meja kerja executive dengan storage dan kabel management",
        image: "assets/images/download.jpg",
        features: [
            "Meja lebar 160x70 cm",
            "Laci lockable + kabinet samping",
            "Slot kabel terintegrasi",
            "Finishing wood pattern premium",
            "Kaki anti gores dan anti slip",
            "Beban maksimal 120 kg"
        ]
    },
    {
        id: 7,
        name: "Set Kursi Makan",
        category: "dining",
        price: "Rp 5.500.000",
        description: "Set kursi makan 4 kursi dengan meja bundar elegan",
        image: "assets/images/download.jpg",
        features: [
            "Meja bundar kayu solid Ø110 cm",
            "4 kursi busa empuk",
            "Finishing natural tahan lembab",
            "Kaki anti slip",
            "Desain ergonomis nyaman",
            "Mudah dibersihkan"
        ]
    },
    {
        id: 8,
        name: "Gazebo Outdoor",
        category: "outdoor",
        price: "Rp 18.000.000",
        description: "Gazebo outdoor dengan atap transparan dan furniture terintegrasi",
        image: "assets/images/download.jpg",
        features: [
            "Rangka kayu ulin tahan cuaca",
            "Atap polycarbonate UV protection",
            "Bangku built-in + meja",
            "Finishing outdoor grade",
            "Paku dan mur stainless anti karat",
            "Termasuk pemasangan"
        ]
    },
    {
        id: 9,
        name: "Kursi Kantor Ergonomic",
        category: "office",
        price: "Rp 2.800.000",
        description: "Kursi kantor ergonomic dengan lumbar support dan adjustable height",
        image: "assets/images/download.jpg",
        features: [
            "Lumbar support adjustable",
            "Armrest 3D (naik, turun, geser)",
            "Gaslift class-3 up to 150kg",
            "Mesh breathable anti panas",
            "Roda PU anti baret lantai",
            "Recline hingga 135°"
        ]
    },
    {
        id: 10,
        name: "Set Furniture Kamar Anak",
        category: "bedroom",
        price: "Rp 7.500.000",
        description: "Set furniture kamar anak lengkap dengan tempat tidur, meja belajar, dan lemari",
        image: "assets/images/download.jpg",
        features: [
            "Tempat tidur single + laci bawah",
            "Meja belajar + rak buku",
            "Lemari 2 pintu compact",
            "Cat water-based aman untuk anak",
            "Ujung aman (rounded corners)",
            "Mudah dirakit"
        ]
    },
    {
        id: 11,
        name: "Sofa Bed Multifungsi",
        category: "living",
        price: "Rp 6.200.000",
        description: "Sofa bed multifungsi yang bisa diubah menjadi tempat tidur",
        image: "assets/images/download.jpg",
        features: [
            "Cepat berubah ke mode tidur",
            "Storage tersembunyi",
            "Kain anti noda dan mudah dibersihkan",
            "Bantalan busa tebal",
            "Rangka besi kokoh",
            "Kaki lipat stabil"
        ]
    },
    {
        id: 12,
        name: "Set Furniture Taman",
        category: "outdoor",
        price: "Rp 9.800.000",
        description: "Set furniture taman dengan meja dan kursi tahan cuaca",
        image: "assets/images/download.jpg",
        features: [
            "Meja + 4 kursi rotan sintetis",
            "Rangka aluminium anti karat",
            "Bantalan water resistant",
            "Kaki adjustable untuk permukaan tidak rata",
            "Ringan namun kokoh",
            "Cover pelindung gratis"
        ]
    },
    {
        id: 13,
        name: "Kursi Gaming Premium",
        category: "office",
        price: "Rp 4.200.000",
        description: "Kursi gaming premium dengan lumbar support dan headrest adjustable",
        image: "assets/images/download.jpg",
        features: [
            "Bantalan lumbar & headrest memory foam",
            "Armrest 4D",
            "Rangka baja tebal",
            "Tilt-lock mechanism",
            "Roda besar senyap",
            "Kulit PU premium anti mengelupas"
        ]
    },
    {
        id: 14,
        name: "Meja Rias Modern",
        category: "bedroom",
        price: "Rp 3.500.000",
        description: "Meja rias modern dengan cermin LED dan storage terintegrasi",
        image: "assets/images/download.jpg",
        features: [
            "Cermin LED adjustable brightness",
            "Laci velvet organizer",
            "Bangku empuk included",
            "Top table anti gores",
            "Soft-close hinges",
            "Cable management rapi"
        ]
    },
    {
        id: 15,
        name: "Sofa Sectional 3 Seater",
        category: "living",
        price: "Rp 12.500.000",
        description: "Sofa sectional 3 seater dengan material premium dan desain kontemporer",
        image: "assets/images/download.jpg",
        features: [
            "Modular bisa diatur posisi",
            "Busa HR density tinggi",
            "Kain woven premium adem",
            "Kaki kayu solid finishing walnut",
            "Jahit double-stitch kuat",
            "Garansi busa 1 tahun"
        ]
    }
];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeEcoInteriorFeatures();
    initializeProductGrid();
    initializeSearchAndFilter();
    initializeProductInteractions();
    initializeContactForm();
    initializePreOrderModal();
});

// ===== ECO INTERIOR SPECIFIC FEATURES =====
function initializeEcoInteriorFeatures() {
    // Add Eco Interior specific navigation highlighting
    const currentPage = window.location.pathname;
    if (currentPage.includes('eco-interior.html')) {
        const ecoLink = document.querySelector('a[href="eco-interior.html"]');
        if (ecoLink) {
            ecoLink.classList.add('active');
        }
    }
    
    // Initialize category cards interaction
    initializeCategoryCards();
}

// ===== PRODUCT GRID INITIALIZATION =====
function initializeProductGrid() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    // Render initial products
    renderProducts(products);
}

function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <h3>Tidak ada produk yang ditemukan</h3>
                <p>Coba gunakan kata kunci lain atau pilih kategori yang berbeda</p>
                <button class="btn btn-primary" onclick="clearFilters()">Hapus Filter</button>
            </div>
        `;
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">
        </div>
        <div class="product-content">
            <div class="product-category">${getCategoryName(product.category)}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price}</div>
            <div class="product-actions">
                <button class="btn-preorder" onclick="preorderProduct('${product.name}')">
                    Pre-order
                </button>
                <button class="btn-details" onclick="showProductDetails(${product.id})">
                    Detail
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function getCategoryName(category) {
    const categoryNames = {
        'living': 'Living Room',
        'bedroom': 'Bedroom',
        'dining': 'Dining',
        'office': 'Office',
        'outdoor': 'Outdoor'
    };
    return categoryNames[category] || category;
}

// ===== SEARCH AND FILTER FUNCTIONALITY =====
function initializeSearchAndFilter() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    // Filter functionality
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Filter products
            const category = this.dataset.category;
            filterProducts(category);
        });
    });
}

function handleSearch() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        renderProducts(products);
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts);
}

function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
        return;
    }
    
    const filteredProducts = products.filter(product => product.category === category);
    renderProducts(filteredProducts);
}

function clearFilters() {
    const searchInput = document.getElementById('search-input');
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    // Clear search
    if (searchInput) {
        searchInput.value = '';
    }
    
    // Reset filter tabs
    filterTabs.forEach(tab => tab.classList.remove('active'));
    filterTabs[0].classList.add('active'); // Activate 'all' tab
    
    // Render all products
    renderProducts(products);
}

// ===== PRODUCT INTERACTIONS =====
function initializeProductInteractions() {
    // Add hover effects to product cards
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.product-card')) {
            const card = e.target.closest('.product-card');
            card.style.transform = 'translateY(-8px)';
            card.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('.product-card')) {
            const card = e.target.closest('.product-card');
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
        }
    });
}

// ===== PREORDER FUNCTIONALITY =====
function preorderProduct(productName, productPrice = null) {
    // Find product data
    const product = products.find(p => p.name === productName);
    if (!product) {
        showNotification('Produk tidak ditemukan', 'error');
        return;
    }
    
    // Check if we're inside a product detail modal
    const productModal = document.querySelector('.product-modal');
    if (productModal) {
        // Close product detail modal first
        closeProductDetailModal();
        
        // Wait for animation to complete, then show pre-order modal
        setTimeout(() => {
            showPreOrderModal(product);
        }, 300);
    } else {
        // Show pre-order modal directly
        showPreOrderModal(product);
    }
}

// ===== PRODUCT DETAIL MODAL MANAGEMENT =====
function closeProductDetailModal() {
    const productModal = document.querySelector('.product-modal');
    if (productModal) {
        productModal.style.animation = 'fadeOut 0.3s ease';
        document.body.classList.remove('modal-open'); // Remove class to restore scroll
        setTimeout(() => {
            productModal.remove();
        }, 300);
    }
}

// ===== PRE-ORDER MODAL FUNCTIONALITY =====
function showPreOrderModal(product) {
    const modal = document.getElementById('preorder-modal');
    if (!modal) return;
    
    // Populate product data
    const productTypeInput = document.getElementById('product-type');
    const productPriceInput = document.getElementById('product-price');
    const totalPriceInput = document.getElementById('total-price');
    
    if (productTypeInput) productTypeInput.value = product.name;
    if (productPriceInput) productPriceInput.value = product.price;
    
    // Calculate initial total
    updateTotalPrice();
    
    // Show modal
    modal.classList.add('show');
    document.body.classList.add('modal-open'); // Add class for better scroll prevention
    
    // Focus first input
    const firstInput = modal.querySelector('input[type="email"]');
    if (firstInput) {
        setTimeout(() => firstInput.focus(), 300);
    }
}

function hidePreOrderModal() {
    const modal = document.getElementById('preorder-modal');
    if (!modal) return;
    
    modal.classList.add('fade-out');
    document.body.classList.remove('modal-open'); // Remove class to restore scroll
    
    setTimeout(() => {
        modal.classList.remove('show', 'fade-out');
        resetPreOrderForm();
    }, 300);
}

function resetPreOrderForm() {
    const form = document.getElementById('preorder-form');
    if (!form) return;
    
    form.reset();
    
    // Clear validation errors
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.remove());
    
    const errorGroups = form.querySelectorAll('.form-group.error');
    errorGroups.forEach(group => group.classList.remove('error'));
    
    // Reset product fields
    const productTypeInput = document.getElementById('product-type');
    const productPriceInput = document.getElementById('product-price');
    const totalPriceInput = document.getElementById('total-price');
    
    if (productTypeInput) productTypeInput.value = '';
    if (productPriceInput) productPriceInput.value = '';
    if (totalPriceInput) totalPriceInput.value = '';
}

// ===== PRE-ORDER FORM FUNCTIONALITY =====
function initializePreOrderModal() {
    const modal = document.getElementById('preorder-modal');
    const form = document.getElementById('preorder-form');
    const closeBtn = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel-order');
    const quantityInput = document.getElementById('product-quantity');
    
    if (!modal || !form) return;
    
    // Close modal events
    if (closeBtn) {
        closeBtn.addEventListener('click', hidePreOrderModal);
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', hidePreOrderModal);
    }
    
    // Close on overlay click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            hidePreOrderModal();
        }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            hidePreOrderModal();
        }
    });
    
    // Quantity change handler
    if (quantityInput) {
        quantityInput.addEventListener('input', updateTotalPrice);
    }
    
    // Form validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validatePreOrderField(this);
        });
        
        input.addEventListener('input', function() {
            clearPreOrderFieldError(this);
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handlePreOrderSubmission();
    });
}

function updateTotalPrice() {
    const priceInput = document.getElementById('product-price');
    const quantityInput = document.getElementById('product-quantity');
    const totalInput = document.getElementById('total-price');
    
    if (!priceInput || !quantityInput || !totalInput) return;
    
    const priceText = priceInput.value;
    const quantity = parseInt(quantityInput.value) || 1;
    
    // Use helper function to parse Indonesian currency
    const price = parseIndonesianCurrency(priceText);
    const total = price * quantity;
    
    // Format total with Indonesian number format
    const formattedTotal = formatCurrency(total);
    totalInput.value = formattedTotal;
}

function formatCurrency(amount) {
    // Ensure amount is a valid number
    const numAmount = parseInt(amount) || 0;
    
    // Format with Indonesian locale and add currency symbol
    // Indonesian locale uses dots as thousand separators
    return 'Rp ' + numAmount.toLocaleString('id-ID');
}

// Helper function to parse Indonesian currency format
function parseIndonesianCurrency(currencyString) {
    if (!currencyString) return 0;
    
    // Remove all non-digit characters except numbers
    const cleanString = currencyString.replace(/[^\d]/g, '');
    
    // Convert to number
    const number = parseInt(cleanString) || 0;
    
    return number;
}

function validatePreOrderField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${getPreOrderFieldLabel(fieldName)} harus diisi`;
    }
    
    // Email validation
    if (fieldName === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Format email tidak valid';
        }
    }
    
    // Phone validation
    if (fieldName === 'phone' && value) {
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(value) || value.length < 10) {
            isValid = false;
            errorMessage = 'Format nomor telepon tidak valid';
        }
    }
    
    // Quantity validation
    if (fieldName === 'quantity' && value) {
        const quantity = parseInt(value);
        if (isNaN(quantity) || quantity < 1) {
            isValid = false;
            errorMessage = 'Jumlah pemesanan minimal 1';
        }
    }
    
    // Show/hide error
    if (!isValid) {
        showPreOrderFieldError(field, errorMessage);
    } else {
        clearPreOrderFieldError(field);
    }
    
    return isValid;
}

function validatePreOrderForm() {
    const form = document.getElementById('preorder-form');
    if (!form) return false;
    
    const requiredFields = form.querySelectorAll('input[required], textarea[required]');
    let isFormValid = true;
    
    requiredFields.forEach(field => {
        if (!validatePreOrderField(field)) {
            isFormValid = false;
        }
    });
    
    return isFormValid;
}

function getPreOrderFieldLabel(fieldName) {
    const labels = {
        'email': 'Email',
        'name': 'Nama Customer',
        'address': 'Alamat Lengkap',
        'phone': 'Nomor Telepon',
        'quantity': 'Jumlah Pemesanan'
    };
    return labels[fieldName] || fieldName;
}

function showPreOrderFieldError(field, message) {
    clearPreOrderFieldError(field);
    
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        formGroup.classList.add('error');
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

function clearPreOrderFieldError(field) {
    const formGroup = field.closest('.form-group');
    if (formGroup) {
        formGroup.classList.remove('error');
    }
    
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function handlePreOrderSubmission() {
    const form = document.getElementById('preorder-form');
    if (!form) return;
    
    // Validate form
    if (!validatePreOrderForm()) {
        showNotification('Mohon lengkapi semua field yang wajib diisi', 'error');
        return;
    }
    
    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = document.getElementById('submit-order');
    if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    }
    
    // Create WhatsApp message
    const message = createPreOrderWhatsAppMessage(data);
    const whatsappUrl = `https://wa.me/6282145931501?text=${encodeURIComponent(message)}`;
    
    // Simulate processing delay
    setTimeout(() => {
        // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
        // Show success state
        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            submitBtn.textContent = 'Berhasil Dikirim!';
        }
        
        // Show success notification
        showNotification('Pesan pre-order berhasil dikirim ke WhatsApp!', 'success');
        
        // Close modal after delay
        setTimeout(() => {
            hidePreOrderModal();
        }, 2000);
    }, 1000);
}

function createPreOrderWhatsAppMessage(data) {
    let message = `Halo, saya ingin melakukan pre-order Eco Interior.\n\n`;
    message += `Nama: ${data.name}\n`;
    message += `Email: ${data.email}\n`;
    message += `Alamat: ${data.address}\n`;
    message += `Nomor Telepon: ${data.phone}\n`;
    message += `Jenis: ${data.product_type}\n`;
    message += `Jumlah: ${data.quantity}\n`;
    message += `Total Harga: ${data.total}\n\n`;
    message += `Mohon konfirmasi ketersediaan dan detail pengiriman. Terima kasih.`;
    
    return message;
}

// ===== PRODUCT DETAILS MODAL =====
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Remove existing modal
    const existingModal = document.querySelector('.product-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${product.name}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="product-image-large">
                        <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 250px; object-fit: cover; border-radius: 10px;">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${getCategoryName(product.category)}</div>
                        <div class="product-price">${product.price}</div>
                        <p class="product-description">${product.description}</p>
                        <div class="product-features">
                            <h4>Fitur Produk:</h4>
                            <ul>
                                ${Array.isArray(product.features) && product.features.length
                                    ? product.features.map(f => `<li>${f}</li>`).join('')
                                    : `
                                        <li>Material berkualitas tinggi</li>
                                        <li>Desain modern dan elegan</li>
                                        <li>Garansi 1 tahun</li>
                                        <li>Gratis pengiriman (area tertentu)</li>
                                      `
                                 }
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="preorderProduct('${product.name}')">
                        Pre-order Sekarang
                    </button>
                    <button class="btn btn-outline modal-close">Tutup</button>
                </div>
            </div>
        </div>
    `;
    
    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
        width: 100vw;
        height: 100vh;
        overflow-y: auto;
        padding: 1rem;
        box-sizing: border-box;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        max-width: 600px;
        width: 100%;
        max-width: 90vw;
        max-height: 90vh;
        overflow-y: auto;
        animation: slideInUp 0.3s ease;
        margin: auto;
        box-sizing: border-box;
    `;
    
    const modalHeader = modal.querySelector('.modal-header');
    modalHeader.style.cssText = `
        padding: 2rem 2rem 1rem;
        border-bottom: 1px solid #e0e0e0;
        display: flex;
        justify-content: space-between;
        align-items: center;
    `;
    
    const modalBody = modal.querySelector('.modal-body');
    modalBody.style.cssText = `
        padding: 2rem;
    `;
    
    const modalFooter = modal.querySelector('.modal-footer');
    modalFooter.style.cssText = `
        padding: 1rem 2rem 2rem;
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
    `;
    
    const modalClose = modal.querySelector('.modal-close');
    modalClose.style.cssText = `
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #666;
    `;
    
    // Add to document
    document.body.appendChild(modal);
    document.body.classList.add('modal-open'); // Add class for better scroll prevention
    
    // Close functionality
    const closeModal = () => {
        modal.style.animation = 'fadeOut 0.3s ease';
        document.body.classList.remove('modal-open'); // Remove class to restore scroll
        setTimeout(() => modal.remove(), 300);
    };
    
    modal.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            closeModal();
        }
    });
    
    // ESC key to close
    const escHandler = function(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
}

// ===== CATEGORY CARDS INTERACTION =====
function initializeCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.querySelector('h3').textContent.toLowerCase();
            const categoryMap = {
                'living room': 'living',
                'bedroom': 'bedroom',
                'dining': 'dining',
                'office': 'office',
                'outdoor': 'outdoor'
            };
            
            const categoryKey = categoryMap[category];
            if (categoryKey) {
                // Update filter tabs
                const filterTabs = document.querySelectorAll('.filter-tab');
                filterTabs.forEach(tab => tab.classList.remove('active'));
                
                const targetTab = document.querySelector(`[data-category="${categoryKey}"]`);
                if (targetTab) {
                    targetTab.classList.add('active');
                }
                
                // Filter products
                filterProducts(categoryKey);
                
                // Scroll to products section
                const productsSection = document.getElementById('products');
                if (productsSection) {
                    productsSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
        });
    });
}

// ===== CONTACT FORM ENHANCEMENT =====
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    // Add form validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
    
    // Enhanced form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm(this)) {
            handleEcoInteriorFormSubmission(this);
        }
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${getFieldLabel(fieldName)} harus diisi`;
    }
    
    // Email validation
    if (fieldName === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Format email tidak valid';
        }
    }
    
    // Phone validation
    if (fieldName === 'phone' && value) {
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(value) || value.length < 10) {
            isValid = false;
            errorMessage = 'Format nomor telepon tidak valid';
        }
    }
    
    // Show/hide error
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

function validateForm(form) {
    const fields = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isFormValid = true;
    
    fields.forEach(field => {
        if (!validateField(field)) {
            isFormValid = false;
        }
    });
    
    return isFormValid;
}

function getFieldLabel(fieldName) {
    const labels = {
        'name': 'Nama',
        'email': 'Email',
        'phone': 'Nomor Telepon',
        'interest': 'Kategori Minat',
        'message': 'Pesan'
    };
    return labels[fieldName] || fieldName;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #F44336;
        font-size: 0.8rem;
        margin-top: 0.5rem;
        display: block;
    `;
    
    field.parentNode.appendChild(errorDiv);
    field.style.borderColor = '#F44336';
}

function clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.style.borderColor = '#e0e0e0';
}

function handleEcoInteriorFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Mengirim...';
    submitBtn.disabled = true;
    
    // Create WhatsApp message for Eco Interior
    const message = createEcoInteriorWhatsAppMessage(data);
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    
    // Simulate processing
    setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('Pesan berhasil dikirim! WhatsApp akan terbuka untuk konsultasi furniture.', 'success');
    }, 1000);
}

function createEcoInteriorWhatsAppMessage(data) {
    let message = `Halo Eco Interior Bali Team,\n\n`;
    message += `Saya tertarik dengan produk furniture dari Eco Interior Bali.\n\n`;
    message += `Detail Konsultasi:\n`;
    message += `Nama: ${data.name}\n`;
    message += `Email: ${data.email}\n`;
    if (data.phone) message += `Telepon: ${data.phone}\n`;
    if (data.interest) message += `Kategori Minat: ${data.interest}\n`;
    message += `Kebutuhan Furniture:\n${data.message}\n\n`;
    message += `Mohon informasi lebih lanjut mengenai produk yang tersedia. Terima kasih.`;
    
    return message;
}

// ===== UTILITY FUNCTIONS =====

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ===== ADDITIONAL CSS FOR MODALS =====
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes slideInUp {
        from {
            transform: translateY(50px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .product-image-large {
        background: linear-gradient(135deg, #1A2942, #2A3F5F);
        color: #F5F7FA;
        padding: 3rem 2rem;
        border-radius: 10px;
        text-align: center;
        font-size: 1.2rem;
        font-weight: 600;
        margin-bottom: 1.5rem;
        position: relative;
        overflow: hidden;
    }
    
    .product-image-large img {
        width: 100%;
        height: 250px;
        object-fit: cover;
        border-radius: 10px;
    }
    
    .product-info {
        margin-bottom: 1.5rem;
    }
    
    .product-features {
        margin-top: 1.5rem;
    }
    
    .product-features h4 {
        color: #1A2942;
        margin-bottom: 1rem;
        font-size: 1.1rem;
    }
    
    .product-features ul {
        list-style: none;
        padding: 0;
    }
    
    .product-features li {
        padding: 0.5rem 0;
        color: #666;
        position: relative;
        padding-left: 1.5rem;
    }
    
    .product-features li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: #C9A646;
        font-weight: bold;
    }
    
    .field-error {
        animation: shake 0.5s ease;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
`;
document.head.appendChild(modalStyles);
