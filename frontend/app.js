// API Configuration
const API_BASE_URL = 'http://127.0.0.1:8080/api';
let currentPage = 0;
let pageSize = 10;
let currentToken = localStorage.getItem('token') || null;

// Utility function to make API calls
async function apiCall(endpoint, method = 'GET', body = null, requiresAuth = false) {
    const headers = {
        'Content-Type': 'application/json',
    };
    
    if (requiresAuth && currentToken) {
        headers['Authorization'] = `Bearer ${currentToken}`;
    }
    
    const options = {
        method,
        headers,
    };
    
    if (body) {
        options.body = JSON.stringify(body);
    }
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Something went wrong');
    }
    
    if (response.status === 204) {
        return null;
    }
    
    return response.json();
}

// Show products
async function showProducts(page = 0) {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = '<h2 class="page-title">Loading products...</h2>';
    
    try {
        const data = await apiCall(`/products?page=${page}&size=${pageSize}&sortBy=name&sortDirection=asc`);
        currentPage = page;
        
        let html = `
            <h2 class="page-title">Our Products</h2>
            <div class="products-grid">
        `;
        
        data.content.forEach(product => {
            html += `
                <div class="product-card">
                    <h3>${product.name}</h3>
                    <p class="category">${product.categoryName}</p>
                    <p class="price">$${product.price}</p>
                    <p class="stock">In Stock: ${product.stockQuantity}</p>
                    ${product.description ? `<p>${product.description}</p>` : ''}
                </div>
            `;
        });
        
        html += '</div>';
        
        // Add pagination
        html += `
            <div class="pagination">
                <button onclick="showProducts(${page - 1})" ${data.first ? 'disabled' : ''}>Previous</button>
                <span>Page ${page + 1} of ${data.totalPages}</span>
                <button onclick="showProducts(${page + 1})" ${data.last ? 'disabled' : ''}>Next</button>
            </div>
        `;
        
        mainContent.innerHTML = html;
    } catch (error) {
        mainContent.innerHTML = `<div class="error-message">Error loading products: ${error.message}</div>`;
    }
}

// Show categories
async function showCategories() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = '<h2 class="page-title">Loading categories...</h2>';
    
    try {
        const categories = await apiCall('/categories');
        
        let html = `
            <h2 class="page-title">Browse Categories</h2>
            <div class="category-list">
        `;
        
        categories.forEach(category => {
            html += `
                <div class="category-chip" onclick="showProductsByCategory(${category.id})">
                    <strong>${category.name}</strong>
                    <p>${category.description || ''}</p>
                </div>
            `;
        });
        
        html += '</div>';
        mainContent.innerHTML = html;
    } catch (error) {
        mainContent.innerHTML = `<div class="error-message">Error loading categories: ${error.message}</div>`;
    }
}

// Show products by category
async function showProductsByCategory(categoryId) {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = '<h2 class="page-title">Loading products...</h2>';
    
    try {
        const data = await apiCall(`/products/category/${categoryId}?page=0&size=10`);
        
        let html = `
            <h2 class="page-title">Products</h2>
            <div class="products-grid">
        `;
        
        data.content.forEach(product => {
            html += `
                <div class="product-card">
                    <h3>${product.name}</h3>
                    <p class="category">${product.categoryName}</p>
                    <p class="price">$${product.price}</p>
                    <p class="stock">In Stock: ${product.stockQuantity}</p>
                </div>
            `;
        });
        
        html += '</div>';
        mainContent.innerHTML = html;
    } catch (error) {
        mainContent.innerHTML = `<div class="error-message">Error: ${error.message}</div>`;
    }
}


// Show login form
function showLogin() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="auth-form">
            <h2>Login</h2>
            <div id="login-message"></div>
            <form id="login-form">
                <div class="form-group">
                    <label for="username">Username</label>
                    <input type="text" id="username" required>
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" required>
                </div>
                <button type="submit" class="btn">Login</button>
            </form>
        </div>
    `;
    
    // Add event listener to the form
    document.getElementById('login-form').addEventListener('submit', handleLogin);
}

// Handle login
async function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('login-message');
    
    try {
        const response = await apiCall('/auth/login', 'POST', { username, password });
        currentToken = response.token;
        localStorage.setItem('token', currentToken);
        messageDiv.innerHTML = '<div class="success-message">Login successful!</div>';
        setTimeout(() => showProducts(), 1000);
    } catch (error) {
        messageDiv.innerHTML = `<div class="error-message">${error.message}</div>`;
    }
}

// Show register form
function showRegister() {
    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = `
        <div class="auth-form">
            <h2>Register</h2>
            <div id="register-message"></div>
            <form id="register-form">
                <div class="form-group">
                    <label for="reg-username">Username</label>
                    <input type="text" id="reg-username" required>
                </div>
                <div class="form-group">
                    <label for="reg-email">Email</label>
                    <input type="email" id="reg-email" required>
                </div>
                <div class="form-group">
                    <label for="reg-password">Password</label>
                    <input type="password" id="reg-password" required minlength="6">
                </div>
                <div class="form-group">
                    <label for="reg-firstname">First Name</label>
                    <input type="text" id="reg-firstname">
                </div>
                <div class="form-group">
                    <label for="reg-lastname">Last Name</label>
                    <input type="text" id="reg-lastname">
                </div>
                <button type="submit" class="btn btn-success">Register</button>
            </form>
        </div>
    `;
    
    // Add event listener to the form
    document.getElementById('register-form').addEventListener('submit', handleRegister);
}

// Handle register
async function handleRegister(event) {
    event.preventDefault();
    const userData = {
        username: document.getElementById('reg-username').value,
        email: document.getElementById('reg-email').value,
        password: document.getElementById('reg-password').value,
        firstName: document.getElementById('reg-firstname').value,
        lastName: document.getElementById('reg-lastname').value
    };
    const messageDiv = document.getElementById('register-message');
    
    try {
        const response = await apiCall('/auth/register', 'POST', userData);
        messageDiv.innerHTML = '<div class="success-message">Registration successful! Please login.</div>';
        setTimeout(() => showLogin(), 1000);
    } catch (error) {
        messageDiv.innerHTML = `<div class="error-message">${error.message}</div>`;
    }
}

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    showProducts();
});
