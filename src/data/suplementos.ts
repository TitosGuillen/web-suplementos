// Glosario "Qué es cada suplemento" (/suplementos/).
// Nivel de evidencia basado sobre todo en el marco del Instituto Australiano del Deporte (AIS, grupos A–D)
// y en las posturas de la ISSN y de la EFSA. Revisar cuando salga una versión nueva de esos documentos.

export type Evidencia = 'solida' | 'emergente' | 'debil' | 'evitar' | 'deficit';

export const niveles: Record<Evidencia, { nombre: string; clase: string; texto: string }> = {
  solida: { nombre: 'Evidencia sólida', clase: 'ok', texto: 'Muchos estudios de calidad muestran un beneficio claro a la dosis indicada.' },
  emergente: { nombre: 'Evidencia emergente', clase: 'star', texto: 'Resultados prometedores pero con menos estudios, o efectos pequeños o en situaciones concretas.' },
  debil: { nombre: 'Evidencia débil', clase: '', texto: 'Los estudios no muestran un beneficio claro, o son pocos y de baja calidad.' },
  evitar: { nombre: 'Mejor evitar', clase: 'no', texto: 'Sin beneficio demostrado y con riesgos para la salud o de dar positivo en un control antidopaje.' },
  deficit: { nombre: 'Solo si hay déficit', clase: 'star', texto: 'Útil para corregir una carencia diagnosticada. Si no te falta, no mejora nada.' },
};

export type Grupo = 'Rendimiento' | 'Proteína y músculo' | 'Salud y vitaminas' | 'Peso y "quemagrasas"' | 'Recuperación' | 'Otros';

export interface Suplemento {
  id: string;
  nombre: string;
  alias?: string;
  grupo: Grupo;
  evidencia: Evidencia;
  queEs: string;
  paraQue: string;
  dosis?: string;
  ojo?: string;
  guia?: string;
}

