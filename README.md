# 📅 Calendário Menstrual

Um aplicativo web completo para rastreamento e acompanhamento do ciclo menstrual, desenvolvido com Spring Boot e React.

## 🎯 Objetivo

Fornecer uma ferramenta simples, intuitiva e confiável para mulheres rastrearem seus ciclos menstruais, registrando informações importantes como datas, duração do fluxo e sintomas para melhor compreensão de sua saúde reprodutiva.

## 🚀 Tecnologias Utilizadas

### Backend
- **Java 17** - Linguagem de programação
- **Spring Boot 4.0.5** - Framework web e API REST
- **Spring Data JPA** - Persistência de dados
- **H2 Database** - Banco de dados em memória
- **Maven** - Gerenciador de dependências e build

### Frontend
- **React 19.2.5** - Biblioteca para interface de usuário
- **Vite 8.0.9** - Bundler e servidor de desenvolvimento
- **Axios 1.15.2** - Cliente HTTP para requisições
- **ESLint** - Linter para qualidade de código

## 📦 Estrutura do Projeto

```
calendario-menstrual/
├── backend (Java/Spring Boot)
│   ├── src/main/java/com/example/calendario/
│   │   ├── CalendarioMenstrualApplication.java
│   │   ├── controller/
│   │   │   └── CicloMenstrualController.java
│   │   ├── model/
│   │   │   └── CicloMenstrual.java
│   │   └── repository/
│   │       └── CicloMenstrualRepository.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
├── frontend (React)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── assets/
│   │   └── services/
│   │       └── api.js
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── package.json
│
└── README.md
```

## 💾 Modelo de Dados

### CicloMenstrual
```
- id (Long): Identificador único
- dataInicio (LocalDate): Data de início do ciclo
- dataFim (LocalDate): Data de fim do ciclo
- duracaoCiclo (Integer): Duração total do ciclo em dias
- duracaoFluxo (Integer): Duração do fluxo menstrual
- observacoes (String): Observações gerais sobre o ciclo
```

## 🔌 API REST

### Endpoints Disponíveis

#### GET /ciclos
Retorna a lista de todos os ciclos menstruais registrados.

**Resposta:**
```json
[
  {
    "id": 1,
    "dataInicio": "2024-05-01",
    "dataFim": "2024-05-28",
    "duracaoCiclo": 28,
    "duracaoFluxo": 5,
    "observacoes": "Ciclo normal"
  }
]
```

#### POST /ciclos
Cria um novo registro de ciclo menstrual.

**Payload:**
```json
{
  "dataInicio": "2024-05-01",
  "dataFim": "2024-05-28",
  "duracaoCiclo": 28,
  "duracaoFluxo": 5,
  "observacoes": "Ciclo normal"
}
```

#### PUT /ciclos/{id}
Atualiza um ciclo menstrual existente.

**Payload:**
```json
{
  "dataInicio": "2024-05-01",
  "dataFim": "2024-05-28",
  "duracaoCiclo": 28,
  "duracaoFluxo": 5,
  "observacoes": "Ciclo normal - atualizado"
}
```

#### DELETE /ciclos/{id}
Deleta um ciclo menstrual pelo ID.

## 🛠️ Como Executar

### Pré-requisitos
- JDK 17 ou superior
- Node.js 18+
- npm ou yarn

### Backend

1. **Navegue até a raiz do projeto:**
```bash
cd calendario-menstrual
```

2. **Compile e execute com Maven:**
```bash
./mvnw spring-boot:run
```

O servidor estará disponível em `http://localhost:8080`

3. **Console H2 (opcional):**
   Acesse `http://localhost:8080/h2-console` para visualizar o banco de dados

### Frontend

1. **Navegue até a pasta frontend:**
```bash
cd frontend
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Execute o servidor de desenvolvimento:**
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Modo Produção

**Backend:**
```bash
./mvnw clean package
java -jar target/calendario-menstrual-0.0.1-SNAPSHOT.jar
```

**Frontend:**
```bash
cd frontend
npm run build
```

Os arquivos compilados estarão em `frontend/dist/`

## 🧪 Testes

### Backend
```bash
./mvnw test
```

### Frontend
```bash
cd frontend
npm run lint
```

## 📝 Funcionalidades

- ✅ Registrar ciclos menstruais
- ✅ Visualizar histórico de ciclos
- ✅ Atualizar informações de ciclos
- ✅ Deletar ciclos antigos
- ✅ Rastrear duração do fluxo
- ✅ Adicionar observações e sintomas
- ✅ Interface responsiva e intuitiva

## 🔮 Melhorias Futuras

- 🔐 Sistema de autenticação e autorização
- 📊 Gráficos e estatísticas de ciclos
- 🔔 Notificações de próximos ciclos
- 🌍 Suporte a múltiplos idiomas
- 📱 Aplicativo mobile (React Native)
- ☁️ Sincronização em nuvem
- 🧬 Integração com wearables
- 💊 Rastreamento de sintomas e medicamentos

## 📋 Variáveis de Ambiente

Criar arquivo `.env` na raiz do frontend (se necessário):
```
VITE_API_URL=http://localhost:8080
```

## 🤝 Contribuindo

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo LICENSE para detalhes.

## 👤 Autor

Desenvolvido com ❤️

## 📞 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

---

**Última atualização:** Abril de 2026
