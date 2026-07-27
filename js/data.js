/* ==========================================================================
   N & A ACCESORIOS - DATOS INICIALES Y CATÁLOGO DE PRODUCTOS
   ========================================================================== */

const INITIAL_PRODUCTS = [
    {
        id: 101,
        nombre: 'Classic Vintage Digital Gold',
        categoria: 'clásicos',
        precio: 49.99,
        precioOriginal: 65.00,
        imagen: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        reviews: 38,
        destacado: true,
        tag: 'Bestseller',
        stock: 15,
        descripcion: 'Reloj vintage con acentuación dorada, cronómetro de alta precisión, alarma diaria y resistencia al agua 30m.'
    },
    {
        id: 102,
        nombre: 'Steel Chrono Precision Black',
        categoria: 'clásicos',
        precio: 89.99,
        precioOriginal: 110.00,
        imagen: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 5.0,
        reviews: 42,
        destacado: true,
        tag: 'Premium',
        stock: 8,
        descripcion: 'Cuerpo de acero inoxidable cepillado con esfera cronógrafo y cristal mineral anti-rayaduras.'
    },
    {
        id: 103,
        nombre: 'G-Tactical Extreme Shadow',
        categoria: 'deportivos',
        precio: 64.50,
        precioOriginal: 79.99,
        imagen: 'https://images.unsplash.com/photo-1617611413968-537a2ba4986d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
        reviews: 29,
        destacado: false,
        tag: 'Resistente',
        stock: 20,
        descripcion: 'Diseño militar anti-impacto, luz LED super luminosa, temporizador y sumergible hasta 100m.'
    },
    {
        id: 104,
        nombre: 'Correa Cuero Italiano Cafe',
        categoria: 'correas',
        precio: 29.99,
        precioOriginal: 35.00,
        imagen: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.7,
        reviews: 19,
        destacado: false,
        tag: 'Cuero Real',
        stock: 30,
        descripcion: 'Correa intercambiable de cuero genuino vacuno teñido a mano con hebilla de acero dorada.'
    },
    {
        id: 105,
        nombre: 'Royal Master Automatic Gold',
        categoria: 'edición limitada',
        precio: 149.99,
        precioOriginal: 199.99,
        imagen: 'https://images.unsplash.com/photo-1547996160-01c17826986b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 5.0,
        reviews: 54,
        destacado: true,
        tag: 'Edición Limitada',
        stock: 5,
        descripcion: 'Mecanismo automático visto con cristal de zafiro y acabados de lujo de alta relojería.'
    },
    {
        id: 106,
        nombre: 'Minimalist Slim Silver',
        categoria: 'clásicos',
        precio: 55.00,
        precioOriginal: 70.00,
        imagen: 'https://images.unsplash.com/photo-1539185441755-769473a23570?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
        reviews: 21,
        destacado: false,
        tag: 'Minimalista',
        stock: 12,
        descripcion: 'Perfil ultradelgado de 6mm con malla milanesa de plata pulida.'
    }
];

const INITIAL_ORDERS = [
    {
        id: 'ORD-9821',
        clienteNombre: 'Carlos Mendoza',
        clienteEmail: 'carlos@ejemplo.com',
        fecha: '2026-07-26',
        items: [
            { nombre: 'Classic Vintage Digital Gold', cantidad: 1, precio: 49.99 }
        ],
        total: 49.99,
        estado: 'Enviado'
    },
    {
        id: 'ORD-9822',
        clienteNombre: 'Ana Maria Lopez',
        clienteEmail: 'ana@ejemplo.com',
        fecha: '2026-07-27',
        items: [
            { nombre: 'Steel Chrono Precision Black', cantidad: 1, precio: 89.99 },
            { nombre: 'Correa Cuero Italiano Cafe', cantidad: 1, precio: 29.99 }
        ],
        total: 119.98,
        estado: 'Pendiente'
    }
];
