# Gateway: EBYTE E870-L915LG11-S

## Especificações e estado atual

| Item | Valor |
|---|---|
| Modelo | `E870-L915LG11-S` |
| Faixa | 915 MHz (usar plano **AU915**) |
| Alimentação | 8–28 V DC, bornes `V+` / `V−` (medido na bancada: **12 V**) |
| Internet | Porta WAN (Ethernet) ou **chip 4G** (slot SIM) |
| IP de configuração | `192.168.10.1` (`ping`: 4/4, 4–15 ms) |
| Login web | Só senha; `root` **não funcionou** |
| Firmware observado | `v2.4-Router-trsw-knup` |
| LEDs | `PWR` (energia) · `SYS` · `NET` (internet) · `LINK` (servidor) · `TXD/RXD` (pacotes) |
| Botão `Reload` | Reset de fábrica. **Não usar sem autorização do time** |

> **Regra de hardware:** nunca energizar o gateway sem a(s) antena(s) conectada(s).

---

## Configuração alvo

1. **Acesso web (`http://192.168.10.1`):**
   - Aguardando senha correta do time ou autorização explícita para reset de fábrica no botão `Reload`.
2. **Conectividade 4G (SIM card):**
   - Ativar interface 4G.
   - **APN vazio**, sem usuário e sem senha (configuração validada anteriormente com o chip **Vivo IoT**; ajustar somente se a operadora exigir APN específico).
3. **Rádio LoRaWAN:**
   - Região / plano de frequência: **AU915**.
   - **Sub-banda 2 (canais 8–15)** — deve coincidir exatamente com o que os sensores LHT52 e LWL02 usam.
4. **Packet Forwarder:**
   - Apontar endereço e porta para o Network Server definido pelo time (porta típica UDP: **`1700`**).
   - Registrar o **Gateway EUI** exibido na interface web para cadastrar o gateway no Network Server.
5. **Validação pelos LEDs:**
   - `PWR` aceso (alimentação OK).
   - `NET` aceso (4G/Ethernet conectado à internet).
   - `LINK` aceso (conexão ativa com o Network Server) e status **online** no painel do servidor.
   - `TXD/RXD` piscando quando houver pacotes LoRaWAN.

---

## Diagnóstico rápido (Gateway)

| Sintoma | Causa provável | Ação |
|---|---|---|
| Login web recusado | Senha alterada | Pedir senha ao time; resetar via `Reload` só com autorização |
| `NET` apagado / sem internet | 4G ainda não configurado ou APN errado | Configurar APN vazio sem autenticação (ou APN da operadora) |
| Gateway offline no servidor | Endereço/porta do servidor errados ou Gateway EUI divergente | Conferir Packet Forwarder (porta `1700`) e Gateway EUI cadastrado |
| Apenas `PWR` aceso (09/12) | Gateway aguardando login/configuração de rede e servidor | Liberar acesso web e aplicar configuração alvo acima |
