window.BIOLAB_DATA = {
  "site": {
    "title": "BioLab",
    "tagline": "Biología universitaria, sin humo"
  },
  "modules": {
    "celula": {
      "title": "Biología celular avanzada",
      "summary": "Señalización, ciclo celular, compartimentalización y decisiones celulares.",
      "sections": [
        {
          "h": "Concepto central",
          "p": "La célula no es una bolsa de sopa: es un sistema de control. Integra señales (químicas y mecánicas), regula el flujo de materia/energía y toma decisiones (proliferar, diferenciarse, entrar en apoptosis)."
        },
        {
          "h": "Mecanismo",
          "p": "Ejemplo clásico: señalización por receptores tirosina-quinasa (RTK). Ligando → dimerización → autofosforilación → reclutamiento de adaptadores (p. ej., GRB2/SOS) → RAS → RAF → MEK → ERK → cambios transcripcionales. En paralelo pueden activarse PI3K/AKT (supervivencia) y PLCγ (Ca²⁺/PKC)."
        },
        {
          "h": "Evidencia",
          "p": "En oncología, mutaciones activadoras en RAS/RAF o pérdida de frenos (p. ej., PTEN) sostienen proliferación y supervivencia sin señal externa. Ensayos con inhibidores (RAF/MEK, PI3K) muestran dependencia de la vía en ciertos tumores y también resistencia por bypass."
        },
        {
          "h": "Errores típicos",
          "p": "1) Confundir 'una vía' con una ruta lineal: hay ramificaciones, feedback y crosstalk. 2) Suponer que más señal siempre significa más respuesta: existen saturación, desensibilización y adaptación."
        },
        {
          "h": "Preguntas para explicar (sin mirar)",
          "p": "¿Por qué un inhibidor de MEK puede fallar aunque ERK esté hiperactivado? Describe al menos dos rutas de escape."
        },
        {
          "h": "Lecturas sugeridas",
          "p": "Alberts (Biología molecular de la célula), Lodish (Biología celular y molecular), revisiones sobre MAPK/PI3K en Nature Reviews."
        }
      ]
    },
    "genetica": {
      "title": "Genética molecular y reparación de ADN",
      "summary": "Cómo se copia y repara el genoma; por qué los errores importan (y a veces ayudan).",
      "sections": [
        {
          "h": "Concepto central",
          "p": "El genoma es información bajo ataque constante (radiación, oxidación, errores de replicación). La supervivencia depende de sistemas de reparación que equilibran fidelidad y costo."
        },
        {
          "h": "Mecanismo",
          "p": "Tres grandes: (1) Mismatch repair (MMR) corrige errores de apareamiento post-replicación. (2) Base excision repair (BER) elimina bases dañadas (glucosilasas → AP endonucleasa → polimerasa → ligasa). (3) Nucleotide excision repair (NER) elimina lesiones voluminosas (p. ej., dímeros de timina): reconocimiento → corte → resíntesis."
        },
        {
          "h": "Evidencia",
          "p": "Defectos en NER se asocian con xeroderma pigmentosum (hipersensibilidad UV). Defectos en MMR elevan inestabilidad de microsatélites y riesgo de cáncer colorrectal (p. ej., síndrome de Lynch)."
        },
        {
          "h": "Errores típicos",
          "p": "1) Pensar que las mutaciones son 'malas' por definición. 2) Creer que reparación perfecta es posible: hay trade-offs y daño acumulado."
        },
        {
          "h": "Mini-problema",
          "p": "Si una célula pierde MMR, ¿qué patrón esperarías en el genoma (tipo de mutaciones / regiones afectadas) y por qué?"
        },
        {
          "h": "Lecturas sugeridas",
          "p": "Watson (Biología molecular del gen), Alberts, y revisiones sobre MMR/NER en Annual Review of Biochemistry."
        }
      ]
    },
    "bioquimica": {
      "title": "Bioquímica: enzimas y control metabólico",
      "summary": "Cinética enzimática, regulación y acoplamiento energético.",
      "sections": [
        {
          "h": "Concepto central",
          "p": "El metabolismo no es solo 'rutas': es control. La célula decide hacia dónde fluye el carbono/energía usando regulación alostérica, modificación covalente y cambios en expresión."
        },
        {
          "h": "Mecanismo",
          "p": "Michaelis–Menten (modelo básico): v = (Vmax·[S])/(Km+[S]). Km es la concentración de sustrato a la que v = Vmax/2 (en ese modelo). Inhibición competitiva aumenta Km aparente; no competitiva reduce Vmax."
        },
        {
          "h": "Evidencia",
          "p": "En rutas como glicólisis, puntos de control (PFK-1, piruvato quinasa) responden a AMP/ATP, citrato, fructosa-2,6-bisfosfato. Experimentos de flujo (trazadores 13C) muestran redirección de carbono bajo hipoxia o proliferación."
        },
        {
          "h": "Errores típicos",
          "p": "1) Tomar Km como 'afinidad real' siempre (no siempre aplica). 2) Olvidar que en la célula hay compartimentalización y acoplamientos."
        },
        {
          "h": "Ejercicio",
          "p": "Un inhibidor competitivo duplica Km aparente sin cambiar Vmax. ¿Qué pasa con la velocidad a bajas [S] versus altas [S]? Explica."
        },
        {
          "h": "Lecturas sugeridas",
          "p": "Lehninger (Principios de Bioquímica), Berg/Stryer, artículos de metabolic flux analysis."
        }
      ]
    },
    "evolucion": {
      "title": "Evolución: genética de poblaciones",
      "summary": "Selección, deriva, flujo génico y equilibrio Hardy–Weinberg.",
      "sections": [
        {
          "h": "Concepto central",
          "p": "La evolución ocurre cuando cambian las frecuencias alélicas entre generaciones. Los mecanismos principales: selección natural, deriva genética, mutación y migración."
        },
        {
          "h": "Mecanismo",
          "p": "Hardy–Weinberg: en ausencia de fuerzas evolutivas, p y q permanecen constantes y las frecuencias genotípicas son p², 2pq, q². Se usa como línea base para detectar fuerzas."
        },
        {
          "h": "Evidencia",
          "p": "Estudios de campo (p. ej., pinzones) y genómica poblacional muestran huellas de selección (reducción de diversidad local, desequilibrio de ligamiento) y deriva (efectos fundador, cuellos de botella)."
        },
        {
          "h": "Errores típicos",
          "p": "1) Pensar que los individuos evolucionan (evolucionan poblaciones). 2) Creer que la selección siempre 'optimiza' (depende del entorno y trade-offs)."
        },
        {
          "h": "Problema",
          "p": "En una población pequeña, ¿por qué una mutación neutral puede fijarse más rápido que en una población grande? Conecta con deriva."
        },
        {
          "h": "Lecturas sugeridas",
          "p": "Futuyma (Evolución), Hartl & Clark (Genética de poblaciones), revisiones de selección en genómica."
        }
      ]
    },
    "ecologia": {
      "title": "Ecología: modelos y energía",
      "summary": "Dinámica de poblaciones, interacciones y estabilidad de ecosistemas.",
      "sections": [
        {
          "h": "Concepto central",
          "p": "Los ecosistemas son sistemas dinámicos con restricciones energéticas. La energía se disipa en cada transferencia; la materia se recicla."
        },
        {
          "h": "Mecanismo",
          "p": "Crecimiento logístico: dN/dt = rN(1 - N/K). Depredador-presa (Lotka–Volterra) captura oscilaciones y dependencias; versiones modernas añaden respuestas funcionales (Holling)."
        },
        {
          "h": "Evidencia",
          "p": "Datos de series temporales (lagos, pesquerías) muestran dinámicas no lineales, cambios de régimen y efectos de perturbaciones. Experimentos de exclusión y manipulación de nutrientes prueban causalidad."
        },
        {
          "h": "Errores típicos",
          "p": "1) Suponer equilibrio estático. 2) Confundir correlación con causalidad sin diseño experimental."
        },
        {
          "h": "Ejercicio",
          "p": "Si r aumenta pero K disminuye por degradación del hábitat, ¿cómo cambia la dinámica a largo plazo? Describe cualitativamente."
        },
        {
          "h": "Lecturas sugeridas",
          "p": "Begon et al. (Ecología), Odum, y textos de dinámica de poblaciones."
        }
      ]
    }
  },
  "glossary": [
    {
      "term": "ATP",
      "def": "Nucleótido que almacena/transferencia energía; acopla reacciones endergónicas con exergónicas."
    },
    {
      "term": "RTK",
      "def": "Receptor tirosina-quinasa: receptor de membrana que se activa por ligando y fosforila tirosinas."
    },
    {
      "term": "MAPK",
      "def": "Mitogen-Activated Protein Kinase: cascada de quinasas (RAS–RAF–MEK–ERK) que regula proliferación/diferenciación."
    },
    {
      "term": "PI3K/AKT",
      "def": "Vía de señalización asociada a supervivencia, crecimiento y metabolismo; regulada por PTEN."
    },
    {
      "term": "NER",
      "def": "Nucleotide Excision Repair: reparación de lesiones voluminosas (p. ej., dímeros por UV) mediante escisión y resíntesis."
    },
    {
      "term": "BER",
      "def": "Base Excision Repair: reparación de bases dañadas/oxidación mediante glucosilasas y resíntesis localizada."
    },
    {
      "term": "MMR",
      "def": "Mismatch Repair: reparación de errores de apareamiento post-replicación; defectos → inestabilidad de microsatélites."
    },
    {
      "term": "Hardy–Weinberg",
      "def": "Modelo nulo de genética de poblaciones: p² + 2pq + q² bajo apareamiento aleatorio y sin fuerzas evolutivas."
    },
    {
      "term": "Deriva genética",
      "def": "Cambios aleatorios en frecuencias alélicas por muestreo finito; domina en poblaciones pequeñas."
    },
    {
      "term": "Crecimiento logístico",
      "def": "Modelo con límite de carga K: dN/dt = rN(1 - N/K)."
    },
    {
      "term": "Km",
      "def": "En el modelo Michaelis–Menten, concentración de sustrato con v=Vmax/2; no siempre es 'afinidad' literal."
    }
  ],
  "quiz": [
    {
      "q": "En una vía RTK→RAS→RAF→MEK→ERK, ¿cuál es una razón plausible de resistencia a un inhibidor de MEK?",
      "options": [
        "La célula no expresa ribosomas",
        "Activación de una vía paralela (p. ej., PI3K/AKT) o mutación aguas arriba/abajo que re-rutea la señal",
        "El ADN deja de replicarse por completo en todas las células",
        "El citosol se vuelve sólido"
      ],
      "answer": 1,
      "explain": "Resistencia suele aparecer por bypass (vías paralelas), feedback que reactiva señalización o mutaciones que evitan el bloqueo."
    },
    {
      "q": "¿Qué patrón genómico es consistente con defecto en MMR?",
      "options": [
        "Aumento de inestabilidad de microsatélites y pequeñas inserciones/deleciones",
        "Solo grandes deleciones cromosómicas (siempre)",
        "Mutaciones únicamente en ADN mitocondrial",
        "Cero mutaciones por reparación perfecta"
      ],
      "answer": 0,
      "explain": "MMR corrige errores de replicación; su falla aumenta indels cortos y MSI (microsatellite instability)."
    },
    {
      "q": "En Michaelis–Menten, un inhibidor competitivo típicamente:",
      "options": [
        "Disminuye Vmax y no cambia Km",
        "Aumenta Km aparente y deja Vmax igual",
        "Aumenta Vmax",
        "Elimina la necesidad de sustrato"
      ],
      "answer": 1,
      "explain": "En inhibición competitiva, Vmax se mantiene (a alta [S] se supera) y Km aparente aumenta."
    },
    {
      "q": "¿Por qué la deriva genética es más fuerte en poblaciones pequeñas?",
      "options": [
        "Porque la selección natural desaparece",
        "Porque el muestreo aleatorio de gametos produce fluctuaciones mayores (error relativo mayor)",
        "Porque hay más mutaciones por individuo",
        "Porque Hardy–Weinberg prohíbe la selección"
      ],
      "answer": 1,
      "explain": "Con N pequeño, las fluctuaciones por muestreo dominan; el azar puede fijar o perder alelos neutralmente."
    }
  ]
};
