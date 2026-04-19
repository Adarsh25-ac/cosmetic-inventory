/* ============================================
   DUMMY DATA - JAVASCRIPT ARRAYS
   ============================================ */

// PRODUCTS DATA (Extended with brand information for product search)
const productsData = [
    { id: 1, name: 'Moisturizing Face Cream', brand: 'SkinGlow', category: 'Skin Care', stock: 45, price: 299, expiry: '2025-12-31' },
    { id: 2, name: 'Anti-Aging Serum', brand: 'LuxurSkin', category: 'Skin Care', stock: 12, price: 599, expiry: '2025-11-15' },
    { id: 3, name: 'Hair Growth Oil', brand: 'HairMax', category: 'Hair Care', stock: 78, price: 349, expiry: '2025-10-20' },
    { id: 4, name: 'Shampoo', brand: 'PureHair', category: 'Hair Care', stock: 5, price: 199, expiry: '2025-09-30' },
    { id: 5, name: 'Foundation', brand: 'GlamBeauty', category: 'Makeup', stock: 0, price: 449, expiry: '2026-03-15' },
    { id: 6, name: 'Lipstick (Red)', brand: 'ColorArt', category: 'Makeup', stock: 28, price: 249, expiry: '2026-02-28' },
    { id: 7, name: 'Body Lotion', brand: 'SoftSkin', category: 'Personal Care', stock: 92, price: 199, expiry: '2025-12-10' },
    { id: 8, name: 'Deodorant', brand: 'FreshAir', category: 'Personal Care', stock: 15, price: 149, expiry: '2025-08-25' },
];

// SUPPLIERS DATA
const suppliersData = [
    { id: 1, name: 'SkinCare Plus Pvt Ltd', contact: '9876543210', place: 'Mumbai', productType: 'Skin Care', minQty: 50 },
    { id: 2, name: 'Golden Hair Solutions', contact: '8765432109', place: 'Delhi', productType: 'Hair Care', minQty: 100 },
    { id: 3, name: 'Beauty Makeup Co.', contact: '7654321098', place: 'Bangalore', productType: 'Makeup', minQty: 75 },
    { id: 4, name: 'Personal Care Industries', contact: '6543210987', place: 'Pune', productType: 'Personal Care', minQty: 60 },
    { id: 5, name: 'Universal Cosmetics Ltd', contact: '5432109876', place: 'Hyderabad', productType: 'All', minQty: 100 },
];

// PURCHASE INVOICE DATA
const purchaseInvoicesData = [
    { id: 1, supplier: 'SkinCare Plus Pvt Ltd', product: 'Moisturizing Face Cream', quantity: 100, price: 250, total: 25000, date: '2025-01-20' },
    { id: 2, supplier: 'Golden Hair Solutions', product: 'Hair Growth Oil', quantity: 150, price: 300, total: 45000, date: '2025-01-18' },
    { id: 3, supplier: 'Beauty Makeup Co.', product: 'Lipstick (Red)', quantity: 80, price: 200, total: 16000, date: '2025-01-15' },
];

// SALES DATA
const salesData = [
    { id: 1, product: 'Moisturizing Face Cream', quantity: 2, price: 299, total: 598, date: '2025-01-28', time: '09:30 AM', expiry: '2025-12-31' },
    { id: 2, product: 'Body Lotion', quantity: 3, price: 199, total: 597, date: '2025-01-28', time: '10:15 AM', expiry: '2025-12-10' },
    { id: 3, product: 'Lipstick (Red)', quantity: 1, price: 249, total: 249, date: '2025-01-28', time: '11:45 AM', expiry: '2026-02-28' },
    { id: 4, product: 'Hair Growth Oil', quantity: 2, price: 349, total: 698, date: '2025-01-28', time: '02:20 PM', expiry: '2025-10-20' },
];

// RETURNS & DAMAGES DATA
const returnsData = [
    { id: 1, product: 'Shampoo', reason: 'Damage', quantity: 2, date: '2025-01-25' },
    { id: 2, product: 'Anti-Aging Serum', reason: 'Customer Return', quantity: 1, date: '2025-01-26' },
    { id: 3, product: 'Deodorant', reason: 'Expiry Issue', quantity: 3, date: '2025-01-27' },
];

// CUSTOMER DEMAND TRACKING DATA (For Product Search Feature)
// Tracks when customers demand products that are out of stock or unavailable
const demandTrackingData = [];

// CART DATA FOR PURCHASE INVOICE
let invoiceItems = [];

/* ============================================
   DOM ELEMENTS
   ============================================ */
const loginPage = document.getElementById('loginPage');
const mainLayout = document.getElementById('mainLayout');
const loginForm = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');
const navItems = document.querySelectorAll('.nav-item:not(.logout)');
const pageContents = document.querySelectorAll('.page-content');

/* ============================================
   LOGIN FUNCTIONALITY
   ============================================ */
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Simple dummy validation
    if (username && password) {
        loginPage.style.display = 'none';
        mainLayout.style.display = 'flex';
        initializeDashboard();
        // Store login state
        sessionStorage.setItem('isLoggedIn', 'true');
    } else {
        alert('Please enter valid credentials');
    }
});

