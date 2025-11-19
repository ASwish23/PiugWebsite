/**
 * Cape Cod - Search & Filter Functionality
 * Educational Project PIUG 2024-2025
 * 
 * Features:
 * - Real-time product search
 * - Category filtering
 * - Sort by name/price
 * - Updates product count
 */

(function() {
    'use strict';
    
    document.addEventListener('DOMContentLoaded', initializeSearch);
    
    function initializeSearch() {
        // Only run on shop page
        if (!document.querySelector('.products-section')) return;
        
        const searchInput = document.getElementById('shop-search');
        const categoryFilter = document.getElementById('category-filter');
        const sortSelect = document.getElementById('sort-select');
        const tableBody = document.getElementById('products-table-body');
        const productsGrid = document.getElementById('products-grid');
        const resultsCount = document.getElementById('results-count');
        const noResults = document.getElementById('no-results');
        const clearFiltersBtn = document.getElementById('clear-filters');
        
        // Get products from global scope
        const products = window.CapeCod?.products || [];
        
        if (products.length === 0) {
            console.warn('No products found. Make sure products.js is loaded.');
            return;
        }
        
        let filteredProducts = [...products];
        
        /**
         * Render products to table and grid
         */
        function renderProducts(productsToRender) {
            // Clear existing content
            if (tableBody) tableBody.innerHTML = '';
            if (productsGrid) productsGrid.innerHTML = '';
            
            // Update results count
            if (resultsCount) {
                resultsCount.textContent = productsToRender.length;
            }
            
            // Show/hide no results message
            if (noResults) {
                if (productsToRender.length === 0) {
                    noResults.removeAttribute('hidden');
                } else {
                    noResults.setAttribute('hidden', '');
                }
            }
            
            // Render each product
            productsToRender.forEach(product => {
                // Table row for desktop
                if (tableBody) {
                    const row = createTableRow(product);
                    tableBody.appendChild(row);
                }
                
                // Card for mobile
                if (productsGrid) {
                    const card = createProductCard(product);
                    productsGrid.appendChild(card);
                }
            });
        }
        
        /**
         * Create table row for product
         */
        function createTableRow(product) {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><img src="${product.image}" alt="${product.name}"></td>
                <td>${product.name}</td>
                <td>${formatCategory(product.category)}</td>
                <td>${product.sizes.join(', ')}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>
                    <span class="stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                        ${product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                </td>
            `;
            return tr;
        }
        
        /**
         * Create product card for mobile
         */
        function createProductCard(product) {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p><strong>Category:</strong> ${formatCategory(product.category)}</p>
                <p><strong>Sizes:</strong> ${product.sizes.join(', ')}</p>
                <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
                <p>
                    <span class="stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                        ${product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                </p>
                <p class="product-description">${product.description}</p>
            `;
            return card;
        }
        
        /**
         * Format category name
         */
        function formatCategory(category) {
            return category.charAt(0).toUpperCase() + category.slice(1);
        }
        
        /**
         * Filter products based on search and category
         */
        function filterProducts() {
            const searchTerm = searchInput?.value.toLowerCase() || '';
            const selectedCategory = categoryFilter?.value || 'all';
            
            filteredProducts = products.filter(product => {
                // Check search term
                const matchesSearch = !searchTerm || 
                    product.name.toLowerCase().includes(searchTerm) ||
                    product.description.toLowerCase().includes(searchTerm) ||
                    product.category.toLowerCase().includes(searchTerm);
                
                // Check category
                const matchesCategory = selectedCategory === 'all' || 
                    product.category === selectedCategory;
                
                return matchesSearch && matchesCategory;
            });
            
            sortProducts();
        }
        
        /**
         * Sort products based on selected option
         */
        function sortProducts() {
            const sortBy = sortSelect?.value || 'name-asc';
            
            filteredProducts.sort((a, b) => {
                switch (sortBy) {
                    case 'name-asc':
                        return a.name.localeCompare(b.name);
                    case 'name-desc':
                        return b.name.localeCompare(a.name);
                    case 'price-asc':
                        return a.price - b.price;
                    case 'price-desc':
                        return b.price - a.price;
                    default:
                        return 0;
                }
            });
            
            renderProducts(filteredProducts);
        }
        
        /**
         * Clear all filters
         */
        function clearFilters() {
            if (searchInput) searchInput.value = '';
            if (categoryFilter) categoryFilter.value = 'all';
            if (sortSelect) sortSelect.value = 'name-asc';
            filterProducts();
        }
        
        // Event Listeners
        if (searchInput) {
            // Use debounce to avoid too many updates while typing
            const debouncedFilter = window.CapeCod?.debounce ? 
                window.CapeCod.debounce(filterProducts, 300) : 
                filterProducts;
            
            searchInput.addEventListener('input', debouncedFilter);
        }
        
        if (categoryFilter) {
            categoryFilter.addEventListener('change', filterProducts);
        }
        
        if (sortSelect) {
            sortSelect.addEventListener('change', sortProducts);
        }
        
        if (clearFiltersBtn) {
            clearFiltersBtn.addEventListener('click', clearFilters);
        }
        
        // Initialize - render all products
        filterProducts();
    }
    
})();
