import express from 'express';
import cors from 'cors';

import errorHandler from "./middleware/errorHandler.js";//middlewares

import inventoryRoutes from "./routes/inventoryRoutes.js"; //routes

const app = express(); //crea la apliación

app.use(cors()); //permite al front hacer peticiones

app.use(express.json()); //convierte las peticiones

app.use("/api", inventoryRoutes);
app.use(errorHandler);

export default app;