// Check if user is already logged in
if (sessionStorage.getItem('isLoggedIn') === 'true') {
    loginPage.style.display = 'none';
    mainLayout.style.display = 'flex';
    initializeDashboard();
}

logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    sessionStorage.removeItem('isLoggedIn');
    loginPage.style.display = 'flex';
    mainLayout.style.display = 'none';
    loginForm.reset();
});

/* ============================================
   PAGE NAVIGATION
   ============================================ */
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const pageName = item.getAttribute('data-page');
        
        // Update active nav item
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Update active page
        pageContents.forEach(page => page.classList.remove('active'));
        document.getElementById(pageName).classList.add('active');

        // Reset add page states when switching pages
        if (pageName === 'products') {
            document.getElementById('addProductPage').classList.add('hidden');
            document.getElementById('productsListPage').classList.remove('hidden');
        }

        if (pageName === 'suppliers') {
            document.getElementById('addSupplierPage').classList.add('hidden');
            document.getElementById('suppliersListPage').classList.remove('hidden');
        }
    });
});

/* ============================================
   INITIALIZE DASHBOARD
   ============================================ */
function initializeDashboard() {
    renderDashboard();
    populateProductsTable();
    populateSuppliersTable();
    populateStockTable();
    populateSalesTable();
    populateInvoiceItemsTable();
    setupFormListeners();
    setupProductSearch();
    populateDemandTrackingTable();
    setDefaultDate();

    // Ensure the product/supplier list pages are shown by default
    if (document.getElementById('addProductPage')) {
        closeAddProductPage();
    }
    if (document.getElementById('addSupplierPage')) {
        closeAddSupplierPage();
    }
}

/* ============================================
   DASHBOARD FUNCTIONS
   ============================================ */
function renderDashboard() {
    // Total Products
    const totalProducts = productsData.length;
    document.getElementById('totalProducts').textContent = totalProducts;
    
    // Low Stock Items (stock < 20)
    const lowStockCount = productsData.filter(p => p.stock < 20 && p.stock > 0).length;
    document.getElementById('lowStockCount').textContent = lowStockCount;
    
    // Total Suppliers
    const totalSuppliers = suppliersData.length;
    document.getElementById('totalSuppliers').textContent = totalSuppliers;
    
    // Total Sales Amount
    const totalSalesAmount = salesData.reduce((sum, sale) => sum + sale.total, 0);
    document.getElementById('totalSalesAmount').textContent = '₹' + totalSalesAmount.toLocaleString();
}

/* ============================================
   PRODUCTS TABLE
   ============================================ */
function populateProductsTable() {
    const tableBody = document.getElementById('productsTable');
    tableBody.innerHTML = '';
    
    productsData.forEach(product => {
        const statusClass = product.stock > 0 ? 'status-in-stock' : 'status-out-stock';
        const statusText = product.stock > 0 ? 'In Stock' : 'Out of Stock';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${product.name}</strong></td>
            <td>${product.category}</td>
            <td>${product.stock} pieces</td>
            <td>₹${product.price.toFixed(2)}</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>
                <button class="action-btn edit-product" data-id="${product.id}" title="Edit">✏️</button>
                <button class="action-btn delete delete-product" data-id="${product.id}" title="Delete">🗑️</button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // Add event listeners for edit and delete buttons
    document.querySelectorAll('.edit-product').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            editProduct(productId);
        });
    });

    document.querySelectorAll('.delete-product').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            deleteProduct(productId);
        });
    });
}

/* ============================================
   SUPPLIERS TABLE
   ============================================ */
function populateSuppliersTable() {
    const tableBody = document.getElementById('suppliersTable');
    tableBody.innerHTML = '';
    
    suppliersData.forEach(supplier => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${supplier.name}</strong></td>
            <td>${supplier.contact}</td>
            <td>${supplier.place}</td>
            <td>${supplier.productType}</td>
            <td>${supplier.minQty} pieces</td>
            <td>
                <button class="action-btn edit-supplier" data-id="${supplier.id}" title="Edit">✏️</button>
                <button class="action-btn delete delete-supplier" data-id="${supplier.id}" title="Delete">🗑️</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    
    // Add event listeners for edit and delete buttons
    document.querySelectorAll('.edit-supplier').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const supplierId = parseInt(e.target.dataset.id);
            editSupplier(supplierId);
        });
    });

    document.querySelectorAll('.delete-supplier').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const supplierId = parseInt(e.target.dataset.id);
            deleteSupplier(supplierId);
        });
    });
    
    // Populate supplier select dropdowns
    const supplierSelects = document.querySelectorAll('#supplierSelect, #saleProduct');
    supplierSelects.forEach(select => {
        if (select.id === 'supplierSelect') {
            select.innerHTML = '<option value="">-- Choose Supplier --</option>';
            suppliersData.forEach(supplier => {
                const option = document.createElement('option');
                option.value = supplier.name;
                option.textContent = supplier.name;
                select.appendChild(option);
            });
        }
    });
}

