# Pendências

## Prioridade alta
- [ ] **LWL02:** obter resposta na serial → AppKey → cadastro no TTN → `AT+CHS=918200000`.
- [ ] **Gateway:** achar o IP atual e conferir o valor salvo de Center frequency 1. Ajustar até os 8 canais aparecerem no Live data. Depois disso, remover o `AT+CHS` dos sensores.
- [ ] **Teste de 1 h** no ponto distante com a frequência fixa. Registrar a taxa de entrega.

## Prioridade média
- [ ] Downlink: ganho de antena 3 dBi no TTN (API REST via PowerShell).
- [ ] Pedir à TI uma reserva de IP (DHCP) para o gateway.
- [ ] Atenção ao `DDETECT` do LHT52 (confirmed uplink após 24 h e rejoin após 48 h sem downlink). Opção: `AT+DDETECT=0,1440,2880`.

## Depois dos testes
- [ ] LHT52 de volta para a configuração de produção: `AT+TDC=1200000`, `AT+SETMAXNBTRANS=3,0` e `AT+CHS=0` (se o gateway já escutar os 8 canais).
- [ ] Instalar o widget v2 no TagoIO.
- [ ] 4G do gateway: confirmar as bandas LTE com a EBYTE.
