export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Preguntas frecuentes visibles en la página.
 * El mismo texto se usa en el JSON-LD (FAQPage), así que mantén ambos
 * sincronizados: Google pide que el marcado coincida con el contenido visible.
 */
export const faqs: FaqItem[] = [
  {
    question: "¿Qué es PAINANI-1?",
    answer:
      "PAINANI-1 fue un nanosatélite experimental 3U CubeSat diseñado, construido y ensamblado por el grupo ARTS del CICESE en 2018. Fue el primer nanosatélite desarrollado por una institución académica mexicana y transferido a un usuario.",
  },
  {
    question: "¿Cuándo y dónde se lanzó?",
    answer:
      "Se lanzó el 29 de junio de 2019 a bordo de un cohete Electron KS, en la misión «Make It Rain», desde Onenui Station LC-1A en Mahía, Nueva Zelanda. Voló como carga rideshare junto a otros satélites.",
  },
  {
    question: "¿Quién construyó y operó PAINANI-1?",
    answer:
      "Fue desarrollado por el CICESE con patrocinio de la SEDENA y sirvió como plataforma de aprendizaje e investigación para la Universidad del Ejército y Fuerza Aérea Mexicanos (UDEFA).",
  },
  {
    question: "¿Sigue operando PAINANI-1?",
    answer:
      "No. Reingresó a la atmósfera el 14 de enero de 2023. El archivo de telemetría cubre de enero de 2020 a enero de 2023 y reúne 16,164 balizas cortas, 1,953 balizas largas y 2,807 TLEs históricos.",
  },
  {
    question: "¿Qué puedo explorar en esta página?",
    answer:
      "Puedes mover la línea de tiempo para propagar la órbita con TLEs históricos, ver la telemetría real en gráficas, reproducir el video del lanzamiento y recorrer 8 fotografías SAT tomadas sobre territorio mexicano.",
  },
  {
    question: "¿Qué es un CubeSat 3U?",
    answer:
      "Un CubeSat 3U es un nanosatélite formado por tres unidades de 10 × 10 × 10 cm. PAINANI-1 pesó 3.3 kg y operó en una órbita de 447 × 460 km con 45.01° de inclinación.",
  },
];