/* ============================================
   STOCK VIEW TABLE
   ============================================ */
function populateStockTable() {
    const tableBody = document.getElementById('stockTable');
    tableBody.innerHTML = '';
    
    productsData.forEach(product => {
        let statusClass, statusText;
        if (product.stock > 30) {
            statusClass = 'status-in-stock';
            statusText = 'In Stock';
        } else if (product.stock > 0 && product.stock <= 30) {
            statusClass = 'status-low-stock';
            statusText = 'Low Stock';
        } else {
            statusClass = 'status-out-stock';
            statusText = 'Out of Stock';
        }
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${product.name}</strong></td>
            <td>${product.stock} pieces</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>${product.expiry}</td>
        `;
        tableBody.appendChild(row);
    });
}

/* ============================================
   SALES TABLE
   ============================================ */
function populateSalesTable() {
    const tableBody = document.getElementById('salesTable');
    tableBody.innerHTML = '';
    
    salesData.forEach(sale => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${sale.product}</strong></td>
            <td>${sale.quantity}</td>
            <td>₹${sale.price.toFixed(2)}</td>
            <td>₹${sale.total.toFixed(2)}</td>
            <td>${sale.expiry}</td>
            <td>${sale.time}</td>
        `;
        tableBody.appendChild(row);
    });
}

/* ============================================
   RETURNS & DAMAGED TABLE
   ============================================ */
function populateReturnsTable() {
    const tableBody = document.getElementById('returnsTable');
    tableBody.innerHTML = '';
    
    returnsData.forEach(returnItem => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${returnItem.product}</strong></td>
            <td>${returnItem.reason}</td>
            <td>${returnItem.quantity}</td>
            <td>${returnItem.date}</td>
            <td>
                <button class="action-btn" title="Edit">✏️</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

/* ============================================
   INVOICE ITEMS TABLE
   ============================================ */
function populateInvoiceItemsTable() {
    const tableBody = document.getElementById('invoiceItemsTable');
    tableBody.innerHTML = '';
    
    purchaseInvoicesData.forEach(invoice => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${invoice.product}</strong></td>
            <td>${invoice.supplier}</td>
            <td>${invoice.quantity}</td>
            <td>₹${invoice.price.toFixed(2)}</td>
            <td>₹${invoice.total.toFixed(2)}</td>
            <td>${invoice.date}</td>
            <td>
                <button class="action-btn" title="Delete">🗑️</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

/* ============================================
   FORM SETUP
   ============================================ */
function setupFormListeners() {
    // PURCHASE INVOICE FORM
    const purchaseForm = document.getElementById('purchaseForm');
    const addItemBtn = document.getElementById('addItemBtn');
    
    addItemBtn.addEventListener('click', addInvoiceItem);
    
    purchaseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const supplier = document.getElementById('supplierSelect').value;
        const product = document.getElementById('purchaseProduct').value;
        const quantity = parseInt(document.getElementById('purchaseQuantity').value);
        const price = parseFloat(document.getElementById('purchasePrice').value);
        const date = document.getElementById('invoiceDate').value;
        
        if (!supplier || !product || !quantity || !price || !date) {
            alert('Please fill all fields');
            return;
        }
        
        // Add to dummy data
        const newInvoice = {
            id: purchaseInvoicesData.length + 1,
            supplier: supplier,
            product: product,
            quantity: quantity,
            price: price,
            total: quantity * price,
            date: date
        };
        
        purchaseInvoicesData.push(newInvoice);
        populateInvoiceItemsTable();
        purchaseForm.reset();
        setDefaultDate();
        alert('Invoice saved successfully!');
    });
    
    // SALES FORM
    const salesForm = document.getElementById('salesForm');
    const saleProductSelect = document.getElementById('saleProduct');
    const saleQuantityInput = document.getElementById('saleQuantity');
    
    // Populate product select
    saleProductSelect.innerHTML = '<option value="">-- Choose Product --</option>';
    productsData.forEach(product => {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = product.name + ' (Stock: ' + product.stock + ')';
        saleProductSelect.appendChild(option);
    });
    
    // Handle product selection
    saleProductSelect.addEventListener('change', updateAvailableStock);
    saleQuantityInput.addEventListener('input', calculateTotal);
    
    salesForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const productId = parseInt(saleProductSelect.value);
        const quantity = parseInt(saleQuantityInput.value);
        
        if (!productId || !quantity) {
            alert('Please select product and quantity');
            return;
        }
        
        const product = productsData.find(p => p.id === productId);
        
        if (!product || product.stock < quantity) {
            alert('Insufficient stock available');
            return;
        }
        
        // Update stock
        product.stock -= quantity;
        
        // Add to sales
        const newSale = {
            id: salesData.length + 1,
            product: product.name,
            quantity: quantity,
            price: product.price,
            total: quantity * product.price,
            date: new Date().toISOString().split('T')[0],
            time: new Date().toLocaleTimeString(),
            expiry: product.expiry
        };
        
        salesData.push(newSale);
        
        // Refresh UI
        populateSalesTable();
        populateProductsTable();
        populateStockTable();
        renderDashboard();
        
        salesForm.reset();
        alert('Sale recorded successfully!');
    });
    
    // ADD PRODUCT / SUPPLIER BUTTONS
    document.getElementById('addProductBtn').addEventListener('click', openAddProductPage);
    document.getElementById('cancelAddProductBtn').addEventListener('click', closeAddProductPage);
    document.getElementById('addSupplierBtn').addEventListener('click', openAddSupplierPage);
    document.getElementById('cancelAddSupplierBtn').addEventListener('click', closeAddSupplierPage);

    document.getElementById('addProductForm').addEventListener('submit', submitAddProductForm);
    document.getElementById('addSupplierForm').addEventListener('submit', submitAddSupplierForm);

    // REPORTS (removed UI for Reports; keep event hookups optional)
    const salesReportBtn = document.getElementById('salesReportBtn');
    const purchaseReportBtn = document.getElementById('purchaseReportBtn');
    const stockReportBtn = document.getElementById('stockReportBtn');
    const generateReportBtn = document.getElementById('generateReportBtn');

    if (salesReportBtn) salesReportBtn.addEventListener('click', showSalesReport);
    if (purchaseReportBtn) purchaseReportBtn.addEventListener('click', showPurchaseReport);
    if (stockReportBtn) stockReportBtn.addEventListener('click', showStockReport);
    if (generateReportBtn) generateReportBtn.addEventListener('click', generatePDFReport);
}

