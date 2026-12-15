# Sensor Dragino LWL02 (vazamento de água)

## Identificação

| Campo | Valor |
|---|---|
| DevEUI | `A84041A191633BF6` |
| JoinEUI (AppEUI) | `A840410000000107` |
| AppKey | `(guardado fora do repositório — pedir ao responsável)`. Ainda não obtida |
| Serial Number (SN) | `WL026503414` |

O DevEUI e o JoinEUI foram obtidos de um **pedido de join** recebido pelo gateway em 14/12, às 18:29 (RSSI −38 dBm, 917,6 MHz). Isso confirma que o sensor está ligado e tentando entrar na rede.

Não há etiqueta nem caixa com a AppKey. Ela precisa ser lida ou gravada pela serial.

## Conector serial (placa interna)

Conector de 6 furos, identificado na serigrafia:

| Fileira | Esquerda | Meio | Direita |
|---|---|---|---|
| Cima | VDD | (sem rótulo) | DIO |
| Baixo | **GND** | **TX** | **RX** |

- A fileira de cima é de alimentação/gravação. **Não usar.**
- Tensão medida no VDD: ~3,57 V.

## Ligação (sem solda)

| USB-TTL (3,3 V) | Sensor |
|---|---|
| GND | GND |
| RX | TX |
| TX | RX |
| VCC | **não ligar** (o sensor fica com as pilhas) |

- Jumpers macho-macho direto nos furos (o USB-TTL tem saída fêmea).
- **Nunca** alimentar pelo 3V3 do TTL com as pilhas colocadas.

## Acesso AT

1. Terminal a 9600 baud, 8N1, final de linha CR+LF.
2. Enviar `123456` (senha padrão Dragino) → resposta esperada: "Correct Password".
3. Ler as chaves:
   ```text
   AT+DEUI=?
   AT+APPEUI=?
   AT+APPKEY=?
   ```
4. Se a AppKey não aparecer: gerar uma no TTN (botão **Generate**) e gravar com `AT+APPKEY=<32 hex>`.
5. Aplicar o mesmo contorno do LHT52: `AT+CHS=918200000`, depois `ATZ`.

## Status (14/12)

- 9600 baud: saíram caracteres ilegíveis.
- 115200, 57600 e 19200 (com reset): nada.
- Próximos passos:
  - enviar `123456` a 9600;
  - inverter TX/RX;
  - acordar o sensor pelo botão;
  - medir a tensão GND↔TX (~3 V esperado).

## Cadastro no TTN (quando tiver a AppKey)

- Frequency plan: AU915 FSB2 · LoRaWAN 1.0.3.
- DevEUI / JoinEUI conforme acima.
