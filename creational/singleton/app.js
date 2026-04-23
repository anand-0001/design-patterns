const Logger = require('./logger');
const config = require('./config');

const log1 = Logger.getInstance();
const log2 = Logger.getInstance();

log1.info("Application started");
log2.error("Failed to connect");

console.log(log1 === log2); // true
console.log(config.appName);