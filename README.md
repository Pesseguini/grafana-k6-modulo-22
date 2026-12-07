# Testes de Performance com Grafana k6 — Hub de Leitura

Repositório com scripts automatizados de testes de carga e estresse utilizando **Grafana k6** contra a API **Hub de Leitura** (`http://localhost:3000`), cobrindo carga em `/api/books` (`load-test.js`) e estresse em `/api/login` (`stress-test.js`).

## Estrutura

- `config/` — URLs base e configurações globais (`config.js`).
- `docs/` — Documentação e cenários em [`plano-de-teste.md`](docs/plano-de-teste.md).
- `reports/` — Relatórios HTML gerados pelo Web Dashboard (`load-test-report.html` e `stress-test-report.html`).
- `tests/` — Scripts de carga (`load-test.js`) e estresse (`stress-test.js`).
- `utilities/` — Funções auxiliares, como geração de token (`geraToken.js`).

## Execução

Execute os comandos a partir da raiz do projeto (`grafana-k6-modulo-22`) com a aplicação rodando em `http://localhost:3000`.

### Teste de Carga (`/api/books`)

```bash
K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_EXPORT=reports/load-test-report.html \
K6_WEB_DASHBOARD_PERIOD=5s \
k6 run tests/load-test.js
```

### Teste de Estresse (`/api/login`)


K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_EXPORT=reports/stress-test-report.html \
K6_WEB_DASHBOARD_PERIOD=5s \
k6 run tests/stress-test.js


## Resultados e Análise Comparativa

### 1. Teste de Carga (`load-test.js`)
<img width="1274" height="578" alt="image" src="https://github.com/user-attachments/assets/28c7f49e-630d-47f9-a707-b6a3b1436b01" />


### 2. Teste de Estresse (`stress-test.js`)
<img width="1259" height="569" alt="image" src="https://github.com/user-attachments/assets/5e533366-7a81-4706-81bc-e2e7a6ecb3bb" />



### Comparação entre Carga e Estresse

| Métrica | Teste de Carga (até 50 VUs) | Teste de Estresse (até 200 VUs) |
| :--- | :---: | :---: |
| **Total / Taxa de Requisições** | 8,9k (`49,09 req/s`) | 16,4k (`39,1 req/s`) |
| **Tempo de Resposta Médio (`avg`)** | `13 ms` | `3 s` |
| **Tempo de Resposta `p(95)`** | `40 ms` (máx. `189 ms`) | `4 s` (máx. `7 s`) |
| **Taxa de Erro (`http_req_failed`)** | `0,0%` | `0,0%` |

- **Tempo de resposta:** No teste de carga (`load-test.js`), a API manteve excelente desempenho, com média de `13 ms` e `p(95)` em `40 ms` (pico máximo de `189 ms`). Já no teste de estresse (`stress-test.js`), ao escalar até 200 usuários virtuais, houve forte degradação na latência: a média subiu para `3 s` e o `p(95)` chegou a `4 s` (com pico de `7 s`).
- **Taxa de erro e comportamento da API:** Em ambos os cenários, a taxa de falhas (`http_req_failed`) permaneceu em `0,0%` e os `checks` atingiram `100,0%`. A principal mudança observada foi a saturação da vazão e do tempo de resposta sob estresse (redução da taxa média de `49,09 req/s` para `39,1 req/s` e aumento do tempo de espera para a casa de segundos), demonstrando que a aplicação suporta a carga sem retornar erros HTTP, mas perde fluidez além da faixa de operação normal.
