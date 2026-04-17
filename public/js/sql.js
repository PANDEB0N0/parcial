// Elementos de la DB Académico (Profesores)
const btnRegProfesor = document.getElementById("btnRegProfesor");
const resProfesor = document.getElementById("resProfesor");

// Elementos de la DB Repositorio (Tesis)
const btnRegTesis = document.getElementById("btnRegTesis");
const resTesis = document.getElementById("resTesis");

// Elemento de Consulta de Estado
const btnGetTesis = document.getElementById("btnGetTesis");
const resEstado = document.getElementById("resEstado");

// 1. REGISTRAR PROFESOR
btnRegProfesor.addEventListener('click', async () => {
    const data = {
        nombre: document.getElementById("prof_name").value,
        titulo: document.getElementById("prof_qualification").value,
        estado: document.getElementById("prof_status").value
    };

    try {
        const response = await fetch('/api/teacher', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const text = await response.text();
        resProfesor.innerText = text;
    } catch (error) {
        resProfesor.innerText = "Error al conectar con DB Académico";
    }
});

// 2. REGISTRAR TESIS (Con validación de 3 tesis activas)
btnRegTesis.addEventListener('click', async () => {
    const data = {
        titulo: document.getElementById("tesis_title").value,
        author: document.getElementById("tesis_author").value,
        id_tutor: document.getElementById("tesis_tutor").value,
        id_cotutor: document.getElementById("tesis_cotutor").value
    };

    try {
        const response = await fetch('/api/tesis', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.text();
        
        if (response.status === 400) {
            // Aquí se muestra el error de la regla de negocio (máximo 3 tesis)
            resTesis.style.color = "red";
            resTesis.innerText = "Error: El profesor ya tiene 3 tesis activas.";
        } else {
            resTesis.style.color = "green";
            resTesis.innerText = "Tesis guardada con éxito en Repositorio.";
        }
    } catch (error) {
        resTesis.innerText = "Error al conectar con DB Repositorio";
    }
});

// 3. CONSULTAR ESTADO
btnGetTesis.addEventListener('click', async () => {
    const id = document.getElementById("search_tesis_id").value;
    try {
        const response = await fetch(`/api/tesis/${id}`);
        const data = await response.json();
        
        if (data.length > 0) {
            resEstado.innerText = `Tesis: ${data[0].titulo} | Estado: ${data[0].status}`;
        } else {
            resEstado.innerText = "No se encontró ninguna tesis con ese ID.";
        }
    } catch (error) {
        resEstado.innerText = "Error en la consulta.";
    }
});