# Testes de Performance com Grafana k6

Repositório com scripts automatizados de testes de carga e estresse utilizando **Grafana k6**.

## Estrutura

* `config/` — URLs base e configurações globais (`config.js`).
* `docs/` — Documentação e cenários em [`plano-de-teste.md`](docs/plano-de-teste.md).
* `reports/` — Relatórios HTML gerados pelo Web Dashboard.
* `tests/` — Scripts de carga (`load-test.js`) e estresse (`stress-test.js`).
* `utilities/` — Funções auxiliares, como geração de token (`geraToken.js`).

## Execução

Execute os comandos a partir da raiz do projeto (`grafana-k6-modulo-22`).

### Teste de Carga

K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_EXPORT=/reports/load-test-report.html \
K6_WEB_DASHBOARD_PERIOD=5s \
k6 run load-test.js 



### Teste de Estresse

K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_EXPORT=reports/stress-test-report.html \
K6_WEB_DASHBOARD_PERIOD=5s \
k6 run stress-test.js 
