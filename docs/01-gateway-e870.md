# Gateway: EBYTE E870-L915LG11-S

## Especificações e estado atual

| Item | Valor |
|---|---|
| Modelo | `E870-L915LG11-S` (confirmado na etiqueta e página web; SN `S6202987S00031`, ver [gateway-4g.md](gateway-4g.md)) |
| ID / EUI no TTN | `enebras-e870-01` · Gateway EUI `E870629870000031` |
| IMEI (módulo 4G) | `866936073743344` |
| MAC Wi-Fi | `20-9b-a9-cf-50-fc` |
| Faixa | 915 MHz (plano **AU915**, sub-banda 2 / canais 8–15) |
| Alimentação | 8–28 V DC, bornes `V+` / `V−` (medido na bancada: **12 V**) |
| Internet | Wi-Fi da empresa (em funcionamento), Ethernet WAN ou **chip 4G** (defeito isolado no módulo interno, ver [gateway-4g.md](gateway-4g.md)) |
| IP local | Obtido via DHCP na Wi-Fi (ex.: `.31` em 14/12; muda após reboot) |
| Login web / token de sessão | `(guardado fora do repositório — pedir ao responsável)` |
| Firmware | `FW-9252-0-11` (página web exibe também `v2.4-Router-trsw-knup`) |
| Conectores SMA (frente → trás) | 1º **Wi-Fi** (antena de haste) · 2º **4G** (`TX4G-XPL17-150`) · 3º **LoRa** (`TX915-XPL-100`) |
| Botão `Reload` | Ao lado do slot SIM; segurado por **> 5 s** faz reset de fábrica. **Não usar sem autorização do time** |

> **Regra de hardware:** nunca energizar o gateway sem a(s) antena(s) conectada(s).

---

## Configuração aplicada

| Parâmetro | Valor |
|---|---|
| Uplink internet | Wi-Fi da empresa (sem cabo) |
| 4G | ❌ `CSQ = 0`, operadora vazia; ver [gateway-4g.md](gateway-4g.md) |
| Time zone | **`0`, nunca negativo** (em 16/12 voltou para `253` sozinho — conferir após cada *Save config*) |
| Plano LoRaWAN | **AU915**, sub-banda 2 (canais 8–15) |
| Center frequency 1 / 2 | `917100000` / `917900000` ✅ confirmado: uplinks chegando também em 917,2 e 917,4 MHz |
| Packet Forwarder | TTN (`eu1.cloud.thethings.network`), porta UDP `1700` |

---

## Canais recebidos (resolvido em 15/12)

Com Center frequency 1 = `917100000`, o gateway passou a receber os canais de baixo da sub-banda 2 (917,2 e 917,4 MHz confirmados pelos envios do LWL02). A frequência fixa no LHT52 (`AT+CHS`) pode ser removida.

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
- Tentativas de 15/12:
  - URL `eu1` → `invalid token` (chave copiada errada).
  - URL `nam1` → `404 route not found`: **o cadastro de gateways fica só no `eu1`**, usar sempre `eu1`.
  - Conferir a chave antes: `$key.Length` (~100) e `$key.Substring(0,6)` (`NNSXS.`).

## LEDs (manual EBYTE)

| LED | Significado |
|---|---|
| PWR | Aceso = alimentado |
| SYS | Aceso = sistema ok |
| NET | Fixo = Ethernet · pisca lento (500 ms) = Wi-Fi STA · pisca rápido (100 ms) = 4G · muito lento (2 s) = AP sem rede |
| LINK | Aceso = conectado ao servidor |
| TXD / RXD | Envio / recepção de dados |

## Acesso local

- Só a página web (porta 80). **Não há SSH nem Telnet** (portas 22, 23 e 2222 fechadas).
- A rede Wi-Fi **AP** do gateway pode não aparecer no notebook (provável canal 12/13) — usar o celular para conectar.
- O IP muda após reboot (DHCP). A página fica lenta se a Wi-Fi estiver fraca na posição do gateway.
- O botão **Reload** ao lado do slot SIM, segurado por **> 5 s**, faz reset de fábrica (**não usar sem autorização**).

![Gateway E870: antenas, alimentação e LEDs](img/gateway_e870_3d.jpg)
*Ilustração 3D; ordem dos conectores SMA de frente para trás: Wi-Fi (haste), 4G, LoRa.*
