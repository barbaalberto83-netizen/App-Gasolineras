// =========================================================
// FUNCIONES PARA COMPROBAR EL HORARIO DE UNA GASOLINERA
// =========================================================


// ---------------------------------------------------------
// OBTENER EL DÍA ACTUAL
// ---------------------------------------------------------

function obtenerDiaActual() {

  const dias = [
    "D", // Domingo
    "L", // Lunes
    "M", // Martes
    "X", // Miércoles
    "J", // Jueves
    "V", // Viernes
    "S"  // Sábado
  ];

  return dias[new Date().getDay()];
}


// ---------------------------------------------------------
// CONVERTIR UNA HORA A MINUTOS
// ---------------------------------------------------------

function convertirMinutos(hora) {

  const partes = hora.split(":");

  return (
    Number(partes[0]) * 60 +
    Number(partes[1])
  );
}


// ---------------------------------------------------------
// COMPROBAR SI LA HORA ACTUAL ESTÁ EN EL INTERVALO
// ---------------------------------------------------------

function horaDentroDelHorario(
  horaActual,
  horaInicio,
  horaFin
) {

  const actual =
    convertirMinutos(horaActual);

  const inicio =
    convertirMinutos(horaInicio);

  const fin =
    convertirMinutos(horaFin);


  // Horario normal.
  if (inicio <= fin) {

    return (
      actual >= inicio &&
      actual <= fin
    );
  }


  // Horario que pasa de medianoche.
  return (
    actual >= inicio ||
    actual <= fin
  );
}


// ---------------------------------------------------------
// COMPROBAR SI EL DÍA CORRESPONDE
// ---------------------------------------------------------

function correspondeDia(
  diasTexto,
  diaActual
) {

  const dias = [
    "L",
    "M",
    "X",
    "J",
    "V",
    "S",
    "D"
  ];


  diasTexto =
    diasTexto
      .trim()
      .toUpperCase();


  // -------------------------------------------------------
  // CASO: TODOS LOS DÍAS
  // Ejemplo: L-D
  // -------------------------------------------------------

  if (
    diasTexto === "L-D"
  ) {

    return true;
  }


  // -------------------------------------------------------
  // CASO: RANGO DE DÍAS
  // Ejemplo: L-V
  // -------------------------------------------------------

  if (
    diasTexto.includes("-")
  ) {

    const rango =
      diasTexto.split("-");


    if (
      rango.length === 2
    ) {

      const inicio =
        dias.indexOf(
          rango[0].trim()
        );

      const fin =
        dias.indexOf(
          rango[1].trim()
        );

      const actual =
        dias.indexOf(
          diaActual
        );


      if (
        inicio === -1 ||
        fin === -1 ||
        actual === -1
      ) {

        return false;
      }


      // Rango normal.
      if (
        inicio <= fin
      ) {

        return (
          actual >= inicio &&
          actual <= fin
        );
      }


      // Rango que cruza el domingo.
      return (
        actual >= inicio ||
        actual <= fin
      );
    }
  }


  // -------------------------------------------------------
  // CASO: DÍA INDIVIDUAL
  // Ejemplo: S
  // -------------------------------------------------------

  return (
    diasTexto === diaActual
  );
}


// ---------------------------------------------------------
// COMPROBAR HORARIO
// ---------------------------------------------------------

export function comprobarHorario(
  horario
) {

  // Si no existe horario.
  if (
    !horario ||
    String(horario).trim() === ""
  ) {

    return {
      abierta: null,
      texto: "Horario no disponible"
    };
  }


  // Convertimos el valor a texto.
  const horarioTexto =
    String(horario)
      .trim();


  // -------------------------------------------------------
  // 24 HORAS
  // -------------------------------------------------------

  if (
    horarioTexto
      .toUpperCase()
      .includes("24H")
  ) {

    return {
      abierta: true,
      texto: "Abierta 24 horas"
    };
  }


  // -------------------------------------------------------
  // DATOS ACTUALES
  // -------------------------------------------------------

  const ahora =
    new Date();

  const diaActual =
    obtenerDiaActual();

  const horaActual =
    ahora
      .toTimeString()
      .substring(0, 5);


  // -------------------------------------------------------
  // SEPARAR HORARIOS
  // -------------------------------------------------------

  const bloques =
    horarioTexto.split(";");


  // -------------------------------------------------------
  // REVISAR CADA BLOQUE
  // -------------------------------------------------------

  for (
    const bloque of bloques
  ) {

    const bloqueLimpio =
      bloque.trim();


    if (
      !bloqueLimpio
    ) {
      continue;
    }


    // Buscamos la parte de los días
    // y la parte de las horas.
    const posicionDosPuntos =
      bloqueLimpio.indexOf(":");


    if (
      posicionDosPuntos === -1
    ) {

      continue;
    }


    const diasTexto =
      bloqueLimpio
        .substring(
          0,
          posicionDosPuntos
        )
        .trim();


    const horasTexto =
      bloqueLimpio
        .substring(
          posicionDosPuntos + 1
        )
        .trim();


    // -----------------------------------------------------
    // COMPROBAR DÍA
    // -----------------------------------------------------

    if (
      !correspondeDia(
        diasTexto,
        diaActual
      )
    ) {

      continue;
    }


    // -----------------------------------------------------
    // BUSCAR HORARIO
    // -----------------------------------------------------

    const coincidencia =
      horasTexto.match(
        /(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})/
      );


    if (
      !coincidencia
    ) {

      continue;
    }


    const horaInicio =
      coincidencia[1];

    const horaFin =
      coincidencia[2];


    // -----------------------------------------------------
    // COMPROBAR HORA
    // -----------------------------------------------------

    if (
      horaDentroDelHorario(
        horaActual,
        horaInicio,
        horaFin
      )
    ) {

      return {
        abierta: true,
        texto: "Abierta ahora"
      };
    }


    // El día corresponde pero estamos
    // fuera del horario.
    return {
      abierta: false,
      texto: "Cerrada ahora"
    };
  }


  // -------------------------------------------------------
  // NO ENCONTRAMOS UN HORARIO PARA HOY
  // -------------------------------------------------------

  return {
    abierta: false,
    texto: "Cerrada ahora"
  };
}