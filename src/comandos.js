const { welcomeMessage, mainBotMenu, locationAndHours, ownerMessage, advisorMessage, awayMessage } = require('./mensajes');
const { showCatalog, showPromotions } = require('./menu');
const { addToCart, viewCart, confirmOrder } = require('./pedidos');
const config = require('../config');

const handleCommand = async (sock, msg) => {
    const from = msg.key.remoteJid;
    const body = msg.message?.conversation || msg.message?.extendedTextMessage?.text || "";
    const pushName = msg.pushName || "Cliente";

    const command = body.toLowerCase().trim();

    // Welcome and general menu logic
    if (command === 'hola' || command === 'hi' || command === 'inicio') {
        await sock.sendMessage(from, { text: welcomeMessage(pushName) });
        return;
    }

    if (command === 'menu') {
        await sock.sendMessage(from, { text: mainBotMenu() });
        return;
    }

    // Submenu options
    if (command === 'catalogo' || command === '1' || command === 'catálogo') {
        const products = loadProducts();
        let catalog = `🛍️ *CATÁLOGO - ${config.businessName}* 🛍️\n\nAquí tienes nuestros productos destacados:\n\n`;

        for (const [index, p] of products.entries()) {
            let itemText = `*${index + 1}.* ${p.nombre} - *${config.currency}${p.precio}*\n`;
            itemText += `   _${p.descripcion}_\n\n`;

            if (p.imagen) {
                await sock.sendMessage(from, {
                    image: { url: p.imagen },
                    caption: itemText
                });
            } else {
                catalog += itemText;
            }
        }

        catalog += `_Para comprar uno de estos productos, escribe *pedir* seguido del nombre o número._`;
        if (catalog.length > 100) { // Only send if there are text-only products or footer
             await sock.sendMessage(from, { text: catalog });
        }
        return;
    }

    if (command === 'pedir' || command === '2') {
        await sock.sendMessage(from, { text: `🛒 *Hacer Pedido*\n\nEscribe *pedir* seguido del nombre o ID del producto para añadirlo al carrito. Ejemplo: *pedir hamburguesa*` });
        return;
    }

    if (command.startsWith('pedir ')) {
        const productId = command.replace('pedir ', '').trim();
        const response = addToCart(from, productId);
        await sock.sendMessage(from, { text: response });
        return;
    }

    if (command === 'carrito' || command === 'ver carrito') {
        await sock.sendMessage(from, { text: viewCart(from) });
        return;
    }

    if (command === 'confirmar') {
        await sock.sendMessage(from, { text: confirmOrder(from) });
        return;
    }

    if (command === 'promociones' || command === '3' || command === 'ofertas') {
        await sock.sendMessage(from, { text: showPromotions() });
        return;
    }

    if (command === 'ubicacion' || command === '4' || command === 'horarios') {
        await sock.sendMessage(from, { text: locationAndHours() });
        return;
    }

    if (command === 'asesor' || command === '5') {
        await sock.sendMessage(from, { text: advisorMessage() });
        return;
    }

    if (command === 'dueño' || command === '6' || command === 'hablar con el dueño') {
        await sock.sendMessage(from, { text: ownerMessage() });
        return;
    }

    // Automated response when no command is recognized (optional)
    // await sock.sendMessage(from, { text: `Lo siento, no entiendo ese comando. Escribe *menu* para ver mis opciones.` });
};

module.exports = {
    handleCommand
};
