# Decoders Dragino (LHT52 e LWL02)

Os arquivos em [`official/`](official/) são cópias dos decoders oficiais mantidos pela Dragino em [github.com/dragino/dragino-end-node-decoder](https://github.com/dragino/dragino-end-node-decoder).

## Qual arquivo usar em cada plataforma

| Sensor | The Things Stack / TTN v3 | ChirpStack v4 | TagoIO (Payload Parser) |
|---|---|---|---|
| **LHT52** | [`official/lht52-ttn-v1.0.js`](official/lht52-ttn-v1.0.js) | [`official/lht52-chirpstack-v4.js`](official/lht52-chirpstack-v4.js) | [`tagoio/lht52-tagoio.js`](tagoio/lht52-tagoio.js) |
| **LWL02** | [`official/lwl02-ttn-v1.5.js`](official/lwl02-ttn-v1.5.js) | [`official/lwl02-chirpstack-v4-v1.5.js`](official/lwl02-chirpstack-v4-v1.5.js) | [`tagoio/lwl02-tagoio.js`](tagoio/lwl02-tagoio.js) |

---

## Campos principais decodificados

### Dragino LHT52
- **`fPort 2` (11 bytes — telemetria padrão):**
  - `TempC_SHT`: temperatura interna (°C)
  - `Hum_SHT`: umidade relativa (%)
  - `TempC_DS`: temperatura da sonda externa, se conectada (°C)
  - `Ext`: indicador de sensor externo (`bytes[6]`)
  - `Systimestamp`: timestamp interno do sensor
- **`fPort 4`:** `DS18B20_ID` (ID da sonda externa)
- **`fPort 5`:** `Sensor_Model`, `Firmware_Version`, `Freq_Band`, `Sub_Band`, `Bat_mV` (tensão da bateria em mV)

### Dragino LWL02
- **`MOD = 2` (10 bytes — modo sensor de vazamento de água):**
  - `BAT_V`: tensão da bateria (V)
  - `WATER_LEAK_STATUS`: `1` (vazamento detectado) ou `0` (seco)
  - `WATER_LEAK_TIMES`: contagem acumulada de eventos de vazamento
  - `LAST_WATER_LEAK_DURATION`: duração do último vazamento (min)

> **Nota sobre TagoIO:** se o Network Server (TTN ou ChirpStack) já enviar os campos decodificados para o TagoIO, não é necessário duplicar a decodificação hexadecimal no TagoIO — use os parsers em `tagoio/` apenas quando o TagoIO receber o payload bruto (`payload` / `payload_raw` + `port` / `fport`).
