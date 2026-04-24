const express = require('express');
const sql = require('mssql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 🔴 CONFIGURA TUS DATOS
const config = {
    user: 'sa',
    password: 'TuPassword123',
    server: 'localhost',
    port: 1433,
    database: 'PetCareDB',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

// CONEXIÓN
sql.connect(config)
    .then(() => console.log('Conectado a SQL Server'))
    .catch(err => console.log('Error conexión:', err));


// ==========================
// 📌 GET - LISTAR
// ==========================
app.get('/mascotas', async (req, res) => {
    try {
        const result = await sql.query("SELECT * FROM Mascotas");
        res.json(result.recordset);
    } catch (error) {
        res.status(500).send(error.message);
    }
});


// ==========================
// 📌 POST - CREAR
// ==========================
app.post('/mascotas', async (req, res) => {
    try {
        const { nombre, tipo, edad, descripcion } = req.body;

        await sql.query`
            INSERT INTO Mascotas (nombre, tipo, edad, descripcion)
            VALUES (${nombre}, ${tipo}, ${edad}, ${descripcion})
        `;

        res.send("Mascota registrada");
    } catch (error) {
        res.status(500).send(error.message);
    }
});


// ==========================
// 📌 PUT - EDITAR
// ==========================
app.put('/mascotas/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, tipo, edad, descripcion } = req.body;

        await sql.query`
            UPDATE Mascotas
            SET nombre=${nombre}, tipo=${tipo}, edad=${edad}, descripcion=${descripcion}
            WHERE id=${id}
        `;

        res.send("Mascota actualizada");
    } catch (error) {
        res.status(500).send(error.message);
    }
});


// ==========================
// 📌 DELETE - ELIMINAR
// ==========================
app.delete('/mascotas/:id', async (req, res) => {
    try {
        const { id } = req.params;

        await sql.query`
            DELETE FROM Mascotas WHERE id=${id}
        `;

        res.send("Mascota eliminada");
    } catch (error) {
        res.status(500).send(error.message);
    }
});


// 🚀 INICIAR SERVIDOR
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});