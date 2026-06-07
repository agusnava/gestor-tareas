let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

mostrarTareas();

function agregarTarea() {

    const input = document.getElementById("tareaInput");
    const texto = input.value.trim();

    if(texto === ""){
        alert("Debe ingresar una tarea");
        return;
    }

    tareas.push({
        texto: texto,
        completada: false
    });

    guardarDatos();

    input.value = "";

    mostrarTareas();
}

function mostrarTareas(){

    const lista = document.getElementById("listaTareas");

    lista.innerHTML = "";

    tareas.forEach((tarea, indice) => {

        const li = document.createElement("li");

        if(tarea.completada){
            li.classList.add("completada");
        }

        li.innerHTML = `
            ${tarea.texto}

            <div>
                <button onclick="completarTarea(${indice})">✓</button>
                <button onclick="editarTarea(${indice})">✎</button>
                <button onclick="eliminarTarea(${indice})">X</button>
            </div>
        `;

        lista.appendChild(li);

    });

}

function completarTarea(indice){

    tareas[indice].completada =
        !tareas[indice].completada;

    guardarDatos();
    mostrarTareas();
}

function editarTarea(indice){

    let nuevoTexto =
        prompt("Editar tarea", tareas[indice].texto);

    if(nuevoTexto && nuevoTexto.trim() !== ""){

        tareas[indice].texto = nuevoTexto;

        guardarDatos();
        mostrarTareas();
    }
}

function eliminarTarea(indice){

    tareas.splice(indice,1);

    guardarDatos();
    mostrarTareas();
}

function guardarDatos(){

    localStorage.setItem(
        "tareas",
        JSON.stringify(tareas)
    );
}