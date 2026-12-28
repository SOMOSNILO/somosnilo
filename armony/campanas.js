/* Créditos Armony · landing por campaña (utm_content = concepto de la creatividad).
   La landing usa la clave más larga con la que empiece el utm_content
   (ej. "un-gusto-mujer-historia" → "un-gusto-mujer"; "vacaciones-feed" → "vacaciones").
   Sin código o con uno desconocido se usa "general".
   Para agregar una campaña: copia un bloque, cambia la clave y sube su foto a img/<clave>.webp.
   subrayado: final del título que lleva la línea amarilla. fotoPos: encuadre de la foto. */
window.ARMONY = {
  whatsapp: "56962144514",
  campanas: {
    general: {
      titulo: "Cierra tu pendiente y quédate con dinero para ti.", subrayado: "dinero para ti.",
      bajada: "Con un Crédito Armony pagas tu deuda en un solo paso y recibes la diferencia para lo que necesites.",
      destacado: null,
      foto: "img/tus-planes.webp", fotoAlt: "Pareja pintando las paredes de su casa", fotoPos: "60% 30%",
      boton: "Consulta tu opción en WhatsApp",
      ley: "Sujeto a evaluación crediticia. Consulta condiciones.",
      mensaje: "Hola, quiero consultar mi opción de Crédito Armony."
    },
    "tus-planes": {
      titulo: "Tus planes, a tu ritmo.", subrayado: "a tu ritmo.",
      bajada: "Cierra tu pendiente y recibe dinero para ti con un Crédito Armony.",
      destacado: { cifra: "6, 12 o 24", texto: "cuotas" },
      foto: "img/tus-planes.webp", fotoAlt: "Pareja pintando las paredes de su casa", fotoPos: "60% 30%",
      boton: "Consulta tu opción en WhatsApp",
      ley: "Sujeto a evaluación crediticia. Consulta condiciones.",
      mensaje: "Hola, vi el anuncio «Tus planes, a tu ritmo» y quiero consultar mi opción de Crédito Armony."
    },
    "un-gusto": {
      titulo: "¿Hace cuánto no te das un gusto?", subrayado: "un gusto?",
      bajada: "Cierra tu pendiente y recibe dinero extra para ti con un Crédito Armony.",
      destacado: null,
      foto: "img/un-gusto.webp", fotoAlt: "Hombre almorzando con amigos en una terraza", fotoPos: "40% 35%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «¿Hace cuánto no te das un gusto?» y quiero solicitar mi evaluación para un Crédito Armony."
    },
    "un-gusto-mujer": {
      titulo: "¿Hace cuánto no te das un gusto?", subrayado: "un gusto?",
      bajada: "Cierra tu pendiente y recibe dinero extra para ti con un Crédito Armony.",
      destacado: null,
      foto: "img/un-gusto-mujer.webp", fotoAlt: "Mujer eligiendo una blusa en una tienda", fotoPos: "50% 30%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «¿Hace cuánto no te das un gusto?» y quiero solicitar mi evaluación para un Crédito Armony."
    },
    vacaciones: {
      titulo: "¡Estas sí son vacaciones!", subrayado: "vacaciones!",
      bajada: "Pendiente cerrado. Dinero extra para disfrutar. Con Créditos Armony.",
      destacado: null,
      foto: "img/vacaciones.webp", fotoAlt: "Pareja descansando en la playa", fotoPos: "75% 30%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «¡Estas sí son vacaciones!» y quiero solicitar mi evaluación para un Crédito Armony."
    },
    "dinero-extra": {
      titulo: "¿Qué harías primero con dinero extra?", subrayado: "dinero extra?",
      bajada: "Con un Crédito Armony cierras tu pendiente y recibes dinero para lo que tú decidas.",
      destacado: null,
      foto: "img/dinero-extra.webp", fotoAlt: "Notas en el refrigerador: la casa, los niños, yo", fotoPos: "50% 40%",
      boton: "Contáctanos por WhatsApp",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «¿Qué harías primero con dinero extra?» y quiero información sobre el Crédito Armony."
    },
    "ordena-tu-ano": {
      titulo: "A cualquiera se le desordena un año.", subrayado: "un año.",
      bajada: "Este año, empieza a ordenar tus cuentas. Cierra tu pendiente con un Crédito Armony y recibe dinero extra.",
      destacado: null,
      foto: "img/ordena-tu-ano.webp", fotoAlt: "Persona revisando cuentas junto a su computador", fotoPos: "62% 40%",
      boton: "Solicitar mi evaluación",
      ley: "Crédito sujeto a evaluación. Pago en cuotas.",
      mensaje: "Hola, vi el anuncio «A cualquiera se le desordena un año» y quiero solicitar mi evaluación para un Crédito Armony."
    }
  }
};
