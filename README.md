# Projeto LoRaWAN – Enebras

Integração de dois sensores Dragino (**LHT52** de temperatura/umidade e **LWL02** de vazamento de água) a um gateway LoRaWAN **EBYTE E870-L915LG11-S**, com envio dos dados para o **The Things Network (TTN)** e visualização no **TagoIO**.

## Status (16/12/2026)

| Item | Situação |
|---|---|
| Gateway E870 (Wi-Fi / packet forwarder) | ✅ Funcionando (inclusive validado pela internet móvel do celular via Wi-Fi STA) |
| Gateway ouvindo os 8 canais da sub-banda 2 | ✅ Confirmado (`Center frequency 1 = 917100000`; conferir `Time zone = 0` após cada *Save config*) |
| LHT52 → TTN → TagoIO | ✅ Funcionando (documentação serial corrigida para 115200 baud via placa adaptadora Type-C, fileira A) |
| LWL02 → TTN → TagoIO | ✅ Funcionando (detecção testada; sonda na ponta do cabo) |
| Painel TagoIO (padrão Enebras) | ✅ Pronto |
| Base de Conhecimento (Bitrix24) e Tutorial PDF | ✅ Guia estruturado e tutorial de 17 páginas ([Tutorial_LoRaWAN_Enebras.pdf](docs/Tutorial_LoRaWAN_Enebras.pdf)) |
| Downlink | ⚠️ Falhando — correção do ganho de antena pendente |
| 4G interno do gateway | ❌ Defeito isolado no módulo 4G (`CSQ = 0`, operadora vazia); modelo `E870-L915LG11-S` (`FW-9252-0-11`) confirmado na etiqueta, em contato com a EBYTE, ver [docs/gateway-4g.md](docs/gateway-4g.md) |

---

## 1. Arquitetura

```text
[LWL02 vazamento] ──┐
                    ├─ rádio LoRa AU915 (sub-banda 2) ─► [Gateway E870] ─► Wi-Fi (ou roteador 4G externo) ─► [TTN (eu1)] ─► [TagoIO / painel v4]
[LHT52 temp/umid] ──┘
```

- **Sensores (LHT52 e LWL02):** não se comunicam entre si; transmitem direto para o gateway em **AU915 (sub-banda 2 / FSB2)**.
- **Gateway (EBYTE E870):** encaminha pacotes LoRa via *Packet Forwarder* (porta típica UDP `1700`) para o TTN (`enebras-e870-01`).
- **Network Server (TTN):** valida o *Join* (OTAA), descriptografa os uplinks e encaminha para a aplicação.
- **TagoIO:** recebe os dados e exibe no painel padrão Enebras.

---

## 2. Equipamentos em bancada

| Papel | Modelo | Identificadores / Notas |
|---|---|---|
| Gateway LoRaWAN | **EBYTE E870-L915LG11-S** | AU915 (8 canais), FW `FW-9252-0-11` (`v2.4-Router-trsw-knup`), SN `S6202987S00031`, Gateway EUI `E870629870000031`, IMEI `866936073743344`, TTN `enebras-e870-01` |
| Sensor temp./umidade | **Dragino LHT52** | AU915, DevEUI `A8404116BF63D5EF`, AppEUI `A840410000000100`, SN `HT526542831` |
| Sensor de vazamento | **Dragino LWL02** | AU915, DevEUI `A84041A191633BF6`, JoinEUI `A840410000000107`, SN `WL026503414`, TTN `enebras-teste1` / `lwl02-01` |
| Rádio ponto a ponto (fora do fluxo) | **EBYTE E220-900T30S** | UART 30 dBm — **não é LoRaWAN**; tem fio laranja soldado a confirmar |

> **Atenção:** `AppKey`, senhas web/Wi-Fi, token do TagoIO, token de sessão do gateway, chaves de API do TTN, ICCID/IMSI dos chips e IP público da empresa ficam `(guardado fora do repositório — pedir ao responsável)`.

---

## 3. Documentos

- [docs/01-gateway-e870.md](docs/01-gateway-e870.md) — configuração aplicada, confirmação dos 8 canais, bug do `Time zone = 253`, descoberta de IP via Wi-Fi, downlink no TTN e LEDs.
- [docs/gateway-4g.md](docs/gateway-4g.md) — investigação do 4G, teste de controle com celular e análise de modelo (`LG11` vs `LG12`).
- [docs/02-sensores-dragino.md](docs/02-sensores-dragino.md) — visão geral dos sensores Dragino (OTAA 1.0.3, AU915 FSB2 e segurança de chaves).
- [docs/sensor-lht52.md](docs/sensor-lht52.md) — Dragino LHT52 (identificação, acesso serial 115200 pela fileira A da placa Type-C e parâmetros de alcance).
- [docs/sensor-lwl02.md](docs/sensor-lwl02.md) — sensor de vazamento de água (pinagem, cores padronizadas USB-TTL, serial 115200, sonda na ponta do cabo e testes).
- [docs/dashboard-tagoio.md](docs/dashboard-tagoio.md) — painéis do TagoIO e como instalar.
- [docs/guia-bitrix24.md](docs/guia-bitrix24.md) — índice do guia para a Base de Conhecimento no Bitrix24.
- [docs/Tutorial_LoRaWAN_Enebras.pdf](docs/Tutorial_LoRaWAN_Enebras.pdf) — tutorial didático ilustrado (17 páginas: conceitos, passo a passo, diagnóstico, glossário e quiz).
- [docs/teste-alcance.md](docs/teste-alcance.md) — diagnóstico das perdas de pacotes a partir dos exports do TTN.
- [docs/troubleshooting.md](docs/troubleshooting.md) — sintomas observados, causas e ações recomendadas.
- [docs/pendencias.md](docs/pendencias.md) — lista atualizada de pendências.
- [docs/03-network-server-tagoio.md](docs/03-network-server-tagoio.md) — checklist do TTN e integração com TagoIO.
- [docs/04-bancada-e-seguranca.md](docs/04-bancada-e-seguranca.md) — cuidados elétricos, E220-900T30S, Buck LM2596 e conectores.
- [docs/diario.md](docs/diario.md) — diário cronológico de bancada e campo.
- [CHANGELOG.md](CHANGELOG.md) — histórico de atualizações do projeto.
- [dashboards/](dashboards/painel_enebras_v4_html_direto.html) — painel HTML padrão Enebras para TagoIO.
- [config/devices.example.json](config/devices.example.json) — modelo de referência dos dispositivos (sem segredos).
- [decoders/](decoders/README.md) — decoders oficiais Dragino (TTN / ChirpStack v4) e parsers prontos para TagoIO.

---

## 4. Testes locais dos decoders (Node.js)

Requer Node.js (testado na versão 22):

```powershell
# Rodar todos os testes automatizados dos decoders
npm test

# Decodificar um payload hexadecimal de bancada manualmente
npm run decode -- lht52 2 09540258012C016575C410
npm run decode -- lwl02 2 4D0C0200000300000A00
```
