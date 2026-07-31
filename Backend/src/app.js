import express from 'express';
import cors from 'cors';

const app = express(); //crea la apliación

app.use(cors()); //permite al front hacer peticiones

app.use(express.json()); //convierte las peticiones

export default app;