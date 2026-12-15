# Troubleshooting

| Sintoma | Causa provável | Ação |
|---|---|---|
| Perda de ~50–60 % e buracos de minutos, mesmo perto do gateway | O gateway só escuta 917,6–918,2 MHz (Center frequency 1 errado) | Contorno: `AT+CHS=918200000` no sensor. Definitivo: corrigir a Center frequency 1 até os 8 canais aparecerem no Live data |
| Página do gateway não abre depois do reboot | O IP mudou (DHCP) | Repetir a varredura `ping` + `arp` + `curl` (ver [01-gateway-e870.md](01-gateway-e870.md)). Pedir reserva de IP à TI |
| `curl` não acha o gateway pelo `<title>` | A página do gateway não tem título | Testar pelo código HTTP (`-w "%{http_code}"`) |
| `gs.down.tx.fail` / `UNKNOWN_ERROR` | O TTN pede 30 dBm e o E870 só faz 27 dBm | Ganho de antena 3 dBi via API REST (PowerShell) |
| LWL02 sem AppKey | Sem etiqueta ou caixa | Ler ou gravar via serial ([sensor-lwl02.md](sensor-lwl02.md)) |
| Serial do LWL02 mostra só lixo ou nada | Baud errado, mau contato, TX/RX invertidos ou sensor dormindo | 9600 + `123456`; inverter TX/RX; apertar o botão; conferir o GND |
| Sensor não faz join | Sub-banda diferente entre sensor e gateway | Igualar ambos para **AU915 sub-banda 2 (canais 8–15)** |
| Sensor não faz join | `AppKey` / `JoinEUI` digitados errado | Conferir sem espaços, em hexadecimal (atenção à ordem MSB) |
| Gateway sem internet no 4G | Sem sinal ou bandas LTE incompatíveis / APN incorreto | Confirmar bandas LTE com a EBYTE; testar APN vazio sem autenticação (ou APN da operadora) |
| Gateway offline no servidor | Endereço ou porta errados | Conferir Packet Forwarder (porta `1700`) e Gateway EUI |
| Dados em hexadecimal no painel | Falta decoder | Instalar o decoder Dragino correspondente ao modelo (`LHT52` / `LWL02`) |
