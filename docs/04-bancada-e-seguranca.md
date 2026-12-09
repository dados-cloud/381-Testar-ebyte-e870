# Cuidados de Bancada, Segurança e Itens Auxiliares

## 1. Regras de segurança obrigatórias

- **AppKey é senha.** Nunca colocar em prints, grupos de mensagem, commits ou documentos compartilhados.
- **Antena sempre conectada** antes de energizar qualquer rádio (Gateway E870, módulo E220, etc.). Ligar rádio sem antena pode danificar o estágio de RF.
- **Checklist elétrico antes de energizar:**
  - Polaridade conferida (`V+` e `V−`).
  - Continuidade entre `V+` e `V−` testada sem curto-circuito.
  - Tensão medida dentro da faixa do equipamento (no E870: 8–28 V DC; medido 12 V).

---

## 2. Outros itens presentes na bancada (fora do fluxo LoRaWAN)

### EBYTE E220-900T30S
- Rádio LoRa **ponto a ponto** (interface UART, 30 dBm).
- **Não é LoRaWAN:** não se comunica com o gateway E870 nesse modo.
- **Nunca energizar sem antena.**
- **Consumo:** pico de ~**0,6–0,7 A** durante transmissão (dimensionar fonte adequadamente).
- **Retrabalho observado:** há um **fio laranja soldado no módulo** — confirmar a função com o time antes de alimentar e fixar mecanicamente com cola quente ou fita kapton.

### Conversor Buck LM2596
- Sempre ajustar a tensão de saída no trimpot com multímetro **antes** de conectar a carga.

### Conectores e chicotes
- **Conectores de torção** em fio fino são aceitáveis apenas para testes rápidos em bancada.
- Para instalação definitiva, substituir por conectores **Wago 221** ou **solda com espaguete termo-retrátil**.
