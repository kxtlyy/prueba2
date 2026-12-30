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

    alert("Formulario enviado");
    formulario.reset();
});


const activo = document.querySelector('input[name="genero"]:checked');
if (activo) activo.checked = false;
