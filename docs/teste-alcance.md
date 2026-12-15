# Teste de Alcance e Qualidade de Link

## Diagnóstico das perdas (análise dos exports do TTN)

Sintoma: envios irregulares (às vezes 5 seguidos, depois 2 a 6 min sem nada) e `packet_error_rate` entre 0,5 e 0,6.

| Evidência | Conclusão |
|---|---|
| Os status do gateway continuaram chegando a cada 30 s durante os buracos | A Wi-Fi não era o problema |
| `rxin = 0` nos status durante os buracos | O gateway não ouviu nada |
| O contador de frames (FCnt) pulou de 31 para 35 | O sensor enviou e os pacotes se perderam no rádio |

Frequências de todos os uplinks recebidos:

| Frequência (MHz) | 916,8 | 917,0 | 917,2 | 917,4 | 917,6 | 917,8 | 918,0 | 918,2 |
|---|---|---|---|---|---|---|---|---|
| Recebidos | 0 | 0 | 0 | 0 | 15 | 14 | 13 | 18 |

**Conclusão:** cerca de metade da perda vinha da configuração de frequência do gateway, não da distância. Os buracos longos acontecem quando o sorteio de canais cai seguido nos canais de baixo.

**Ação:** frequência fixa no sensor (918,2 MHz) e envio a cada 2 min → funcionou.

**Próximo teste:** 1 h no ponto distante com a frequência fixa. Taxa esperada: ~30 envios, contar quantos chegam.

**Método recomendado:** sempre exportar o Live data do sensor e do gateway e contar `settings.frequency`, `f_cnt` e `rxin`.
