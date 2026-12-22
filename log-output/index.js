const { randomUUID } = require('node:crypto');

const id = randomUUID();
function log() {
  console.log(`${new Date().toISOString()}: ${id}`);
}
log();
setInterval(log, 5000);
