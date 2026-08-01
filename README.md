# Inventory Sync System

A full-stack inventory synchronization system built with **Node.js**, **Express**, **React**, and **Supabase**.

This project simulates multiple stores reporting inventory updates to a centralized inventory service while maintaining consistent stock information.

---

## Features

- Centralized inventory management
- API Key authentication
- Inventory synchronization
- Stock movement history
- Low stock alerts
- Store filtering
- Product filtering
- REST API
- React dashboard

---

## Tech Stack

### Backend

- Node.js
- Express.js
- Supabase
- PostgreSQL

### Frontend

- React
- Axios
- CSS

---

## Project Structure

```
Inventory Sync System
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── routes
│   │   ├── services
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
│
└── frontend
    ├── src
    │   ├── api
    │   ├── components
    │   ├── pages
    │   └── styles
    └── package.json
```

---

## Database

The system uses four main tables:

- stores
- products
- inventory
- stock_movements

Inventory updates are persisted in Supabase PostgreSQL.

---

## API Endpoints

### Report Stock

```
POST /api/report-stock
```

Headers

```
x-api-key
```

Body

```json
{
    "productId": "...",
    "movementType": "IN",
    "quantity": 5
}
```

---

### Get Inventory

```
GET /api/inventory
```

Optional Query Parameters

```
storeId
productId
```

---

### Get Stores

```
GET /api/stores
```

---

### Get Products

```
GET /api/products
```

---

## Installation

### Clone repository

```bash
git clone <git@github.com:Powermaicki18/Sistema-de-Sincronizaci-n-de-Inventario-entre-Tiendas---Node.js.git>
```

Backend

```bash
cd backend

npm install

npm run dev
```

Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Backend

```
SUPABASE_URL= https://tdijpadzimuadhkrinrd.supabase.co

SUPABASE_SERVICE_ROLE_KEY= sb_secret_RHu4oebg9VuESgVJnNnJOg_sUBjFuUf

PORT=3000
```

Frontend

```
VITE_API_URL=http://localhost:3000/api
```

---

## Future Improvements

- JWT authentication
- Real-time synchronization
- Docker deployment
- Unit testing
- Pagination
- Search functionality
- Dashboard analytics
- WebSockets
- Role-based permissions

---

## Author

Developed by:

**Miguel Nieto**

Link to watch a development of the challenge: https://youtu.be/cagz11e42Eg 

