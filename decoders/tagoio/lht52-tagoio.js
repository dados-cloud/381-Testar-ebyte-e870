/**
 * TagoIO Payload Parser - Dragino LHT52 (Temperatura e Umidade)
 * Cole este script no campo "Payload Parser" do dispositivo no TagoIO
 * caso o Network Server envie o payload hexadecimal bruto.
 */
(function parseLHT52(payload) {
  function padHex(n) {
    return n.toString(16).padStart(2, '0');
  }

  function decodeLHT52(fPort, bytes) {
    var data = {};
    if (fPort === 2) {
      if (bytes.length === 11) {
        data.TempC_SHT = parseFloat(((((bytes[0] << 24) >> 16) | bytes[1]) / 100).toFixed(2));
        data.Hum_SHT = parseFloat(((((bytes[2] << 24) >> 16) | bytes[3]) / 10).toFixed(1));
        data.TempC_DS = parseFloat(((((bytes[4] << 24) >> 16) | bytes[5]) / 100).toFixed(2));
        data.Ext = bytes[6];
        data.Systimestamp = ((bytes[7] << 24) | (bytes[8] << 16) | (bytes[9] << 8) | bytes[10]) >>> 0;
      } else {
        data.Status = 'RPL data or sensor reset';
      }
      data.Node_type = 'LHT52';
      return data;
    }

    if (fPort === 4 && bytes.length >= 8) {
      data.DS18B20_ID =
        padHex(bytes[0]) + padHex(bytes[1]) + padHex(bytes[2]) + padHex(bytes[3]) +
        padHex(bytes[4]) + padHex(bytes[5]) + padHex(bytes[6]) + padHex(bytes[7]);
      data.Node_type = 'LHT52';
      return data;
    }

    if (fPort === 5 && bytes.length >= 7) {
      data.Sensor_Model = bytes[0];
      data.Firmware_Version = padHex((bytes[1] << 8) | bytes[2]);
      data.Freq_Band = bytes[3];
      data.Sub_Band = bytes[4];
      data.Bat_mV = (bytes[5] << 8) | bytes[6];
      data.Node_type = 'LHT52';
      return data;
    }

    return null;
  }

  var rawItem = payload.find(function (x) {
    return x.variable === 'payload_raw' || x.variable === 'payload' || x.variable === 'data';
  });
  var portItem = payload.find(function (x) {
    return x.variable === 'fport' || x.variable === 'fPort' || x.variable === 'port';
  });

  if (!rawItem || typeof rawItem.value !== 'string' || !portItem) {
    return;
  }

  var hex = rawItem.value.replace(/\s+/g, '');
  if (!/^[0-9a-fA-F]+$/.test(hex) || hex.length % 2 !== 0) {
    return;
  }

  var bytes = Buffer.from(hex, 'hex');
  var fPort = Number(portItem.value);
  var decoded = decodeLHT52(fPort, bytes);
  if (!decoded) {
    return;
  }

  var units = {
    TempC_SHT: '°C',
    Hum_SHT: '%',
    TempC_DS: '°C',
    Bat_mV: 'mV',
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
