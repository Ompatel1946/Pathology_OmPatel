# Pathology Management System

A minimal full-stack application built for a Java Developer Intern assessment.

| Layer    | Technology                                             |
|----------|--------------------------------------------------------|
| Backend  | Java 17, Spring Boot 3.4, Spring Data JPA, Maven       |
| Database | MySQL (tables: `test_master`, `test_order`, `test_result`) |
| Frontend | Angular 19, TypeScript, Bootstrap 5                    |

## Modules (one screen each)

1. **Test Master** – add a test (name, code, sample type, normal range, price), list tests, search by test name.
2. **Test Order** – enter patient name and phone, pick a test, choose the order date. The server generates a unique order number (`ORD-yyyyMMdd-0001`) and sets status `PENDING`. Today's orders are listed.
3. **Result Entry** – pick a pending order, enter the result value and technician notes, save. The order becomes `COMPLETED`. Completed orders are listed with a **View** button that shows the result.

## Prerequisites

```
java -version      # 17 or newer
mvn -version       # 3.8 or newer
node -v            # 18.19+, 20 or 22 (needed by Angular 19)
npm -v
mysql --version    # MySQL 8
```

## 1. Database credentials (environment variables)

The backend reads the database settings from environment variables:

| Variable      | Default                                                  |
|---------------|----------------------------------------------------------|
| `DB_URL`      | `jdbc:mysql://localhost:3306/pathology_db?createDatabaseIfNotExist=true&...` |
| `DB_USERNAME` | `root`                                                   |
| `DB_PASSWORD` | *(empty)*                                                |

The database `pathology_db` and the three tables are created automatically on first start.

Windows **Command Prompt**:
```
set DB_USERNAME=root
set DB_PASSWORD=your_mysql_password
```
Windows **PowerShell**:
```
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```
macOS / Linux:
```
export DB_USERNAME=root
export DB_PASSWORD=your_mysql_password
```

## 2. Run the backend (port 8080)

In the same terminal where you set the variables:
```
cd backend
mvn test              # runs the end-to-end workflow test on an in-memory H2 database (no MySQL needed)
mvn spring-boot:run   # starts the API on http://localhost:8080
```

## 3. Run the frontend (port 4200)

In a second terminal:
```
cd frontend
npm install
npm start
```
Open **http://localhost:4200**

## 4. Try the full workflow

1. **Test Master**: add `Blood Sugar Fasting`, code `FBS`, sample `Blood`, range `70-110 mg/dL`, price `150`. Search "sugar" to find it.
2. **Test Order**: name `Ravi Kumar`, phone `9876543210`, select the test, keep today's date, **Create Order**. The order appears under *Today's Orders* as `PENDING` with a number like `ORD-20261209-0001`.
3. **Result Entry**: choose the order, enter `98 mg/dL` and a note, **Save Result**. It moves to *Completed Orders*; click **View** to see the result.

## REST API

| Method | URL                               | Purpose                                   |
|--------|-----------------------------------|-------------------------------------------|
| GET    | `/api/tests`                      | List all tests                            |
| GET    | `/api/tests?name=sugar`           | Search tests by name                      |
| POST   | `/api/tests`                      | Add a test                                |
| POST   | `/api/orders`                     | Create an order (status `PENDING`)        |
| GET    | `/api/orders/today`               | Today's orders                            |
| GET    | `/api/orders?status=PENDING`      | Orders by status (`PENDING`/`COMPLETED`)  |
| POST   | `/api/results`                    | Save a result, order becomes `COMPLETED`  |
| GET    | `/api/results/order/{orderId}`    | View the result of an order               |

Example bodies:
```json
POST /api/tests   {"testName":"Blood Sugar Fasting","testCode":"FBS","sampleType":"Blood","normalRange":"70-110 mg/dL","price":150}
POST /api/orders  {"patientName":"Ravi Kumar","phoneNumber":"9876543210","testId":1,"orderDate":"2026-12-09"}
POST /api/results {"orderId":1,"resultValue":"98 mg/dL","technicianNotes":"Sample fine"}
```
Errors come back as `{"message": "..."}` with HTTP 400 (validation / business rule) or 404 (not found).

## Database tables

```
test_master                 test_order                      test_result
-----------                 ----------                      -----------
id            PK            id             PK               id               PK
test_name                   order_number   UNIQUE           order_id         FK -> test_order (UNIQUE)
test_code     UNIQUE        patient_name                    result_value
sample_type                 phone_number                    technician_notes
normal_range                test_id        FK -> test_master result_date
price                       order_date
                            status  (PENDING / COMPLETED)
```

## Project structure

```
backend/src/main/java/com/pathology/
  PathologyApplication.java   entry point
  config/WebConfig.java       CORS for http://localhost:4200
  entity/                     TestMaster, TestOrder, TestResult  (one per table)
  repository/                 Spring Data JPA interfaces
  dto/                        OrderRequest, ResultRequest (request bodies)
  service/                    business logic, one per module
  controller/                 REST endpoints, one per module
  exception/                  custom exceptions + GlobalExceptionHandler
backend/src/test/             WorkflowTest (end-to-end API test on H2)

frontend/src/
  environments/environment.ts  backend URL
  app/api.service.ts           all HTTP calls
  app/models.ts                TypeScript interfaces
  app/test-master/             Screen 1
  app/test-order/              Screen 2
  app/result-entry/            Screen 3
```

## Code flow (example: saving a result)

1. Angular `ResultEntryComponent.save()` checks the form, then calls `ApiService.saveResult()`, which sends `POST /api/results`.
2. `TestResultController` receives the JSON as a `ResultRequest`; `@Valid` checks the fields (`@NotNull`, `@NotBlank`).
3. `TestResultService.saveResult()` (in one `@Transactional` method) loads the order, rejects it if a result already exists, saves a `TestResult`, and sets the order status to `COMPLETED`.
4. The repositories (`JpaRepository`) turn this into SQL `INSERT`/`UPDATE` on MySQL.
5. The saved result goes back as JSON; Angular shows a success message and reloads the pending/completed lists. Any error is turned into `{"message": ...}` by `GlobalExceptionHandler` and shown in a red alert.

Order numbers: the order is saved once to get its auto-increment `id`, then the number `ORD-<date>-<id padded to 4 digits>` is set. Because the id is unique, the order number is unique too (and the column has a UNIQUE constraint).
