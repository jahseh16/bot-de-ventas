const config = require('../config');

const welcomeMessage = (name) => {
    return `¡Hola, ${name}! 👋 Bienvenido a *${config.businessName}*.\n\nSoy tu asistente virtual de ventas 24/7. ¿En qué puedo ayudarte hoy?\n\nEscribe *menu* para ver todas nuestras opciones.`;
};

const mainBotMenu = () => {
    return `🛍️ *MENÚ PRINCIPAL - ${config.businessName}* 🛍️\n\n1. 🛒 *Ver catálogo* (nuestros productos)\n2. 📦 *Realizar pedido*\n3. 🏷️ *Ver promociones*\n4. 📍 *Ubicación y horarios*\n5. 👨‍💻 *Hablar con un asesor*\n6. 👑 *Hablar con el dueño*\n\n_Escribe el número de la opción que desees._`;
};

const locationAndHours = () => {
    return `📍 *Nuestra Ubicación:* Calle Falsa 123, Ciudad.\n\n🕒 *Horarios:* \nLunes a Viernes: 09:00 - 20:00\nSábados: 10:00 - 15:00\nDomingos: Cerrado`;
};

const ownerMessage = () => {
    return `👑 Has solicitado hablar con el dueño. En breve se pondrá en contacto contigo. Si el asunto es urgente, llama al: ${config.ownerNumber}`;
};

const advisorMessage = () => {
    return `👨‍💻 Un asesor humano revisará tu mensaje y te responderá lo antes posible. ¡Gracias por tu paciencia!`;
};

const awayMessage = () => {
    return `👋 Hola, en este momento no estamos disponibles, pero deja tu mensaje y te atenderemos a la brevedad.`;
};

module.exports = {
    welcomeMessage,
    mainBotMenu,
    locationAndHours,
    ownerMessage,
    advisorMessage,
    awayMessage
};
