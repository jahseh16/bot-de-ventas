const config = require('../config');
const { loadProducts } = require('./menu');

const orders = {}; // In-memory storage for orders (simulated cart)
// NOTA: Para un entorno de producción real, se recomienda usar una base de datos persistente (MongoDB, Redis, SQL)
// ya que los datos en memoria se perderán al reiniciar el bot.

const addToCart = (userId, productId) => {
    const products = loadProducts();
    let product;

    // Check by number first if it's a numeric index
    if (!isNaN(productId)) {
        const index = parseInt(productId) - 1;
        if (index >= 0 && index < products.length) {
            product = products[index];
        }
    }

    if (!product) {
        product = products.find(p => p.id === productId || p.nombre.toLowerCase().includes(productId.toLowerCase()));
    }

    if (!product) return `❌ No se encontró el producto: *${productId}*`;

    if (!orders[userId]) orders[userId] = [];
    orders[userId].push(product);

    return `✅ Se añadió al carrito: *${product.nombre}* (${config.currency}${product.precio})`;
};

const viewCart = (userId) => {
    if (!orders[userId] || orders[userId].length === 0) return `🛒 Tu carrito está vacío.`;

    let cart = `🛒 *TU CARRITO - ${config.businessName}* 🛒\n\n`;
    let total = 0;

    orders[userId].forEach((p, index) => {
        cart += `${index + 1}. *${p.nombre}* - ${config.currency}${p.precio}\n`;
        total += p.precio;
    });

    cart += `\n*TOTAL: ${config.currency}${total}*\n\n_Escribe *confirmar* para procesar tu pedido._`;
    return cart;
};

const confirmOrder = (userId) => {
    if (!orders[userId] || orders[userId].length === 0) return `❌ No tienes productos en el carrito.`;

    const products = orders[userId].map(p => p.nombre).join(', ');
    const total = orders[userId].reduce((sum, p) => sum + p.precio, 0);

    delete orders[userId]; // Limpiar carrito

    return `🎉 *PEDIDO CONFIRMADO* 🎉\n\n🛍️ Productos: ${products}\n💰 Total: ${config.currency}${total}\n\nUn asesor se pondrá en contacto pronto para coordinar el pago y envío. ¡Gracias por tu compra!`;
};

module.exports = {
    addToCart,
    viewCart,
    confirmOrder
};
