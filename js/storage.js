/* ==========================================================================
   N & A ACCESORIOS - SERVICIO DE ALMACENAMIENTO PERSISTENTE (STORAGE SERVICE)
   ========================================================================== */

const StorageService = {
    KEYS: {
        USERS: 'nya_users',
        CURRENT_USER: 'nya_current_user',
        PRODUCTS: 'nya_products',
        ORDERS: 'nya_orders'
    },

    init() {
        // Inicializar usuarios por defecto si no existen
        if (!localStorage.getItem(this.KEYS.USERS)) {
            const defaultUsers = [
                {
                    id: 'usr_client',
                    nombre: 'Cliente Ejemplo',
                    email: 'cliente@nya.com',
                    password: '123',
                    rol: 'cliente'
                },
                {
                    id: 'usr_admin',
                    nombre: 'Dueño N&A',
                    email: 'admin@nya.com',
                    password: 'admin',
                    rol: 'admin'
                }
            ];
            localStorage.setItem(this.KEYS.USERS, JSON.stringify(defaultUsers));
        }

        // Inicializar productos si no existen
        if (!localStorage.getItem(this.KEYS.PRODUCTS)) {
            localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
        }

        // Inicializar pedidos si no existen
        if (!localStorage.getItem(this.KEYS.ORDERS)) {
            localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(INITIAL_ORDERS));
        }
    },

    // --- USUARIOS ---
    getUsers() {
        return JSON.parse(localStorage.getItem(this.KEYS.USERS)) || [];
    },

    saveUser(user) {
        const users = this.getUsers();
        users.push(user);
        localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
    },

    getCurrentUser() {
        return JSON.parse(localStorage.getItem(this.KEYS.CURRENT_USER)) || null;
    },

    setCurrentUser(user) {
        if (user) {
            localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
        } else {
            localStorage.removeItem(this.KEYS.CURRENT_USER);
        }
    },

    // --- CARRITO POR USUARIO ---
    getCartKey(userId) {
        return `nya_cart_${userId || 'guest'}`;
    },

    getUserCart(userId) {
        const key = this.getCartKey(userId);
        return JSON.parse(localStorage.getItem(key)) || [];
    },

    saveUserCart(userId, cart) {
        const key = this.getCartKey(userId);
        localStorage.setItem(key, JSON.stringify(cart));
    },

    clearUserCart(userId) {
        const key = this.getCartKey(userId);
        localStorage.removeItem(key);
    },

    // --- PRODUCTOS ---
    getProducts() {
        return JSON.parse(localStorage.getItem(this.KEYS.PRODUCTS)) || INITIAL_PRODUCTS;
    },

    saveProducts(products) {
        localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(products));
    },

    addProduct(product) {
        const products = this.getProducts();
        products.unshift(product);
        this.saveProducts(products);
    },

    deleteProduct(id) {
        const products = this.getProducts().filter(p => p.id !== id);
        this.saveProducts(products);
    },

    // --- PEDIDOS ---
    getOrders() {
        return JSON.parse(localStorage.getItem(this.KEYS.ORDERS)) || [];
    },

    addOrder(order) {
        const orders = this.getOrders();
        orders.unshift(order);
        localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(orders));
    },

    updateOrderStatus(orderId, estado) {
        const orders = this.getOrders();
        const target = orders.find(o => o.id === orderId);
        if (target) {
            target.estado = estado;
            localStorage.setItem(this.KEYS.ORDERS, JSON.stringify(orders));
        }
    }
};

// Auto inicializar al importar
StorageService.init();
