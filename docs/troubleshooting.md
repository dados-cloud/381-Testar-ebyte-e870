# Troubleshooting

| Sintoma | Causa provável | Ação |
|---|---|---|
| Perda de ~50–60 % e buracos de minutos, mesmo perto do gateway | O gateway só escuta 917,6–918,2 MHz (Center frequency 1 errado) | Contorno: `AT+CHS=918200000` no sensor. Definitivo: corrigir Center frequency 1 para `917100000` (resolvido em 15/12) |
| Página do gateway não abre depois do reboot | O IP mudou (DHCP) | Repetir a varredura `ping` + `arp` + `curl` (ver [01-gateway-e870.md](01-gateway-e870.md)). Pedir reserva de IP à TI |
| `curl` não acha o gateway pelo `<title>` | A página do gateway não tem título | Testar pelo código HTTP (`-w "%{http_code}"`) |
| `gs.down.tx.fail` / `UNKNOWN_ERROR` | O TTN pede 30 dBm e o E870 só faz 27 dBm | Ganho de antena 3 dBi via API REST (PowerShell) usando `eu1` |
| LWL02 sem AppKey | Sem etiqueta ou caixa | Ler ou gravar via serial ([sensor-lwl02.md](sensor-lwl02.md)) |
| Serial do LWL02 só mostra lixo | Baud errado | Usar **115200**, RESET e senha `123456` |
| LWL02 faz join e ninguém recebe | Join na sub-banda 3 (918,4 MHz) | `AT+CFREQBANDMASK=0002` |
| LWL02 não detecta água | Água de filtro conduz pouco | Testar com metal ou água da torneira |
| API do TTN: `404 route not found` | URL `nam1` | Usar `eu1` para gateways |
| Página do gateway "trava" ou mostra campos em branco | Wi-Fi fraca no gateway (ping > 100 ms) | Esperar carregar; aproximar o gateway do roteador para configurar |
| 4G: chip lido, CSQ 0 | Em investigação | Ver [gateway-4g.md](gateway-4g.md) |
| Sensor não faz join | Sub-banda diferente entre sensor e gateway | Igualar ambos para **AU915 sub-banda 2 (canais 8–15)** |
| Sensor não faz join | `AppKey` / `JoinEUI` digitados errado | Conferir sem espaços, em hexadecimal (atenção à ordem MSB) |
| Gateway offline no servidor | Endereço ou porta errados | Conferir Packet Forwarder (porta `1700`) e Gateway EUI |
| Dados em hexadecimal no painel | Falta decoder | Instalar o decoder Dragino correspondente ao modelo (`LHT52` / `LWL02`) |
