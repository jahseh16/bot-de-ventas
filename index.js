const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
    makeInMemoryStore,
    jidDecode,
    proto,
    delay
} = require('@itsukichan/baileys');
const pino = require('pino');
const { Boom } = require('@hapi/boom');
const qrcode = require('qrcode-terminal');
const config = require('./config');
const { handleCommand } = require('./src/comandos');
const { logActivity, logError } = require('./src/logger');

const logger = pino({ level: 'silent' });
const store = makeInMemoryStore({ logger });

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('.auth_info_baileys');
    const { version, isLatest } = await fetchLatestBaileysVersion();

    console.log(`🚀 Iniciando ${config.botName}...`);
    console.log(`Usando versión de Baileys: ${version.join('.')}, última versión: ${isLatest}`);

    const sock = makeWASocket({
        version,
        logger,
        printQRInTerminal: true,
        auth: state,
        browser: [config.botName, 'Safari', '3.0']
    });

    store.bind(sock.ev);

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
            console.log('--- ESCANEA EL CÓDIGO QR PARA INICIAR SESIÓN ---');
            qrcode.generate(qr, { small: true });
        }

        if (connection === 'close') {
            const shouldReconnect = (lastDisconnect.error instanceof Boom) ?
                lastDisconnect.error.output.statusCode !== DisconnectReason.loggedOut : true;

            logError(lastDisconnect.error, 'Conexión cerrada');

            if (shouldReconnect) {
                logActivity('Reintentando conexión...');
                startBot();
            }
        } else if (connection === 'open') {
            logActivity('✅ ¡Bot Conectado Exitosamente!');
        }
    });

    sock.ev.on('messages.upsert', async (m) => {
        if (m.type !== 'notify') return;

        const msg = m.messages[0];
        if (!msg.message) return;
        if (msg.key.fromMe) return; // No responder a mis propios mensajes

        // Handle presence
        if (config.presence) {
            await sock.sendPresenceUpdate(config.presence, msg.key.remoteJid);
            await delay(1000); // Pequeña demora para que parezca más humano
        }

        // Command Dispatcher
        try {
            logActivity(`Mensaje recibido de ${msg.key.remoteJid}: ${msg.message?.conversation || 'media'}`);
            await handleCommand(sock, msg);
        } catch (err) {
            logError(err, 'Error procesando comando');
        }
    });
}

startBot().catch(err => console.error('Error fatal al iniciar:', err));
