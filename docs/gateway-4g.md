# Gateway E870 — investigação do 4G

## Situação
O módulo 4G lê o chip (IMEI, IMSI e ICCID aparecem em Device information → 4G information), mas **CSQ = 0** e "Disconnected". O CSQ é 0 desde o primeiro teste (10/12).

- IMEI do módulo: `866936073743344`
- Antena 4G: TX4G-XPL17-150 no conector 4G (TX915-XPL-100 no LoRa)

> **Segurança:** ICCID e IMSI não devem ser registrados no repositório (`(guardado fora do repositório — pedir ao responsável)`).

## O que foi testado
| Teste | Resultado |
|---|---|
| Chip Vivo comum + APN `zap.vivo.com.br` | Lido, CSQ 0 |
| Outra antena, na janela | CSQ 0 |
| Espera > 10 min, várias reinicializações | CSQ 0 |
| 4G como única saída (Wi-Fi em AP, sem cabo) | CSQ 0 → não é o firmware desligando o 4G |
| SSH/Telnet para diagnóstico | Indisponível |
| IMEI no Celular Legal (Anatel) | Sem restrições → não é bloqueio |

## Descartado
- **Frequências:** o E870-L915LG11-S tem LTE-FDD B1/3/5/7/8/20/28 e TDD B38/40/41, que cobrem Vivo e Claro.
- **Bloqueio Anatel**, antena externa, posição, firmware desligando o 4G.

## Suspeitas (estimativa)
| Causa | Chance |
|---|---|
| Chip Vivo comum (antigo sem 4G ou linha inativa) | ~45% |
| Hardware: cabinho interno U.FL ou módulo | ~40% |
| Outros | ~15% |

## Observação
Telas do 4G "em branco" com outros chips eram a página web lenta (Wi-Fi fraca), não defeito. Esperar carregar os dados antes de concluir.

## Próximos passos
1. Testar o **chip IoT da Vivo** (ativado, 4G): conferir se o ICCID muda e qual o CSQ. APN `zap.vivo.com.br`; se não conectar, `smart.m2m.vivo.com.br`.
2. Se continuar CSQ 0: inspeção física com autorização (slot, encaixe do módulo, cabinho U.FL) ou suporte EBYTE (`support@cdebyte.com`).
3. Alternativa imediata: **roteador 4G externo** com o chip IoT e gateway em Wi-Fi STA.
