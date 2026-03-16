# ATM Microservices App (Node.js + React + MongoDB Atlas)

A simple **ATM-style microservice application** built with:
- **Node.js + Express** for backend services
- **React (Vite)** for the frontend
- **MongoDB Atlas** for an online database
- **MVC structure** inside each backend service

## Architecture

- **gateway** -> single entry point for the frontend
- **auth-service** -> register and login users
- **account-service** -> create accounts and manage balances
- **transaction-service** -> deposit, withdraw, and transaction history
- **client** -> React UI

## Project Structure

```text
atm-microservices/
├── gateway/
├── auth-service/
├── account-service/
├── transaction-service/
└── client/
```

## 1. MongoDB Atlas setup

Create one MongoDB Atlas cluster and use **different database names** for each service.

Example:
- auth-service -> `atm_auth`
- account-service -> `atm_accounts`
- transaction-service -> `atm_transactions`

## 2. Environment Variables

Create `.env` files from the examples below.

### auth-service/.env
```env
PORT=4001
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/atm_auth?retryWrites=true&w=majority
ACCOUNT_SERVICE_URL=http://localhost:4002
```

### account-service/.env
```env
PORT=4002
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/atm_accounts?retryWrites=true&w=majority
```

### transaction-service/.env
```env
PORT=4003
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/atm_transactions?retryWrites=true&w=majority
ACCOUNT_SERVICE_URL=http://localhost:4002
```

### gateway/.env
```env
PORT=4000
AUTH_SERVICE_URL=http://localhost:4001
ACCOUNT_SERVICE_URL=http://localhost:4002
TRANSACTION_SERVICE_URL=http://localhost:4003
```

### client/.env
```env
VITE_API_URL=http://localhost:4000/api
```

## 3. Install dependencies

Open a terminal in each folder and run:

```bash
npm install
```

Or install quickly:

```bash
cd gateway && npm install
cd ../auth-service && npm install
cd ../account-service && npm install
cd ../transaction-service && npm install
cd ../client && npm install
```

## 4. Start services

Run each service in its own terminal:

```bash
cd gateway && npm run dev
cd auth-service && npm run dev
cd account-service && npm run dev
cd transaction-service && npm run dev
cd client && npm run dev
```

## 5. URLs

- Gateway: `http://localhost:4000`
- Auth service: `http://localhost:4001`
- Account service: `http://localhost:4002`
- Transaction service: `http://localhost:4003`
- React app: `http://localhost:5173`

## Sample Flow

1. Register a new user
2. Login
3. Account is created automatically with starting balance `0`
4. Deposit money
5. Withdraw money
6. View transaction history

## Important Note

This is a **teaching/demo project**. For production, add:
- JWT authentication and route protection
- password rules and rate limiting
- centralized logging
- Docker / Docker Compose / Kubernetes
- API validation library
- message broker for async events
- HTTPS and secrets management
