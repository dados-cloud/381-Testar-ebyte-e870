# Sensor Dragino LWL02 (vazamento de água)

## Identificação
| Campo | Valor |
|---|---|
| DevEUI | `A84041A191633BF6` |
| JoinEUI (AppEUI) | `A840410000000107` |
| AppKey | `(guardado fora do repositório — pedir ao responsável)` |
| TTN | aplicação `enebras-teste1`, device `lwl02-01`, AU915 FSB2, LoRaWAN 1.0.3 |
| Alimentação | 2 pilhas AAA alcalinas (LR03) |

## Conector serial (placa interna)
| Fileira | Esquerda | Meio | Direita |
|---|---|---|---|
| Cima | VDD | (sem rótulo) | DIO |
| Baixo | **GND** | **TX** | **RX** |

| Fio | USB-TTL | LWL02 |
|---|---|---|
| Preto | TXD | RX |
| Roxo | RXD | TX |
| Branco | GND | GND |
| — | 3V3 e +5V | não ligar (VDD livre, pilhas alimentam) |

Ligação sem solda (jumpers macho-macho direto nos furos). A sonda de vazamento é a peça branca de dois pinos metálicos na ponta do cabo (não fica embaixo da caixa).

![Ligação serial do LWL02](img/ligacao_lwl02_3d.jpg)
*Ilustração 3D da ligação serial do LWL02 (as cores dos fios podem variar conforme os jumpers usados).*

## Acesso AT
- **Baud 115200** (não 9600), final de linha CR+LF.
- Apertar **RESET** e enviar a senha `123456` → "Correct Password".
- Conjunto de comandos `AT+C...` (diferente do LHT52):

| Comando | Função |
|---|---|
| `AT+CDEVEUI?` / `AT+CAPPEUI?` / `AT+CAPPKEY?` | Ler as chaves |
| `AT+CFREQBANDMASK=0002` | **Sub-banda 2** (obrigatório: de fábrica ele fez join na sub-banda 3) |
| `AT+CCONFIRM=0` | Envios não confirmados (contorno enquanto o downlink falha) |

## Payload (porta 10)
| Bytes | Campo |
|---|---|
| 0–1 | bit 14 = vazamento (1/0); bits 0–13 = bateria em mV |
| 2 | modo (2 = water leak) |
| 3–5 | nº de vazamentos |
| 6–8 | duração do último vazamento (min) |

## Testes (15/12)
| Teste | Resultado |
|---|---|
| Água de filtro | ❌ Não detecta (pouca condutividade) |
| Metal nos dois contatos | ✅ Detecta |
| Água da torneira | ✅ Detecta (vazamento=1 às 14:47, 0 às 14:48) |

Envios confirmados de fábrica · bateria 3,37 V · RSSI −46 a −50 dBm perto do gateway.
