# Sensores Dragino (Visão Geral)

Os sensores deste projeto operam em **AU915**, modo **OTAA**, **LoRaWAN 1.0.3**, **sub-banda 2 / FSB2 (canais 8–15)** e transmitem diretamente para o gateway (sem comunicação entre si).

> **Segurança:** `AppKey` é segredo (`(guardado fora do repositório — pedir ao responsável)`). **Nunca** registrar em commits, documentos, prints ou grupos.

---

## Documentação por sensor

- **[sensor-lht52.md](sensor-lht52.md)** — Dragino LHT52 (temperatura e umidade): identificação, aviso da porta USB-C externa, parâmetros de alcance e contorno de frequência fixa (`AT+CHS`).
- **[sensor-lwl02.md](sensor-lwl02.md)** — Dragino LWL02 (vazamento de água): identificação via join request, pinagem do conector serial, ligação sem solda e procedimento AT.

---

## Checklist padrão de cadastro (TTN)

1. Conferir `DevEUI`, `JoinEUI` (`AppEUI`) e `AppKey` sem espaços, em hexadecimal.
2. Cadastrar no TTN com:
   - Ativação: **OTAA**
   - Frequency plan: **AU915 FSB2** (sub-banda 2, canais 8–15)
   - LoRaWAN version: **LoRaWAN 1.0.3**
3. Confirmar `Join request` → `Join accept` e uplinks decodificados no Live data.
