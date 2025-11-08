# ExamenFinal (Control de Clientes)

Proyecto base siguiendo la estructura solicitada en el Word. **Recuerda** reemplazar `XX` por los últimos dos dígitos de tu carnet en los nombres de archivos si tu rúbrica lo exige.

## Requisitos
- Node.js 18+
- MySQL 8+

## Pasos
1) Crea la base de datos y tabla `cliente` usando el script en `db/crudExpress.sql` (o tu Workbench):
   ```sql
   SOURCE db/crudExpress.sql;
   ```

2) Copia `.env.example` a `.env` y ajusta credenciales.
3) Instala dependencias y ejecuta:
   ```bash
   npm install
   npm run dev
   # o
   npm start
   ```

4) Abre: http://localhost:3000/ y entra a `/persona` para el CRUD.

## Estructura
- `index.js`
- `db/mysql.js`
- `models/vehiculo76.js`
- `controllers/vehiculo76.controller.js`
- `routes/vehiculo76.router.js`
- `views/vehiculo76.ejs`, `views/vehiculo76_add.ejs`, `views/vehiculo76_edit.ejs`

Botones implementados: **Guardar en BD**, **Modificar en BD**, **Eliminar en BD**, y **Mostrar**.

> Si necesitas que renombre automáticamente los archivos a `persona23.*` (por ejemplo), indica tu sufijo y te genero una versión lista.
