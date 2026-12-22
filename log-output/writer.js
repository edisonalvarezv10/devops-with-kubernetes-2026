const {randomUUID} = require('node:crypto');
const fs = require('node:fs');
const id = randomUUID();
const path = '/data/status.txt';
function update() { const line = new Date().toISOString() + ': ' + id; fs.writeFileSync(path + '.tmp', line); fs.renameSync(path + '.tmp', path); console.log(line); }
update(); setInterval(update, 5000);
