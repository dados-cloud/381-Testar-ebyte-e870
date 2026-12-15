# Network Server (TTN) e TagoIO

## 1. The Things Network (TTN)

- **Gateway cadastrado:** `enebras-e870-01` (`eu1.cloud.thethings.network`), plano **AU915 FSB2** (8 canais confirmados com `Center frequency 1 = 917100000`).
- **LHT52:** ✅ Cadastrado e enviando uplinks para TTN → TagoIO.
- **LWL02:** ✅ Cadastrado na aplicação `enebras-teste1` (`lwl02-01`, `AU915 FSB2`, `LoRaWAN 1.0.3`, `AT+CFREQBANDMASK=0002`), enviando para TTN → TagoIO.

### Checklist

- [x] Cadastrar gateway `enebras-e870-01` no TTN (`AU915 FSB2`).
- [x] Validar 8 canais de uplink (`916,8–918,2 MHz`) no gateway.
- [x] Cadastrar **LHT52** (`OTAA`, `AU915 FSB2`, `LoRaWAN 1.0.3`, `DevEUI`: `A8404116BF63D5EF`, `AppEUI`: `A840410000000100`).
- [x] Cadastrar **LWL02** (`OTAA`, `AU915 FSB2`, `LoRaWAN 1.0.3`, `DevEUI`: `A84041A191633BF6`, `JoinEUI`: `A840410000000107`, aplicação `enebras-teste1` / `lwl02-01`).
- [ ] Corrigir downlink no TTN informando ganho de antena = `3 dBi` em `eu1` (ver [01-gateway-e870.md](01-gateway-e870.md#downlink)).

Decoders oficiais Dragino disponíveis em [`../decoders/`](../decoders/README.md).

---

## 2. TagoIO

- [x] Integração TTN → **TagoIO** funcionando para **LHT52** (`6b1b287585afd3000cc430d3`) e **LWL02** (`6b2183067d50dc000ba1131e`).
- [x] O conector Dragino do TagoIO decodifica o **LWL02** automaticamente (não precisa de payload parser).
- [ ] Subir o painel padrão Enebras v4 (ver [dashboard-tagoio.md](dashboard-tagoio.md)) e criar Action de e-mail quando `water_leak_status` = `1`.

---

## 3. Troubleshooting

Consulte a tabela completa de sintomas, causas e ações em [troubleshooting.md](troubleshooting.md).
