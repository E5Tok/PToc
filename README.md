# PToc — Jenkins DevSecOps + Cypress E2E

![Jenkins](https://img.shields.io/badge/Jenkins-LTS--JDK17-D24939?style=flat&logo=jenkins&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat&logo=docker&logoColor=white)
![Cypress](https://img.shields.io/badge/Cypress-E2E-17202C?style=flat&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat&logo=javascript&logoColor=black)
![DevSecOps](https://img.shields.io/badge/DevSecOps-Pipeline-000000?style=flat&logo=owasp&logoColor=white)

Infraestructura DevSecOps con Jenkins containerizado y suite de pruebas E2E con Cypress. El entorno levanta con un solo comando y está diseñado para integrarse como pipeline de CI/CD con security gates.

---

## Arquitectura

```
INGENSOFTWARE/
├── docker-compose.yml        # Jenkins BlueOcean containerizado
├── cypress/
│   ├── e2e/
│   │   └── saucedemo_test.cy.js   # Tests E2E SauceDemo
│   ├── fixtures/
│   └── support/
└── cypress_framework/
    ├── cypress.config.js
    ├── cypress/
    │   └── e2e/
    │       ├── ingenieriadesoft.cy.js
    │       ├── spec.cy.js
    │       └── 2-advanced-examples/   # 15+ test suites avanzadas
    └── package.json
```

---

## Requisitos

- Docker Desktop instalado y corriendo
- Puerto `8080` libre en tu máquina

---

## Levantar el entorno

```bash
# Clonar el repositorio
git clone https://github.com/E5Tok/PToc.git
cd PToc

# Levantar Jenkins
docker-compose up -d

# Verificar que está corriendo
docker ps
```

Jenkins queda disponible en `http://localhost:8080`

Para obtener la contraseña inicial de administrador:

```bash
docker exec jenkins-blueocean cat /var/jenkins_home/secrets/initialAdminPassword
```

---

## Ejecutar los tests Cypress

```bash
cd cypress_framework

# Instalar dependencias
npm install

# Ejecutar en modo headless
npx cypress run

# Ejecutar con interfaz gráfica
npx cypress open
```

---

## Tests incluidos

| Suite | Descripción | Tipo |
|-------|-------------|------|
| `saucedemo_test.cy.js` | Login, carrito y checkout en SauceDemo | E2E |
| `ingenieriadesoft.cy.js` | Flujos de la app de ingeniería | E2E |
| `spec.cy.js` | Casos de prueba generales | E2E |
| `2-advanced-examples/` | Actions, API, cookies, network, storage | E2E avanzado |

---

## Docker Compose

```yaml
services:
  jenkins:
    image: jenkins/jenkins:lts-jdk17
    container_name: jenkins-blueocean
    privileged: true
    user: root
    ports:
      - "8080:8080"
      - "50000:50000"
    volumes:
      - ./jenkins_home:/var/jenkins_home
      - /var/run/docker.sock:/var/run/docker.sock
    restart: unless-stopped
```

El socket de Docker se monta para que Jenkins pueda ejecutar contenedores desde el pipeline (Docker-in-Docker).

---

## Roadmap

- [ ] Jenkinsfile con pipeline declarativo de 5 etapas
- [ ] Integración de Trivy para escaneo de contenedores
- [ ] OWASP ZAP security gate
- [ ] Reporte de resultados Cypress en Jenkins
- [ ] Integración con repositorio [cypress-e2e-suite](https://github.com/E5Tok)

---

## Autor

**Pedro Estuardo Toc Vix** — QA Automation Engineer | DevSecOps  
[GitHub](https://github.com/E5Tok) · [LinkedIn](https://www.linkedin.com/in/estuardo-toc-vix-b993a4366)
