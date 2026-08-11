// ---------------------------------------------------------
// CONEXIÓN CON LA API REST
// ---------------------------------------------------------

// URL base del servicio REST de carburantes.
const API_URL =
  "https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes";


// ---------------------------------------------------------
// OBTENER GASOLINERAS
// ---------------------------------------------------------

/**
 * Realiza una petición a la API REST para obtener
 * las estaciones de servicio.
 *
 * @returns {Object} Datos recibidos desde la API.
 */
export async function obtenerGasolineras() {

  try {

    // Realizamos una petición HTTP GET.
    const respuesta =
      await fetch(
        `${API_URL}/EstacionesTerrestres/`
      );


    // Comprobamos si la respuesta fue correcta.
    if (!respuesta.ok) {

      throw new Error(
        `Error HTTP: ${respuesta.status}`
      );
    }


    // Convertimos la respuesta de JSON
    // a un objeto JavaScript.
    const datos =
      await respuesta.json();


    // Devolvemos los datos obtenidos.
    return datos;

  } catch (error) {

    // Mostramos el error en la consola.
    console.error(
      "Error al consultar la API:",
      error
    );


    // Enviamos el error al componente que
    // realizó la petición.
    throw error;
  }
}