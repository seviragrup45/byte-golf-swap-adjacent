import fs from 'fs';

const file = fs.readdirSync('/input')[0];
const input = fs.readFileSync('/input/' + file, 'utf8');
fs.writeFileSync('/output/' + file.replace(/\.in$/, '.out'), input.replace(/([^\n])([^\n])/gu, '$2$1'));
