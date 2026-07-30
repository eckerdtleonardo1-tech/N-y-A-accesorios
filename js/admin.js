/* ==========================================================================
   N & A ACCESORIOS - MONITOR DEL EMPRENDEDOR (PANEL DE CONTROL & ANALÍTICA)
   ========================================================================== */

const AdminModule = {
    openAdminPanel() {
        const currentUser = StorageService.getCurrentUser();
        if (!currentUser || currentUser.rol !== 'admin') {
            showToast('Acceso restringido sólo para el dueño de N&A Accesorios.', 'error');
            return;
        }

        const modal = document.getElementById('modal-admin');
        if (modal) {
            modal.classList.add('active');
            this.renderMetrics();
            this.renderOrdersTable();
            this.renderProductsTable();
        }
    },

    closeAdminPanel() {
        const modal = document.getElementById('modal-admin');
        if (modal) modal.classList.remove('active');
    },

    renderMetrics() {
        const orders = StorageService.getOrders();
        const users = StorageService.getUsers();
        const products = StorageService.getProducts();

        const totalVentas = orders.reduce((sum, o) => sum + o.total, 0);
        const totalPedidos = orders.length;
        const totalClientes = users.filter(u => u.rol === 'cliente').length;
        const ticketPromedio = totalPedidos > 0 ? (totalVentas / totalPedidos) : 0;

        document.getElementById('metric-total-sales').textContent = `$${totalVentas.toFixed(2)}`;
        document.getElementById('metric-total-orders').textContent = totalPedidos;
        document.getElementById('metric-total-clients').textContent = totalClientes;
        document.getElementById('metric-avg-ticket').textContent = `$${ticketPromedio.toFixed(2)}`;
    },

    renderOrdersTable() {
        const container = document.getElementById('admin-orders-tbody');
        if (!container) return;

        const orders = StorageService.getOrders();

        if (orders.length === 0) {
            container.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--color-text-muted);">No hay pedidos registrados todavía.</td></tr>`;
            return;
        }

        container.innerHTML = orders.map(order => `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>
                    <div>${order.clienteNombre}</div>
                    <small style="color:var(--color-text-muted);">${order.clienteEmail}</small>
                </td>
                <td>${order.fecha}</td>
                <td>
                    <small>${order.items.map(i => `${i.nombre} (x${i.cantidad})`).join('<br>')}</small>
                </td>
                <td style="font-family:var(--font-mono); font-weight:bold; color:var(--color-gold);">$${order.total.toFixed(2)}</td>
                <td>
                    <select class="form-control" style="padding:4px 8px; font-size:0.8rem; width:auto;" onchange="AdminModule.changeOrderStatus('${order.id}', this.value)">
                        <option value="Pendiente" ${order.estado === 'Pendiente' ? 'selected' : ''}>Pendiente</option>
                        <option value="En Preparación" ${order.estado === 'En Preparación' ? 'selected' : ''}>En Preparación</option>
                        <option value="Enviado" ${order.estado === 'Enviado' ? 'selected' : ''}>Enviado</option>
                        <option value="Entregado" ${order.estado === 'Entregado' ? 'selected' : ''}>Entregado</option>
                    </select>
                </td>
            </tr>
        `).join('');
    },

    changeOrderStatus(orderId, newStatus) {
        StorageService.updateOrderStatus(orderId, newStatus);
        this.renderMetrics();
        showToast(`Pedido ${orderId} actualizado a "${newStatus}".`, 'success');
    },

    renderProductsTable() {
        const container = document.getElementById('admin-products-tbody');
        if (!container) return;

        const products = StorageService.getProducts();

        container.innerHTML = products.map(prod => `
            <tr>
                <td>
                    <img src="${prod.imagen}" style="width:36px; height:36px; object-fit:cover; border-radius:4px;">
                </td>
                <td><strong>${prod.nombre}</strong></td>
                <td><span class="badge badge-gold">${prod.categoria}</span></td>
                <td style="font-family:var(--font-mono);">$${prod.precio.toFixed(2)}</td>
                <td>${prod.stock} un.</td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="AdminModule.deleteProduct(${prod.id})" style="color:var(--color-accent-rose); border-color:var(--color-accent-rose);">
                        🗑️ Eliminar
                    </button>
                </td>
            </tr>
        `).join('');
    },

    deleteProduct(productId) {
        if (confirm('¿Estás seguro de eliminar este producto del catálogo?')) {
            StorageService.deleteProduct(productId);
            ProductsModule.renderCatalog();
            this.renderProductsTable();
            showToast('Producto eliminado del catálogo.', 'info');
        }
    },

    addNewProduct(event) {
        event.preventDefault();
        const nombre = document.getElementById('admin-prod-nombre').value;
        const categoria = document.getElementById('admin-prod-categoria').value;
        const precio = parseFloat(document.getElementById('admin-prod-precio').value);
        const imagen = document.getElementById('admin-prod-imagen').value;
        const stock = parseInt(document.getElementById('admin-prod-stock').value);
        const descripcion = document.getElementById('admin-prod-desc').value;

        const newProd = {
            id: Date.now(),
            nombre,
            categoria,
            precio,
            imagen: imagen || 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            rating: 5.0,
            reviews: 1,
            destacado: true,
            tag: 'Nuevo',
            stock,
            descripcion
        };

        StorageService.addProduct(newProd);
        ProductsModule.renderCatalog();
        this.renderProductsTable();

        // Reset form y vista previa
        document.getElementById('form-add-product').reset();
        const previewContainer = document.getElementById('admin-prod-img-preview');
        if (previewContainer) previewContainer.style.display = 'none';

        showToast(`Producto "${nombre}" agregado con éxito al catálogo.`, 'success');
    },

    handleImageUpload(inputElement) {
        const file = inputElement.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const imgUrl = e.target.result;
                document.getElementById('admin-prod-imagen').value = imgUrl;
                
                const previewSrc = document.getElementById('admin-preview-src');
                const previewContainer = document.getElementById('admin-prod-img-preview');
                if (previewSrc && previewContainer) {
                    previewSrc.src = imgUrl;
                    previewContainer.style.display = 'block';
                }
                showToast('¡Foto cargada desde tu dispositivo!', 'success');
            };
            reader.readAsDataURL(file);
        }
    }
};
