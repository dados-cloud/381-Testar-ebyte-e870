# Sensores Dragino (LHT52 e LWL02)

Ambos os sensores trabalham na faixa **AU915**, modo **OTAA**, **LoRaWAN 1.0.3**, **sub-banda 2 (canais 8–15)** e transmitem diretamente para o gateway (sem comunicação entre si).

> **Segurança:** a **AppKey** é senha. Fica apenas na etiqueta da caixa — **não copiar para documentos, commits, planilhas compartilhadas nem fotos**.

---

## Sensor 1: Dragino LHT52 (Temperatura e Umidade)

| Item | Valor |
|---|---|
| Faixa | AU915 (confirmado na caixa) |
| DevEUI | `A8404116BF63D5EF` |
| AppEUI / JoinEUI | `A840410000000100` |
| AppKey | Na etiqueta da caixa (**não registrar aqui**) |
| Serial Number (SN) | `HT526542831` |
| Porta USB-C | **NÃO é USB!** É conector de sensor externo |

### Cuidado crítico com a porta USB-C do LHT52
- **Não ligar um cabo USB comum no notebook pela porta USB-C do LHT52.** Ela é usada para sensor externo, não é uma interface USB padrão.
- Para comandos **AT**, usar o adaptador **Dragino AS-02 + USB-TTL** conforme manual do fabricante.

---

## Sensor 2: Dragino LWL02 (Vazamento de Água)

| Item | Valor |
|---|---|
| Faixa | AU915 (marcado na etiqueta) |
| DevEUI | `A84041A191633BF6` |
| AppEUI / AppKey | Na etiqueta da caixa dele (**não registrar aqui**) |
| Serial Number (SN) | `WL026503414` |

---

## Checklist de ativação e validação

1. Conferir DevEUI, AppEUI/JoinEUI e AppKey sem espaços, em hexadecimal.
2. Confirmar que o dispositivo foi cadastrado no Network Server com:
   - Ativação: **OTAA**
   - Plano de frequência: **AU915** (sub-banda 2 / FSB2, canais 8–15)
   - Versão MAC: **LoRaWAN 1.0.3**
3. Ativar cada sensor pelo botão físico (seguir o tempo exato de pressionamento do manual de cada modelo).
4. Acompanhar nos logs do Network Server a troca:
   - `Join request` → `Join accept`
5. Confirmar recebimento dos **uplinks** periódicos e/ou de evento (ex.: contato com água no LWL02) já decodificados.
