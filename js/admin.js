// ===== Admin Panel JavaScript =====

// ===== Default Products Data =====
const defaultProducts = [
    {
        id: 1,
        name: 'Toyota Prius Hybrid Battery',
        category: 'toyota',
        price: 'Contact for price',
        image: 'https://aka.doubaocdn.com/s/1xvB2EJweQ',
        description: 'High-quality replacement hybrid battery for Toyota Prius 2004-2009. 28 modules, 244.8V, 6.5Ah.',
        specs: ['244.8V Voltage', '6.5Ah Capacity', '28 Modules', '3-Year Warranty']
    },
    {
        id: 2,
        name: 'Honda Civic Hybrid Battery',
        category: 'honda',
        price: 'Contact for price',
        image: 'https://aka.doubaocdn.com/s/MdDF2NMPJH',
        description: 'Premium hybrid battery pack for Honda Civic Hybrid. Reliable performance with long cycle life.',
        specs: ['158V Voltage', '5.5Ah Capacity', '22 Modules', '3-Year Warranty']
    },
    {
        id: 3,
        name: 'Ford Escape Hybrid Battery',
        category: 'ford',
        price: 'Contact for price',
        image: 'https://aka.doubaocdn.com/s/8BMICqAKff',
        description: 'Complete hybrid battery assembly for Ford Escape Hybrid. OEM quality, direct replacement.',
        specs: ['330V Voltage', '6.0Ah Capacity', '40 Modules', '3-Year Warranty']
    },
    {
        id: 4,
        name: 'Lithium-ion Hybrid Battery Module',
        category: 'lithium',
        price: 'Contact for price',
        image: 'https://aka.doubaocdn.com/s/YRT4P33nyo',
        description: 'Advanced lithium-ion battery module for next-generation hybrid vehicles. Higher energy density.',
        specs: ['48V Module', '100Ah Capacity', 'LFP Chemistry', '5-Year Warranty']
    },
    {
        id: 5,
        name: 'Toyota Camry Hybrid Battery',
        category: 'toyota',
        price: 'Contact for price',
        image: 'https://aka.doubaocdn.com/s/DwSitE7n6b',
        description: 'OEM-grade hybrid battery for Toyota Camry Hybrid. Perfect fit and performance.',
        specs: ['244.8V Voltage', '6.5Ah Capacity', '34 Modules', '3-Year Warranty']
    },
    {
        id: 6,
        name: 'Honda Accord Hybrid Battery',
        category: 'honda',
        price: 'Contact for price',
        image: 'https://aka.doubaocdn.com/s/EpvhNKypBf',
        description: 'High-performance hybrid battery for Honda Accord Hybrid models.',
        specs: ['288V Voltage', '5.0Ah Capacity', '36 Modules', '3-Year Warranty']
    }
];

// ===== Admin Login =====
function initAdminLogin() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Simple admin check (in production, use proper authentication)
        if (username === 'admin' && password === 'admin123') {
            localStorage.setItem('adminLoggedIn', 'true');
            localStorage.setItem('adminUsername', username);
            window.location.href = 'admin.html';
        } else {
            alert('Invalid username or password');
        }
    });
}

// ===== Check Admin Auth =====
function checkAdminAuth() {
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    const isLoginPage = window.location.pathname.includes('admin-login.html');
    
    if (!isLoggedIn && !isLoginPage) {
        window.location.href = 'admin-login.html';
        return false;
    }
    return true;
}

// ===== Admin Logout =====
function initAdminLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (!logoutBtn) return;
    
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminUsername');
        window.location.href = 'admin-login.html';
    });
}

// ===== Products Management =====
function getProducts() {
    const stored = localStorage.getItem('products');
    if (stored) {
        return JSON.parse(stored);
    }
    // Initialize with default products
    localStorage.setItem('products', JSON.stringify(defaultProducts));
    return defaultProducts;
}

function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

function renderProductsTable() {
    const tableBody = document.getElementById('productsTableBody');
    if (!tableBody) return;
    
    const products = getProducts();
    
    tableBody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td><img src="${product.image}" alt="${product.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;"></td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.price}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="editProduct(${product.id})">Edit</button>
                    <button class="action-btn delete" onclick="deleteProduct(${product.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function addProduct(product) {
    const products = getProducts();
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    products.push({ ...product, id: newId });
    saveProducts(products);
    renderProductsTable();
    updateStats();
}

function editProduct(id) {
    const products = getProducts();
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    // Open modal with product data
    openProductModal(product);
}

function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    let products = getProducts();
    products = products.filter(p => p.id !== id);
    saveProducts(products);
    renderProductsTable();
    updateStats();
}

