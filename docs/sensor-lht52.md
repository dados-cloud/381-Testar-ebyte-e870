# Sensor Dragino LHT52 (temperatura e umidade)

## Identificação

| Campo | Valor |
|---|---|
| Faixa | AU915 (confirmado na caixa) |
| DevEUI | `A8404116BF63D5EF` |
| AppEUI / JoinEUI | `A840410000000100` |
| AppKey | `(guardado fora do repositório — pedir ao responsável)` |
| Serial Number (SN) | `HT526542831` |
| Porta USB-C | **NÃO é USB!** É conector de sensor externo |

### Cuidado crítico com a porta USB-C
- **Não ligar um cabo USB comum no notebook pela porta USB-C do LHT52.** Ela é usada para sensor externo, não é uma interface USB padrão.
- Para comandos **AT**, usar o adaptador **Dragino AS-02 + USB-TTL** conforme manual do fabricante.

---

## Frequência fixa (contorno aplicado em 14/12)

Como o gateway só escuta 4 dos 8 canais, o sensor foi travado em um canal que ele recebe:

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

**Para desfazer** (quando o gateway escutar os 8 canais):

```text
AT+CHS=0
AT+TDC=1200000
AT+SETMAXNBTRANS=3,0
ATZ
```
