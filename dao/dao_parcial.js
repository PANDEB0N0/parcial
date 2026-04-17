const academico = require('../services/academic.service');
const repositorio = require('../services/repository.service');

const registrarProfesor = async (name,qualification, status) => {
    const sql = "INSERT INTO profesor (nombre, titulo, estado) VALUES (?, ?, ?)";
    return await academico.executeQuery(sql, [name, qualification, status]);
};

const registrarTesis = async (titulo, id_autor, id_tutor, id_cotutor) => {
  
    const sqlCheck = "SELECT COUNT(*) as total FROM tesis WHERE id_tutor_principal = ? AND estado = 'activa'";
    const result = await repositorio.executeQuery(sqlCheck, [id_tutor]);
    
    if (result[0].total >= 3) {
        throw new Error("El profesor ya tiene 3 tesis activas a su cargo");
    }


    const sqlInsert = "INSERT INTO tesis (titulo, id_autor, id_tutor_principal, id_cotutor, estado) VALUES (?, ?, ?, ?, 'activa')";
    return await repositorio.executeQuery(sqlInsert, [titulo, id_autor, id_tutor, id_cotutor || null]);
};


const consultarEstadoTesis = async (id_tesis) => {
    const sql = "SELECT titulo, estado FROM tesis WHERE id_tesis = ?";
    return await repositorio.executeQuery(sql, [id_tesis]);
};

module.exports = { registrarProfesor, registrarTesis, consultarEstadoTesis };