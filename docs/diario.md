# Diário de Bancada e Campo

| Data | O que foi feito | Resultado / Observação |
|---|---|---|
| 09/12/2026 | Gateway alimentado nos bornes `V+` / `V−` | 12 V medidos; apenas o LED `PWR` acende |
| 09/12/2026 | SIM card inserido no gateway | LED `NET` permanece apagado (4G ainda não configurado) |
| 09/12/2026 | Notebook conectado por cabo na porta WAN | `ping 192.168.10.1`: 4/4 pacotes recebidos, 0% de perda (4–15 ms) |
| 09/12/2026 | Página web de configuração aberta (`192.168.10.1`) | Login pede apenas senha; senha padrão `root` recusada — acesso bloqueado |
| 14/12/2026 | Gateway conectado à Wi-Fi da empresa e integrado ao TTN + TagoIO | LHT52 enviando dados até o TagoIO; IP local obtido via DHCP (`.31` na rede `192.168.10.x`) |
| 14/12/2026 | Análise dos exports do TTN (`settings.frequency`, `f_cnt`, `rxin`) | Gateway só recebe 4 dos 8 canais (917,6–918,2 MHz); perda de ~50–60% vinha dos 4 canais inferiores "surdos" |
| 14/12/2026 | `Center frequency 1` alterada para `917100000` + Save + Reboot | Após reboot continuaram chegando apenas os 4 canais superiores (em verificação) |
| 14/12/2026 | Contorno no LHT52 (`AT+CHS=918200000`, `AT+TDC=120000`, `ATZ`) | Estabilizou no ponto distante; buracos de vários minutos desapareceram |
| 14/12/2026 | LWL02 detectado via *join request* às 18:29 (RSSI −38 dBm, 917,6 MHz) | Confirmados `DevEUI` `A84041A191633BF6` e `JoinEUI` `A840410000000107`; leitura serial da `AppKey` em andamento |

---

## Próximos registros (modelo)

```markdown
| DD/MM/AAAA | Ação realizada | Resultado / Próximo passo |
```
