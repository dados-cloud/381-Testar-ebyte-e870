# Painéis do TagoIO

## Devices
| Device | ID no TagoIO | Variáveis principais |
|---|---|---|
| LHT52 (temperatura/umidade) | `6b1b287585afd3000cc430d3` | `tempc_sht`, `hum_sht`, `rssi`, `snr`, bateria (porta 5, a cada 12 h) |
| LWL02 (vazamento) | `6b2183067d50dc000ba1131e` | `water_leak_status`, `water_leak_times`, `last_water_leak_duration`, `bat_v`, `rssi`, `snr` |

O conector Dragino do TagoIO decodifica o LWL02 sozinho (não precisa de payload parser).

## Arquivos (`dashboards/`)
| Arquivo | Tipo | Uso |
|---|---|---|
| `painel_enebras_v4.html` | Custom Widget | Recebe o histórico de graça. Sobe em Files, deixa público e cola a URL no widget |
| [`painel_enebras_v4_html_direto.html`](../dashboards/painel_enebras_v4_html_direto.html) | Custom Dashboard ("Custom HTML") | Sobe direto na dashboard. Sem TagoSQL (pago), não tem histórico: guarda as leituras no navegador |

## Layout (padrão Enebras)
- Esquerda: históricos de presença de água (degrau Sim/Não), temperatura e umidade.
- Centro: imagem do equipamento, bateria em % dos dois sensores, status de cada sensor, botão "Voltar para prédio".
- Direita: presença de água (Normal / Vazamento piscando), temperatura e umidade com mín/máx de 24 h.

## Configuração (bloco CONFIGURAÇÃO no script)
`local`, `logoUrl`, `imagemUrl`, `linkVoltar`, faixas `tempMin/Max` e `umidMin/Max`, `batMinV`, `curvaBat` (2×AAA alcalina, ~3,1 V = 100% a ~2,1 V = 0%, estimativa).

## Instalação do Custom Widget
1. Files → Upload → tornar público → copiar a URL.
2. Dashboard → Add widget → Custom Widget → colar a URL.
3. Data from: as variáveis da tabela acima, dos dois devices.
