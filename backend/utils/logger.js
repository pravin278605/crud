const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname,'../logs')
if(!fs.existsSync(logDir)){
    fs.mkdirSync(logDir);
}

const logFile = path.join(logDir, 'app.log');

function logToFile(message) {
  const log = `${new Date().toISOString()} - ${message}\n`;

  fs.appendFile(logFile, log, (err) => {
    if (err) console.error("Error writing log:", err);
  });
}
module.exports = logToFile;