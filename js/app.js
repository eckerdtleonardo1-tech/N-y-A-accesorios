/* ==========================================================================
   N & A ACCESORIOS - INICIALIZADOR PRINCIPAL Y UTILIDADES GENERALES
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar módulos principales
    AuthModule.init();
    ProductsModule.init();
    CartModule.init();

    // Listener para el Formulario de Contacto (Envío directo a WhatsApp)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('contact-nombre').value;
            const email = document.getElementById('contact-email').value;
            const mensaje = document.getElementById('contact-mensaje').value;

            const text = `💬 *NUEVA CONSULTA DE CONTACTO - ${CONFIG.STORE_NAME.toUpperCase()}*\n` +
                         `-----------------------------------\n` +
                         `👤 *Nombre:* ${nombre}\n` +
                         `📧 *Email:* ${email}\n` +
                         `-----------------------------------\n` +
                         `📝 *Consulta:* ${mensaje}\n\n` +
                         `¡Hola! Quisiera ponerme en contacto con ustedes.`;

            const waLink = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
            
            showToast('Redirigiendo consulta a nuestro WhatsApp...', 'success');
            setTimeout(() => {
                window.open(waLink, '_blank');
                contactForm.reset();
            }, 800);
        });
    }

    // Listener para agregar nuevo producto desde el panel de Admin
    const addProdForm = document.getElementById('form-add-product');
    if (addProdForm) {
        addProdForm.addEventListener('submit', (e) => AdminModule.addNewProduct(e));
    }
});

// Sistema de Notificaciones Toast
function showToast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '⚠️';

    toast.innerHTML = `
        <span>${icon}</span>
        <div>${message}</div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Control del Menú Hamburguesa en Móviles
function toggleMobileNav() {
    const nav = document.getElementById('main-nav');
    const btn = document.getElementById('mobile-toggle');
    if (nav && btn) {
        nav.classList.toggle('mobile-active');
        btn.classList.toggle('active');
    }
}

function closeMobileNav() {
    const nav = document.getElementById('main-nav');
    const btn = document.getElementById('mobile-toggle');
    if (nav && btn) {
        nav.classList.remove('mobile-active');
        btn.classList.remove('active');
    }
}

// Cerrar menú móvil al hacer click fuera
document.addEventListener('click', (e) => {
    const nav = document.getElementById('main-nav');
    const btn = document.getElementById('mobile-toggle');
    if (nav && btn && nav.classList.contains('mobile-active')) {
        if (!nav.contains(e.target) && !btn.contains(e.target)) {
            closeMobileNav();
        }
    }
});
