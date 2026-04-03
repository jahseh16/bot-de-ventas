const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '../logs');
const logPath = path.join(logDir, 'activity.log');

// Ensure logs directory exists
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

const logActivity = (message) => {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}\n`;
    fs.appendFileSync(logPath, logEntry);
    console.log(logEntry);
};

const logError = (error, context = '') => {
    const timestamp = new Date().toISOString();
    const errorEntry = `[${timestamp}] ERROR ${context}: ${error.message || error}\n${error.stack || ''}\n`;
    fs.appendFileSync(logPath, errorEntry);
    console.error(errorEntry);
};

module.exports = {
    logActivity,
    logError
};
