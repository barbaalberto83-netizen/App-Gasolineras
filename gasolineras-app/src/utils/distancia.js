// ---------------------------------------------------------
// FUNCIÓN PARA CALCULAR DISTANCIAS GEOGRÁFICAS
// ---------------------------------------------------------

/**
 * Calcula la distancia aproximada entre dos puntos
 * utilizando sus coordenadas geográficas.
 *
 * @param {number} lat1 Latitud del primer punto.
 * @param {number} lon1 Longitud del primer punto.
 * @param {number} lat2 Latitud del segundo punto.
 * @param {number} lon2 Longitud del segundo punto.
 *
 * @returns {number} Distancia en kilómetros.
 */
export function calcularDistancia(
  lat1,
  lon1,
  lat2,
  lon2
) {

  // Radio aproximado de la Tierra en kilómetros.
  const radioTierra = 6371;


  // Convertimos la diferencia de latitudes
  // de grados a radianes.
  const diferenciaLatitud =
    gradosARadianes(
      lat2 - lat1
    );


  // Convertimos la diferencia de longitudes
  // de grados a radianes.
  const diferenciaLongitud =
    gradosARadianes(
      lon2 - lon1
    );


  // Convertimos las latitudes a radianes.
  const latitud1 =
    gradosARadianes(lat1);

  const latitud2 =
    gradosARadianes(lat2);


  // Primera parte de la fórmula de Haversine.
  const a =
    Math.sin(
      diferenciaLatitud / 2
    ) ** 2 +

    Math.cos(latitud1) *
      Math.cos(latitud2) *
      Math.sin(
        diferenciaLongitud / 2
      ) ** 2;


  // Calculamos el ángulo central.
  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );


  // Multiplicamos el ángulo por el radio
  // de la Tierra para obtener kilómetros.
  return radioTierra * c;
}


// ---------------------------------------------------------
// CONVERSIÓN DE GRADOS A RADIANES
// ---------------------------------------------------------

function gradosARadianes(grados) {

  // Fórmula para convertir grados a radianes.
  return grados * (Math.PI / 180);
}