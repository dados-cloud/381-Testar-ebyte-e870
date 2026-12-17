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
| 15/12/2026 | Acesso serial ao LWL02 validado a **115200 baud** + RESET + `123456` | Comandos `AT+C...` funcionando; configurado `AT+CFREQBANDMASK=0002` (sub-banda 2) e cadastrado no TTN (`enebras-teste1` / `lwl02-01`) |
| 15/12/2026 | Testes de detecção do LWL02 + integração ao TagoIO | Água de filtro não detecta (baixa condutividade); metal e água da torneira detectam (`1` às 14:47, `0` às 14:48); conector Dragino do TagoIO decodifica automaticamente |
| 15/12/2026 | Verificação dos canais recebidos pelo gateway E870 | Confirmados uplinks do LWL02 em `917,2` e `917,4 MHz` (`Center frequency 1 = 917100000` funcionando para os 8 canais) |
| 15/12/2026 | Investigação do 4G do E870 (IMEI `866936073743344`) | Chip lido, mas `CSQ = 0`; IMEI sem restrição no Celular Legal (Anatel); descartadas bandas LTE, antena externa e firmware |
| 15/12/2026 | Tentativa de ajustar ganho de antena (downlink) no TTN via API | `eu1` retornou `invalid token` e `nam1` retornou `404` (gateways ficam em `eu1`); pendente refazer chave em `eu1` |
| 16/12/2026 | Teste de controle do 4G pela internet móvel do celular (Wi-Fi STA, Vivo) | Funcionou — TTN conectado por IP de operadora móvel; defeito isolado no módulo 4G interno |
| 16/12/2026 | Teste do chip IoT da Vivo e operação somente 4G (> 15 min) | Chip lido, `CSQ = 0` e operadora vazia; NET pisca a cada 2 s; TTN `connection_expired` |
| 16/12/2026 | Checagem do catálogo EBYTE + confirmação na etiqueta + e-mail técnico | Confirmado `E870-L915LG11-S` (`FW-9252-0-11`, SN `S6202987S00031`); testado também APN `zap.vivo.com.br` PAP (`vivo`/`vivo`, `CSQ = 0`); e-mail técnico preparado para `support@cdebyte.com` |
| 16/12/2026 | Verificação de configuração do gateway, padronização serial e tutorial | Bug do `Time zone = 253` voltou (`0` após cada salvamento); LHT52 corrigido para **115200 baud** via placa adaptadora Type-C (fileira A); cores USB-TTL padronizadas (`preto=TXD`, `roxo=RXD`, `branco=GND`); tutorial PDF de 17 páginas e imagens 3D gerados |

---

## Próximos registros (modelo)

```markdown
| DD/MM/AAAA | Ação realizada | Resultado / Próximo passo |
```
