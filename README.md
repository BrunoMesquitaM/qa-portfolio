# QA Portfolio - E2E Automation Monorepo

Monorepo com 7 projetos de automacao de testes E2E contra o mesmo alvo (`playground-for-qa.vercel.app`), mais testes de carga com K6 contra `quickpizza.grafana.com`.

Cada projeto cobre **23 cenarios** (mesma numeracao) em **6 frameworks diferentes**, demonstrando versatilidade tecnica em QA.

---

## Projetos

| # | Projeto | Framework | Linguagem | Status CI | Cenarios |
|---|---------|-----------|-----------|-----------|----------|
| 1 | [cypress](./cypress) | Cypress 15 | JavaScript | 50/50 | 23 |
| 2 | [playwright](./playwright) | Playwright 1.52 | JavaScript | 50/50 | 23 |
| 3 | [robotframework](./robotframework) | Robot Framework + SeleniumLibrary | Python | 50/50 | 23 |
| 4 | [selenium-java](./selenium-java) | Selenium 4.31 + TestNG | Java 17 | 50/50 | 23 |
| 5 | [cucumber](./cucumber) | Cucumber 7.21 + Selenium + JUnit 5 | Java 17 | 50/50 | 23 |
| 6 | [reqnroll](./reqnroll) | Reqnroll 3.3 + Selenium + NUnit | C# .NET 10 | 50/50 | 23 |
| 7 | [k6](./k6) | Grafana K6 | JavaScript | 17 cenarios | N/A |

---

## Arquitetura CI/CD

![CI Pipeline](.github/workflows/ci.yml)

O workflow do GitHub Actions executa **7 jobs em paralelo**, cada um no seu ambiente isolado:

```
GitHub Actions (push / PR)
    |
    |-- cypress (ubuntu + Chrome)
    |-- playwright (ubuntu + Chromium)
    |-- robotframework (ubuntu + Python 3.12 + Chrome)
    |-- selenium-java (ubuntu + Java 17 + Chrome)
    |-- cucumber (ubuntu + Java 17 + Chrome)
    |-- reqnroll (ubuntu + .NET 10 + Chrome)
    |-- k6 (ubuntu + k6 binary)
    |
    v
    Resultado final: badge de status + artifacts de report
```

Cada job gera artifacts separados (screenshots, reports HTML, logs) para facilitar debug em caso de falha.

---

## Como executar localmente

### Pre-requisitos comuns

- Chrome / Chromium instalado
- Node.js 22+ (para Cypress, Playwright, K6)
- Java 17 + Maven 3.9+ (para Selenium e Cucumber)
- .NET 10 SDK (para Reqnroll)
- Python 3.12+ (para Robot Framework)

### Cypress
```bash
cd cypress
npm install
npx cypress run
```

### Playwright
```bash
cd playwright
npm install
npx playwright install --with-deps chromium
npx playwright test
```

### Robot Framework
```bash
cd robotframework
pip install -r requirements.txt
robot tests/playground/
```

### Selenium Java
```bash
cd selenium-java
mvn clean test
```

### Cucumber
```bash
cd cucumber
mvn clean test
```

### Reqnroll
```bash
cd reqnroll
dotnet test
```

### K6
```bash
cd k6
k6 run tests/foundations/01-smoke-test.js
```

---

## Alvo dos testes

- **E2E:** `https://playground-for-qa.vercel.app/playground` — Aplicacao React com 23 desafios de QA
- **Carga:** `https://quickpizza.grafana.com` — API de pizzaria da Grafana

Todos os testes E2E usam `data-testid` para selecao de elementos.

---

## Estrutura do repositorio

```
qa-portfolio/
├── .github/workflows/ci.yml   # Pipeline CI principal
├── cypress/                    # Cypress E2E
│   ├── cypress/e2e/playground/ # 23 spec files
│   ├── cypress.config.js
│   └── package.json
├── playwright/                 # Playwright E2E
│   ├── tests/playground/       # 23 spec files
│   ├── playwright.config.js
│   └── package.json
├── robotframework/             # Robot Framework E2E
│   ├── tests/playground/       # 23 .robot files
│   └── requirements.txt
├── selenium-java/              # Selenium + TestNG E2E
│   ├── src/test/java/playground/  # 23 classes
│   ├── pom.xml
│   └── testng.xml
├── cucumber/                   # Cucumber BDD E2E
│   ├── src/test/resources/features/  # 23 .feature files
│   ├── src/test/java/playground/
│   └── pom.xml
├── reqnroll/                   # Reqnroll BDD E2E
│   ├── Features/               # 23 .feature files
│   ├── StepDefinitions/
│   ├── Hooks/
│   └── reqnroll-playground.csproj
├── k6/                         # K6 load tests
│   ├── tests/foundations/      # 17 test scripts
│   └── tests/data/
├── .gitignore
└── README.md
```

---

## Tecnologias demonstradas

- **Frameworks E2E:** Cypress, Playwright, Selenium (Java), Robot Framework
- **BDD:** Cucumber (Java), Reqnroll (.NET)
- **Testes de carga:** K6 (smoke, load, stress, soak, spike, breakpoint)
- **CI/CD:** GitHub Actions com matrix de 7 jobs paralelos
- **Elementos:** `data-testid`, XPath com `normalize-space`, scroll via JS
- **Tratamento de erros:** fallback de clique (JS quando WebDriver falha), handling de alerts, waits inteligentes

---

## Resultados

- **50/50 cenarios E2E passando** em todos os 6 frameworks
- **17 scripts K6** cobrindo 10+ tipos de teste de carga
- CI pipeline com execucao paralela e artifacts por projeto
- Testes em portugues (Gherkin `# language: pt`)

---

## Proximos passos

- [ ] Adicionar testes de regressao visual (Percy / Playwright Visual)
- [ ] Adicionar testes mobile (Appium)
- [ ] Adicionar testes de contrato (Pact)
- [ ] Dashboard de metricas com GitHub Pages
