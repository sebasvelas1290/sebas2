import dotenv from "dotenv";
import mysql from "mysql2/promise";
dotenv.config();
export const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
});
//PROBAR LA CONEXION 
try {
    const connection = await pool.getConnection();
    console.log("conexion a la base de datos exitosa");
    connection.release (); // muy importante para liberar conexion al pool
} catch (error) {
    console.log("error al conectar a la base de datos");
}
