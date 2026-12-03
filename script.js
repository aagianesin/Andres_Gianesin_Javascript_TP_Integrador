const API_URL = "https://dragonball-api.com/api/characters";

const inputBusqueda = document.getElementById("nombrePersonaje");
const buscarBtn = document.getElementById("buscarBtn");
const todosBtn = document.getElementById("todosBtn");
const estadoApi = document.getElementById("estadoApi");
const resultado = document.getElementById("resultado");

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const enlacesNav = document.querySelectorAll(".nav a");

const formulario = document.getElementById("formularioContacto");
const nombreUsuario = document.getElementById("nombreUsuario");
const correoUsuario = document.getElementById("correoUsuario");
const personajeFavorito = document.getElementById("personajeFavorito");
const mensajeUsuario = document.getElementById("mensajeUsuario");
const mensajeFormulario = document.getElementById("mensajeFormulario");

const anioActual = document.getElementById("anioActual");
const volverArribaBtn = document.getElementById("volverArribaBtn");

anioActual.textContent = new Date().getFullYear();

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("activo");
});

enlacesNav.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    navMenu.classList.remove("activo");
  });
});

volverArribaBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function crearTarjetaPersonaje(personaje) {
  const card = document.createElement("article");
  card.classList.add("db-card");

  card.innerHTML = `
    <img src="${personaje.image}" alt="${personaje.name}">
    <h3>${personaje.name}</h3>
    <div class="db-stats">
      <p><strong>Raza:</strong> ${personaje.race || "Desconocida"}</p>
      <p><strong>Ki:</strong> ${personaje.ki || "Desconocido"}</p>
      <p><strong>Afiliación:</strong> ${personaje.affiliation || "Sin afiliación"}</p>
    </div>
  `;

  return card;
}

function mostrarPersonajes(lista) {
  resultado.innerHTML = "";

  if (!lista || lista.length === 0) {
    estadoApi.textContent = "No se encontraron personajes con ese nombre.";
    return;
  }

  estadoApi.textContent = "";
  lista.forEach((personaje) => {
    const tarjeta = crearTarjetaPersonaje(personaje);
    resultado.appendChild(tarjeta);
  });
}

async function obtenerPersonajes(nombre = "") {
  try {
    estadoApi.textContent = "Cargando personajes...";
    resultado.innerHTML = "";

    const url = nombre
      ? `${API_URL}?name=${encodeURIComponent(nombre)}`
      : `${API_URL}?limit=12`;

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const data = await respuesta.json();
    const lista = Array.isArray(data) ? data : data.items;

    mostrarPersonajes(lista);
  } catch (error) {
    estadoApi.textContent = "Ocurrió un error al obtener los datos de la API.";
    console.error("Error al realizar la solicitud:", error);
  }
}

buscarBtn.addEventListener("click", () => {
  const nombre = inputBusqueda.value.trim();
  if (nombre) {
    obtenerPersonajes(nombre);
  } else {
    estadoApi.textContent = "Escribí el nombre de un personaje para buscar.";
  }
});

todosBtn.addEventListener("click", () => {
  inputBusqueda.value = "";
  obtenerPersonajes();
});

inputBusqueda.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    buscarBtn.click();
  }
});

function esCorreoValido(correo) {
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return patron.test(correo);
}

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = nombreUsuario.value.trim();
  const correo = correoUsuario.value.trim();
  const personaje = personajeFavorito.value.trim();
  const mensaje = mensajeUsuario.value.trim();

  if (!nombre || !correo || !personaje || !mensaje) {
    mensajeFormulario.textContent = "Por favor, completá todos los campos obligatorios.";
    mensajeFormulario.className = "mensaje-formulario mensaje-error";
    return;
  }

  if (!esCorreoValido(correo)) {
    mensajeFormulario.textContent = "Ingresá un correo electrónico válido.";
    mensajeFormulario.className = "mensaje-formulario mensaje-error";
    return;
  }

  mensajeFormulario.textContent = "¡Gracias por tu mensaje! Se envió correctamente.";
  mensajeFormulario.className = "mensaje-formulario mensaje-exito";
  formulario.reset();
});

obtenerPersonajes();
