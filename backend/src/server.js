import dotenv from 'dotenv';
import app from './app.js';

dotenv.config(); //carga variables

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => { //escucha el puerto
    console.log(`Server listening on port http://localhost:${PORT}`); //mensaje
});