// ===== Product Modal =====
function openProductModal(product = null) {
    const modal = document.getElementById('productModal');
    const form = document.getElementById('productForm');
    const title = document.getElementById('modalTitle');
    
    if (!modal || !form) return;
    
    if (product) {
        title.textContent = 'Edit Product';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productImage').value = product.image;
        document.getElementById('productDescription').value = product.description;
    } else {
        title.textContent = 'Add Product';
        form.reset();
        document.getElementById('productId').value = '';
    }
    
    modal.classList.add('show');
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function initProductModal() {
    const addBtn = document.getElementById('addProductBtn');
    const closeBtn = document.querySelector('.modal-close');
    const form = document.getElementById('productForm');
    const modal = document.getElementById('productModal');
    
    if (addBtn) {
        addBtn.addEventListener('click', () => openProductModal());
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProductModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeProductModal();
            }
        });
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const id = document.getElementById('productId').value;
            const productData = {
                name: document.getElementById('productName').value,
                category: document.getElementById('productCategory').value,
                price: document.getElementById('productPrice').value,
                image: document.getElementById('productImage').value,
                description: document.getElementById('productDescription').value,
                specs: ['High Quality', 'OEM Compatible', 'Tested', 'Warranty Included']
            };
            
            if (id) {
                // Update existing product
                let products = getProducts();
                const index = products.findIndex(p => p.id === parseInt(id));
                if (index !== -1) {
                    products[index] = { ...products[index], ...productData };
                    saveProducts(products);
                }
            } else {
                // Add new product
                addProduct(productData);
            }
            
            closeProductModal();
            renderProductsTable();
            updateStats();
        });
    }
}

// ===== Inquiries Management =====
function getInquiries() {
    return JSON.parse(localStorage.getItem('inquiries') || '[]');
}

