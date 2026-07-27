/* ==========================================================================
   N & A ACCESORIOS - MÓDULO DE PRODUCTOS Y CATÁLOGO DINÁMICO
   ========================================================================== */

const ProductsModule = {
    currentCategory: 'todos',
    searchQuery: '',

    init() {
        this.renderCatalog();
        this.bindEvents();
    },

    bindEvents() {
        // Evento de búsqueda
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase().trim();
                this.renderCatalog();
            });
        }

        // Evento de categorías
        document.querySelectorAll('.category-pill').forEach(pill => {
            pill.addEventListener('click', (e) => {
                document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
                e.target.classList.add('active');
                this.currentCategory = e.target.dataset.category;
                this.renderCatalog();
            });
        });
    },

    renderCatalog() {
        const grid = document.getElementById('products-grid');
        if (!grid) return;

        let products = StorageService.getProducts();

        // Filtrar por Categoría
        if (this.currentCategory !== 'todos') {
            products = products.filter(p => p.categoria.toLowerCase() === this.currentCategory.toLowerCase());
        }

        // Filtrar por Búsqueda
        if (this.searchQuery) {
            products = products.filter(p => 
                p.nombre.toLowerCase().includes(this.searchQuery) ||
                p.descripcion.toLowerCase().includes(this.searchQuery) ||
                p.categoria.toLowerCase().includes(this.searchQuery)
            );
        }

        if (products.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--color-text-muted);">
                    <div style="font-size: 3rem; margin-bottom: 10px;">🔍</div>
                    <h3>No encontramos accesorios que coincidan</h3>
                    <p>Intenta con otra palabra clave o selecciona otra categoría.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = products.map(prod => `
            <div class="product-card">
                <div class="product-image-wrap">
                    ${prod.tag ? `<span class="product-badge-tag badge badge-gold">${prod.tag}</span>` : ''}
                    <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
                </div>
                <div class="product-body">
                    <span class="product-category">${prod.categoria}</span>
                    <h3 class="product-title">${prod.nombre}</h3>
                    <div class="product-rating">
                        <span>★ ${prod.rating || 5.0}</span>
                        <span class="text-muted">(${prod.reviews || 10} opiniones)</span>
                    </div>
                    <p style="font-size:0.83rem; color:var(--color-text-muted); margin-bottom:15px;">
                        ${prod.descripcion.substring(0, 75)}...
                    </p>
                    <div class="product-price-row">
                        <div>
                            <span class="product-price">$${prod.precio.toFixed(2)}</span>
                            ${prod.precioOriginal ? `<small style="text-decoration:line-through; color:var(--color-text-muted); margin-left:6px;">$${prod.precioOriginal.toFixed(2)}</small>` : ''}
                        </div>
                        <button class="btn btn-gold btn-sm" onclick="CartModule.addItem(${prod.id})">
                            🛒 Añadir
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
};
