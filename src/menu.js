const fs = require('fs');
const path = require('path');
const config = require('../config');

const loadProducts = () => {
    const productsPath = path.join(__dirname, '../database/productos.json');
    const data = fs.readFileSync(productsPath, 'utf8');
    const products = JSON.parse(data);
    return products[config.businessType] || products['general'];
};

const showCatalog = () => {
    const products = loadProducts();
    let catalog = `🛍️ *CATÁLOGO - ${config.businessName}* 🛍️\n\nAquí tienes nuestros productos destacados:\n\n`;

    products.forEach((p, index) => {
        catalog += `*${index + 1}.* ${p.nombre} - *${config.currency}${p.precio}*\n`;
        catalog += `   _${p.descripcion}_\n\n`;
    });

    catalog += `_Para comprar uno de estos productos, escribe *pedir* seguido del nombre o número._`;
    return catalog;
};

const showPromotions = () => {
    return `🏷️ *OFERTAS Y PROMOCIONES* 🏷️\n\n🎉 Aprovecha nuestros descuentos especiales:\n\n🔥 2x1 en hamburguesas clásicas los Martes.\n🎁 10% OFF en tu primera compra online.\n🚚 Envío gratis por compras superiores a ${config.currency}50.`;
};

module.exports = {
    showCatalog,
    showPromotions,
    loadProducts
};
