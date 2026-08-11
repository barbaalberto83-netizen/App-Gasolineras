// =========================================================
// TARJETA DE CADA GASOLINERA
// =========================================================

// Importamos la función que comprueba
// si la gasolinera está abierta o cerrada.
import { comprobarHorario } from "../utils/horario";


// =========================================================
// COMPONENTE GASOLINERA CARD
// =========================================================

function GasolineraCard({ gasolinera }) {

  // -------------------------------------------------------
  // COMPROBAR HORARIO
  // -------------------------------------------------------

  /*
    Enviamos el horario que proporciona la API
    a nuestra función comprobarHorario().
  */

  const estadoHorario =
    comprobarHorario(
      gasolinera.Horario
    );


  // -------------------------------------------------------
  // MOSTRAR TARJETA
  // -------------------------------------------------------

  return (

    <div className="gasolinera-card">


      {/* ===================================================
          NOMBRE DE LA GASOLINERA
          =================================================== */}

      <h3>
        ⛽{" "}
        {gasolinera.Rótulo ||
          "Gasolinera sin nombre"}
      </h3>


      {/* ===================================================
          DIRECCIÓN
          =================================================== */}

      <p>

        <strong>
          📍 Dirección:
        </strong>{" "}

        {gasolinera.Dirección ||
          "No disponible"}

      </p>


      {/* ===================================================
          LOCALIDAD
          =================================================== */}

      <p>

        <strong>
          🏙️ Localidad:
        </strong>{" "}

        {gasolinera.Localidad ||
          "No disponible"}

      </p>


      {/* ===================================================
          PROVINCIA
          =================================================== */}

      <p>

        <strong>
          🗺️ Provincia:
        </strong>{" "}

        {gasolinera.Provincia ||
          "No disponible"}

      </p>


      {/* ===================================================
          DISTANCIA
          =================================================== */}

      {gasolinera.distancia !==
        undefined && (

        <p>

          <strong>
            📏 Distancia:
          </strong>{" "}

          {Number(
            gasolinera.distancia
          ).toFixed(2)}{" "}

          km

        </p>

      )}


      {/* ===================================================
          HORARIO
          =================================================== */}

      <p>

        <strong>
          🕐 Horario:
        </strong>{" "}

        {gasolinera.Horario ||
          "No disponible"}

      </p>


      {/* ===================================================
          ESTADO ACTUAL
          =================================================== */}

      <p
        className={
          estadoHorario.abierta === true
            ? "horario-abierto"
            : estadoHorario.abierta === false
            ? "horario-cerrado"
            : "horario-desconocido"
        }
      >

        <strong>

          {estadoHorario.abierta === true
            ? "🟢"
            : estadoHorario.abierta === false
            ? "🔴"
            : "⚪"}

        </strong>{" "}

        {estadoHorario.texto}

      </p>


      {/* ===================================================
          PRECIO GASOLINA 95
          =================================================== */}

      <p>

        <strong>
          ⛽ Gasolina 95:
        </strong>{" "}

        {gasolinera[
          "Precio Gasolina 95 E5"
        ] ||

          "No disponible"}

        {gasolinera[
          "Precio Gasolina 95 E5"
        ] &&

          " €/L"}

      </p>


      {/* ===================================================
          PRECIO DIÉSEL
          =================================================== */}

      <p>

        <strong>
          🛢️ Diésel:
        </strong>{" "}

        {gasolinera[
          "Precio Gasoleo A"
        ] ||

          "No disponible"}

        {gasolinera[
          "Precio Gasoleo A"
        ] &&

          " €/L"}

      </p>
      {/* ===================================================
        BOTÓN CÓMO LLEGAR
        =================================================== */}

        {gasolinera.Latitud &&
        gasolinera["Longitud (WGS84)"] && (

        <button
            className="boton-ruta"
            onClick={() => {

            // Obtenemos las coordenadas de la gasolinera.
            const latitud =
                gasolinera.Latitud.replace(",", ".");

            const longitud =
                gasolinera["Longitud (WGS84)"]
                .replace(",", ".");


            // Creamos la dirección de Google Maps.
            const url =
                `https://www.google.com/maps/dir/?api=1&destination=${latitud},${longitud}`;


            // Abrimos Google Maps en una nueva pestaña.
            window.open(
                url,
                "_blank"
            );

            }}
        >
            🗺️ Cómo llegar
        </button>

        )}
    </div>
    
  );
}


// =========================================================
// EXPORTAR COMPONENTE
// =========================================================

/*
  Esta línea es MUY importante.

  Resultados.jsx importa GasolineraCard
  como exportación por defecto.
*/

export default GasolineraCard;