# Projeto LoRaWAN – Enebras

Integração de dois sensores Dragino (**LHT52** de temperatura/umidade e **LWL02** de vazamento de água) a um gateway LoRaWAN **EBYTE E870-L915LG11-S**, com envio dos dados para um Network Server e, se solicitado, para o **TagoIO**.

> **Status em 09/12/2026:** o gateway está energizado (12 V) e responde na rede local (`192.168.10.1`), porém o login na página web está **bloqueado** porque a senha padrão `root` foi recusada.

---

## 1. Arquitetura

```text
[LWL02 vazamento] ──┐
                    ├─ rádio LoRa AU915 (sub-banda 2) ─► [Gateway E870] ─► 4G (SIM) ou Ethernet ─► [Network Server] ─► [TagoIO / dashboard]
[LHT52 temp/umid] ──┘
```

- **Sensores (LHT52 e LWL02):** não se comunicam entre si; transmitem direto para o gateway em **AU915**.
- **Gateway (EBYTE E870):** não lê sensores; apenas encaminha pacotes LoRa via *Packet Forwarder* (porta típica UDP `1700`) para a internet.
- **Network Server:** valida o *Join* (OTAA), descriptografa os uplinks e entrega os dados para a aplicação.
- **TagoIO:** decodifica/exibe os dados em dashboard (se solicitado pelo time).

---

## 2. Equipamentos em bancada

| Papel | Modelo | Identificadores / Notas |
|---|---|---|
| Gateway LoRaWAN | **EBYTE E870-L915LG11-S** | 915 MHz (AU915), FW `v2.4-Router-trsw-knup`, IP `192.168.10.1`, 8–28 V DC (medido 12 V) |
| Sensor temp./umidade | **Dragino LHT52** | AU915, DevEUI `A8404116BF63D5EF`, AppEUI `A840410000000100`, SN `HT526542831` |
| Sensor de vazamento | **Dragino LWL02** | AU915, DevEUI `A84041A191633BF6`, SN `WL026503414`, AppEUI/AppKey na caixa |
| Rádio ponto a ponto (fora do fluxo) | **EBYTE E220-900T30S** | UART 30 dBm — **não é LoRaWAN**; tem fio laranja soldado a confirmar |

> **Atenção:** a **AppKey** fica apenas na etiqueta da caixa. **Nunca** registrar em commits, documentos, prints ou grupos.

---

## 3. Estrutura do repositório

- [docs/01-gateway-e870.md](docs/01-gateway-e870.md) — Configuração alvo, LEDs, 4G/Ethernet e diagnóstico do EBYTE E870.
- [docs/02-sensores-dragino.md](docs/02-sensores-dragino.md) — Cadastro OTAA, avisos de hardware (porta USB-C do LHT52) e ativação.
- [docs/03-network-server-tagoio.md](docs/03-network-server-tagoio.md) — Checklist do Network Server, TagoIO e solução de problemas comuns.
- [docs/04-bancada-e-seguranca.md](docs/04-bancada-e-seguranca.md) — Cuidados elétricos, segurança de chaves, E220-900T30S, Buck LM2596 e conectores.
- [docs/diario.md](docs/diario.md) — Diário cronológico de testes em bancada e campo.
- [config/devices.example.json](config/devices.example.json) — Modelo de referência dos dispositivos (sem `AppKey` real).
- [decoders/](decoders/README.md) — Decoders oficiais Dragino (TTN / ChirpStack v4) e parsers prontos para TagoIO.
- [scripts/test-decoder.mjs](scripts/test-decoder.mjs) — Utilitário CLI para decodificar payloads hexadecimais localmente.
- [tests/decoders.test.js](tests/decoders.test.js) — Testes automatizados dos decoders.

---

## 4. Checklist geral

### Gateway
- [ ] Login na página web (`192.168.10.1`)
- [ ] 4G: ativar, **APN vazio, sem usuário/senha** (funcionou com o chip Vivo IoT no teste)
- [ ] LoRaWAN: região **AU915**, **sub-banda 2 (canais 8–15)**
- [ ] Packet forwarder apontando para o network server (porta típica **1700**)
- [ ] LEDs `NET` e `LINK` acesos; gateway "online" no servidor

### Network server
- [ ] Criar aplicação (ex.: `enebras-teste`)
- [ ] Cadastrar **LHT52**: OTAA, AU915 sub-banda 2, LoRaWAN 1.0.3, DevEUI/AppEUI/AppKey
- [ ] Cadastrar **LWL02**: idem, com as chaves da caixa dele
- [ ] Instalar decoders Dragino (`LHT52` e `LWL02`)

### Sensores
- [ ] Ativar pelo botão (tempo conforme o manual de cada modelo)
- [ ] Confirmar **Join request → Join accept** no servidor
- [ ] Confirmar uplinks com valores decodificados

### Plataforma (se pedido)
- [ ] Integração network server → **TagoIO**
- [ ] Dashboard: temperatura, umidade, vazamento (sim/não), bateria, última comunicação

---

## 5. Pendências com o time

1. **Senha do gateway**, ou autorização para reset de fábrica (botão `Reload`).
2. **Qual network server** a Enebras usa (TTN, ChirpStack, servidor próprio do gateway ou outro).
3. Destino final dos dados: **TagoIO** ou outra plataforma?
4. Função do **E220-900T30S** e do fio laranja soldado nele.

---

## 6. Testes locais dos decoders (Node.js)

Requer Node.js (testado na versão 22):

```powershell
# Rodar todos os testes automatizados dos decoders
npm test

# Decodificar um payload hexadecimal de bancada manualmente
npm run decode -- lht52 2 09540258012C016575C410
npm run decode -- lwl02 2 4D0C0200000300000A00
```