function updateAvailableStock() {
    const productId = parseInt(document.getElementById('saleProduct').value);
    const product = productsData.find(p => p.id === productId);
    
    if (product) {
        document.getElementById('availableStock').value = product.stock + ' pieces';
        document.getElementById('salePrice').value = product.price.toFixed(2);
    } else {
        document.getElementById('availableStock').value = '';
        document.getElementById('salePrice').value = '';
    }
    
    calculateTotal();
}

function openAddProductPage() {
    document.getElementById('addProductPage').classList.remove('hidden');
    document.getElementById('productsListPage').classList.add('hidden');
}

function closeAddProductPage() {
    document.getElementById('addProductPage').classList.add('hidden');
    document.getElementById('productsListPage').classList.remove('hidden');
    document.getElementById('addProductForm').reset();
    
    // Reset form title and button for add mode
    document.querySelector('#addProductPage h3').textContent = 'Add New Product';
    document.querySelector('#addProductForm .btn-primary').textContent = 'Save Product';
    delete document.getElementById('addProductForm').dataset.editId;
}

function submitAddProductForm(event) {
    event.preventDefault();

    const name = document.getElementById('newProductName').value.trim();
    const category = document.getElementById('newProductCategory').value.trim();
    const brand = document.getElementById('newProductBrand').value.trim();
    const stock = parseInt(document.getElementById('newProductStock').value, 10);
    const price = parseFloat(document.getElementById('newProductPrice').value);
    const expiry = document.getElementById('newProductExpiry').value;
    const editId = document.getElementById('addProductForm').dataset.editId;

    if (!name || !category || !brand || isNaN(stock) || isNaN(price) || !expiry) {
        alert('Please fill all product fields correctly');
        return;
    }

    if (editId) {
        // Edit existing product
        const productIndex = productsData.findIndex(p => p.id === parseInt(editId));
        if (productIndex > -1) {
            productsData[productIndex] = {
                ...productsData[productIndex],
                name: name,
                category: category,
                brand: brand,
                stock: stock,
                price: price,
                expiry: expiry
            };
            alert('Product updated successfully');
        }
        delete document.getElementById('addProductForm').dataset.editId;
    } else {
        // Add new product
        const newProduct = {
            id: productsData.length ? Math.max(...productsData.map(p => p.id)) + 1 : 1,
            name: name,
            category: category,
            brand: brand,
            stock: stock,
            price: price,
            expiry: expiry
        };
        productsData.push(newProduct);
        alert('Product added successfully');
    }

    populateProductsTable();
    populateStockTable();
    populateSalesTable();
    renderDashboard();
    populateSaleProductDropdown();

    closeAddProductPage();
}

function openAddSupplierPage() {
    document.getElementById('addSupplierPage').classList.remove('hidden');
    document.getElementById('suppliersListPage').classList.add('hidden');
}

function closeAddSupplierPage() {
    document.getElementById('addSupplierPage').classList.add('hidden');
    document.getElementById('suppliersListPage').classList.remove('hidden');
    document.getElementById('addSupplierForm').reset();
    
    // Reset form title and button for add mode
    document.querySelector('#addSupplierPage h3').textContent = 'Add New Supplier';
    document.querySelector('#addSupplierForm .btn-primary').textContent = 'Save Supplier';
    delete document.getElementById('addSupplierForm').dataset.editId;
}

