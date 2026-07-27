/* ==========================================================================
   N & A ACCESORIOS - HISTORIAL DE PEDIDOS DEL CLIENTE
   ========================================================================== */

const OrdersModule = {
    openOrdersModal() {
        const modal = document.getElementById('modal-orders');
        const user = StorageService.getCurrentUser();

        if (!user) {
            showToast('Debes iniciar sesión para ver tus pedidos.', 'info');
            AuthModule.openAuthModal('login');
            return;
        }

        if (modal) {
            modal.classList.add('active');
            this.renderUserOrders();
        }
    },

    closeOrdersModal() {
        const modal = document.getElementById('modal-orders');
        if (modal) modal.classList.remove('active');
    },

    renderUserOrders() {
        const container = document.getElementById('user-orders-list');
        if (!container) return;

        const currentUser = StorageService.getCurrentUser();
        const allOrders = StorageService.getOrders();

        // Filtrar pedidos del usuario (o si es cliente demo por correo)
        const userOrders = allOrders.filter(o => 
            o.clienteId === currentUser.id || 
            o.clienteEmail.toLowerCase() === currentUser.email.toLowerCase()
        );

        if (userOrders.length === 0) {
            container.innerHTML = `
                <div style="text-align:center; padding: 40px 10px; color: var(--color-text-muted);">
                    <div style="font-size: 2.5rem; margin-bottom: 10px;">📦</div>
                    <h3>Aún no has realizado pedidos</h3>
                    <p>¡Explora nuestra colección y realiza tu primera compra!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = userOrders.map(order => {
            let statusBadgeClass = 'badge-gold';
            if (order.estado === 'Entregado') statusBadgeClass = 'badge-success';
            if (order.estado === 'Cancelado') statusBadgeClass = 'badge-danger';

            return `
                <div style="background:var(--color-bg); border:1px solid var(--color-border); border-radius:var(--radius-md); padding:16px; margin-bottom:16px;">
                    <div style="display:flex; justify-between; align-items:center; border-bottom:1px solid var(--color-border); padding-bottom:10px; margin-bottom:12px;">
                        <div>
                            <strong style="color:var(--color-gold);">${order.id}</strong>
                            <span style="font-size:0.8rem; color:var(--color-text-muted); margin-left:10px;">📅 ${order.fecha}</span>
                        </div>
                        <span class="badge ${statusBadgeClass}">${order.estado}</span>
                    </div>
                    <div style="margin-bottom:12px;">
                        ${order.items.map(item => `
                            <div style="display:flex; justify-content:space-between; font-size:0.88rem; color:var(--color-text-main); margin-bottom:4px;">
                                <span>${item.nombre} (x${item.cantidad})</span>
                                <span style="font-family:var(--font-mono);">$${(item.precio * item.cantidad).toFixed(2)}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px dashed var(--color-border); padding-top:10px; font-weight:bold;">
                        <span>Total Pagado:</span>
                        <span style="font-family:var(--font-mono); color:var(--color-gold); font-size:1.1rem;">$${order.total.toFixed(2)}</span>
                    </div>
                </div>
            `;
        }).join('');
    }
};
