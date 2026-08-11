// Importamos useState para poder manejar datos que cambian
// durante la ejecución de la aplicación.
import { useState } from "react";
// Función que realiza la petición a la API REST.
import { obtenerGasolineras } from "./Services/api";
// Componente encargado de mostrar las tarjetas de resultados.
import Resultados from "./components/Resultados";
// Función que calcula la distancia entre dos coordenadas.
import { calcularDistancia } from "./utils/distancia";
// Hoja de estilos principal de nuestra aplicación.
import "./App.css";

function App() {
  // ---------------------------------------------------------
  // ESTADOS DE LA APLICACIÓN
  // ---------------------------------------------------------
  // Almacena las gasolineras que se mostrarán en pantalla.
  const [gasolineras, setGasolineras] = useState([]);
  // Indica si estamos esperando la respuesta de la API.
  const [cargando, setCargando] = useState(false);
  // Guarda cualquier mensaje de error que ocurra.
  const [error, setError] = useState("");
  // Guarda la ubicación que utilizará la aplicación.
  // Puede proceder del GPS o de coordenadas introducidas manualmente.
  const [ubicacion, setUbicacion] = useState(null);
  // Radio máximo de búsqueda en kilómetros.
  // El valor inicial es de 10 km.
  const [radio, setRadio] = useState(10);
  // Tipo de combustible seleccionado por el usuario.
  // "todos" significa que no se aplicará ningún filtro.
  const [combustible, setCombustible] = useState("todos");
  // Empresa seleccionada para filtrar
  // las gasolineras por marca.
  const [empresa, setEmpresa] = useState("todas");
  // Coordenadas introducidas manualmente por el usuario.
  const [latitudManual, setLatitudManual] = useState("");
  const [longitudManual, setLongitudManual] = useState("");

  // ---------------------------------------------------------
  // OBTENER UBICACIÓN MEDIANTE GPS
  // ---------------------------------------------------------

  function obtenerUbicacion() {

    // Comprobamos si el navegador soporta geolocalización.
    if (!navigator.geolocation) {

      setError(
        "Tu navegador no soporta geolocalización."
      );

      return;
    }

    // Eliminamos mensajes de error anteriores.
    setError("");

    // Solicitamos la ubicación al navegador.
    navigator.geolocation.getCurrentPosition(

      // Esta función se ejecuta cuando obtenemos correctamente
      // la posición del usuario.
      (posicion) => {

        // Obtenemos la latitud.
        const latitud =
          posicion.coords.latitude;

        // Obtenemos la longitud.
        const longitud =
          posicion.coords.longitude;

        // Guardamos las coordenadas.
        setUbicacion({
          latitud,
          longitud,
        });

        // Mostramos las coordenadas en la consola.
        console.log(
          "Ubicación GPS:",
          latitud,
          longitud
        );
      },

      // Esta función se ejecuta si ocurre un error.
      (error) => {

        console.error(
          "Error de geolocalización:",
          error
        );

        setError(
          "No se pudo obtener tu ubicación. " +
          "Debes permitir el acceso a la ubicación."
        );
      }
    );
  }


  // ---------------------------------------------------------
  // UTILIZAR COORDENADAS INTRODUCIDAS MANUALMENTE
  // ---------------------------------------------------------

  function utilizarUbicacionManual() {

    // Convertimos la latitud escrita por el usuario
    // de texto a número.
    const latitud = parseFloat(
      latitudManual.replace(",", ".")
    );

    // Convertimos la longitud escrita por el usuario
    // de texto a número.
    const longitud = parseFloat(
      longitudManual.replace(",", ".")
    );


    // Comprobamos que ambas coordenadas sean números.
    if (
      isNaN(latitud) ||
      isNaN(longitud)
    ) {

      setError(
        "Introduce una latitud y longitud válidas."
      );

      return;
    }


    // La latitud solamente puede estar entre -90 y 90.
    if (
      latitud < -90 ||
      latitud > 90
    ) {

      setError(
        "La latitud debe estar entre -90 y 90."
      );

      return;
    }


    // La longitud solamente puede estar entre -180 y 180.
    if (
      longitud < -180 ||
      longitud > 180
    ) {

      setError(
        "La longitud debe estar entre -180 y 180."
      );

      return;
    }


    // Guardamos las coordenadas introducidas.
    setUbicacion({
      latitud,
      longitud,
    });

    // Eliminamos errores anteriores.
    setError("");

    console.log(
      "Ubicación manual:",
      latitud,
      longitud
    );
  }


  // ---------------------------------------------------------
  // BUSCAR GASOLINERAS
  // ---------------------------------------------------------

  async function buscarGasolineras() {

    // Antes de realizar la búsqueda comprobamos
    // que exista una ubicación.
    if (!ubicacion) {

      setError(
        "Primero debes obtener tu ubicación " +
        "o introducir coordenadas."
      );

      return;
    }


    // Activamos el indicador de carga.
    setCargando(true);

    // Eliminamos errores anteriores.
    setError("");


    try {

      // -----------------------------------------------------
      // 1. CONSULTAR LA API
      // -----------------------------------------------------

      // Solicitamos los datos de las estaciones de servicio.
      const datos =
        await obtenerGasolineras();

      console.log(
        "Datos recibidos:",
        datos
      );


      // La API contiene las estaciones dentro
      // de ListaEESSPrecio.
      const estaciones =
        datos.ListaEESSPrecio || [];


      // -----------------------------------------------------
      // 2. CALCULAR DISTANCIA
      // -----------------------------------------------------

      // Recorremos todas las estaciones recibidas
      // y calculamos la distancia desde nuestra ubicación.
      const estacionesConDistancia =
        estaciones

          .map((gasolinera) => {

            // Obtenemos la latitud de la gasolinera.
            const latitudGasolinera =
              parseFloat(
                gasolinera.Latitud?.replace(
                  ",",
                  "."
                )
              );


            // Obtenemos la longitud de la gasolinera.
            const longitudGasolinera =
              parseFloat(
                gasolinera[
                  "Longitud (WGS84)"
                ]?.replace(
                  ",",
                  "."
                )
              );


            // Si las coordenadas no son válidas,
            // descartamos esa gasolinera.
            if (
              isNaN(latitudGasolinera) ||
              isNaN(longitudGasolinera)
            ) {

              return null;
            }


            // Calculamos la distancia entre:
            //
            // ubicación del usuario
            //          +
            // ubicación de la gasolinera
            //
            // El resultado se obtiene en kilómetros.
            const distancia =
              calcularDistancia(

                ubicacion.latitud,
                ubicacion.longitud,

                latitudGasolinera,
                longitudGasolinera
              );


            // Devolvemos toda la información original
            // y agregamos la distancia calculada.
            return {

              ...gasolinera,

              distancia,
            };
          })


          // Eliminamos las estaciones que no tenían
          // coordenadas válidas.
          .filter(
            (gasolinera) =>
              gasolinera !== null
          );


      // -----------------------------------------------------
      // 3. FILTRAR POR RADIO
      // -----------------------------------------------------

      // Conservamos solamente las estaciones que estén
      // dentro del radio seleccionado.
      const estacionesEnRadio =
        estacionesConDistancia.filter(
          (gasolinera) =>
            gasolinera.distancia <= radio
        );


      // -----------------------------------------------------
      // 4. FILTRAR POR EMPRESA Y COMBUSTIBLE
      // -----------------------------------------------------

      const estacionesFiltradas =
        estacionesEnRadio.filter(
          (gasolinera) => {

            // =====================================================
            // FILTRO POR EMPRESA
            // =====================================================

            /*
            * Si el usuario seleccionó "Todas",
            * no aplicamos ningún filtro de empresa.
            */
            if (empresa !== "todas") {

              // Obtenemos el nombre de la empresa
              // desde el campo Rótulo de la API.
              const rotulo =
                String(
                  gasolinera.Rótulo || ""
                )
                  .trim()
                  .toUpperCase();

              // Obtenemos la empresa seleccionada.
              const empresaSeleccionada =
                String(empresa)
                  .trim()
                  .toUpperCase();

              // Si la empresa seleccionada
              // NO aparece en el rótulo,
              // descartamos esta gasolinera.
              if (
                !rotulo.includes(
                  empresaSeleccionada
                )
              ) {
                return false;
              }
            }


            // =====================================================
            // FILTRO POR COMBUSTIBLE
            // =====================================================

            // Si seleccionamos "Todos",
            // dejamos pasar la estación.
            if (
              combustible === "todos"
            ) {
              return true;
            }


            // =====================================================
            // FILTRO GASOLINA 95
            // =====================================================

            if (
              combustible === "gasolina95"
            ) {

              const precioGasolina =
                gasolinera[
                  "Precio Gasolina 95 E5"
                ];

              return (
                precioGasolina &&
                precioGasolina.trim() !== ""
              );
            }


            // =====================================================
            // FILTRO DIÉSEL
            // =====================================================

            if (
              combustible === "diesel"
            ) {

              const precioDiesel =
                gasolinera[
                  "Precio Gasoleo A"
                ];

              return (
                precioDiesel &&
                precioDiesel.trim() !== ""
              );
            }


            // Si no coincide ningún combustible,
            // descartamos la estación.
            return false;
          }
        );


      // -----------------------------------------------------
      // 5. ORDENAR POR DISTANCIA
      // -----------------------------------------------------

      // Ordenamos las estaciones desde la más cercana
      // hasta la más lejana.
      estacionesFiltradas.sort(
        (a, b) =>
          a.distancia - b.distancia
      );


      // Mostramos en consola la cantidad de resultados.
      console.log(
        "Gasolineras encontradas:",
        estacionesFiltradas.length
      );


      // Guardamos los resultados para mostrarlos
      // mediante el componente Resultados.
      setGasolineras(
        estacionesFiltradas
      );

    } catch (error) {

      // Mostramos el error en consola.
      console.error(
        "Error:",
        error
      );

      // Mostramos un mensaje al usuario.
      setError(
        "No se pudieron obtener las gasolineras."
      );

    } finally {

      // Terminamos el estado de carga.
      setCargando(false);
    }
  }


  // ---------------------------------------------------------
  // INTERFAZ
  // ---------------------------------------------------------

  return (

    <div className="app">

      {/* Encabezado principal */}
      <header>

        <h1>
          ⛽ Gasolineras cerca de mí
        </h1>

        <p>
          Consulta precios de combustible
          mediante una API REST.
        </p>

      </header>


      <main>

        {/* Sección de búsqueda */}
        <section className="buscador">

          <h2>
            Buscar gasolineras
          </h2>


          {/* Botón para utilizar GPS */}
          <button
            onClick={obtenerUbicacion}
          >
            📍 Obtener mi ubicación
          </button>


          {/* Selección del radio */}
          <div className="filtro-radio">

            <label htmlFor="radio">

              📏 Radio de búsqueda:

            </label>


            <select
              id="radio"
              value={radio}
              onChange={(e) =>
                setRadio(
                  Number(
                    e.target.value
                  )
                )
              }
            >

              <option value="5">
                5 km
              </option>

              <option value="10">
                10 km
              </option>

              <option value="20">
                20 km
              </option>

              <option value="50">
                50 km
              </option>

            </select>

          </div>


          {/* Selección del tipo de combustible */}
          <div className="filtro-combustible">

            <label htmlFor="combustible">

              ⛽ Combustible:

            </label>


            <select
              id="combustible"
              value={combustible}
              onChange={(e) =>
                setCombustible(
                  e.target.value
                )
              }
            >

              <option value="todos">
                Todos
              </option>

              <option value="gasolina95">
                Gasolina 95
              </option>

              <option value="diesel">
                Diésel
              </option>

            </select>

          </div>
        {/* Selector para filtrar por empresa */}
        <div className="filtro">

          <label htmlFor="empresa">
            🏢 Empresa:
          </label>

          <select
            id="empresa"
            value={empresa}
            onChange={(e) =>
              setEmpresa(e.target.value)
            }
          >

            <option value="todas">
              Todas
            </option>

            <option value="REPSOL">
              REPSOL
            </option>

            <option value="BALLENOIL">
              BALLENOIL
            </option>

            <option value="BP">
              BP
            </option>

            <option value="CEPSA">
              CEPSA
            </option>

          </select>

        </div>

          {/* Sección de coordenadas manuales */}
          <div className="ubicacion-manual">

            <h3>
              📌 Introducir ubicación manual
            </h3>


            <div className="campos-coordenadas">

              {/* Campo de latitud */}
              <div>

                <label htmlFor="latitud">

                  Latitud

                </label>

                <input
                  id="latitud"
                  type="text"
                  placeholder="Ej. 40.4168"
                  value={latitudManual}
                  onChange={(e) =>
                    setLatitudManual(
                      e.target.value
                    )
                  }
                />

              </div>


              {/* Campo de longitud */}
              <div>

                <label htmlFor="longitud">

                  Longitud

                </label>

                <input
                  id="longitud"
                  type="text"
                  placeholder="Ej. -3.7038"
                  value={longitudManual}
                  onChange={(e) =>
                    setLongitudManual(
                      e.target.value
                    )
                  }
                />

              </div>

            </div>


            {/* Botón para utilizar las coordenadas */}
            <button
              onClick={
                utilizarUbicacionManual
              }
            >
              📌 Usar estas coordenadas
            </button>

          </div>


          {/* Botón principal de búsqueda */}
          <button
            onClick={buscarGasolineras}
          >
            🔍 Buscar gasolineras
          </button>


          {/* Mostramos la ubicación seleccionada */}
          {ubicacion && (

            <div className="ubicacion">

              <p>

                <strong>
                  📍 Ubicación seleccionada
                </strong>

              </p>

              <p>
                Latitud:{" "}
                {ubicacion.latitud}
              </p>

              <p>
                Longitud:{" "}
                {ubicacion.longitud}
              </p>

            </div>
          )}

        </section>
        {/* Mensaje mientras se consulta la API */}
        {cargando && (
          <p className="mensaje">
            ⏳ Consultando información...
          </p>
        )}
        
        {/* Mensaje de error */}
        {error && (
          <p className="error">
            ❌ {error}
          </p>
        )}

        {/* Componente que muestra los resultados */}
        {!cargando &&
          !error && (
            <Resultados
              gasolineras={gasolineras}
              combustible={combustible}
            />
          )}
      </main>
    </div>
  );
}
// Exportamos el componente principal.
export default App;