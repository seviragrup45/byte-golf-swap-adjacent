import fs from 'fs';

const file = fs.readdirSync('/input')[0];
fs.writeFileSync('/output/' + file.replace(/\.in$/, '.out'), fs.readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