function submitAddSupplierForm(event) {
    event.preventDefault();

    const name = document.getElementById('newSupplierName').value.trim();
    const contact = document.getElementById('newSupplierContact').value.trim();
    const place = document.getElementById('newSupplierPlace').value.trim();
    const productType = document.getElementById('newSupplierProductType').value.trim();
    const minQty = parseInt(document.getElementById('newSupplierMinQty').value, 10);
    const editId = document.getElementById('addSupplierForm').dataset.editId;

    if (!name || !contact || !place || !productType || isNaN(minQty)) {
        alert('Please fill all supplier fields correctly');
        return;
    }

    if (editId) {
        // Edit existing supplier
        const supplierIndex = suppliersData.findIndex(s => s.id === parseInt(editId));
        if (supplierIndex > -1) {
            suppliersData[supplierIndex] = {
                ...suppliersData[supplierIndex],
                name: name,
                contact: contact,
                place: place,
                productType: productType,
                minQty: minQty
            };
            alert('Supplier updated successfully');
        }
        delete document.getElementById('addSupplierForm').dataset.editId;
    } else {
        // Add new supplier
        const newSupplier = {
            id: suppliersData.length ? Math.max(...suppliersData.map(s => s.id)) + 1 : 1,
            name: name,
            contact: contact,
            place: place,
            productType: productType,
            minQty: minQty
        };
        suppliersData.push(newSupplier);
        alert('Supplier added successfully');
    }

    populateSuppliersTable();
    populateSupplierDropdown();
    renderDashboard();

    closeAddSupplierPage();
}

// EDIT AND DELETE FUNCTIONS FOR PRODUCTS
function editProduct(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    // Populate the add product form with existing data
    document.getElementById('newProductName').value = product.name;
    document.getElementById('newProductCategory').value = product.category;
    document.getElementById('newProductStock').value = product.stock;
    document.getElementById('newProductPrice').value = product.price;
    document.getElementById('newProductExpiry').value = product.expiry;
    document.getElementById('newProductBrand').value = product.brand;

    // Change form title and button
    document.querySelector('#addProductPage h3').textContent = 'Edit Product';
    document.querySelector('#addProductForm .btn-primary').textContent = 'Update Product';

    // Store the product ID for update
    document.getElementById('addProductForm').dataset.editId = productId;

    // Show the form
    openAddProductPage();
}

function deleteProduct(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    if (confirm(`Are you sure you want to delete "${product.name}"? This action cannot be undone.`)) {
        const index = productsData.findIndex(p => p.id === productId);
        if (index > -1) {
            productsData.splice(index, 1);
            populateProductsTable();
            populateStockTable();
            populateSalesTable();
            renderDashboard();
            populateSaleProductDropdown();
            alert('Product deleted successfully');
        }
    }
}

// EDIT AND DELETE FUNCTIONS FOR SUPPLIERS
function editSupplier(supplierId) {
    const supplier = suppliersData.find(s => s.id === supplierId);
    if (!supplier) return;

    // Populate the add supplier form with existing data
    document.getElementById('newSupplierName').value = supplier.name;
    document.getElementById('newSupplierContact').value = supplier.contact;
    document.getElementById('newSupplierPlace').value = supplier.place;
    document.getElementById('newSupplierProductType').value = supplier.productType;
    document.getElementById('newSupplierMinQty').value = supplier.minQty;

    // Change form title and button
    document.querySelector('#addSupplierPage h3').textContent = 'Edit Supplier';
    document.querySelector('#addSupplierForm .btn-primary').textContent = 'Update Supplier';

    // Store the supplier ID for update
    document.getElementById('addSupplierForm').dataset.editId = supplierId;

    // Show the form
    openAddSupplierPage();
}

function deleteSupplier(supplierId) {
    const supplier = suppliersData.find(s => s.id === supplierId);
    if (!supplier) return;

    if (confirm(`Are you sure you want to delete "${supplier.name}"? This action cannot be undone.`)) {
        const index = suppliersData.findIndex(s => s.id === supplierId);
        if (index > -1) {
            suppliersData.splice(index, 1);
            populateSuppliersTable();
            populateSupplierDropdown();
            renderDashboard();
            alert('Supplier deleted successfully');
        }
    }
}

function populateSaleProductDropdown() {
    const saleProductSelect = document.getElementById('saleProduct');
    if (!saleProductSelect) return;

    saleProductSelect.innerHTML = '<option value="">-- Choose Product --</option>';
    productsData.forEach(product => {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = product.name + ' (Stock: ' + product.stock + ')';
        saleProductSelect.appendChild(option);
    });
}

function calculateTotal() {
    const quantity = parseInt(document.getElementById('saleQuantity').value) || 0;
    const price = parseFloat(document.getElementById('salePrice').value) || 0;
    const total = quantity * price;
    
    document.getElementById('saleTotalAmount').value = total.toFixed(2);
}

function addInvoiceItem() {
    const supplier = document.getElementById('supplierSelect').value;
    const product = document.getElementById('purchaseProduct').value;
    const quantity = document.getElementById('purchaseQuantity').value;
    const price = document.getElementById('purchasePrice').value;
    
    if (!supplier || !product || !quantity || !price) {
        alert('Please fill all fields before adding item');
        return;
    }
    
    alert('Item added to invoice! Click "Save Invoice" to complete.');
}

