const pool = require('../db/mysql');
const table = 'vehiculo76';

async function findAll() {
  const [rows] = await pool.query(`SELECT ID_VEHICULO_76, MARCA_76, MODELO_76, PRECIO_76, CANTIDAD_76 FROM ${table} ORDER BY ID_VEHICULO_76 DESC`);
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query(`SELECT ID_VEHICULO_76, MARCA_76, MODELO_76, PRECIO_76, CANTIDAD_76 FROM ${table} WHERE ID_VEHICULO_76 = ?`, [id]);
  return rows[0];
}

async function create(data) {
  const { MARCA_76, MODELO_76, PRECIO_76, CANTIDAD_76 } = data;
  const [result] = await pool.query(
    `INSERT INTO ${table} (MARCA_76, MODELO_76, PRECIO_76, CANTIDAD_76) VALUES (?, ?, ?, ?)`,
    [MARCA_76, MODELO_76, PRECIO_76 || 0, CANTIDAD_76 || 0]
  );
  return result.insertId;
}

async function update(id, data) {
  const { MARCA_76, MODELO_76, PRECIO_76, CANTIDAD_76 } = data;
  await pool.query(
    `UPDATE ${table} SET MARCA_76 = ?, MODELO_76 = ?, PRECIO_76 = ?, CANTIDAD_76 = ? WHERE ID_VEHICULO_76 = ?`,
    [MARCA_76, MODELO_76, PRECIO_76 || 0, CANTIDAD_76 || 0, id]
  );
}

async function remove(id) {
  await pool.query(`DELETE FROM ${table} WHERE ID_VEHICULO_76 = ?`, [id]);
}

module.exports = {
  findAll, findById, create, update, remove
};
