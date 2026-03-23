const fs = require('fs');
const solc = require('./soljson-v0.1.1.js');
const compile = solc.cwrap('compileJSON', 'string', ['string', 'number']);

const source = fs.readFileSync('./HonestDice.sol', 'utf8');
const onchain = fs.readFileSync('./onchain-runtime.hex', 'utf8').trim();

const result = JSON.parse(compile(source, 1));
const creation = result.contracts.HonestDice.bytecode;
const runtime = creation.slice(130);

console.log(`Compiled runtime: ${runtime.length/2} bytes`);
console.log(`On-chain runtime: ${onchain.length/2} bytes`);
console.log(`EXACT MATCH: ${runtime === onchain}`);
