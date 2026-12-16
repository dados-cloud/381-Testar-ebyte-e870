# Sensor Dragino LHT52 (temperatura e umidade)

## Identificação

| Campo | Valor |
|---|---|
| Faixa | AU915 (confirmado na caixa) |
| DevEUI | `A8404116BF63D5EF` |
| AppEUI / JoinEUI | `A840410000000100` |
| AppKey | `(guardado fora do repositório — pedir ao responsável)` |
| Serial Number (SN) | `HT526542831` |
| Porta USB-C | **NÃO é USB padrão!** Conector de sensor externo / serial via AS-02 |

## Acesso serial
- O LHT52 não tem pinos expostos: a serial sai pela porta USB Type-C, pelo adaptador **AS-02 Program Converter**. (**Não ligar cabo USB comum direto no notebook.**)
- Ligação (manual Dragino): USB-TTL **GND → GND**, **RXD → D+**, **TXD → A11**. Não ligar 3,3 V (pilhas alimentam).
- Terminal: **115200 baud**, 8N1, CR+LF.
- Senha padrão `123456`, depois `ATZ`. Após 5 min sem digitar, pede a senha de novo.
- Caixa sem parafusos (abre pelo meio). Pilhas: 2 × AAA LR03; trocar perto de 2,1 V.

> Ilustração 3D esperada em [docs/img/ligacao_lht52_3d.png](img/README.md).

---

## Frequência fixa (contorno aplicado em 14/12)

Como o gateway só escutava 4 dos 8 canais, o sensor foi travado em um canal que ele recebe:

```text
AT+CHS=918200000
AT+TDC=120000
ATZ
```

| Comando | Função |
|---|---|
| `AT+CHS=918200000` | Envia sempre em 918,2 MHz (o canal mais recebido no teste) |
| `AT+TDC=120000` | Envio a cada 2 min (teste) |

Conferir: `AT+CHS=?` → `918200000` · `AT+TDC=?` → `120000`.

Mantém-se a configuração de alcance: `ADR=0`, `TXP=0`, `DR=2` (SF10), `SETMAXNBTRANS=5,0`.

**Resultado:** funcionou. Os buracos de vários minutos causados pelos canais "surdos" desapareceram.

**Para desfazer** (gateway já escuta os 8 canais desde 15/12):

```text
AT+CHS=0
AT+TDC=1200000
AT+SETMAXNBTRANS=3,0
ATZ
```