function setDefaultDate() {
    const today = new Date().toISOString().split('T')[0];
    const invoiceDateInput = document.getElementById('invoiceDate');
    if (invoiceDateInput) {
        invoiceDateInput.value = today;
    }
}

/* ============================================
   REPORT FUNCTIONS
   ============================================ */
function showSalesReport() {
    let reportHTML = '<h3>Sales Report - January 2025</h3>';
    reportHTML += '<table class="data-table" style="margin-top: 20px;">';
    reportHTML += '<thead><tr><th>Product</th><th>Qty</th><th>Price</th><th>Total</th><th>Date</th></tr></thead>';
    reportHTML += '<tbody>';
    
    salesData.forEach(sale => {
        reportHTML += `<tr>
            <td>${sale.product}</td>
            <td>${sale.quantity}</td>
            <td>₹${sale.price.toFixed(2)}</td>
            <td>₹${sale.total.toFixed(2)}</td>
            <td>${sale.date}</td>
        </tr>`;
    });
    
    const totalSales = salesData.reduce((sum, s) => sum + s.total, 0);
    reportHTML += `</tbody><tfoot><tr><td colspan="3"><strong>Total</strong></td><td><strong>₹${totalSales.toFixed(2)}</strong></td><td></td></tr></tfoot>`;
    reportHTML += '</table>';
    
    document.getElementById('reportContent').innerHTML = reportHTML;
}

function showPurchaseReport() {
    let reportHTML = '<h3>Purchase Report - January 2025</h3>';
    reportHTML += '<table class="data-table" style="margin-top: 20px;">';
    reportHTML += '<thead><tr><th>Supplier</th><th>Product</th><th>Qty</th><th>Price</th><th>Total</th><th>Date</th></tr></thead>';
    reportHTML += '<tbody>';
    
    purchaseInvoicesData.forEach(invoice => {
        reportHTML += `<tr>
            <td>${invoice.supplier}</td>
            <td>${invoice.product}</td>
            <td>${invoice.quantity}</td>
            <td>₹${invoice.price.toFixed(2)}</td>
            <td>₹${invoice.total.toFixed(2)}</td>
            <td>${invoice.date}</td>
        </tr>`;
    });
    
    const totalPurchase = purchaseInvoicesData.reduce((sum, p) => sum + p.total, 0);
    reportHTML += `</tbody><tfoot><tr><td colspan="4"><strong>Total</strong></td><td><strong>₹${totalPurchase.toFixed(2)}</strong></td><td></td></tr></tfoot>`;
    reportHTML += '</table>';
    
    document.getElementById('reportContent').innerHTML = reportHTML;
}

function showStockReport() {
    let reportHTML = '<h3>Stock Report - Current Status</h3>';
    reportHTML += '<table class="data-table" style="margin-top: 20px;">';
    reportHTML += '<thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Status</th><th>Expiry</th></tr></thead>';
    reportHTML += '<tbody>';
    
    productsData.forEach(product => {
        let statusText;
        if (product.stock > 30) {
            statusText = 'In Stock';
        } else if (product.stock > 0) {
            statusText = 'Low Stock';
        } else {
            statusText = 'Out of Stock';
        }
        
        reportHTML += `<tr>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.stock}</td>
            <td><span class="status-badge status-${statusText.toLowerCase().replace(' ', '-')}">${statusText}</span></td>
            <td>${product.expiry}</td>
        </tr>`;
    });
    
    reportHTML += '</tbody>';
    reportHTML += '</table>';
    
    document.getElementById('reportContent').innerHTML = reportHTML;
}

function generatePDFReport() {
    // NOTE: In production, use a library like jsPDF or similar
    // For now, this shows a simple alert
    alert('PDF generation requires backend integration. This is a frontend-only prototype.\n\nIn production, use libraries like jsPDF or similar.');
}

/* ============================================
   PRODUCT SEARCH & DEMAND TRACKING FEATURE
   ============================================ */

/**
 * Setup product search functionality
 * Handles search by product name, brand, or category
 * Records customer demand when products are unavailable
 */
function setupProductSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchQuery = document.getElementById('searchQuery');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelModalBtn = document.getElementById('cancelModalBtn');
    const stockRequestForm = document.getElementById('stockRequestForm');
    
    // Handle search button click
    searchBtn.addEventListener('click', performProductSearch);
    
    // Allow search on Enter key
    searchQuery.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performProductSearch();
        }
    });
    
    // Modal close handlers
    closeModalBtn.addEventListener('click', closeStockRequestModal);
    cancelModalBtn.addEventListener('click', closeStockRequestModal);
    
    // Stock request form submission
    stockRequestForm.addEventListener('submit', handleStockRequest);
    
    // Populate supplier dropdown in modal
    populateSupplierDropdown();
}

/**
 * Perform product search based on query
 * Search matches: product name, brand, or category
 */
