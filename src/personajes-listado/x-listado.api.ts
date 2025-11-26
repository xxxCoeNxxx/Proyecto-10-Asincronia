import { Personaje } from "./x-listado.model";

const url: string = "http://localhost:3000/";

export const obtenerPersonajes = async (): Promise<Personaje[]> => {
  try {
    const response = await fetch(url + "personajes");

    if (!response.ok) {
      throw new Error("Error al obtener los personajes");
    }

    const data: Personaje[] = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};