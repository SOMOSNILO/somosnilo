/* Créditos Armony · landing por campaña (utm_content = concepto de la creatividad).
   La landing usa la clave más larga con la que empiece el utm_content
   (ej. "un-gusto-mujer-historia" → "un-gusto-mujer"; "vacaciones-feed" → "vacaciones").
   Sin código o con uno desconocido se usa "general".
   Para agregar una campaña: copia un bloque, cambia la clave y sube su foto a img/<clave>.webp.
   subrayado: final del título que va en negrita. fotoPos: encuadre de la foto. */
window.ARMONY = {
  whatsapp: "56962144514",
  // Bajada bajo el título en todas las campañas, salvo "general", que ya lo dice en su título.
  bajada: "Salda tu monto pendiente y quédate con dinero para ti.",
  // Atributos de todas las campañas. Para cambiarlos en una sola, agrega "beneficios: [...]" en su bloque.
  beneficios: ["Recibes dinero de libre disposición", "100% online, por WhatsApp", "Sin claves ni pagos por adelantado"],
  // Empresas de origen de la deuda (pop-up "Ver empresas"), de mayor a menor volumen.
  // Sin "logo" se muestra el nombre. Para agregar uno: súbelo a img/empresas/ y escribe su ruta en "logo".
  empresas: [
    { nombre: "Cencosud", logo: "img/empresas/cencosud.svg" },
    { nombre: "Tiendas Corona", logo: "img/empresas/corona.png", alto: true },
    { nombre: "Tarjetas Líder", logo: "img/empresas/lider.svg" },
    { nombre: "Banco Santander", logo: "img/empresas/santander.svg" },
    { nombre: "ABCDIN", logo: "img/empresas/abcdin.png", nota: "y Dijon" },
    { nombre: "Banco", logo: "img/empresas/credichile.png", nota: "CrediChile" },
    { nombre: "Scotiabank", logo: "img/empresas/scotiabank.svg" },
    { nombre: "Citibank", logo: "img/empresas/citibank.svg", nota: "y Atlas" },
    { nombre: "Banco BBVA", logo: "img/empresas/bbva.svg" },
    { nombre: "Banco de Chile", logo: "img/empresas/banco-de-chile.svg" },
    { nombre: "Banco del Desarrollo", logo: "img/empresas/banco-del-desarrollo.png" },
    { nombre: "Instituto AIEP", logo: "img/empresas/aiep.svg" },
    { nombre: "Banco Itaú", logo: "img/empresas/itau.svg" }
  ],
  campanas: {
    general: {
      titulo: "Salda tu monto pendiente y quédate con dinero para ti.", subrayado: "dinero para ti.",
      destacado: null,
      foto: "img/tus-planes.webp", fotoAlt: "Pareja pintando las paredes de su casa", fotoPos: "60% 30%",
      boton: "Consulta tu opción en WhatsApp",
      ley: "Sujeto a evaluación crediticia. Consulta condiciones.",
      mensaje: "Hola, quiero consultar mi opción de Crédito Armony."
    },
    "tus-planes": {
      titulo: "Tus planes, a tu ritmo.", subrayado: "a tu ritmo.",
      destacado: { cifra: "6, 12 o 24", texto: "cuotas" },
      foto: "img/tus-planes.webp", fotoAlt: "Pareja pintando las paredes de su casa", fotoPos: "60% 30%",
      boton: "Consulta tu opción en WhatsApp",
      ley: "Sujeto a evaluación crediticia. Consulta condiciones.",
      mensaje: "Hola, vi el anuncio «Tus planes, a tu ritmo» y quiero consultar mi opción de Crédito Armony."
    },
    "un-gusto": {
      titulo: "¿Hace cuánto no te das un gusto?", subrayado: "un gusto?",
      destacado: null,
      foto: "img/un-gusto.webp", fotoAlt: "Hombre almorzando con amigos en una terraza", fotoPos: "40% 35%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «¿Hace cuánto no te das un gusto?» y quiero solicitar mi evaluación para un Crédito Armony."
    },
    "un-gusto-mujer": {
      titulo: "¿Hace cuánto no te das un gusto?", subrayado: "un gusto?",
      destacado: null,
      foto: "img/un-gusto-mujer.webp", fotoAlt: "Mujer eligiendo una blusa en una tienda", fotoPos: "50% 30%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «¿Hace cuánto no te das un gusto?» y quiero solicitar mi evaluación para un Crédito Armony."
    },
    vacaciones: {
      titulo: "¡Estas sí son vacaciones!", subrayado: "vacaciones!",
      destacado: null,
      foto: "img/vacaciones.webp", fotoAlt: "Pareja descansando en la playa", fotoPos: "75% 30%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «¡Estas sí son vacaciones!» y quiero solicitar mi evaluación para un Crédito Armony."
    },
    "dinero-extra": {
      titulo: "¿Qué harías primero con dinero extra?", subrayado: "dinero extra?",
      destacado: null,
      foto: "img/dinero-extra.webp", fotoAlt: "Notas en el refrigerador: la casa, los niños, yo", fotoPos: "50% 40%",
      boton: "Contáctanos por WhatsApp",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «¿Qué harías primero con dinero extra?» y quiero información sobre el Crédito Armony."
    },
    "ordena-tu-ano": {
      titulo: "A cualquiera se le desordena un año.", subrayado: "un año.",
      destacado: null,
      foto: "img/ordena-tu-ano.webp", fotoAlt: "Persona revisando cuentas junto a su computador", fotoPos: "62% 40%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «A cualquiera se le desordena un año» y quiero solicitar mi evaluación para un Crédito Armony."
    },

    /* ---- Versiones por grupo etario. Mismo diseño; cambian la narrativa y la foto.
       El texto y el código no mencionan la edad, porque el cliente los ve.
       porCanal: en Meta, Google y sin canal dice "Armony compró deudas de estas empresas";
       solo con -mailing al final del utm_content (o utm_medium=email o mailing) dice "Armony compró tu deuda". ---- */
    // 65+ · dueños de casa, activos, apoyan a su familia; usan WhatsApp pero pocos hacen trámites por internet
    "disfruta-a-los-tuyos": {
      titulo: "Cierra esa historia y disfruta a los tuyos.", subrayado: "disfruta a los tuyos.",
      beneficios: ["Una ejecutiva te guía", "Sin trámites en internet", "Sin claves ni pagos por adelantado"],
      letraGrande: true,
      porCanal: true,
      destacado: null,
      foto: "img/edad-65.webp", fotoAlt: "Abuela sirviendo té en la once junto a su marido y su nieta", fotoPos: "50% 24%",
      boton: "Hablar por WhatsApp",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «Cierra esa historia y disfruta a los tuyos» y quiero que me ayuden a consultar mi Crédito Armony."
    },
    // 55-64 · siguen trabajando y miran la jubilación; muchos aún con hijos adultos en casa
    "proxima-etapa": {
      titulo: "Empieza tu próxima etapa con las cuentas al día.", subrayado: "con las cuentas al día.",
      beneficios: ["Cierras la deuda en un solo paso", "Una ejecutiva te acompaña", "Sin claves ni pagos por adelantado"],
      porCanal: true,
      destacado: null,
      foto: "img/edad-55.webp", fotoAlt: "Hombre en el taller de carpintería de su casa", fotoPos: "50% 12%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «Empieza tu próxima etapa con las cuentas al día» y quiero solicitar mi evaluación para un Crédito Armony."
    },
    // 45-54 · sostienen a hijos y a padres; es la edad con la mora promedio más alta
    "ahora-te-toca": {
      titulo: "Sacas a todos adelante. Ahora te toca a ti.", subrayado: "Ahora te toca a ti.",
      beneficios: ["Cierras la deuda en un solo paso", "Dinero de libre disposición", "100% online, por WhatsApp"],
      porCanal: true,
      destacado: null,
      foto: "img/edad-45.webp", fotoAlt: "Mujer tomando té en su cocina; detrás, su hijo estudia junto a la abuela", fotoPos: "50% 58%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «Sacas a todos adelante. Ahora te toca a ti» y quiero solicitar mi evaluación para un Crédito Armony."
    },
    // 35-44 · hijos chicos, dividendo o arriendo; la mayor deuda y carga financiera está entre 40 y 45
    "la-casa-los-ninos-y-tu": {
      titulo: "La casa, los niños y también tú.", subrayado: "también tú.",
      beneficios: ["Ordenas la deuda y te queda dinero", "100% online, por WhatsApp", "Sin claves ni pagos por adelantado"],
      porCanal: true,
      destacado: null,
      foto: "img/edad-35.webp", fotoAlt: "Familia jugando con bloques en el living de su casa", fotoPos: "50% 62%",
      boton: "Consulta tu opción en WhatsApp",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «La casa, los niños y también tú» y quiero consultar mi opción de Crédito Armony."
    }
  }
};
