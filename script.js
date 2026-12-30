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


    registros.push(datosFormulario);

 
    localStorage.setItem("registros", JSON.stringify(registros));

    alert("Formulario enviado correctamente.");


    formulario.reset();
});