function performProductSearch() {
    const searchQuery = document.getElementById('searchQuery').value.trim().toLowerCase();
    const searchResults = document.getElementById('searchResults');
    
    if (!searchQuery) {
        alert('Please enter a search query');
        return;
    }
    
    // Search products by name, brand, or category
    const exactMatches = productsData.filter(product => 
        product.name.toLowerCase().includes(searchQuery) ||
        product.brand.toLowerCase().includes(searchQuery)
    );
    
    const categoryMatches = productsData.filter(product =>
        product.category.toLowerCase().includes(searchQuery)
    );
    
    // Display search results
    let resultsHTML = '<h3>Search Results</h3>';
    
    if (exactMatches.length === 0 && categoryMatches.length === 0) {
        // No products found - show "product not found" message
        resultsHTML += displayProductNotFound(searchQuery);
    } else if (exactMatches.length > 0) {
        // Exact product found - show availability
        resultsHTML += displayExactMatches(exactMatches);
    } else {
        // Only category matches - show alternatives
        resultsHTML += displayAlternativeProducts(categoryMatches, searchQuery);
    }
    
    searchResults.innerHTML = resultsHTML;
    searchResults.classList.remove('hidden');
}

/**
 * Display available products with stock information
 */
function displayExactMatches(products) {
    let html = '';
    
    products.forEach(product => {
        const isAvailable = product.stock > 0;
        const badgeClass = isAvailable ? 'available' : 'out-of-stock';
        const badgeText = isAvailable ? 'Available' : 'Out of Stock';
        
        html += `
            <div class="search-result-item ${isAvailable ? '' : 'out-of-stock'}">
                <div class="result-header">
                    <div>
                        <div class="result-title">${product.name}</div>
                        <small style="color: #666;">Brand: ${product.brand}</small>
                    </div>
                    <span class="result-badge ${badgeClass}">${badgeText}</span>
                </div>
                
                <div class="result-details">
                    <div class="result-detail">
                        <span class="result-detail-label">Category</span>
                        <span class="result-detail-value">${product.category}</span>
                    </div>
                    <div class="result-detail">
                        <span class="result-detail-label">Stock</span>
                        <span class="result-detail-value">${product.stock} pieces</span>
                    </div>
                    <div class="result-detail">
                        <span class="result-detail-label">Price</span>
                        <span class="result-detail-value">₹${product.price}</span>
                    </div>
                    <div class="result-detail">
                        <span class="result-detail-label">Expiry Date</span>
                        <span class="result-detail-value">${product.expiry}</span>
                    </div>
                </div>
        `;
        
        if (!isAvailable) {
            html += `
                <div class="result-message">
                    ⚠️ Customer demand recorded for this unavailable product.
                </div>
                <div class="result-actions">
                    <button type="button" class="btn-primary" onclick="openStockRequestModal('${product.name}', ${product.id})">
                        📤 Request Stock from Supplier
                    </button>
                </div>
            `;
            
            // Record demand
            recordCustomerDemand(product.name, 'Out of Stock', null);
        } else {
            html += `
                <div class="result-message">
                    ✅ Product is available for immediate sale.
                </div>
            `;
        }
        
        html += '</div>';
    });
    
    return html;
}

/**
 * Display message when exact product not found
 * Show alternative products from same category
 */
function displayProductNotFound(searchQuery) {
    let html = `
        <div class="search-result-item alternative">
            <div class="result-header">
                <div>
                    <div class="result-title">❌ Exact Product Not Found</div>
                </div>
                <span class="result-badge alternative">No Match</span>
            </div>
            
            <div class="result-message">
                🔍 The exact product "${searchQuery}" is not available in inventory.
                <br>Showing alternative products with similar categories:
            </div>
    `;
    
    // Get alternative products from different categories
    const alternatives = productsData.slice(0, 3);
    
    if (alternatives.length > 0) {
        html += '<div class="alternative-products">';
        html += '<h4>💡 Alternative Products Available:</h4>';
        
        alternatives.forEach(product => {
            html += `
                <div style="background: white; padding: 12px; border-radius: 6px; margin-bottom: 10px; border-left: 3px solid #3498db;">
                    <strong>${product.name}</strong> (${product.brand})<br>
                    Category: ${product.category} | Stock: ${product.stock} pieces | Price: ₹${product.price}
                </div>
            `;
        });
        
        html += '</div>';
    }
    
    html += '</div>';
    
    // Record demand for not found product
    recordCustomerDemand(searchQuery, 'Product Not Found', null);
    
    return html;
}

/**
 * Display alternative products from same category
 */
function displayAlternativeProducts(products, searchQuery) {
    let html = `
        <div class="search-result-item alternative">
            <div class="result-header">
                <div>
                    <div class="result-title">📦 Similar Products Available</div>
                </div>
                <span class="result-badge alternative">Alternatives</span>
            </div>
            <div class="result-message">
                Found ${products.length} product(s) in the "${searchQuery}" category:
            </div>
    `;
    
    html += '<div class="alternative-products">';
    
    products.forEach(product => {
        const inStock = product.stock > 0 ? '✅ In Stock' : '❌ Out of Stock';
        html += `
            <div style="background: white; padding: 12px; border-radius: 6px; margin-bottom: 10px; border-left: 3px solid ${product.stock > 0 ? '#27ae60' : '#e74c3c'};">
                <strong>${product.name}</strong> (${product.brand})<br>
                Category: ${product.category} | Stock: ${product.stock} pieces | Price: ₹${product.price}<br>
                <small>${inStock}</small>
            </div>
        `;
    });
    
    html += '</div>';
    html += '</div>';
    
    return html;
}

