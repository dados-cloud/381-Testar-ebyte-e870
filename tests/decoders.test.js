import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function runUplinkDecoder(relPath, fPort, hex) {
  const code = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
  const context = vm.createContext({ Buffer, Date, parseInt, parseFloat });
  vm.runInContext(code, context);
  const bytes = Array.from(Buffer.from(hex, 'hex'));
  return structuredClone(context.decodeUplink({ fPort, bytes }));
}

function runTagoParser(relPath, payloadItems) {
  const code = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
  const payload = payloadItems.map((item) => ({ ...item }));
  const context = vm.createContext({ payload, Buffer, Date, parseInt, parseFloat });
  vm.runInContext(code, context);
  return structuredClone(payload);
}

test('LHT52 TTN e ChirpStack v4 decodificam telemetria fPort 2 corretamente', () => {
  // TempC_SHT = 0x0954 (2388 -> 23.88 °C)
  // Hum_SHT   = 0x0258 (600  -> 60.0 %)
  // TempC_DS  = 0x012C (300  -> 3.00 °C)
  // Ext       = 0x01
  // Systime   = 0x6575C410 (1702216720)
  const hex = '09540258012C016575C410';

  const expected = {
    TempC_SHT: 23.88,
    Hum_SHT: 60.0,
    TempC_DS: 3.0,
    Ext: 1,
    Systimestamp: 1702216720,
    Node_type: 'LHT52',
  };

  assert.deepEqual(runUplinkDecoder('decoders/official/lht52-ttn-v1.0.js', 2, hex).data, expected);
  assert.deepEqual(runUplinkDecoder('decoders/official/lht52-chirpstack-v4.js', 2, hex).data, expected);
});

test('LHT52 decodifica temperatura negativa (complemento de dois) e fPort 5 (bateria/banda)', () => {
  // TempC_SHT = -5.25 °C -> -525 = 0xFDF3
  // Hum_SHT   = 45.0 %   -> 450  = 0x01C2
  // TempC_DS  = -1.50 °C -> -150 = 0xFF6A
  const negHex = 'FDF301C2FF6A0000000001';
  const resNeg = runUplinkDecoder('decoders/official/lht52-ttn-v1.0.js', 2, negHex);
  assert.equal(resNeg.data.TempC_SHT, -5.25);
  assert.equal(resNeg.data.Hum_SHT, 45.0);
  assert.equal(resNeg.data.TempC_DS, -1.5);

  // fPort 5: model=0x0E (14), fw=0x0102, freq_band=0x05 (AU915), sub_band=0x02, bat=3120mV (0x0C30)
  const infoHex = '0E010205020C30';
  const resInfo = runUplinkDecoder('decoders/official/lht52-ttn-v1.0.js', 5, infoHex);
  assert.deepEqual(resInfo.data, {
    Sensor_Model: 14,
    Firmware_Version: '102',
    Freq_Band: 5,
    Sub_Band: 2,
    Bat_mV: 3120,
    Node_type: 'LHT52',
  });
});

test('LWL02 TTN e ChirpStack v4 decodificam vazamento (MOD=2) com e sem agua', () => {
  // Bateria 3.340 V = 0x0D0C (3340 mV)
  // Bit 6 (0x40) = water_leak_status
  // Sem vazamento: bytes[0]=0x0D, bytes[1]=0x0C, mod=0x02, leak_times=3, leak_duration=10 min
  const dryHex = '0D0C0200000300000A00';
  const expectedDry = {
    Node_type: 'LWL02',
    BAT_V: 3.34,
    MOD: 2,
    WATER_LEAK_STATUS: 0,
    WATER_LEAK_TIMES: 3,
    LAST_WATER_LEAK_DURATION: 10,
  };
  assert.deepEqual(runUplinkDecoder('decoders/official/lwl02-ttn-v1.5.js', 2, dryHex).data, expectedDry);
  assert.deepEqual(runUplinkDecoder('decoders/official/lwl02-chirpstack-v4-v1.5.js', 2, dryHex).data, expectedDry);

  // Com vazamento: bytes[0]=0x4D (0x40 | 0x0D), bytes[1]=0x0C, mod=0x02, leak_times=4, leak_duration=0 min
  const leakHex = '4D0C0200000400000000';
  const resLeak = runUplinkDecoder('decoders/official/lwl02-ttn-v1.5.js', 2, leakHex);
  assert.equal(resLeak.data.WATER_LEAK_STATUS, 1);
  assert.equal(resLeak.data.BAT_V, 3.34);
  assert.equal(resLeak.data.WATER_LEAK_TIMES, 4);
});

test('Parsers TagoIO convertem payloads hexadecimais em variaveis com unidade', () => {
  const lhtPayload = runTagoParser('decoders/tagoio/lht52-tagoio.js', [
    { variable: 'payload', value: '09540258012C016575C410', group: 'grp1' },
    { variable: 'fport', value: 2, group: 'grp1' },
  ]);

  const tempVar = lhtPayload.find((v) => v.variable === 'tempc_sht');
  const humVar = lhtPayload.find((v) => v.variable === 'hum_sht');
  assert.deepEqual(tempVar, { variable: 'tempc_sht', value: 23.88, unit: '°C', group: 'grp1' });
  assert.deepEqual(humVar, { variable: 'hum_sht', value: 60.0, unit: '%', group: 'grp1' });

  const lwlPayload = runTagoParser('decoders/tagoio/lwl02-tagoio.js', [
    { variable: 'payload_raw', value: '4D0C0200000400000500', group: 'grp2' },
    { variable: 'port', value: 2, group: 'grp2' },
  ]);

  const leakVar = lwlPayload.find((v) => v.variable === 'water_leak_status');
  const batVar = lwlPayload.find((v) => v.variable === 'bat_v');
  const durVar = lwlPayload.find((v) => v.variable === 'last_water_leak_duration');
  assert.equal(leakVar.value, 1);
  assert.deepEqual(batVar, { variable: 'bat_v', value: 3.34, unit: 'V', group: 'grp2' });
  assert.deepEqual(durVar, { variable: 'last_water_leak_duration', value: 5, unit: 'min', group: 'grp2' });
});
