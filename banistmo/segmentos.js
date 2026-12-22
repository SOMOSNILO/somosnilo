/*
 * Versiones de /banistmo por segmento.
 * El segmento se elige por utm_content, con coincidencia exacta.
 * Sin código, con un código que no está en esta lista, o con un segmento
 * al que le falta un dato obligatorio, se muestra la versión "general".
 *
 * Para cambiar una condición (tasa, monto, texto legal), edita solo este archivo.
 * En "titulo", el texto entre **asteriscos** va en negrita (como en las creatividades).
 * Publica únicamente condiciones que Banistmo acepte hacer públicas:
 * cualquiera puede ver todas las versiones cambiando el enlace.
 */
window.BANISTMO_WHATSAPP = "50762297208";

window.BANISTMO_SEGMENTOS = {
  "general": {
    titulo: ["Tú mueves **Panamá.**", "Nosotros movemos **tus planes.**"],
    bajada: "Cuéntanos dónde trabajas y un asesor de Nilo te orienta por WhatsApp.",
    foto: null,
    datos: [],
    beneficios: ["Atención por WhatsApp, todos los días", "Un asesor de Nilo te acompaña en todo el proceso", "Sin costo por la asesoría"],
    pregunta: {
      tipo: "select",
      label: "¿Dónde trabajas o de dónde recibes tu ingreso?",
      etiquetaWA: "Trabajo o recibo mi ingreso en",
      // "segmento": al elegir esa opción se carga la versión de ese segmento.
      // Las opciones sin "segmento" no cambian la página.
      opciones: [
        { texto: "Gobierno, recién nombrado", segmento: "gobierno-inicio" },
        { texto: "Gobierno, con más tiempo en el cargo" },
        { texto: "Caja de Seguro Social (CSS)", segmento: "administrativos-css" },
        { texto: "Jubilado o pensionado", segmento: "jubilados" },
        { texto: "Canal de Panamá (ACP)" },
        { texto: "Educador del MEDUCA" },
        { texto: "Empresa privada" },
        { texto: "Otro" }
      ]
    },
    whatsapp: "Hola, quiero información del Préstamo Personal de Banistmo.",
    legal: "Sujeto a aprobación de crédito. Aplican condiciones."
  },

  "jubilados": {
    titulo: ["Ya **cumpliste.**", "Organiza **tus finanzas.**"],
    bajada: "Préstamo personal de Banistmo para jubilados y pensionados.",
    foto: "img/jubilados.webp",
    fotoAlt: "Pareja de jubilados revisando sus finanzas en casa",
    datos: [{ valor: "7.25%*", texto: "tasa anual" }],
    beneficios: ["Pensado para jubilados y pensionados", "Atención por WhatsApp, todos los días", "Un asesor de Nilo te acompaña en todo el proceso", "Sin costo por la asesoría"],
    pregunta: {
      tipo: "select",
      label: "¿De qué entidad recibes tu jubilación o pensión?",
      etiquetaWA: "Recibo mi jubilación o pensión de",
      opciones: ["Caja de Seguro Social (CSS)", "Contraloría", "PRAA", "Otra"]
    },
    whatsapp: "Hola, soy jubilado o pensionado y quiero información del préstamo personal de Banistmo.",
    legal: "*Tasa nominal anual referencial cuando corresponda. Sujeto a aprobación de crédito. Aplican condiciones."
  },

  "gobierno-inicio": {
    titulo: ["Nuevo cargo, **nuevos planes.**", "Equipa **tu primer hogar.**"],
    bajada: "Préstamo personal de Banistmo para funcionarios públicos que inician su cargo.",
    foto: "img/gobierno-inicio.webp",
    fotoAlt: "Tres amigos celebrando la mudanza a un departamento nuevo",
    datos: [{ prefijo: "Hasta", valor: "$15,000*", texto: "para equipar tu primer hogar" }],
    beneficios: ["Para funcionarios públicos que inician su cargo", "Atención por WhatsApp, todos los días", "Un asesor de Nilo te acompaña en todo el proceso", "Sin costo por la asesoría"],
    pregunta: {
      tipo: "texto",
      label: "¿En qué institución pública trabajas?",
      etiquetaWA: "Trabajo en",
      placeholder: "Ej.: Ministerio de Salud"
    },
    whatsapp: "Hola, soy funcionario público y estoy iniciando mi cargo. Quiero información del préstamo personal de Banistmo.",
    legal: "*Monto máximo sujeto a capacidad de pago y políticas de crédito. Sujeto a aprobación de crédito. Aplican condiciones."
  },

  "administrativos-css": {
    titulo: ["Todo funciona gracias a ti.", "**Pon tus deudas en orden.**"],
    bajada: "Préstamo personal de Banistmo para administrativos de la Caja de Seguro Social.",
    foto: "img/administrativos-css.webp",
    fotoAlt: "Dos mujeres revisando documentos en casa",
    datos: [{ prefijo: "Hasta", valor: "$60,000*", texto: "para poner tus deudas en orden" }],
    beneficios: ["Para administrativos de la Caja de Seguro Social", "Junta tus deudas en un solo préstamo", "Atención por WhatsApp, todos los días", "Un asesor de Nilo te acompaña en todo el proceso"],
    pregunta: {
      tipo: "select",
      label: "¿Trabajas en la Caja de Seguro Social?",
      etiquetaWA: "¿Trabajo en la CSS?",
      opciones: ["Sí, como administrativo", "Sí, en otro cargo", "No"]
    },
    whatsapp: "Hola, trabajo en la Caja de Seguro Social y quiero información del préstamo personal de Banistmo.",
    legal: "*Monto máximo sujeto a capacidad de pago y políticas de crédito. Sujeto a aprobación de crédito. Aplican condiciones."
  }
};
