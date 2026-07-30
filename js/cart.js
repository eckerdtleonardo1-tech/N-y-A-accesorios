/* ==========================================================================
   N & A ACCESORIOS - GESTIÓN DEL CARRITO POR USUARIO Y CHECKOUT INTERACTIVO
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

    // Iniciar flujo de compra
    checkout() {
        if (this.cart.length === 0) {
            showToast('El carrito está vacío. Agrega productos antes de comprar.', 'error');
            return;
        }

        const currentUser = StorageService.getCurrentUser();
        
        // Requerir autenticación
        if (!currentUser) {
            showToast('Por favor, inicia sesión para completar tu pedido.', 'info');
            this.closeSidebar();
            AuthModule.openAuthModal('login');
            return;
        }

        // Abrir modal de Checkout
        this.closeSidebar();
        this.openCheckoutModal();
    },

    openCheckoutModal() {
        const modal = document.getElementById('modal-checkout');
        if (!modal) return;

        const totalPrice = this.cart.reduce((sum, i) => sum + (i.precio * i.cantidad), 0);
        document.getElementById('checkout-total-val').textContent = `$${totalPrice.toFixed(2)}`;
        modal.classList.add('active');
    },

    closeCheckoutModal() {
        const modal = document.getElementById('modal-checkout');
        if (modal) modal.classList.remove('active');
    },

    // Procesar pedido final según el método elegido (WhatsApp, Mercado Pago o Transferencia)
    processOrder(method) {
        const currentUser = StorageService.getCurrentUser();
        const direccion = document.getElementById('checkout-direccion').value;
        const notas = document.getElementById('checkout-notas').value;

        if (!direccion) {
            showToast('Por favor, ingresa tu dirección de entrega.', 'error');
            return;
        }

        const totalPrice = this.cart.reduce((sum, i) => sum + (i.precio * i.cantidad), 0);
        const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);

        const newOrder = {
            id: orderId,
            clienteId: currentUser.id,
            clienteNombre: currentUser.nombre,
            clienteEmail: currentUser.email,
            direccion,
            notas,
            metodoPago: method,
            fecha: new Date().toISOString().split('T')[0],
            items: [...this.cart],
            total: totalPrice,
            estado: 'Pendiente'
        };

        // Guardar pedido en Storage
        StorageService.addOrder(newOrder);

        // Generar enlace de WhatsApp
        const waLink = this.generateWhatsAppLink(newOrder);

        // Vaciar carrito
        this.cart = [];
        this.saveCart();
        this.closeCheckoutModal();

        if (method === 'whatsapp') {
            showToast('Redirigiendo a WhatsApp para confirmar tu pedido...', 'success');
            setTimeout(() => window.open(waLink, '_blank'), 800);
        } else if (method === 'lemoncash') {
            showToast(`¡Pedido #${orderId} creado! Redirigiendo a WhatsApp con datos de Lemon Cash (${CONFIG.LEMON_TAG})...`, 'success');
            setTimeout(() => window.open(waLink, '_blank'), 800);
        } else {
            showToast(`¡Pedido #${orderId} registrado! Te enviaremos los datos de transferencia.`, 'success');
        }

        // Abrir historial de pedidos
        OrdersModule.openOrdersModal();
    },

    generateWhatsAppLink(order) {
        const itemsText = order.items.map(i => `• ${i.nombre} (x${i.cantidad}) - $${(i.precio * i.cantidad).toFixed(2)}`).join('\n');
        
        let pagoInfo = '';
        if (order.metodoPago === 'lemoncash') {
            pagoInfo = `🍋 *PAGO VÍA LEMON CASH*\n• $LemonTag: ${CONFIG.LEMON_TAG}\n• Alias: ${CONFIG.LEMON_ALIAS}\n`;
        }

        const text = `🛒 *NUEVO PEDIDO EN ${CONFIG.STORE_NAME.toUpperCase()}*\n` +
                     `-----------------------------------\n` +
                     `📌 *Pedido ID:* #${order.id}\n` +
                     `👤 *Cliente:* ${order.clienteNombre}\n` +
                     `📧 *Email:* ${order.clienteEmail}\n` +
                     `📍 *Dirección:* ${order.direccion}\n` +
                     (order.notas ? `📝 *Notas:* ${order.notas}\n` : '') +
                     pagoInfo +
                     `-----------------------------------\n` +
                     `📦 *PRODUCTOS:* \n${itemsText}\n` +
                     `-----------------------------------\n` +
                     `💰 *TOTAL A PAGAR:* $${order.total.toFixed(2)}\n\n` +
                     `¡Hola! Quisiera realizar el pago y confirmar este pedido.`;

        const encodedText = encodeURIComponent(text);
        return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodedText}`;
    }
};
