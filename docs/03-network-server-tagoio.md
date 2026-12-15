# Network Server (TTN) e TagoIO

## 1. The Things Network (TTN)

- **Gateway cadastrado:** `enebras-e870-01` (`eu1.cloud.thethings.network`), plano **AU915 FSB2**.
- **LHT52:** ✅ Cadastrado e enviando uplinks para TTN → TagoIO.
- **LWL02:** ⏳ Fazendo *join request* (`DevEUI`: `A84041A191633BF6`, `JoinEUI`: `A840410000000107`); pendente obter ou gravar `AppKey` via serial (ver [sensor-lwl02.md](sensor-lwl02.md)).

### Checklist

- [x] Cadastrar gateway `enebras-e870-01` no TTN (`AU915 FSB2`).
- [x] Cadastrar **LHT52** (`OTAA`, `AU915 FSB2`, `LoRaWAN 1.0.3`, `DevEUI`: `A8404116BF63D5EF`, `AppEUI`: `A840410000000100`).
- [ ] Cadastrar **LWL02** (`OTAA`, `AU915 FSB2`, `LoRaWAN 1.0.3`, `DevEUI`: `A84041A191633BF6`, `JoinEUI`: `A840410000000107`, `AppKey` via serial).
- [ ] Corrigir downlink no TTN informando ganho de antena = `3 dBi` (ver [01-gateway-e870.md](01-gateway-e870.md#downlink)).
- [ ] Validar 8 canais de uplink (`916,8–918,2 MHz`) em `settings.frequency` no Live data.

Decoders oficiais Dragino disponíveis em [`../decoders/`](../decoders/README.md).

---

## 2. TagoIO

- [x] Integração TTN → **TagoIO** funcionando para o **LHT52**.
- [ ] Instalar o **widget v2** no TagoIO.
- [ ] Incluir o **LWL02** após concluir o join com `AppKey`.

Se o TagoIO receber payload bruto em hexadecimal (sem decoder no TTN), usar os scripts em [`../decoders/tagoio/`](../decoders/tagoio/).

Variáveis esperadas no dashboard:
- **Temperatura** (`tempc_sht` / `TempC_SHT` em °C)
- **Umidade** (`hum_sht` / `Hum_SHT` em %)
- **Vazamento** (`water_leak_status` / `WATER_LEAK_STATUS`: 1/0)
- **Bateria** (`bat_mv` / `BAT_V`)
- **Última comunicação** (timestamp do uplink)

---

## 3. Troubleshooting

Consulte a tabela completa de sintomas, causas e ações em [troubleshooting.md](troubleshooting.md).
