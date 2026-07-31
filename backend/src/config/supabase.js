import { createClient } from '@supabase/supabase-js'; //conexión con Supabase
import dotenv from 'dotenv'; //permite leer el archivo .env

dotenv.config(); //accede a las variabkes de entorno

const supabase = createClient( //instancia reutilizablee
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default supabase; //exportar para uso