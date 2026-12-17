# Changelog

## [2026-12-16] – LoRaWAN
- 4G: teste de controle pela internet móvel do celular OK; defeito isolado no módulo 4G interno; chip IoT Vivo testado (`CSQ = 0`); testado APN `zap.vivo.com.br` com PAP (`vivo`/`vivo`).
- 4G: tabela da EBYTE indica `LG11` = com 4G, `LG12` = sem 4G; etiqueta confirma `E870-L915LG11-S`, firmware `FW-9252-0-11`. E-mail técnico preparado para a EBYTE.
- Gateway: bug do `Time zone = 253` voltou; reforçado na documentação (`Time zone = 0` após cada salvamento) e documentada ordem dos conectores SMA (Wi-Fi, 4G, LoRa).
- LHT52: corrigido acesso serial (**115200 baud**, placa adaptadora Type-C, fileira A).
- Docs: cores dos fios USB-TTL padronizadas (`preto = TXD`, `roxo = RXD`, `branco = GND`); sonda do LWL02 corrigida (peça branca de 2 pinos na ponta do cabo).
- Docs: imagens 3D em `docs/img/`, guia para o Bitrix24 (`docs/guia-bitrix24.md`) e tutorial em PDF (`docs/Tutorial_LoRaWAN_Enebras.pdf`).

## [2026-12-15] – LoRaWAN
### Adicionado
- LWL02 funcionando: acesso serial (115200, `AT+C...`), sub-banda 2, cadastro no TTN, testes de detecção.
- `docs/gateway-4g.md`: investigação do 4G.
- `docs/dashboard-tagoio.md` e painel HTML em `dashboards/` (padrão Enebras, bateria em %).

### Corrigido
- Gateway confirmado ouvindo os 8 canais da sub-banda 2.

### Pendente
- 4G do gateway (CSQ 0), downlink (ganho de antena).

## [2026-12-14b] – LoRaWAN
### Adicionado
- `sensor-lwl02.md`: identificação, pinagem do conector serial, ligação e procedimento AT.
- Diagnóstico de canais em `teste-alcance.md` e `01-gateway-e870.md`.
- Procedimento para achar o IP do gateway sem instalar nada (`ping` + `arp` + `curl`).

### Alterado
- LHT52: frequência fixa em 918,2 MHz (`AT+CHS`) e envio a cada 2 min.
- Gateway: Center frequency 1 alterada para `917100000` (em verificação).

### Corrigido
- Perda de pacotes do LHT52: causa identificada (o gateway escuta só 4 de 8 canais). Contornada com frequência fixa.

### Pendente
- Correção definitiva da frequência do gateway, AppKey do LWL02, downlink, 4G.

## [2026-12-09] – Estrutura inicial
### Adicionado
- Estrutura inicial do repositório, decoders oficiais Dragino (`LHT52` e `LWL02`), parsers TagoIO, testes unitários (`npm test`) e documentação de bancada.
