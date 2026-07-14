# cypress-playground-k6

Projeto de testes de carga com **K6** utilizando a API do **QuickPizza** (`https://quickpizza.grafana.com`), o playground oficial do Grafana/K6.

## Pré-requisitos

- [K6](https://grafana.com/docs/k6/latest/set-up/install-k6/) instalado
- Para testes de browser: K6 versão 0.54+ com módulo `k6/browser`

## Estrutura

```
tests/
├── data/
│   └── pizza-restrictions.json       # Dados parametrizados
├── foundations/
│   ├── lib/
│   │   ├── assertions.js             # Funções de validação reutilizáveis
│   │   └── pizza-client.js           # Cliente HTTP para API de pizza
│   ├── 01-smoke-test.js              # Smoke test (1 VU, 10s)
│   ├── 02-load-test.js               # Load test (ramp up 10 VUs)
│   ├── 03-stress-test.js             # Stress test (até 100 VUs)
│   ├── 04-soak-test.js               # Soak test (10 minutos)
│   ├── 05-spike-test.js              # Spike test (pico súbito)
│   ├── 06-breakpoint-test.js         # Breakpoint test (arrival rate)
│   ├── 07-scenarios-test.js          # Múltiplos cenários
│   ├── 08-custom-metrics.js          # Métricas customizadas
│   ├── 09-data-parametrization.js    # Dados externos (SharedArray)
│   ├── 10-checks-thresholds.js       # Checks + thresholds
│   ├── 11-lifecycle-test.js          # Setup/teardown
│   ├── 12-arrival-rate.js            # Open workload model
│   ├── 13-summary-test.js            # Relatório customizado
│   ├── 14-modularization.js          # Código modular
│   ├── 15-graphql-query.js           # Query estilo GraphQL
│   ├── 16-websocket-test.js          # Teste WebSocket
│   └── 17-browser-test.js            # Teste de frontend (k6 browser)
```

## Como executar

```bash
# Navegar até a pasta do projeto
cd cypress-playground-k6

# Smoke test
k6 run tests/foundations/01-smoke-test.js

# Load test
k6 run tests/foundations/02-load-test.js

# Todos os testes (PowerShell)
Get-ChildItem tests/foundations/*.js | ForEach-Object { k6 run $_.FullName }

# Com URL customizada
k6 run -e BASE_URL=http://localhost:3333 tests/foundations/02-load-test.js
```

## Tipos de teste

| Tipo | Objetivo |
|---|---|
| Smoke | Validar que o sistema funciona com carga mínima |
| Load | Comportamento sob carga esperada |
| Stress | Encontrar o ponto de ruptura |
| Soak | Resistência por longo período |
| Spike | Resposta a picos repentinos |
| Breakpoint | Aumento gradual até falhar |
