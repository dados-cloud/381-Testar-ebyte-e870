/**
 * TagoIO Payload Parser - Dragino LWL02 (Sensor de Vazamento de Agua)
 * Cole este script no campo "Payload Parser" do dispositivo no TagoIO
 * caso o Network Server envie o payload hexadecimal bruto.
 */
(function parseLWL02(payload) {
  function decodeLWL02(bytes) {
    if (bytes.length < 3) return null;

    var value = ((bytes[0] << 8) | bytes[1]) & 0x3fff;
    var bat = value / 1000;
    var doorOpenStatus = bytes[0] & 0x80 ? 1 : 0;
    var waterLeakStatus = bytes[0] & 0x40 ? 1 : 0;
    var mod = bytes[2];

    if (mod === 1 && bytes.length === 10) {
      return {
        Node_type: 'LWL02',
        BAT_V: bat,
        MOD: mod,
        DOOR_OPEN_STATUS: doorOpenStatus,
        DOOR_OPEN_TIMES: (bytes[3] << 16) | (bytes[4] << 8) | bytes[5],
        LAST_DOOR_OPEN_DURATION: (bytes[6] << 16) | (bytes[7] << 8) | bytes[8],
        ALARM: bytes[9] & 0x01,
      };
    }

    if (mod === 2 && bytes.length === 10) {
      return {
        Node_type: 'LWL02',
        BAT_V: bat,
        MOD: mod,
        WATER_LEAK_STATUS: waterLeakStatus,
        WATER_LEAK_TIMES: (bytes[3] << 16) | (bytes[4] << 8) | bytes[5],
        LAST_WATER_LEAK_DURATION: (bytes[6] << 16) | (bytes[7] << 8) | bytes[8],
      };
    }

    if (mod === 3 && bytes.length === 10) {
      return {
        Node_type: 'LWL02',
        BAT_V: bat,
        MOD: mod,
        DOOR_OPEN_STATUS: doorOpenStatus,
        WATER_LEAK_STATUS: waterLeakStatus,
        ALARM: bytes[9] & 0x01,
      };
    }

    return {
      Node_type: 'LWL02',
      BAT_V: bat,
      MOD: mod,
    };
  }

  var rawItem = payload.find(function (x) {
    return x.variable === 'payload_raw' || x.variable === 'payload' || x.variable === 'data';
  });

  if (!rawItem || typeof rawItem.value !== 'string') {
    return;
  }

  var hex = rawItem.value.replace(/\s+/g, '');
  if (!/^[0-9a-fA-F]+$/.test(hex) || hex.length % 2 !== 0) {
    return;
  }

  var bytes = Buffer.from(hex, 'hex');
  var decoded = decodeLWL02(bytes);
  if (!decoded) {
    return;
  }

  var units = {
    BAT_V: 'V',
    LAST_DOOR_OPEN_DURATION: 'min',
    LAST_WATER_LEAK_DURATION: 'min',
  };

  Object.keys(decoded).forEach(function (key) {
    var entry = {
      variable: key.toLowerCase(),
      value: decoded[key],
    };
    if (units[key]) entry.unit = units[key];
    if (rawItem.group) entry.group = rawItem.group;
    if (rawItem.time) entry.time = rawItem.time;
    payload.push(entry);
  });
})(payload);
