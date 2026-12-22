// Una página por calculadora (/calculadoras/<slug>/), cada una para su búsqueda.
export const paginasCalculadora = [
  {
    slug: 'precio-proteina', solo: 'proteina-real', icono: 'proteina', h1: 'Calculadora de precio por kg de proteína real',
    title: 'Calculadora: precio por kg de proteína real de tu whey',
    description: 'Pon el precio, el peso del bote y el % de proteína: te decimos cuánto pagas por kg de proteína real y por batido, y cómo queda frente a la mejor de nuestro comparador.',
    intro: 'Compara dos botes de tamaños y porcentajes distintos con una sola cifra.',
    texto: ['La cuenta es: precio ÷ kg del bote ÷ (% de proteína ÷ 100).', 'Ejemplo: un bote de 900 g a 39,99 € con un 75 % de proteína cuesta 44,43 € por kg de polvo, pero 59,24 € por kg de proteína.'],
    enlace: ['/comparador/proteina/', 'Ver las proteínas con mejor calidad/precio'],
  },
  {
    slug: 'creatina', solo: 'creatina', icono: 'creatina', h1: 'Calculadora de creatina: dosis por peso y coste',
    title: 'Calculadora de creatina: dosis por peso, días y coste',
    description: 'Calcula cuánta creatina tomar al día según tu peso, cuántos días te dura el bote y cuánto te cuesta al mes.',
    intro: 'Cuánta tomar al día según tu peso, cuánto te dura el bote y cuánto te cuesta al mes.',
    texto: ['La pauta por peso es de 0,1 g por kg al día: con 75 kg son 7,5 g. La pauta estándar es de 3–5 g al día para todo el mundo.'],
    enlace: ['/comparador/creatina/', 'Ver creatinas por precio por kilo'],
  },
  {
    slug: 'proteina-diaria', solo: 'proteina-diaria', icono: 'matraz', h1: 'Calculadora de proteína diaria',
    title: 'Calculadora de proteína: cuánta tomar al día según tu peso',
    description: 'Calcula cuántos gramos de proteína necesitas al día según tu peso y tu objetivo: ganar músculo, perder grasa o mantenerte. Y cuánto es por comida.',
    intro: 'Cuántos gramos al día según tu peso y tu objetivo, y cuánto es por comida.',
    texto: ['La proteína de la comida cuenta igual: el batido solo sirve para llegar a la cifra si con la comida no te alcanza.'],
    enlace: ['/comparador/proteina/', 'Ver las proteínas con mejor calidad/precio'],
  },
] as const;