function renderInquiriesTable() {
    const tableBody = document.getElementById('inquiriesTableBody');
    if (!tableBody) return;
    
    const inquiries = getInquiries();
    
    if (inquiries.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; color: #718096; padding: 40px;">
                    No inquiries yet
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = inquiries.slice().reverse().map(inquiry => `
        <tr>
            <td>${inquiry.id}</td>
            <td>${inquiry.name || '-'}</td>
            <td>${inquiry.email || '-'}</td>
            <td>${inquiry.product || '-'}</td>
            <td><span style="background: #fff7e6; color: #fa8c16; padding: 4px 10px; border-radius: 4px; font-size: 12px;">${inquiry.status || 'pending'}</span></td>
            <td>${new Date(inquiry.date).toLocaleDateString()}</td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="viewInquiry(${inquiry.id})">View</button>
                    <button class="action-btn delete" onclick="deleteInquiry(${inquiry.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function viewInquiry(id) {
    const inquiries = getInquiries();
    const inquiry = inquiries.find(i => i.id === id);
    if (!inquiry) return;
    
    alert(`
Inquiry #${inquiry.id}

Name: ${inquiry.name || '-'}
Email: ${inquiry.email || '-'}
Phone: ${inquiry.phone || '-'}
Company: ${inquiry.company || '-'}
Product: ${inquiry.product || '-'}
Quantity: ${inquiry.quantity || '-'}

Message:
${inquiry.message || '-'}

Date: ${new Date(inquiry.date).toLocaleString()}
Status: ${inquiry.status || 'pending'}
    `);
}

function deleteInquiry(id) {
    if (!confirm('Are you sure you want to delete this inquiry?')) return;
    
    let inquiries = getInquiries();
    inquiries = inquiries.filter(i => i.id !== id);
    localStorage.setItem('inquiries', JSON.stringify(inquiries));
    renderInquiriesTable();
    updateStats();
}

// ===== Dashboard Stats =====
function updateStats() {
    const products = getProducts();
    const inquiries = getInquiries();
    const pendingInquiries = inquiries.filter(i => i.status === 'pending').length;
    const views = parseInt(localStorage.getItem('totalViews') || '12580');
    
    const totalProductsEl = document.getElementById('statProducts');
    const totalInquiriesEl = document.getElementById('statInquiries');
    const pendingEl = document.getElementById('statPending');
    const viewsEl = document.getElementById('statViews');
    
    if (totalProductsEl) totalProductsEl.textContent = products.length;
    if (totalInquiriesEl) totalInquiriesEl.textContent = inquiries.length;
    if (pendingEl) pendingEl.textContent = pendingInquiries;
    if (viewsEl) viewsEl.textContent = views.toLocaleString();
}

// ===== Admin Menu Navigation =====
function initAdminMenu() {
    const menuItems = document.querySelectorAll('.admin-menu a');
    
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const section = item.getAttribute('data-section');
            if (section) {
                e.preventDefault();
                
                // Update active state
                menuItems.forEach(m => m.classList.remove('active'));
                item.classList.add('active');
                
                // Show/hide sections
                document.querySelectorAll('.admin-section').forEach(s => {
                    s.style.display = 'none';
                });
                
                const targetSection = document.getElementById(section);
                if (targetSection) {
                    targetSection.style.display = 'block';
                }
                
                // Update page title
                const pageTitle = document.getElementById('pageTitle');
                if (pageTitle) {
                    pageTitle.textContent = item.querySelector('span')?.textContent || '';
                }
            }
        });
    });
}

// ===== Settings =====
function initSettings() {
    const settingsForm = document.getElementById('settingsForm');
    if (!settingsForm) return;
    
    // Load saved settings
    const settings = JSON.parse(localStorage.getItem('siteSettings') || '{}');
    document.getElementById('siteName').value = settings.siteName || 'Hybrid Battery Co., Ltd.';
    document.getElementById('siteEmail').value = settings.siteEmail || 'sales@hybridbattery.com';
    document.getElementById('sitePhone').value = settings.sitePhone || '+86 138 0000 0000';
    document.getElementById('whatsappNumber').value = settings.whatsappNumber || '8613800000000';
    
    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const settings = {
            siteName: document.getElementById('siteName').value,
            siteEmail: document.getElementById('siteEmail').value,
            sitePhone: document.getElementById('sitePhone').value,
            whatsappNumber: document.getElementById('whatsappNumber').value
        };
        
        localStorage.setItem('siteSettings', JSON.stringify(settings));
        
        alert('Settings saved successfully!');
    });
}

// ===== Banner Management =====
function getBanners() {
    const stored = localStorage.getItem('banners');
    if (stored) {
        return JSON.parse(stored);
    }
    
    const defaultBanners = [
        {
            id: 1,
            title: 'Premium Hybrid Batteries',
            subtitle: 'Factory Direct Export Quality',
            image: 'https://aka.doubaocdn.com/s/YRT4P33nyo',
            active: true
        },
        {
            id: 2,
            title: 'OEM/ODM Solutions',
            subtitle: 'Customized for Your Business',
            image: 'https://aka.doubaocdn.com/s/DwSitE7n6b',
            active: true
        },
        {
            id: 3,
            title: 'Global Shipping',
            subtitle: 'Delivered to 50+ Countries',
            image: 'https://aka.doubaocdn.com/s/EpvhNKypBf',
            active: true
        }
    ];
    
    localStorage.setItem('banners', JSON.stringify(defaultBanners));
    return defaultBanners;
}

function renderBannersTable() {
    const tableBody = document.getElementById('bannersTableBody');
    if (!tableBody) return;
    
    const banners = getBanners();
    
    tableBody.innerHTML = banners.map(banner => `
        <tr>
            <td>${banner.id}</td>
            <td><img src="${banner.image}" alt="${banner.title}" style="width: 80px; height: 40px; object-fit: cover; border-radius: 4px;"></td>
            <td>${banner.title}</td>
            <td>${banner.subtitle}</td>
            <td><span style="background: ${banner.active ? '#f6ffed' : '#fff1f0'}; color: ${banner.active ? '#52c41a' : '#ff4d4f'}; padding: 4px 10px; border-radius: 4px; font-size: 12px;">${banner.active ? 'Active' : 'Inactive'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn edit" onclick="toggleBanner(${banner.id})">Toggle</button>
                    <button class="action-btn delete" onclick="deleteBanner(${banner.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function toggleBanner(id) {
    let banners = getBanners();
    const banner = banners.find(b => b.id === id);
    if (banner) {
        banner.active = !banner.active;
        localStorage.setItem('banners', JSON.stringify(banners));
        renderBannersTable();
    }
}

function deleteBanner(id) {
    if (!confirm('Are you sure you want to delete this banner?')) return;
    
    let banners = getBanners();
    banners = banners.filter(b => b.id !== id);
    localStorage.setItem('banners', JSON.stringify(banners));
    renderBannersTable();
}

// ===== Initialize Admin Panel =====
document.addEventListener('DOMContentLoaded', () => {
    // Check if on login page
    const isLoginPage = document.body.classList.contains('admin-login-page');
    
    if (isLoginPage) {
        initAdminLogin();
        return;
    }
    
    // Check authentication
    if (!checkAdminAuth()) return;
    
    // Initialize admin features
    initAdminLogout();
    initAdminMenu();
    initProductModal();
    initSettings();
    
    // Render data
    renderProductsTable();
    renderInquiriesTable();
    renderBannersTable();
    updateStats();
    
    console.log('Admin panel initialized successfully!');
});

// Track page views
(function() {
    let views = parseInt(localStorage.getItem('totalViews') || '12580');
    views += Math.floor(Math.random() * 3) + 1;
    localStorage.setItem('totalViews', views.toString());
})();
