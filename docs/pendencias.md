# Pendências

## Prioridade alta
- [ ] 4G: testar o chip IoT da Vivo; se CSQ 0 → inspeção física (com autorização), EBYTE ou roteador 4G externo.
- [ ] Downlink: refazer a chave de API (eu1) e aplicar ganho de antena 3 dBi.

## Prioridade média
- [ ] LWL02: confirmar `AT+CCONFIRM=0`.
- [ ] LHT52: `AT+CHS=0` (gateway já ouve os 8 canais).
- [ ] TagoIO: subir o painel v4 e criar Action de e-mail quando `water_leak_status` = 1.
- [ ] Pedir à TI reserva de IP (DHCP) para o gateway.

## Depois dos testes
- [ ] LHT52: `AT+TDC=1200000` e `AT+SETMAXNBTRANS=3,0`.
