# Network Server e TagoIO

## 1. Network Server (pendente confirmar com o time)

Confirmar qual servidor a Enebras utiliza (ex.: **The Things Network / TTS**, **ChirpStack** ou servidor próprio do gateway) e seguir o checklist:

- [ ] Cadastrar o gateway **EBYTE E870-L915LG11-S** usando o Gateway EUI e plano **AU915 (sub-banda 2 / canais 8–15)**.
- [ ] Confirmar gateway com status **Online / Connected**.
- [ ] Criar aplicação (ex.: `enebras-teste`).
- [ ] Cadastrar **LHT52**:
  - Ativação: **OTAA**
  - Plano: **AU915 sub-banda 2**
  - Versão: **LoRaWAN 1.0.3**
  - `DevEUI`: `A8404116BF63D5EF`
  - `AppEUI`: `A840410000000100`
  - `AppKey`: etiqueta da caixa
- [ ] Cadastrar **LWL02**:
  - Ativação: **OTAA**
  - Plano: **AU915 sub-banda 2**
  - Versão: **LoRaWAN 1.0.3**
  - `DevEUI`: `A84041A191633BF6`
  - `AppEUI` / `AppKey`: etiqueta da caixa
- [ ] Configurar os decoders oficiais Dragino disponíveis em [`../decoders/`](../decoders/README.md).
- [ ] Validar `Join request → Join accept` e uplinks decodificados.

---

## 2. TagoIO (se solicitado)

- [ ] Confirmar com o time se o destino final é o **TagoIO** ou outra plataforma.
- [ ] Configurar integração (Webhook / Connector) entre o Network Server e o TagoIO.
- [ ] Se o TagoIO receber o payload bruto em hexadecimal (sem passar pelo decoder do Network Server), aplicar os scripts em [`../decoders/tagoio/`](../decoders/tagoio/).
- [ ] Montar dashboard com:
  - **Temperatura** (`temp_sht` / `TempC_SHT` em °C)
  - **Umidade** (`hum_sht` / `Hum_SHT` em %)
  - **Vazamento** (`water_leak` / `WATER_LEAK_STATUS`: sim/não)
  - **Bateria** (`battery_v` / `Bat_mV` ou `BAT_V`)
  - **Última comunicação** (timestamp do uplink)

---

## 3. Problemas comuns

| Sintoma | Causa provável | Ação |
|---|---|---|
| Sensor não faz join | Sub-banda diferente entre sensor e gateway | Igualar ambos para **AU915 sub-banda 2 (canais 8–15)** |
| Sensor não faz join | `AppKey` / `AppEUI` digitados errado | Conferir sem espaços, em hexadecimal (atenção à ordem MSB) |
| Gateway sem internet | APN errado no 4G | Configurar APN vazio, sem usuário/senha (ou APN da operadora) |
| Gateway offline no servidor | Endereço ou porta errados | Conferir Packet Forwarder (porta `1700`) e Gateway EUI |
| Dados em hexadecimal no painel | Falta decoder | Instalar o decoder Dragino correspondente ao modelo (`LHT52` / `LWL02`) |
| Login web recusado (`192.168.10.1`) | Senha alterada | Pedir ao time; não usar botão `Reload` sem autorização |
