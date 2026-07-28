/* ==========================================================================
   N & A ACCESORIOS - CONTROLADOR MODULAR DE TEMAS (TEMA CLARO Y OSCURO)
   ========================================================================== */

const ThemeModule = {
    init() {
        const savedTheme = localStorage.getItem('nya_theme') || 'dark';
        this.setTheme(savedTheme);
    },

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('nya_theme', theme);
        
        const btn = document.getElementById('theme-toggle-btn');
        if (btn) {
            btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
            btn.setAttribute('title', theme === 'dark' ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro');
        }
    },

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        this.setTheme(next);
    }
};

// Auto inicializar al cargar el DOM
document.addEventListener('DOMContentLoaded', () => ThemeModule.init());
