/* ==========================================================================
   N & A ACCESORIOS - GESTIÓN DEL CARRITO POR USUARIO Y CHECKOUT
   ========================================================================== */

const CartModule = {
    cart: [],

    init() {
        this.loadUserCart();
    },

    getCurrentUserId() {
        const user = StorageService.getCurrentUser();
        return user ? user.id : 'guest';
    },

    loadUserCart() {
        const userId = this.getCurrentUserId();
        this.cart = StorageService.getUserCart(userId);
        this.updateUI();
    },

    saveCart() {
        const userId = this.getCurrentUserId();
        StorageService.saveUserCart(userId, this.cart);
        this.updateUI();
    },

    addItem(productId) {
        const products = StorageService.getProducts();
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.cantidad++;
        } else {
            this.cart.push({
                id: product.id,
                nombre: product.nombre,
                precio: Number(product.precio) || 0,
                imagen: product.imagen,
                cantidad: 1
            });
        }

        this.saveCart();
        this.openSidebar();
        showToast(`"${product.nombre}" añadido al carrito.`, 'success');
    },

    changeQty(productId, delta) {
        const item = this.cart.find(i => i.id === productId);
        if (!item) return;

        item.cantidad += delta;
        if (item.cantidad <= 0) {
            this.removeItem(productId);
            return;
        }

        this.saveCart();
    },

    removeItem(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        showToast('Producto eliminado del carrito.', 'info');
    },

    openSidebar() {
        const sidebar = document.getElementById('cart-sidebar');
        if (sidebar) sidebar.classList.add('open');
    },

    closeSidebar() {
        const sidebar = document.getElementById('cart-sidebar');
        if (sidebar) sidebar.classList.remove('open');
    },

    toggleSidebar() {
        const sidebar = document.getElementById('cart-sidebar');
        if (sidebar) sidebar.classList.toggle('open');
    },

    updateUI() {
        const container = document.getElementById('cart-items-list');
        const badge = document.getElementById('cart-badge');
        const userNotice = document.getElementById('cart-user-notice');

        const currentUser = StorageService.getCurrentUser();
        const totalItems = this.cart.reduce((sum, i) => sum + (Number(i.cantidad) || 0), 0);
        const totalPrice = this.cart.reduce((sum, i) => sum + ((Number(i.precio) || 0) * (Number(i.cantidad) || 0)), 0);

        if (badge) badge.textContent = totalItems;
        
        // Actualizar todos los span de precio subtotal y total final
        const formattedPrice = `$${totalPrice.toFixed(2)}`;
        document.querySelectorAll('.cart-total-val, #cart-subtotal-price, #cart-final-total-price, #cart-total-price').forEach(el => {
            el.textContent = formattedPrice;
        });

        // Mensaje de usuario activo en el carrito
        if (userNotice) {
            if (currentUser) {
                userNotice.innerHTML = `👤 Carrito personalizado de: <strong>${currentUser.nombre}</strong>`;
            } else {
                userNotice.innerHTML = `⚠️ Estás como invitado. <a href="#" onclick="AuthModule.openAuthModal('login')" style="color:var(--color-gold);">Inicia sesión</a> para guardar tu compra.`;
            }
        }

        if (!container) return;

        if (this.cart.length === 0) {
            container.innerHTML = `
                <div style="text-align:center; padding: 40px 10px; color: var(--color-text-muted);">
                    <div style="font-size: 2.5rem; margin-bottom: 10px;">🛍️</div>
                    <p>Tu carrito de compras está vacío.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <img src="${item.imagen}" alt="${item.nombre}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.nombre}</div>
                    <div class="cart-item-price">$${item.precio.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="btn-qty" onclick="CartModule.changeQty(${item.id}, -1)">-</button>
                        <span style="font-size:0.85rem; font-weight:bold; width:20px; text-align:center;">${item.cantidad}</span>
                        <button class="btn-qty" onclick="CartModule.changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button onclick="CartModule.removeItem(${item.id})" style="background:none; border:none; color:var(--color-accent-rose); cursor:pointer; font-weight:bold; padding:4px;">
                    ✕
                </button>
            </div>
        `).join('');
    },

    checkout() {
        if (this.cart.length === 0) {
            showToast('El carrito está vacío. Agrega productos antes de comprar.', 'error');
            return;
        }

        const currentUser = StorageService.getCurrentUser();
        
        // Si no está autenticado, solicitar iniciar sesión
        if (!currentUser) {
            showToast('Por favor, inicia sesión para completar tu pedido.', 'info');
            this.closeSidebar();
            AuthModule.openAuthModal('login');
            return;
        }

        // Crear registro de pedido
        const totalPrice = this.cart.reduce((sum, i) => sum + (i.precio * i.cantidad), 0);
        const newOrder = {
            id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
            clienteId: currentUser.id,
            clienteNombre: currentUser.nombre,
            clienteEmail: currentUser.email,
            fecha: new Date().toISOString().split('T')[0],
            items: [...this.cart],
            total: totalPrice,
            estado: 'Pendiente'
        };

        StorageService.addOrder(newOrder);
        
        // Limpiar carrito del usuario
        this.cart = [];
        this.saveCart();
        this.closeSidebar();

        showToast(`¡Gracias ${currentUser.nombre}! Tu pedido ${newOrder.id} se ha registrado con éxito.`, 'success');
        
        // Abrir historial de pedidos para confirmación
        OrdersModule.openOrdersModal();
    }
};