/**
 * Open stock request modal for out-of-stock products
 */
function openStockRequestModal(productName, productId) {
    const modal = document.getElementById('stockRequestModal');
    const productInput = document.getElementById('requestProductName');
    
    productInput.value = productName;
    productInput.dataset.productId = productId;
    
    modal.classList.remove('hidden');
    
    // Clear form
    document.getElementById('requestQuantity').value = '';
    document.getElementById('expectedDemand').value = '';
    document.getElementById('requestSupplier').value = '';
}

/**
 * Close stock request modal
 */
function closeStockRequestModal() {
    const modal = document.getElementById('stockRequestModal');
    modal.classList.add('hidden');
}

/**
 * Handle stock request form submission
 */
function handleStockRequest(e) {
    e.preventDefault();
    
    const productName = document.getElementById('requestProductName').value;
    const supplier = document.getElementById('requestSupplier').value;
    const quantity = document.getElementById('requestQuantity').value;
    const expectedDemand = document.getElementById('expectedDemand').value;
    
    if (!supplier || !quantity || !expectedDemand) {
        alert('Please fill all fields');
        return;
    }
    
    // Simulate sending request (In production, this would call backend API)
    console.log(`
        Stock Request Sent:
        - Product: ${productName}
        - Supplier: ${supplier}
        - Quantity Required: ${quantity} pieces
        - Expected Customer Demand: ${expectedDemand} pieces
        - Timestamp: ${new Date().toLocaleString()}
    `);
    
    alert(`
    Stock request sent successfully! ✅
    
    Details:
    - Product: ${productName}
    - Supplier: ${supplier}
    - Quantity: ${quantity} pieces
    - Expected Demand: ${expectedDemand} pieces
    
    NOTE: Backend API would be called here to record this request in the database.
    `);
    
    // Record as demand with supplier request
    recordCustomerDemand(productName, 'Supplier Requested', expectedDemand);
    
    // Close modal and clear search
    closeStockRequestModal();
    document.getElementById('searchQuery').value = '';
    document.getElementById('searchResults').classList.add('hidden');
}

/**
 * Populate supplier dropdown in modal
 */
function populateSupplierDropdown() {
    const supplierSelect = document.getElementById('requestSupplier');
    
    supplierSelect.innerHTML = '<option value="">-- Choose Supplier --</option>';
    suppliersData.forEach(supplier => {
        const option = document.createElement('option');
        option.value = supplier.name;
        option.textContent = supplier.name;
        supplierSelect.appendChild(option);
    });
}

/**
 * Record customer demand in tracking database
 * Called when:
 * - Product is out of stock
 * - Exact product not found
 * - Stock request is sent
 */
function recordCustomerDemand(productName, demandType, demandQuantity) {
    const now = new Date();
    const dateTime = now.toLocaleString();
    
    // Check if demand already exists for this product today
    const existingDemand = demandTrackingData.find(d => 
        d.product === productName && 
        d.date === now.toISOString().split('T')[0]
    );
    
    if (existingDemand) {
        // Increment demand count
        existingDemand.count += (demandQuantity || 1);
        existingDemand.lastRecorded = dateTime;
    } else {
        // Create new demand record
        const demand = {
            id: demandTrackingData.length + 1,
            product: productName,
            demandType: demandType,
            quantity: demandQuantity || 1,
            count: demandQuantity || 1,
            date: now.toISOString().split('T')[0],
            dateTime: dateTime,
            lastRecorded: dateTime,
            status: demandType === 'Supplier Requested' ? 'Requested' : 'Pending'
        };
        
        demandTrackingData.push(demand);
    }
    
    // Update demand table
    populateDemandTrackingTable();
}

/**
 * Display customer demand tracking table
 */
function populateDemandTrackingTable() {
    const tableBody = document.getElementById('demandTrackingTable');
    
    if (demandTrackingData.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No customer demands recorded yet</td></tr>';
        return;
    }
    
    tableBody.innerHTML = '';
    
    demandTrackingData.forEach(demand => {
        const statusClass = demand.status === 'Requested' ? 'status-in-stock' : 'status-low-stock';
        const statusText = demand.status === 'Requested' ? 'Stock Requested' : 'Pending';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${demand.product}</strong></td>
            <td>${demand.demandType}</td>
            <td>${demand.count}</td>
            <td>${demand.dateTime}</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
        `;
        tableBody.appendChild(row);
    });
}

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Cosmetics Inventory Management System Initialized');
    console.log('Total Products:', productsData.length);
    console.log('Total Suppliers:', suppliersData.length);
    console.log('Total Sales:', salesData.length);
});
