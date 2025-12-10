import { configDotenv } from 'dotenv';
import mysql from 'mysql2/promise';
configDotenv()

const pool = mysql.createPool({
  host: process.env.MYSQL_ADDON_HOST || 'localhost',       
  user: process.env.MYSQL_ADDON_USER || 'root',            
  password: process.env.MYSQL_ADDON_PASSWORD || '',            
  database: process.env.MYSQL_ADDON_DB || 'escuela2',     
  connectionLimit: 5    
});

// Como se va a utilizar Docker, cuando se inicia el contenedor de MySQL este tarda un poco, 
// por ende siempre va a fallar si probamos aca si funciona o no el pool, asi que no hace falta
// probarlo.

export default pool;
