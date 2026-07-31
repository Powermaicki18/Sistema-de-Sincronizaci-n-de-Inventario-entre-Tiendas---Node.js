import express from 'express';
import cors from 'cors';

import inventoryRoutes from "./routes/inventoryRoutes.js";

const app = express(); //crea la apliación

app.use(cors()); //permite al front hacer peticiones

app.use(express.json()); //convierte las peticiones

app.use("/api", inventoryRoutes);

export default app;