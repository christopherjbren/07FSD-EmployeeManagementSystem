# Employee Management System (EMS)

## Course Project Overview

This project was developed to satisfy the requirements of the Employee Management System phase-end assignment. The assignment required demonstrating server-side development using **Node.js**, **Express.js**, **EJS**, the **fs** module for persistence, **cookie-parser**, RESTful CRUD APIs, **Postman**, and **Cypress**. To extend the assignment beyond the minimum requirements, the project also includes a modern **React + Vite + Tailwind CSS** frontend communicating with the Express API using Axios.

## Assignment Objectives and How They Were Met

| Assignment Requirement | Implementation |
|---|---|
| Node.js application | Express server initialized with npm and ES Modules |
| Express.js | Modular Express application with routes, controllers and middleware |
| fs module | Repository pattern reads/writes employees.json using fs/promises |
| EJS | `/reports/employees` renders a server-side employee report |
| cookie-parser | Tracks report visits using a `lastReportVisit` cookie |
| CRUD APIs | GET, POST, PUT and DELETE endpoints under `/api/employees` |
| Cypress | End-to-end browser automation validates UI and EJS workflows |
| Postman | Collection validates API endpoints and error handling |
| Professional UI | React + Vite + Tailwind CSS frontend with Axios |

## Technologies Used

### Frontend
- React
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- EJS
- cookie-parser
- fs/promises
- Helmet
- Morgan
- CORS
- dotenv

### Testing
- Cypress
- Postman

## Functional Features

- Employee Create, Read, Update and Delete
- Employee search
- JSON persistence
- Validation middleware
- Request logging
- Centralized error handling
- Health endpoint
- EJS employee report
- Cookie support

## Architecture

```text
07FSD-EmployeeManagementSystem/
│
├── client/                         React/Vite/Tailwind frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── EmployeeTable.jsx
│   │   │   ├── Header.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   ├── services/
│   │   │   └── employeeApi.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── controllers/
│   │   └── employeeController.js
│   ├── data/
│   │   └── employees.json
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── requestLogger.js
│   │   └── validateEmployee.js
│   ├── repositories/
│   │   └── employeeRepository.js
│   ├── routes/
│   │   ├── employeeApiRoutes.js
│   │   └── viewRoutes.js
│   ├── utils/
│   │   └── AppError.js
│   ├── views/
│   │   ├── employees.ejs
│   │   └── error.ejs
│   ├── app.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── cypress/
│   ├── e2e/
│   │   ├── employee-crud.cy.js
│   │   └── ejs-report.cy.js
│   └── fixtures/
│       └── employees.json
│
├── cypress.config.js
├── package.json
├── postman/
│   └── EMS.postman_collection.json
├── README.md
└── .gitignore
```

## Installation

```bash
npm install
npm run install:all
npm run dev
```

Client: http://localhost:5173

API: http://localhost:5000

Health: http://localhost:5000/api/health

Report: http://localhost:5000/reports/employees

## API/CRUD Endpoints

| Method | Endpoint | Purpose | Expected success |
|---|---|---|---|
| GET |	/api/employees | Retrieve all employees | 200 |
| GET | /api/employees/:id | Retrieve one employee | 200 |
| POST| /api/employees | Create an employee | 201 |
| PUT | /api/employees/:id | Replace/update an employee | 200 |
| DELETE | /api/employees/:id | Delete an employee | 200 |

Express routes are defined using HTTP-method handlers such as get, post, put, and delete, and modular routers can be mounted on a path.

## Testing

### Postman
- Health endpoint
- Create employee
- Retrieve all
- Retrieve by ID
- Update employee
- Delete employee
- Validation scenarios

### Cypress
- Form validation
- Create employee
- Edit employee
- Delete employee
- Search employee
- API-assisted setup
- EJS report validation

## Evidence to Include Before Submission

- [ ] React dashboard screenshot
- [ ] Employee CRUD screenshots
- [ ] EJS report screenshot
- [ ] Postman passing collection
- [ ] Cypress passing tests
- [ ] GitHub repository URL
