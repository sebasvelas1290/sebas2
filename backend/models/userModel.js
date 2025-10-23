import {pool } from "../config/db.js";
// crear usuario nuevo
export const createUser = async (name, email, hashedPassword) => {
    const [result] = await pool.query(
        "INSERT INTO users (name, email, password, rol) VALUES (?, ?, ?, ?)",
        [name, email, hashedPassword, "cliente"]
    
    );
    return result.insertId; //devolver el id del usuario nuevo
};
//BUSCAR USUARIO POR EMAIL PARA HACER LOGIN
export const findUserByEmail = async (email) => {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    return rows[0]; //devuelvame un solo usuario
};

//listar tabla usuarios
export async function getAllUsers() {
    const [rows] = await pool.query("select id,name, email, rol from users")
    return rows;

}

//eliminar usuario
export async function getAllUsers(id) {
    await pool.query("delete from users where id = ?", {id});
}
//editar usuario 
export async function updateUser(id,name,email,rol) {
    await pool,query("update users set name = ?, email = ?, rol = ? where id = ?",
        [name, email, rol, id]
    );
    return result;
}