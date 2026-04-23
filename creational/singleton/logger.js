// Logger.js
class Logger {
    static instance = null;

    constructor() {
        if (Logger.instance) {
            throw new Error("Use Logger.getInstance() instead");
        }
        this.logs = [];
        console.log("✅ Logger: Instance created once");
    }

    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    info(msg) {
        console.log(`[INFO] ${msg}`);
    }

    error(msg) {
        console.error(`[ERROR] ${msg}`);
    }
}

module.exports = Logger;