export const suplementos: Suplemento[] = [
  // ── Rendimiento
  { id: 'creatina', nombre: 'Creatina monohidrato', grupo: 'Rendimiento', evidencia: 'solida',
    queEs: 'Molécula que el cuerpo fabrica y que está en la carne y el pescado. Recarga la energía rápida del músculo (fosfocreatina).',
    paraQue: 'Más fuerza y potencia en esfuerzos cortos repetidos, y algo más de masa muscular con el entrenamiento de fuerza.',
    dosis: '3–5 g/día (o 0,1 g/kg), sin necesidad de fase de carga.', ojo: 'Retiene algo de agua dentro del músculo (1–2 kg). No daña el riñón en personas sanas.', guia: '/guias/mejor-creatina-monohidrato/' },
  { id: 'cafeina', nombre: 'Cafeína', alias: 'guaraná, mate, té', grupo: 'Rendimiento', evidencia: 'solida',
    queEs: 'Estimulante del sistema nervioso. Está en el café, el té, el guaraná y casi todos los pre-entrenos y quemagrasas.',
    paraQue: 'Mejora el rendimiento en resistencia, fuerza y esfuerzos intermitentes, y reduce la sensación de cansancio.',
    dosis: '3–6 mg/kg unos 60 minutos antes. Con 2–3 mg/kg ya hay efecto en muchas personas.', ojo: 'La EFSA considera seguro hasta 400 mg/día en adultos (200 mg por toma; 200 mg/día en el embarazo). Afecta al sueño.', guia: '/guias/quemagrasas-que-funciona/' },
  { id: 'beta-alanina', nombre: 'Beta-alanina', grupo: 'Rendimiento', evidencia: 'solida',
    queEs: 'Aminoácido que aumenta la carnosina del músculo, que amortigua la acidez del esfuerzo intenso.',
    paraQue: 'Aguantar más en esfuerzos muy intensos de 1 a 4 minutos (remo, 400–1500 m, series largas, deportes de combate).',
    dosis: '4–6 g/día repartidos en tomas de 1–2 g, durante al menos 2–4 semanas.', ojo: 'Produce hormigueo en la piel (parestesia), inofensivo. Las tomas pequeñas o de liberación lenta lo reducen.', guia: '/guias/beta-alanina-para-que-sirve/' },
  { id: 'nitratos', nombre: 'Nitratos (zumo de remolacha)', grupo: 'Rendimiento', evidencia: 'solida',
    queEs: 'Compuesto de la remolacha y las verduras de hoja que el cuerpo convierte en óxido nítrico.',
    paraQue: 'Hace el esfuerzo de resistencia algo más "económico". El efecto es mayor en personas poco o medianamente entrenadas.',
    dosis: 'Unos 6–8 mmol de nitrato (≈350–500 mg) 2–3 horas antes, por ejemplo en un chupito concentrado de remolacha.', ojo: 'Tiñe la orina de rosa (inofensivo). El enjuague bucal antiséptico reduce su efecto.' },
  { id: 'bicarbonato', nombre: 'Bicarbonato sódico', grupo: 'Rendimiento', evidencia: 'solida',
    queEs: 'El mismo bicarbonato de cocina. Aumenta la capacidad de la sangre para neutralizar el ácido del esfuerzo.',
    paraQue: 'Esfuerzos muy intensos de 30 segundos a unos minutos.',
    dosis: '0,2–0,3 g/kg, 1–3 horas antes, con comida y agua.', ojo: 'Muchas molestias digestivas si no se prueba antes. No es para el día a día.' },
  { id: 'carbohidratos', nombre: 'Bebidas, geles y barritas deportivas', grupo: 'Rendimiento', evidencia: 'solida',
    queEs: 'Carbohidratos de absorción rápida (y a veces electrolitos) en formato cómodo.',
    paraQue: 'Mantener la energía en esfuerzos de más de 60–90 minutos.',
    dosis: '30–90 g de carbohidratos por hora según duración e intensidad.', ojo: 'Para una hora de gimnasio no hacen falta.' },
  { id: 'electrolitos', nombre: 'Electrolitos', alias: 'sales minerales', grupo: 'Rendimiento', evidencia: 'solida',
    queEs: 'Sodio, potasio y otros minerales que se pierden con el sudor.',
    paraQue: 'Reponer en esfuerzos largos con mucho sudor o con calor.',
    ojo: 'El sodio es lo importante. Para entrenamientos cortos basta con agua y la comida.' },

  // ── Proteína y músculo
  { id: 'proteina', nombre: 'Proteína en polvo', alias: 'whey, caseína, vegetal', grupo: 'Proteína y músculo', evidencia: 'solida',
    queEs: 'Proteína de leche (suero o caseína) o vegetal (guisante, soja, arroz) en polvo. Es comida, no un suplemento "especial".',
    paraQue: 'Llegar a tu proteína diaria de forma cómoda y barata. Útil si no llegas solo con la comida.',
    dosis: 'Total diario (comida + suplemento): 1,4–2 g por kg de peso si entrenas. 20–40 g por toma.', ojo: 'Mira el % de proteína real y si lleva aminoácidos añadidos.', guia: '/guias/mejor-proteina-whey-calidad-precio/' },
  { id: 'bcaa', nombre: 'BCAA', alias: 'leucina, isoleucina, valina', grupo: 'Proteína y músculo', evidencia: 'debil',
    queEs: '3 de los 9 aminoácidos esenciales.',
    paraQue: 'Se venden para ganar músculo y recuperar, pero solos no construyen músculo: faltan los otros 6 esenciales.',
    ojo: 'Si ya comes proteína suficiente, no aportan nada.', guia: '/guias/bcaa-eaa-aminoacidos-sirven/' },
  { id: 'eaa', nombre: 'EAA (aminoácidos esenciales)', grupo: 'Proteína y músculo', evidencia: 'emergente',
    queEs: 'Los 9 aminoácidos esenciales sueltos.',
    paraQue: 'Estimulan la síntesis de músculo, pero no más que la misma cantidad de esenciales en una proteína completa.',
    dosis: '10–15 g por toma.', ojo: 'Solo útiles si no puedes o no quieres tomar proteína completa.', guia: '/guias/bcaa-eaa-aminoacidos-sirven/' },
  { id: 'hmb', nombre: 'HMB', grupo: 'Proteína y músculo', evidencia: 'debil',
    queEs: 'Derivado de la leucina.',
    paraQue: 'Se vende para evitar perder músculo. En personas entrenadas apenas se ven efectos.',
    dosis: '3 g/día.' },
  { id: 'glutamina', nombre: 'Glutamina', grupo: 'Proteína y músculo', evidencia: 'debil',
    queEs: 'El aminoácido más abundante del cuerpo. El cuerpo la fabrica.',
    paraQue: 'Se vende para recuperar y para las defensas. En personas sanas no mejora fuerza ni masa muscular.',
    ojo: 'Si aparece en la etiqueta de una proteína, puede estar inflando el % de proteína.', guia: '/guias/bcaa-eaa-aminoacidos-sirven/' },
  { id: 'citrulina', nombre: 'Citrulina (malato)', grupo: 'Proteína y músculo', evidencia: 'debil',
    queEs: 'Aminoácido que el cuerpo convierte en arginina y óxido nítrico. Típico de los pre-entrenos.',
    paraQue: 'Menos fatiga y "bombeo". Los efectos son pequeños e inconsistentes.',
    dosis: '6–8 g de citrulina malato antes de entrenar.' },

  // ── Salud y vitaminas
  { id: 'omega-3', nombre: 'Omega-3 (EPA y DHA)', alias: 'aceite de pescado, aceite de algas', grupo: 'Salud y vitaminas', evidencia: 'emergente',
    queEs: 'Grasas de cadena larga del pescado azul y de las algas.',
    paraQue: 'Corazón, cerebro y vista (alegaciones autorizadas en la UE). En deporte, evidencia emergente para recuperación.',
    dosis: '250 mg/día de EPA+DHA como ingesta adecuada; 2–3 g/día para triglicéridos y tensión arterial.', ojo: 'Mira el EPA+DHA real y la oxidación (TOTOX). Si comes pescado azul 1–2 veces por semana, probablemente no lo necesitas.', guia: '/guias/omega-3-como-elegir/' },
  { id: 'vitamina-d', nombre: 'Vitamina D', grupo: 'Salud y vitaminas', evidencia: 'deficit',
    queEs: 'Vitamina que se fabrica en la piel con el sol. Huesos, músculo y sistema inmune.',
    paraQue: 'Corregir niveles bajos, frecuentes en invierno o con poca exposición al sol.',
    dosis: 'Mantenimiento en invierno: 10–25 µg (400–1.000 UI) al día; con déficit, según el médico. Máximo seguro según la EFSA: 100 µg (4.000 UI) al día.', guia: '/guias/vitamina-d-cuanta-tomar/' },
  { id: 'hierro', nombre: 'Hierro', grupo: 'Salud y vitaminas', evidencia: 'deficit',
    queEs: 'Mineral necesario para transportar oxígeno en la sangre.',
    paraQue: 'Corregir una deficiencia diagnosticada (más frecuente en mujeres y deportistas de resistencia).',
    ojo: 'No lo tomes sin análisis: el exceso de hierro es perjudicial.' },
  { id: 'magnesio', nombre: 'Magnesio', grupo: 'Salud y vitaminas', evidencia: 'deficit',
    queEs: 'Mineral implicado en la función muscular y nerviosa.',
    paraQue: 'Útil si la dieta es pobre en él. Sin déficit, no mejora el rendimiento ni evita calambres.',
    dosis: 'Necesidad total: 300–350 mg/día. En suplemento, máximo 250 mg/día de magnesio elemental (EFSA).', ojo: 'Mira los mg de magnesio elemental, no del compuesto. El óxido y el citrato pueden tener efecto laxante.', guia: '/guias/magnesio-para-que-sirve/' },
  { id: 'multivitaminico', nombre: 'Multivitamínico', grupo: 'Salud y vitaminas', evidencia: 'debil',
    queEs: 'Mezcla de vitaminas y minerales.',
    paraQue: 'Con una dieta variada no aporta beneficios medibles. Puede tener sentido en dietas muy restrictivas.',
    ojo: 'Más no es mejor: vigila no sumar vitaminas de varios productos.' },
  { id: 'colageno', nombre: 'Colágeno', alias: 'gelatina, colágeno hidrolizado', grupo: 'Salud y vitaminas', evidencia: 'emergente',
    queEs: 'Proteína de tendones, piel y hueso. En suplemento, hidrolizada o como gelatina.',
    paraQue: 'Evidencia emergente para tendones y articulaciones, tomado con vitamina C antes de ejercitarlos.',
    dosis: '10–15 g con unos 50 mg de vitamina C, 30–60 minutos antes del ejercicio.', ojo: 'Es una proteína incompleta: no sustituye a la whey para ganar músculo.', guia: '/guias/colageno-sirve-para-articulaciones/' },

  // ── Peso
  { id: 'quemagrasas', nombre: 'Quemagrasas', alias: 'termogénicos, fat burners', grupo: 'Peso y "quemagrasas"', evidencia: 'debil',
    queEs: 'Mezclas de cafeína, extractos de plantas (té verde, naranja amarga, guindilla) y otros compuestos.',
    paraQue: 'Prometen quemar grasa. Los mejores ensayos ven de 0 a unos 2 kg de diferencia frente a placebo.',
    ojo: 'El té verde concentrado (≥800 mg/día de EGCG) se relaciona con daño hepático. Vigila la cafeína total.', guia: '/guias/quemagrasas-que-funciona/' },
  { id: 'l-carnitina', nombre: 'L-carnitina', grupo: 'Peso y "quemagrasas"', evidencia: 'emergente',
    queEs: 'Molécula que transporta las grasas a la mitocondria. El cuerpo la fabrica y está en la carne.',
    paraQue: 'Se vende para quemar grasa (efecto pequeño, en torno a 1 kg). El AIS la estudia para rendimiento tomada durante meses con carbohidratos.',
    dosis: '1–3 g/día.', guia: '/guias/quemagrasas-que-funciona/' },
  { id: 'glucomanano', nombre: 'Glucomanano', alias: 'fibra de konjac', grupo: 'Peso y "quemagrasas"', evidencia: 'emergente',
    queEs: 'Fibra soluble que se hincha con agua y sacia.',
    paraQue: 'Única alegación de pérdida de peso autorizada en la UE: contribuye a perder peso dentro de una dieta hipocalórica.',
    dosis: '3 g/día en 3 tomas de 1 g, con 1–2 vasos de agua antes de las comidas.', ojo: 'Sin suficiente agua puede causar atragantamiento.', guia: '/guias/quemagrasas-que-funciona/' },
  { id: 'cla', nombre: 'CLA', alias: 'ácido linoleico conjugado', grupo: 'Peso y "quemagrasas"', evidencia: 'debil',
    queEs: 'Grasa presente en lácteos y carne de rumiantes.',
    paraQue: 'Se vende para reducir grasa. Resultados inconsistentes y pequeños.', guia: '/guias/quemagrasas-que-funciona/' },

  // ── Recuperación
  { id: 'cereza', nombre: 'Cereza ácida y otros polifenoles', alias: 'tart cherry, arándano, granada', grupo: 'Recuperación', evidencia: 'emergente',
    queEs: 'Zumos o extractos de frutas ricas en polifenoles.',
    paraQue: 'Pueden reducir algo el dolor muscular en periodos de competición densa.',
    ojo: 'Pueden frenar parte de la adaptación al entrenamiento si se toman siempre.' },
  { id: 'cetonas', nombre: 'Cetonas (ésteres y sales)', grupo: 'Recuperación', evidencia: 'emergente',
    queEs: 'Cuerpos cetónicos listos para usar como combustible.',
    paraQue: 'Investigación en curso para resistencia y recuperación. Resultados mixtos.',
    ojo: 'Muy caros y con molestias digestivas.' },

  // ── Otros
  { id: 'pre-entreno', nombre: 'Pre-entreno', grupo: 'Otros', evidencia: 'emergente',
    queEs: 'Mezcla, normalmente de cafeína, beta-alanina, citrulina y otros ingredientes.',
    paraQue: 'El efecto depende casi solo de la cafeína (y de la beta-alanina si llega a dosis eficaces y se toma a diario).',
    ojo: 'Desconfía de las "mezclas patentadas" sin cantidades. Vigila la cafeína total.', guia: '/guias/pre-entreno-que-llevan/' },
  { id: 'ashwagandha', nombre: 'Ashwagandha', grupo: 'Otros', evidencia: 'debil',
    queEs: 'Raíz de una planta de la medicina ayurvédica.',
    paraQue: 'Se vende para estrés, sueño y testosterona. Algunos estudios pequeños positivos, pero evidencia limitada.',
    ojo: 'Algunos países europeos la han restringido por posibles efectos sobre el hígado y el tiroides.' },
  { id: 'testosterona', nombre: 'Potenciadores de testosterona', alias: 'tribulus, maca, "boosters"', grupo: 'Otros', evidencia: 'evitar',
    queEs: 'Extractos de plantas y mezclas que prometen subir la testosterona.',
    paraQue: 'No hay evidencia de que aumenten la testosterona ni la masa muscular en personas sanas.',
    ojo: 'Grupo D del AIS: algunos productos han aparecido contaminados con sustancias prohibidas.' },
  { id: 'estimulantes', nombre: 'Estimulantes no autorizados', alias: 'efedrina, DMAA, DMHA', grupo: 'Otros', evidencia: 'evitar',
    queEs: 'Estimulantes potentes que aparecen en algunos quemagrasas y pre-entrenos vendidos por internet.',
    paraQue: 'Ninguno que compense el riesgo.',
    ojo: 'Riesgo cardiovascular y positivo en controles antidopaje. No están permitidos en complementos alimenticios.' },
];
