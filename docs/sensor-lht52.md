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
- O LHT52 não tem pinos expostos: a serial sai pela porta USB Type-C, por uma **placa adaptadora Type-C macho com pinos** (2 fileiras de 13). (**Não ligar cabo USB comum direto no notebook.**)
- Usar a **fileira A** (a mais perto do plugue): **fio branco `GND → GND`**, **fio roxo `RXD → D+`**, **fio preto `TXD → A11`**. Não ligar `3,3 V` nem `5 V` (pilhas alimentam).
- Sem resposta: virar o plugue Type-C (do outro lado os sinais saem na fileira B).
- Terminal: **115200 baud**, 8N1, CR+LF.
- Senha padrão `123456`, depois `ATZ`. Após 5 min sem digitar, pede a senha de novo.
- Caixa sem parafusos (abre pelo meio). Pilhas: 2 × AAA LR03; trocar perto de 2,1 V.

![Ligação serial do LHT52](img/ligacao_lht52_3d.jpg)
*Ilustração 3D da ligação serial do LHT52 pela placa adaptadora Type-C (se não responder, vire o plugue Type-C para testar a fileira B).*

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
