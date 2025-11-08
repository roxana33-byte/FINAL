const pool = require('../db/mysql');
const table = 'cliente22';

async function findAll() {
  const [rows] = await pool.query(`SELECT ID_CLIENTE, DEUDA, TELEFONO, DIRECCION, NIT, PRECIO FROM ${table} ORDER BY ID_CLIENTE DESC`);
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query(`SELECT ID_CLIENTE, DEUDA, TELEFONO, DIRECCION, NIT, PRECIO FROM ${table} WHERE ID_CLIENTE = ?`, [id]);
  return rows[0];
}

async function create(data) {
  const { DEUDA, TELEFONO, DIRECCION, NIT, PRECIO } = data;
  const [result] = await pool.query(
    `INSERT INTO ${table} (DEUDA, TELEFONO, DIRECCION, NIT, PRECIO) VALUES(?,?,?,?,?)`,
    [DEUDA || 0, TELEFONO || null, DIRECCION || null, NIT || null, PRECIO || null]
  );
  return result.insertId;
}

async function update(id, data) {
  const { DEUDA, TELEFONO, DIRECCION, NIT, PRECIO } = data;
  const [result] = await pool.query(
    `UPDATE ${table} SET DEUDA=?, TELEFONO=?, DIRECCION=?, NIT=?, PRECIO=? WHERE ID_CLIENTE=?`,
    [DEUDA || 0, TELEFONO || null, DIRECCION || null, NIT || null, PRECIO || null, id]
  );
  return result.affectedRows;
}

async function remove(id) {
  const [result] = await pool.query(`DELETE FROM ${table} WHERE ID_CLIENTE=?`, [id]);
  return result.affectedRows;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
