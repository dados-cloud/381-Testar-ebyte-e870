# Gateway E870 — investigação do 4G

## Situação
O módulo 4G lê o chip (IMEI, IMSI e ICCID aparecem em Device information → 4G information), mas **CSQ = 0** e "Disconnected" (operadora vazia). O CSQ é 0 desde o primeiro teste (10/12).

- Modelo confirmado na etiqueta e na página web: `E870-L915LG11-S` (SN `S6202987S00031`, firmware `FW-9252-0-11`)
- IMEI do módulo: `866936073743344`
- Antena 4G: `TX4G-XPL17-150` no conector do meio (`4G`) · LoRa `TX915-XPL-100` no último conector

> **Segurança:** ICCID e IMSI não devem ser registrados no repositório (`(guardado fora do repositório — pedir ao responsável)`).

## O que foi testado até 15/12
| Teste | Resultado |
|---|---|
| Chip Vivo comum + APN `zap.vivo.com.br` | Lido, CSQ 0 |
| Outra antena, na janela | CSQ 0 |
| Espera > 10 min, várias reinicializações | CSQ 0 |
| 4G como única saída (Wi-Fi em AP, sem cabo) | CSQ 0 → não é o firmware desligando o 4G |
| SSH/Telnet para diagnóstico | Indisponível |
| IMEI no Celular Legal (Anatel) | Sem restrições → não é bloqueio |

## Testes de 16/12/2026

| Teste | Resultado |
|---|---|
| Gateway na internet móvel do celular (Wi-Fi STA no roteador do celular, Vivo) | Funcionou — TTN conectado por IP de operadora móvel |
| Somente 4G, Wi-Fi desligada, > 15 min | Sem conexão; NET pisca a cada 2 s; TTN `connection_expired` |
| Chip IoT Vivo (lido pelo gateway) | CSQ 0, operadora vazia |
| APN `zap.vivo.com.br` com autenticação PAP (`vivo`/`vivo`) | Sem conexão; CSQ 0, operadora vazia |

### Conclusão
- **Descartados:** IMEI bloqueado (Anatel sem restrição), bandas, cobertura no local, antena, APN (inclusive PAP `vivo`/`vivo`), chip (dois chips diferentes, ambos lidos) e firmware/packet forwarder (funcionaram perfeitamente via internet móvel do celular).
- **Restam:** cabo interno/U.FL da antena 4G, defeito no rádio do módulo ou firmware/configuração interna do módulo (só a EBYTE ajusta).

### Modelo confirmado vs tabela do site EBYTE
A tabela do site da EBYTE lista **E870-L470LG11-S** com 4G e, para 915 MHz, lista **E870-L915LG12-S** (**sem 4G**), sugerindo `LG11` = com 4G e `LG12` = sem 4G.
- **Confirmado pela etiqueta e pela página do gateway:** o nosso equipamento é **`E870-L915LG11-S`**, firmware **`FW-9252-0-11`**.
- Pesos de referência na tabela EBYTE: **137,5 g** (com 4G) e **132,2 g** (sem 4G).
- E-mail técnico preparado/enviado para `support@cdebyte.com` pedindo confirmação do modelo, firmware do módulo 4G, diagnóstico e RMA.

## Observação
Telas do 4G "em branco" com outros chips eram a página web lenta (Wi-Fi fraca), não defeito. Esperar carregar os dados antes de concluir.

## Próximos passos
1. Resposta da EBYTE (`support@cdebyte.com`) sobre modelo, firmware do módulo 4G, diagnóstico e RMA.
2. Com autorização, abrir a caixa e conferir o cabo da antena 4G no módulo.
3. Alternativa de produção: roteador 4G externo homologado Anatel (ex.: Teltonika RUT200/RUT901) ligado ao gateway por Wi-Fi ou cabo.
4. Protótipo: KC868-A2 + A7670SA como roteador 4G → Wi-Fi.
