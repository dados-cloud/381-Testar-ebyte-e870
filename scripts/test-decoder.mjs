import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const DECODER_FILES = {
  lht52: path.join(rootDir, 'decoders', 'official', 'lht52-ttn-v1.0.js'),
  lwl02: path.join(rootDir, 'decoders', 'official', 'lwl02-ttn-v1.5.js'),
};

function hexToBytes(hex) {
  const clean = hex.replace(/\s+/g, '');
  if (!/^[0-9a-fA-F]+$/.test(clean) || clean.length % 2 !== 0) {
    throw new Error(`Payload hexadecimal invalido: "${hex}"`);
  }
  return Array.from(Buffer.from(clean, 'hex'));
}

function runTtnDecoder(filePath, fPort, bytes) {
  const code = fs.readFileSync(filePath, 'utf8');
  const context = vm.createContext({ Buffer, Date, parseInt, parseFloat });
  vm.runInContext(code, context);
  return context.decodeUplink({ fPort, bytes });
}

const [, , sensorArg, fPortArg, hexArg] = process.argv;

if (!sensorArg || !fPortArg || !hexArg || !DECODER_FILES[sensorArg.toLowerCase()]) {
  console.error('Uso: node scripts/test-decoder.mjs <lht52|lwl02> <fPort> <payload_hex>');
  console.error('Exemplo LHT52: node scripts/test-decoder.mjs lht52 2 09540258012C016575C410');
  console.error('Exemplo LWL02: node scripts/test-decoder.mjs lwl02 2 4D0C0200000300000A00');
  process.exit(1);
}

const sensor = sensorArg.toLowerCase();
const fPort = Number(fPortArg);
const bytes = hexToBytes(hexArg);
const result = runTtnDecoder(DECODER_FILES[sensor], fPort, bytes);

console.log(JSON.stringify({ sensor, fPort, bytesLength: bytes.length, result }, null, 2));
