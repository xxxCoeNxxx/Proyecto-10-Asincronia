import { Personaje } from "./x-listado.model";
import { obtenerPersonajes } from "./x-listado.api";

const crearElemParrafo = (texto: string): HTMLParagraphElement => {
  const p = document.createElement("p");
  p.innerHTML = texto;
 
  return p;
};

const crearImagen = (src: string): HTMLImageElement => {
  const img = document.createElement("img");
  img.src = src;

  return img;
};

export const crearContenedorPersonaje = (p: Personaje): HTMLDivElement => {
  const contenedor = document.createElement("div");
  contenedor.classList.add("personaje-contenedor");
  
  const imagenUrl = `http://localhost:3000/${p.imagen}`;
  const img = crearImagen(imagenUrl);
  const nombre = crearElemParrafo(`<strong>Nombre: </strong>${p.nombre}`);
  const especialidad = crearElemParrafo(`<strong>Especialidad: </strong>${p.especialidad}`);
  //Para formatear el texto del array: (si fuese un string se usa .replace())
  const habilidadesFormateado = Array.isArray(p.habilidades) ? p.habilidades.join(", ") : p.habilidades;
  const habilidades = crearElemParrafo(`<strong>Habilidades: </strong>${habilidadesFormateado}`);

  contenedor.appendChild(img);
  contenedor.appendChild(nombre);
  contenedor.appendChild(especialidad);
  contenedor.appendChild(habilidades);

  return contenedor;
};

let personajesTotal: Personaje[] = [];

const pintarPersonajes = (lista: Personaje[]) => {
  const contenedor = document.querySelector("#listado-personajes");
  
  if (!(contenedor instanceof HTMLDivElement)) {
    throw new Error("No se encontró el Div del listado de personajes")
  } else {
    contenedor.innerHTML = "";
  }
  
  lista.forEach((p) => {
    contenedor.appendChild(crearContenedorPersonaje(p));
  });
};

const filtrarPorNombre = (texto: string): Personaje[] => {
  const t = texto.toLowerCase();
  return personajesTotal.filter((p) =>
    p.nombre.toLowerCase().includes(t)
);
};

export const inicializarListado = async () => {
  personajesTotal = await obtenerPersonajes();
  pintarPersonajes(personajesTotal);
  
  const input = document.querySelector("#input-busqueda");
  const botonBuscar = document.querySelector("#boton-buscar");
  
  if (!(input instanceof HTMLInputElement)) {
    throw new Error("No se encontró el input")
  }
  
  if (!(botonBuscar instanceof HTMLButtonElement)) {
    throw new Error("No se encontró el botón")
  }
  
  const ejecutarBusqueda = () => {
    const filtrados = filtrarPorNombre(input.value);
    pintarPersonajes(filtrados);
  };
  
  botonBuscar.addEventListener("click", ejecutarBusqueda);
  
  input.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      ejecutarBusqueda();
    }
  });
};
