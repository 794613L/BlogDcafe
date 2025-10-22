// querySelector
const heading = document.querySelector("a"); // retorna 0 o 1 elemento
// heading.textContent = 'Nuevo Heading desde JS'; // Cambia el texto del h2
// heading.classList.add('nueva-clase'); // Agrega una nueva clase al h2
// console.log(heading);

// querySelectorAll
const enlaces = document.querySelectorAll(".navegacion a"); // retorna un NodeList (array) de elementos
// console.log(enlaces); // Accede al primer elemento del NodeList
// enlaces[0].textContent = "Nuevo Texto desde JS"; // Cambia el texto del primer enlace
// enlaces[0].classList.add("nueva-clase"); // Agrega una nueva clase al primer enlace
// enlaces[0].classList.remove("navegacion__enlace"); // Elimina la clase del primer enlace

// Generar un nuevo enlace
// const nuevoEnlace = document.createElement("A"); // Crea un nuevo elemento <a>

// Agregar el href
// nuevoEnlace.href = "nuevo-enlace.html";
// Agregar el texto
// nuevoEnlace.textContent = "Nuevo Enlace desde JS";
// Agregar el clase
// nuevoEnlace.classList.add("navegacion__enlace");
// Agregar al documento
const navegacion = document.querySelector(".navegacion");
// navegacion.appendChild(nuevoEnlace); // Agrega el nuevo enlace al final de la lista de navegación

// console.log(nuevoEnlace);

// eventos

// console.log(1);

// window.addEventListener("load", function () {
//   // load espera a que el js y el html se carguen completamente
//   console.log(2);
// });

// window.onload = function () {
//   console.log(3);
// };

// document.addEventListener("DOMContentLoaded", function () {
//   // DOMContentLoaded espera por el html, pero no espera CSS o las imagenes
//   console.log(4);
// });

// console.log(5);

// seleccionar elementos y asociarles un evento
// const btnEnviar = document.querySelector(".button");
// btnEnviar.addEventListener("click", function (e) {
//   console.log(e);
//   e.preventDefault();
//   console.log("Enviando formulario");
// });

// Eventos de los Inputs y Textarea
const datos = {
  nombre: "",
  email: "",
  mensaje: "",
};

const nombreInput = document.querySelector("#nombre");
const emailInput = document.querySelector("#email");
const mensajeInput = document.querySelector("#mensaje");
const formulario = document.querySelector(".formulario");

nombreInput.addEventListener("input", leerTexto);
emailInput.addEventListener("input", leerTexto);
mensajeInput.addEventListener("input", leerTexto);

function leerTexto(e) {
  // console.log(e.target.value);
  datos[e.target.id] = e.target.value;
  // console.log(datos);
}

// El evento de Submit se asocia al formulario, no al botón
formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  // Validar el formulario
  const { nombre, email, mensaje } = datos;

  if (nombre === "" || email === "" || mensaje === "") {
    mostrarAlert("Todos los campos son obligatorios", true);
    return; // si el nombre no es valido, no se envia el formulario
  }

  // Enviar el formulario
  mostrarAlert("Formulario Enviado Exitosamente");
});

function mostrarAlert(mensaje, error = null) {
  const alerta = document.createElement("P");
  alerta.textContent = mensaje;
  if (error) {
    alerta.classList.add("error");
  } else {
    alerta.classList.add("exito");
  }
  formulario.addEventListener("click", () => alerta.remove()); // Eliminar la alerta al hacer click en el formulario
  formulario.appendChild(alerta);

  // Eliminar la alerta después de 3 segundos
  setTimeout(() => {
    alerta.remove();
  }, 3000);
}


