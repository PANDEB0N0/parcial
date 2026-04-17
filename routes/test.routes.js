const express = require("express");
const router = express.Router();
const parcialDao = require("../dao/dao_parcial.dao");


router.post('/profesor', async (req, res) => {
    try {
        const { nombre, titulo, estado } = req.body;
        await parcialDao.registrarProfesor(nombre, titulo, estado);
        res.status(201).send("Profesor registrado en DB Académico");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/tesis', async (req, res) => {
    try {
        const { titulo, id_autor, id_tutor, id_cotutor } = req.body;
        await parcialDao.registrarTesis(titulo, id_autor, id_tutor, id_cotutor);
        res.status(201).send("Tesis registrada con éxito");
    } catch (error) {
        res.status(400).json({ error: error.message }); // Error 400 si falla la validación de las 3 tesis
    }
});


router.get('/tesis/:id', async (req, res) => {
    try {
        const info = await parcialDao.consultarEstadoTesis(req.params.id);
        res.json(info);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;