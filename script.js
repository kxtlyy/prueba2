const formulario = document.getElementById("Formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("email");
const telefono = document.getElementById("telefono");
const profesiones = document.getElementById("Profesiones");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!correo.value.includes("@") || !correo.value.includes(".")) {
        alert("Falta el @ o el . en el correo.");
        correo.focus();
        return;
    }

});

let indiceEdicion = null;

formulario.addEventListener("submit", function(event) {
    event.preventDefault();


    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("email").value;
    const telefono = document.getElementById("telefono").value;
    const profesiones = document.getElementById("Profesiones").value;


    const hobbiesSeleccionados = document.querySelectorAll('input[name="Hobbies"]:checked');

    const hobbies = [];

    hobbiesSeleccionados.forEach(function(hobby) {
        hobbies.push(hobby.value);
    });


    const generoSeleccionado = document.querySelector('input[name="genero"]:checked');

    const genero = generoSeleccionado ? generoSeleccionado.value : "";

   
    const datosFormulario = {
        nombre: nombre,
        correo: correo,
        telefono: telefono,
        profesion: profesiones,
        hobbies: hobbies,
        genero: genero
    };

    let registros = JSON.parse(localStorage.getItem("registros")) || [];


    if (indiceEdicion === null) {
        registros.push(datosFormulario);
    } else {
        registros[indiceEdicion] = datosFormulario;
        indiceEdicion = null;
    }

 
    localStorage.setItem("registros", JSON.stringify(registros));
    mostrarRegistros();

    alert("Formulario enviado correctamente.");


    formulario.reset();
});

const listaRegistros = document.getElementById("listaRegistros");

function mostrarRegistros() {
    listaRegistros.innerHTML = "";
    let registros = JSON.parse(localStorage.getItem("registros")) || [];

    registros.forEach(function(registro, indice) {
        const tarjeta = document.createElement("div");

        tarjeta.innerHTML = `
         <p><strong>Nombre:</strong> ${registro.nombre}</p>
         <p><strong>Correo:</strong> ${registro.correo}</p>
         <p><strong>Telefono:</strong> ${registro.telefono}</p>
         <p><strong>Profesion:</strong> ${registro.profesion}</p>
         <p><strong>Hobbies:</strong> ${registro.hobbies.join(" - ")}</p>
         <p><strong>Genero:</strong> ${registro.genero}</p>

         <div class="acciones-registro">
             <button type="button" onclick="eliminarRegistro(${indice})">Eliminar</button>
             <button type="button" onclick="editarRegistro(${indice})">Editar</button>
         </div>
        `;

        listaRegistros.appendChild(tarjeta);
        });
        }
        function editarRegistro(indice){
            let registros = JSON.parse(localStorage.getItem("registros")) || [];
            const registro = registros[indice];

            document.getElementById("nombre").value = registro.nombre;
            document.getElementById("email").value = registro.correo;
            document.getElementById("telefono").value = registro.telefono;
            document.getElementById("Profesiones").value = registro.profesion;

            document.querySelectorAll('input[name="Hobbies"]').forEach(function(hobby) {
                hobby.checked = Array.isArray(registro.hobbies) && registro.hobbies.includes(hobby.value);
            });

            document.querySelectorAll('input[name="genero"]').forEach(function(opcion) {
                opcion.checked = opcion.value === registro.genero;
            });

            indiceEdicion = indice;
            document.getElementById("nombre").focus();
        }
        function eliminarRegistro(indice){
            let registros = JSON.parse(localStorage.getItem("registros")) || [];
            registros.splice(indice, 1);
            localStorage.setItem("registros", JSON.stringify (registros));
            mostrarRegistros();
        }
        mostrarRegistros();