/* ==========================================================================
   N & A ACCESORIOS - GESTIÓN DE AUTENTICACIÓN Y SESIONES DE USUARIO
   ========================================================================== */

const AuthModule = {
    init() {
        this.updateHeaderUI();
        this.bindEvents();
    },

    bindEvents() {
        // Pestañas del modal de Auth (Login / Registro)
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const targetTab = e.target.dataset.tab;
                document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');

                if (targetTab === 'login') {
                    document.getElementById('form-login').style.display = 'block';
                    document.getElementById('form-register').style.display = 'none';
                } else {
                    document.getElementById('form-login').style.display = 'none';
                    document.getElementById('form-register').style.display = 'block';
                }
            });
        });

        // Submit Form Login
        const loginForm = document.getElementById('form-login');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const pass = document.getElementById('login-pass').value;
                this.login(email, pass);
            });
        }

        // Submit Form Registro
        const registerForm = document.getElementById('form-register');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const nombre = document.getElementById('reg-nombre').value;
                const email = document.getElementById('reg-email').value;
                const pass = document.getElementById('reg-pass').value;
                this.register(nombre, email, pass);
            });
        }
    },

    openAuthModal(defaultTab = 'login') {
        const modal = document.getElementById('modal-auth');
        if (modal) {
            modal.classList.add('active');
            const tabBtn = document.querySelector(`.auth-tab[data-tab="${defaultTab}"]`);
            if (tabBtn) tabBtn.click();
        }
    },

    closeAuthModal() {
        const modal = document.getElementById('modal-auth');
        if (modal) modal.classList.remove('active');
    },

    login(email, password) {
        const users = StorageService.getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

        if (user) {
            StorageService.setCurrentUser(user);
            this.updateHeaderUI();
            this.closeAuthModal();
            CartModule.loadUserCart(); // Carga el carrito del usuario recién autenticado
            showToast(`¡Bienvenido de nuevo, ${user.nombre}!`, 'success');
        } else {
            showToast('Correo o contraseña incorrectos.', 'error');
        }
    },

    register(nombre, email, password) {
        const users = StorageService.getUsers();
        if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            showToast('Este correo ya está registrado.', 'error');
            return;
        }

        const newUser = {
            id: 'usr_' + Date.now(),
            nombre,
            email,
            password,
            rol: 'cliente'
        };

        StorageService.saveUser(newUser);
        StorageService.setCurrentUser(newUser);
        this.updateHeaderUI();
        this.closeAuthModal();
        CartModule.loadUserCart();
        showToast('¡Cuenta creada exitosamente!', 'success');
    },

    quickLogin(email, pass) {
        const emailInput = document.getElementById('login-email');
        const passInput = document.getElementById('login-pass');
        if (emailInput && passInput) {
            emailInput.value = email;
            passInput.value = pass;
            this.login(email, pass);
        }
    },

    logout() {
        StorageService.setCurrentUser(null);
        this.updateHeaderUI();
        CartModule.loadUserCart(); // Carga el carrito de invitado
        toggleUserDropdown(false);
        showToast('Has cerrado sesión.', 'info');
    },

    updateHeaderUI() {
        const user = StorageService.getCurrentUser();
        const container = document.getElementById('nav-user-container');
        if (!container) return;

        if (user) {
            const isOwner = user.rol === 'admin';
            container.innerHTML = `
                <div class="user-menu">
                    <button class="user-btn" onclick="toggleUserDropdown()">
                        <div class="user-avatar">${user.nombre.charAt(0).toUpperCase()}</div>
                        <span class="user-name-text">${user.nombre.split(' ')[0]}</span>
                        ${isOwner ? '<span class="badge badge-gold owner-badge">DUEÑO</span>' : ''}
                        <small>▼</small>
                    </button>
                    <div id="user-dropdown-menu" class="user-dropdown">
                        <div class="dropdown-item" style="pointer-events:none; font-weight:bold; border-bottom:1px solid var(--color-border); margin-bottom:4px; padding-bottom:8px;">
                            ${user.email}
                        </div>
                        <div class="dropdown-item" onclick="OrdersModule.openOrdersModal()">
                            📦 Mis Pedidos
                        </div>
                        ${isOwner ? `
                        <div class="dropdown-item text-gold" onclick="AdminModule.openAdminPanel()">
                            📊 Monitor del Emprendedor
                        </div>` : ''}
                        <div class="dropdown-item" onclick="AuthModule.logout()" style="color: var(--color-accent-rose);">
                            🚪 Cerrar Sesión
                        </div>
                    </div>
                </div>
            `;
        } else {
            container.innerHTML = `
                <button class="btn btn-outline btn-sm" onclick="AuthModule.openAuthModal('login')">
                    🔑 <span class="btn-login-text">Iniciar Sesión</span>
                </button>
            `;
        }
    }
};

function toggleUserDropdown(forceState) {
    const menu = document.getElementById('user-dropdown-menu');
    if (menu) {
        if (typeof forceState === 'boolean') {
            menu.classList.toggle('show', forceState);
        } else {
            menu.classList.toggle('show');
        }
    }
}

// Cerrar dropdown al hacer click fuera
document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-menu')) {
        toggleUserDropdown(false);
    }
});

// Función para alternar la visibilidad de la contraseña
function togglePasswordVisibility(inputId, btnElement) {
    const input = document.getElementById(inputId);
    if (!input) return;

    if (input.type === 'password') {
        input.type = 'text';
        if (btnElement) {
            btnElement.textContent = '🙈';
            btnElement.setAttribute('title', 'Ocultar contraseña');
        }
    } else {
        input.type = 'password';
        if (btnElement) {
            btnElement.textContent = '👁️';
            btnElement.setAttribute('title', 'Mostrar contraseña');
        }
    }
}
