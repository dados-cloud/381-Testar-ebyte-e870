# Gateway: EBYTE E870-L915LG11-S

## Especificações e estado atual

| Item | Valor |
|---|---|
| Modelo | `E870-L915LG11-S` |
| ID no TTN | `enebras-e870-01` (`eu1.cloud.thethings.network`) |
| Faixa | 915 MHz (plano **AU915**, sub-banda 2 / canais 8–15) |
| Alimentação | 8–28 V DC, bornes `V+` / `V−` (medido na bancada: **12 V**) |
| Internet | Wi-Fi da empresa (em funcionamento), Ethernet WAN ou **chip 4G** (slot SIM, sem sinal no momento) |
| IP local | Obtido via DHCP na Wi-Fi (ex.: `.31` em 14/12; muda após reboot) |
| Login web | `(guardado fora do repositório — pedir ao responsável)` |
| Firmware observado | `v2.4-Router-trsw-knup` |
| LEDs | `PWR` (energia) · `SYS` · `NET` (internet) · `LINK` (servidor) · `TXD/RXD` (pacotes) |
| Botão `Reload` | Reset de fábrica. **Não usar sem autorização do time** |

> **Regra de hardware:** nunca energizar o gateway sem a(s) antena(s) conectada(s).

---

## Configuração aplicada

| Parâmetro | Valor |
|---|---|
| Uplink internet | Wi-Fi da empresa (sem cabo) |
| 4G (Vivo IoT) | ❌ Sem sinal; pendente confirmar bandas LTE com a EBYTE |
| Plano LoRaWAN | **AU915**, sub-banda 2 (canais 8–15) |
| Center frequency 1 / 2 | `917100000` / `917900000`. ⚠️ Valor de Center frequency 1 em verificação, ver "Canais recebidos" |
| Packet Forwarder | TTN (`eu1.cloud.thethings.network`), porta UDP `1700` |

---

## Canais recebidos (problema aberto)

A sub-banda 2 do AU915 tem 8 canais de uplink: 916,8 · 917,0 · 917,2 · 917,4 · 917,6 · 917,8 · 918,0 · 918,2 MHz.

Em 14/12, a análise dos exports do TTN mostrou que o gateway **só recebe 917,6 a 918,2 MHz**. Nenhum pacote foi recebido nos 4 canais de baixo, nem com o sensor ao lado do gateway (RSSI −56 dBm).

- Com Center frequency 2 = 917,9 MHz, o rádio 2 cobre 917,6–918,2 (offsets de ±100 e ±300 kHz). ✅
- Com Center frequency 1 = 917,2 MHz, o rádio 1 escuta 100 kHz fora dos canais certos. ❌
- Testado: Center frequency 1 = `917100000` → Save → Reboot. Depois do reboot **continuaram chegando só os canais de cima**. É preciso confirmar se o valor foi salvo e se existem campos de offset/IF por canal.

**Como verificar:** no TTN, Gateway → Live data → uplinks → campo `settings.frequency`. Os 8 valores precisam aparecer.

**Contorno em uso:** sensor com frequência fixa (`AT+CHS`), ver [sensor-lht52.md](sensor-lht52.md).

## Como achar o IP local do gateway (Wi-Fi, sem instalar nada)

No CMD do Windows, com o notebook na rede `RH Enebras`:

```bat
for /L %i in (2,1,254) do @ping -n 1 -w 100 192.168.10.%i >nul
for /f "tokens=1" %a in ('arp -a ^| findstr "192.168.10."') do @echo === %a & curl -s -m 2 -o nul -w "%{http_code}" http://%a & echo.
```

O IP que responder **200** é o gateway. Em 14/12 foi `.31`, mas **o IP muda depois de reboot** (DHCP).
- O `.13` é uma impressora (servidor `debut`, Brother).
- `curl` procurando `<title>` não funciona: a página do gateway não tem título.
- Sugestão: pedir à TI uma **reserva de IP no DHCP** pelo MAC do gateway.

## Downlink

- Sintoma: `gs.down.tx.fail` / `UNKNOWN_ERROR`. O TTN agenda com `tx_power: 30` e o E870 vai até 27 dBm.
- Correção: informar **ganho de antena = 3 dBi** no cadastro do gateway no TTN (30 − 3 = 27 dBm).
- Sem instalar o CLI, pelo PowerShell:

  ```powershell
  $key = "(guardado fora do repositório — pedir ao responsável)"
  $body = '{"gateway":{"antennas":[{"gain":3}]},"field_mask":{"paths":["antennas"]}}'
  Invoke-RestMethod -Method Put -Uri "https://eu1.cloud.thethings.network/api/v3/gateways/enebras-e870-01" -Headers @{Authorization="Bearer $key"} -ContentType "application/json" -Body $body
  ```

  A chave de API é criada no console do TTN com o direito "View and edit gateway information" (criar, usar e apagar em seguida). Depois do comando, reiniciar o gateway.
- Status: ainda não aplicado. Em 14/12 foi observado um downlink com `txok: 1`.
