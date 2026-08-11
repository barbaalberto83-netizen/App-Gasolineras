// Importamos el componente que muestra
// cada gasolinera individual.
import GasolineraCard from "./GasolineraCard";


function Resultados({
  gasolineras,
  combustible
}) {

  // ---------------------------------------------------------
  // COMPROBAR SI HAY RESULTADOS
  // ---------------------------------------------------------

  if (
    !gasolineras ||
    gasolineras.length === 0
  ) {

    return (
      <section className="resultados">

        <h2>
          Gasolineras encontradas
        </h2>

        <p>
          No hay gasolineras para mostrar.
        </p>

      </section>
    );
  }


  // ---------------------------------------------------------
  // IDENTIFICAR EL COMBUSTIBLE SELECCIONADO
  // ---------------------------------------------------------

  /*
    Convertimos el valor recibido a texto y minúsculas.

    De esta manera podemos aceptar diferentes valores
    como:

    gasolina95
    gasolina
    gasolina 95

    diesel
    diésel
  */

  const combustibleSeleccionado =
    String(combustible || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");


  // ---------------------------------------------------------
  // DETERMINAR QUÉ PRECIO VAMOS A COMPARAR
  // ---------------------------------------------------------

  let campoPrecio = null;

  let nombreCombustible = "";


  // Si seleccionamos gasolina 95.
  if (
    combustibleSeleccionado.includes("gasolina")
  ) {

    campoPrecio =
      "Precio Gasolina 95 E5";

    nombreCombustible =
      "Gasolina 95";
  }


  // Si seleccionamos diésel.
  else if (
    combustibleSeleccionado.includes("diesel") ||
    combustibleSeleccionado.includes("gasoleo")
  ) {

    campoPrecio =
      "Precio Gasoleo A";

    nombreCombustible =
      "Diésel";
  }


  // ---------------------------------------------------------
  // ENCONTRAR LA GASOLINERA MÁS CERCANA
  // ---------------------------------------------------------

  /*
    Primero buscamos la distancia más pequeña
    entre todas las gasolineras.
  */

  const distanciaMinima =
    Math.min(
      ...gasolineras.map(
        (gasolinera) =>
          Number(gasolinera.distancia)
      )
    );


  /*
    Después buscamos la gasolinera que tiene
    esa distancia.
  */

  const gasolineraMasCercana =
    gasolineras.find(
      (gasolinera) =>
        Number(gasolinera.distancia) ===
        distanciaMinima
    );


  // ---------------------------------------------------------
  // ENCONTRAR LA GASOLINERA MÁS BARATA
  // ---------------------------------------------------------

  let gasolineraMasBarata = null;

  let precioMasBarato = null;


  /*
    Solamente buscamos la más barata cuando
    tenemos un combustible específico seleccionado.

    Si está seleccionado "Todos", no hacemos
    comparación porque no tendría sentido
    comparar gasolina contra diésel.
  */

  if (campoPrecio !== null) {

    // Filtramos las estaciones que tienen
    // un precio disponible.
    const gasolinerasConPrecio =
      gasolineras.filter(
        (gasolinera) => {

          // Obtenemos el precio.
          const precioTexto =
            gasolinera[campoPrecio];

          // Si no existe el precio,
          // descartamos la estación.
          if (
            !precioTexto ||
            String(precioTexto).trim() === ""
          ) {

            return false;
          }

          // Convertimos el precio a número.
          const precio =
            parseFloat(
              String(precioTexto)
                .replace(",", ".")
            );

          // Comprobamos que realmente sea
          // un número válido.
          return !isNaN(precio);
        }
      );


    // Si tenemos estaciones con precio,
    // buscamos la más barata.
    if (
      gasolinerasConPrecio.length > 0
    ) {

      gasolineraMasBarata =
        gasolinerasConPrecio.reduce(
          (
            anterior,
            actual
          ) => {

            // Precio de la estación anterior.
            const precioAnterior =
              parseFloat(
                String(
                  anterior[campoPrecio]
                ).replace(",", ".")
              );


            // Precio de la estación actual.
            const precioActual =
              parseFloat(
                String(
                  actual[campoPrecio]
                ).replace(",", ".")
              );


            // Conservamos la estación
            // con el precio menor.
            if (
              precioActual <
              precioAnterior
            ) {

              return actual;
            }

            return anterior;
          }
        );


      // Guardamos el precio más barato
      // como número.
      precioMasBarato =
        parseFloat(
          String(
            gasolineraMasBarata[campoPrecio]
          ).replace(",", ".")
        );
    }
  }


  // ---------------------------------------------------------
  // MOSTRAR RESULTADOS
  // ---------------------------------------------------------

  return (

    <section className="resultados">

      <h2>
        Gasolineras encontradas
      </h2>


      {/* =====================================================
          GASOLINERA MÁS CERCANA
          ===================================================== */}

      <div className="gasolinera-cercana">

        <h3>
          ⭐ Gasolinera más cercana
        </h3>


        <h4>
          ⛽{" "}
          {gasolineraMasCercana.Rótulo ||
            "Gasolinera sin nombre"}
        </h4>


        <p>
          <strong>
            📏 Distancia:
          </strong>{" "}

          {distanciaMinima.toFixed(2)}
          {" "}km
        </p>


        <p>
          <strong>
            📍 Dirección:
          </strong>{" "}

          {gasolineraMasCercana.Dirección ||
            "No disponible"}
        </p>


        <p>
          <strong>
            🏙️ Localidad:
          </strong>{" "}

          {gasolineraMasCercana.Localidad ||
            "No disponible"}
        </p>


        <p>
          <strong>
            🗺️ Provincia:
          </strong>{" "}

          {gasolineraMasCercana.Provincia ||
            "No disponible"}
        </p>

      </div>


      {/* =====================================================
          GASOLINERA MÁS BARATA
          ===================================================== */}

      {gasolineraMasBarata && (

        <div className="gasolinera-barata">

          <h3>
            💰 Gasolinera más barata
          </h3>


          <h4>
            ⛽{" "}
            {gasolineraMasBarata.Rótulo ||
              "Gasolinera sin nombre"}
          </h4>


          <p>
            <strong>
              💵 Precio:
            </strong>{" "}

            {precioMasBarato.toFixed(3)}
            {" "}€/L
          </p>


          <p>
            <strong>
              📏 Distancia:
            </strong>{" "}

            {Number(
              gasolineraMasBarata.distancia
            ).toFixed(2)}
            {" "}km
          </p>


          <p>
            <strong>
              📍 Dirección:
            </strong>{" "}

            {gasolineraMasBarata.Dirección ||
              "No disponible"}
          </p>


          <p>
            <strong>
              🏙️ Localidad:
            </strong>{" "}

            {gasolineraMasBarata.Localidad ||
              "No disponible"}
          </p>


          <p>
            <strong>
              ⛽ Combustible:
            </strong>{" "}

            {nombreCombustible}

          </p>

        </div>

      )}


      {/* =====================================================
          LISTA COMPLETA DE GASOLINERAS
          ===================================================== */}

      <div className="lista-gasolineras">

        {gasolineras.map(
          (
            gasolinera,
            indice
          ) => (

            <GasolineraCard

              // Identificador de la estación.
              key={
                gasolinera.IDEESS ||
                indice
              }

              // Información de la gasolinera.
              gasolinera={
                gasolinera
              }

            />

          )
        )}

      </div>

    </section>
  );
}


// Exportamos el componente.
export default Resultados;