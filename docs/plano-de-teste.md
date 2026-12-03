## Executar Load Test (Teste de performance)
- Validar se um fluxo aguenta com um certo número de usuários
- Validar fluxo de login 

### Config do test
-VUs: 50
- Tempo de 3 minutos

### Execução via terminal

K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_EXPORT=/reports/load-test-report.html \
K6_WEB_DASHBOARD_PERIOD=5s \
k6 run load-test.js 
///Caso queira salvar relatórios sem sobrescrever os anteriores, substitua o report a cada execução, ex: reports/load-test-report-v2.html

## Executar Stress Test (Teste de Estresse)
- Validar o limite do sistema, para descobrir até onde aguenta antes de falhar
- Validar fluxo de login 

### Config do test
-VUs: Aumento gradativo
- Estágios,
- Ramp-up de 1 até 200 VUs em 1 minuto
- Mantém as 200 VUs por 5 minutos
- Ramp-down de 200 VUs para 0 em 1 minuto

### Execução via terminal

K6_WEB_DASHBOARD=true \
K6_WEB_DASHBOARD_EXPORT=reports/stress-test-report.html \
K6_WEB_DASHBOARD_PERIOD=5s \
k6 run stress-test.js 

///Caso queira salvar relatórios sem sobrescrever os anteriores, substitua o report a cada execução, ex: /reports/stress-test-report-v2.html