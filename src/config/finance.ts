/**
 * Cifras fiscales centralizadas, con fuente y fecha de verificación.
 *
 * Verificadas el 2026-09-23 contra la fuente oficial enlazada en cada constante (Manual práctico
 * de Renta 2025 de la AEAT, preguntas frecuentes del modelo 720, BOE y FGD). La verificación la
 * hizo Claude a petición expresa de David, que delegó la confirmación. Son las cifras del
 * ejercicio 2025; revisarlas cada año cuando la AEAT publique el manual del ejercicio siguiente.
 * No añadir tramos ni tipos nuevos sin fuente + fecha; cualquier cifra nueva sin verificar se
 * marca VERIFICAR hasta confirmarla.
 */

// Tramos del IRPF del ahorro (rendimientos del capital mobiliario y ganancias patrimoniales).
// Suma de la escala estatal (9,5/10,5/11,5/13,5/15%) y la autonómica (misma escala, fijada en el
// art. 76 Ley 35/2006, igual en todas las comunidades). El último tramo sube del 28% al 30% desde
// el 1 de enero de 2025 (Ley 7/2024, disposición final séptima). Verificado el 2026-09-23 en las
// páginas "Gravamen estatal" y "Gravamen autonómico" del Manual práctico de Renta 2025.
export const IRPF_AHORRO_BRACKETS = [
  { hasta: 6000, tipo: 0.19 },
  { hasta: 50000, tipo: 0.21 },
  { hasta: 200000, tipo: 0.23 },
  { hasta: 300000, tipo: 0.27 },
  { hasta: Infinity, tipo: 0.3 },
] as const;

export const IRPF_AHORRO_FUENTE = {
  fuente: 'Agencia Tributaria, Manual práctico de Renta 2025, gravamen de la base liquidable del ahorro (estatal + autonómico)',
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-ahorro.html',
  fechaRegistro: '2026-09-23',
  verificado: true,
} as const;

// Retención (pago a cuenta) que practica la gestora al reembolsar participaciones de fondos con
// ganancia. No es el impuesto final: se regulariza en la declaración de la renta. Verificado el
// 2026-09-23: AEAT, Manual práctico de Renta 2025, ganancias patrimoniales sujetas a retención
// ("retención o ingreso a cuenta del 19 por 100 en el ejercicio 2025").
export const RETENCION_REEMBOLSO_FONDOS = 0.19;

// Dividendos: el dividendo bruto se integra en la base del ahorro (mismos tramos que arriba) y quien
// lo paga retiene un 19 % a cuenta. Verificado el 2026-10-06: AEAT, Manual práctico de Renta 2025,
// rendimientos de capital mobiliario por participación en fondos propios de entidades ("el tipo de
// retención ... para el ejercicio 2025 es el 19 por 100").
// Dividendos extranjeros: el país de origen retiene según su ley o el convenio con España, y en
// España se deduce el impuesto pagado fuera con el límite de la MENOR de dos cantidades: lo
// efectivamente pagado fuera y lo que en España correspondería pagar por esa renta (art. 80 Ley
// 35/2006). Verificado el 2026-10-06 en el ejemplo del Manual práctico de Renta 2025 (deducción por
// doble imposición internacional, "la menor de A o B").
export const DIVIDENDOS = {
  retencionEspana: 0.19,
  fuente: 'AEAT, Manual práctico de Renta 2025: rendimientos obtenidos por la participación en fondos propios de cualquier entidad',
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c05-rendimientos-capital-mobiliario/rendimientos-integrar-base-imponible-ahorro/rendimientos-obtenidos-participacion-fondos-propios-entidad/ejemplo.html',
  fuenteDobleImposicion: 'AEAT, Manual práctico de Renta 2025: deducción por doble imposición internacional (ejemplo)',
  urlDobleImposicion: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c18-cuota-liquida-resultante-autoliquidacion/deducciones-cuota-liquida-total/deduccion-doble-imposicion-internacional/ejemplo-deduccion-doble-imposicion-internacional.html',
  fechaRegistro: '2026-10-06',
  verificado: true,
} as const;

// Reglas de compensación dentro de la base del ahorro (art. 49 Ley 35/2006).
// Las pérdidas patrimoniales pueden compensar hasta este porcentaje del saldo
// positivo de rendimientos del capital mobiliario (y viceversa), y lo que no se
// compense puede arrastrarse durante estos años. Fuente: AEAT, Manual práctico
// de Renta 2025, capítulo 12. Verificado el 2026-09-23.
export const COMPENSACION_AHORRO = {
  limiteCruzado: 0.25,
  aniosArrastre: 4,
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c12-integracion-compensacion-rentas/reglas-integracion-compensacion-rentas/integracion-compensacion-rentas-base-imponible-ahorro.html',
} as const;

// Regla antiaplicación de pérdidas por recompra de valores homogéneos
// (art. 33.5 f y g Ley 35/2006). Si vendes con pérdidas y recompras lo mismo dentro
// de este plazo (antes o después), la pérdida no se computa hasta que vendas lo
// recomprado. Las participaciones de fondos no cotizados entran en el plazo largo.
// Fuente: AEAT, Manual práctico de Renta 2025, pérdidas que no se computan ("dos meses" para
// valores admitidos a negociación, "un año" para los no admitidos). Verificado el 2026-09-23.
export const REGLA_RECOMPRA = {
  valoresCotizados: 'dos meses',
  valoresNoCotizados: 'un año',
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/ganancias-perdidas-patrimoniales-que-no-bi/perdidas-patrimoniales-que-no-se-tales.html',
} as const;

// Modelo 720 (declaración informativa de bienes y derechos en el extranjero). Umbral por cada
// uno de los tres bloques, incremento que obliga a volver a presentarlo y plazo: AEAT, preguntas
// frecuentes del modelo 720, y Orden HAP/72/2013. Sanciones: tras la sentencia del TJUE de
// 27/01/2022 (C-788/19) y la Ley 5/2022 se aplica el régimen general, art. 198 Ley 58/2003 (BOE):
// 20 € por dato, mínimo 300 €, máximo 20.000 €, a la mitad si se presenta fuera de plazo sin
// requerimiento previo; se aplica por separado a cada bloque. Verificado el 2026-09-23.
export const MODELO_720 = {
  umbralPorBloque: 50000,
  incrementoParaRepetir: 20000,
  plazo: 'del 1 de enero al 31 de marzo del año siguiente',
  sancionPorDato: 20,
  sancionMinima: 300,
  sancionMaxima: 20000,
  url: 'https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/declaraciones-informativas/modelo-720-decla_____sobre-bienes-derechos-extranjero_/preguntas-frecuentes.html',
} as const;

// Modelo 721 (declaración informativa sobre monedas virtuales situadas en el extranjero, art. 42 quater
// del RGAT y Orden HFP/886/2023). Umbral: no hay que presentarlo si los saldos a 31 de diciembre de todas
// las monedas virtuales en el extranjero no superan, conjuntamente, 50.000 €; en los años siguientes solo
// es obligatorio si ese saldo conjunto sube más de 20.000 € respecto al de la última declaración (o si se
// ha dejado de ser titular antes del 31 de diciembre). Se entienden "en el extranjero" cuando el custodio
// de las claves privadas no está obligado a presentar en España la declaración del apartado 6 de la
// disposición adicional decimotercera de la Ley del IRPF; las que guarda uno mismo con sus claves no
// cuentan. Fuente: AEAT, preguntas frecuentes del modelo 721 (umbral, situación en el extranjero y plazo).
// Verificado el 2026-10-26. VERIFICAR: pendiente de la confirmación de David, como las demás.
export const MODELO_721 = {
  umbralConjunto: 50000,
  incrementoParaRepetir: 20000,
  plazo: 'entre el 1 de enero y el 31 de marzo del año siguiente',
  url: 'https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/declaraciones-informativas/modelo-721-decla-sobre-monedas-extranjero/preguntas-frecuentes-sobre-modelo-721/respecto-que-monedas-virtuales-no-informacion.html',
  urlPlazo: 'https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/declaraciones-informativas/modelo-721-decla-sobre-monedas-extranjero/preguntas-frecuentes-sobre-modelo-721/plazo-presentacion-modelo-721.html',
  urlExtranjero: 'https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/declaraciones-informativas/modelo-721-decla-sobre-monedas-extranjero/preguntas-frecuentes-sobre-modelo-721/cuando-se-entiende-moneda-virtual-extranjero.html',
  fechaRegistro: '2026-10-26',
} as const;

// Obligación de presentar la declaración de la Renta 2025 (la que se presenta en 2026): límites por tipo de renta.
// Fuente: AEAT, Manual práctico de Renta 2025, capítulo 1, "Delimitación de la obligación de declarar" y su
// cuadro resumen (página actualizada el 17-03-2026). El límite de 22.000 € baja a 15.876 € con más de un pagador
// si lo cobrado del segundo y siguientes supera 1.500 € al año. Quien estuvo de alta en el RETA o el RETM debe
// declarar con cualquier importe. Verificado el 2026-11-29 contra la AEAT. Revisar cada abril con el Manual nuevo.
export const OBLIGACION_DECLARAR = {
  ejercicio: 2025,
  trabajoUnPagador: 22000,
  trabajoVariosPagadores: 15876,
  segundoPagador: 1500,
  capitalMobiliarioYGananciasConRetencion: 1600,
  inmobiliariasImputadasLetrasSubvenciones: 1000,
  rentasEscasaCuantia: 1000,
  perdidasPatrimonialesMenoresDe: 500,
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c01-campana-declaracion-renta/quienes-estan-obligados-presentar-declaracion-irpf/delimitacion-obligacion-declarar-irpf.html',
  urlResumen: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c01-campana-declaracion-renta/quienes-estan-obligados-presentar-declaracion-irpf/contribuyentes-no-obligados-declarar-cuadro-resumen.html',
  fechaRegistro: '2026-11-29',
  verificado: true,
} as const;

// Cobertura del Fondo de Garantía de Depósitos de Entidades de Crédito para depósitos dinerarios,
// por titular y entidad. Fuente: fgd.es ("hasta 100.000 € por titular y entidad"). Verificado el
// 2026-09-23.
export const FGD_COBERTURA = {
  importe: 100000,
  url: 'https://www.fgd.es/informacion-general/que-es-el-fgd/depositos-dinerarios/',
} as const;

// Límite de reducción en la base imponible general del IRPF por aportaciones a un plan de
// pensiones individual (sistema individual, sin aportación de empresa): 1.500 €/año desde la Ley
// 11/2020. Con aportación empresarial a un plan de empleo el límite conjunto sube hasta 8.500 €
// adicionales; para autónomos que aportan a su propio plan de empleo simplificado, hasta 4.250 €
// adicionales. Al rescatarlo, todo lo cobrado (aportaciones y rendimiento) tributa como rendimiento
// del trabajo en la base general, no en la del ahorro. Fuente: AEAT, Manual práctico de Renta 2025,
// capítulo 13, reducciones por aportaciones a sistemas de previsión social. Verificado el 2026-09-24.
export const PLAN_PENSIONES = {
  limiteIndividual: 1500,
  limiteAdicionalEmpleo: 8500,
  limiteAdicionalAutonomos: 4250,
  tributaComo: 'rendimiento del trabajo en la base general del IRPF (no en la base del ahorro)',
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c13-determinacion-renta-contribuyente-sujeta-gravamen/reducciones-base-imponible-general/reducciones-aportaciones-contribuciones-sistemas-prevision-social/normas-comunes-aplicables-aportaciones-sistemas-social/cuadro-reducciones-aportaciones-contribuciones-sps.html',
  fechaRegistro: '2026-09-24',
  verificado: true,
} as const;

// Escala general del IRPF (estatal), aplicable a los rendimientos del trabajo entre otros. Vigente
// desde 2021 (Ley 11/2020). Fuente: AEAT, Manual práctico de Renta 2025, "Gravamen estatal".
// Es solo la mitad estatal: el tipo total sale de sumarle la escala autonómica de cada comunidad.
// Corregido el 2026-11-06: hasta entonces aquí estaban los tipos combinados (19 %, 24 %, 30 %...) y, al
// sumarles la autonómica, el IRPF salía casi el doble. Verificado el 2026-11-06 contra la AEAT (art. 63.1 Ley IRPF).
export const IRPF_GENERAL_ESTATAL = {
  brackets: [
    { hasta: 12450, tipo: 0.095 },
    { hasta: 20200, tipo: 0.12 },
    { hasta: 35200, tipo: 0.15 },
    { hasta: 60000, tipo: 0.185 },
    { hasta: 300000, tipo: 0.225 },
    { hasta: Infinity, tipo: 0.245 },
  ],
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-estatal.html',
} as const;

/**
 * Escala autonómica del IRPF (parte que cede el Estado a cada comunidad, sobre la misma base
 * liquidable general), ejercicio 2025. Cada comunidad de régimen común fija la suya; el resultado
 * final es la escala estatal más la autonómica de donde resida el contribuyente a 31 de diciembre.
 * No incluye País Vasco ni Navarra: tienen un sistema foral propio (Diputaciones Forales y
 * Hacienda Foral de Navarra), con normativa e importes distintos que no siguen este esquema.
 * Ceuta y Melilla no tienen comunidad autónoma propia: la DA 32.ª de la Ley del IRPF les aplica la
 * escala del art. 65 (igual a la estatal hasta 60.000 euros, 22,5 % por encima) como escala "autonómica".
 *
 * Fuente: AEAT, Manual práctico de Renta 2025, páginas de "Gravamen autonómico" de cada comunidad
 * (una URL por comunidad, más abajo). Cada tramo se ha reconstruido a partir de la cuota íntegra
 * acumulada y el ancho de cada tramo que publica la propia AEAT, verificando que los importes
 * cuadran entre sí. Verificado el 2026-09-24.
 */
export const IRPF_GENERAL_AUTONOMICO = {
  andalucia: {
    nombre: 'Andalucía',
    brackets: [
      { hasta: 13000, tipo: 0.095 },
      { hasta: 21100, tipo: 0.12 },
      { hasta: 35200, tipo: 0.15 },
      { hasta: 60000, tipo: 0.185 },
      { hasta: Infinity, tipo: 0.225 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-andalucia.html',
  },
  aragon: {
    nombre: 'Aragón',
    brackets: [
      { hasta: 13072.5, tipo: 0.095 },
      { hasta: 21210, tipo: 0.12 },
      { hasta: 36960, tipo: 0.15 },
      { hasta: 52500, tipo: 0.185 },
      { hasta: 60000, tipo: 0.205 },
      { hasta: 80000, tipo: 0.23 },
      { hasta: 90000, tipo: 0.24 },
      { hasta: 130000, tipo: 0.25 },
      { hasta: Infinity, tipo: 0.255 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-aragon.html',
  },
  asturias: {
    nombre: 'Asturias',
    brackets: [
      { hasta: 12450, tipo: 0.09 },
      { hasta: 17707.2, tipo: 0.12 },
      { hasta: 33007.2, tipo: 0.14 },
      { hasta: 53407.2, tipo: 0.192 },
      { hasta: 70000, tipo: 0.215 },
      { hasta: 90000, tipo: 0.225 },
      { hasta: 175000, tipo: 0.25 },
      { hasta: Infinity, tipo: 0.26 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-principado-asturias.html',
  },
  baleares: {
    nombre: 'Illes Balears',
    brackets: [
      { hasta: 10000, tipo: 0.09 },
      { hasta: 18000, tipo: 0.1125 },
      { hasta: 30000, tipo: 0.1425 },
      { hasta: 48000, tipo: 0.175 },
      { hasta: 70000, tipo: 0.19 },
      { hasta: 90000, tipo: 0.2175 },
      { hasta: 120000, tipo: 0.2275 },
      { hasta: 175000, tipo: 0.2375 },
      { hasta: Infinity, tipo: 0.2475 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-illes-balears.html',
  },
  canarias: {
    nombre: 'Canarias',
    brackets: [
      { hasta: 13748, tipo: 0.09 },
      { hasta: 19422, tipo: 0.115 },
      { hasta: 35924, tipo: 0.14 },
      { hasta: 57566, tipo: 0.185 },
      { hasta: 93268, tipo: 0.235 },
      { hasta: 123745, tipo: 0.25 },
      { hasta: Infinity, tipo: 0.26 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-canarias.html',
  },
  cantabria: {
    nombre: 'Cantabria',
    brackets: [
      { hasta: 13000, tipo: 0.085 },
      { hasta: 21000, tipo: 0.11 },
      { hasta: 35200, tipo: 0.145 },
      { hasta: 60000, tipo: 0.18 },
      { hasta: 90000, tipo: 0.225 },
      { hasta: Infinity, tipo: 0.245 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-cantabria.html',
  },
  castillaLaMancha: {
    nombre: 'Castilla-La Mancha',
    brackets: [
      { hasta: 12450, tipo: 0.095 },
      { hasta: 20200, tipo: 0.12 },
      { hasta: 35200, tipo: 0.15 },
      { hasta: 60000, tipo: 0.185 },
      { hasta: Infinity, tipo: 0.225 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-castilla-mancha.html',
  },
  castillaYLeon: {
    nombre: 'Castilla y León',
    brackets: [
      { hasta: 12450, tipo: 0.09 },
      { hasta: 20200, tipo: 0.12 },
      { hasta: 35200, tipo: 0.14 },
      { hasta: 53407.2, tipo: 0.185 },
      { hasta: Infinity, tipo: 0.215 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-castilla-leon.html',
  },
  cataluna: {
    nombre: 'Cataluña',
    brackets: [
      { hasta: 12500, tipo: 0.095 },
      { hasta: 22000, tipo: 0.125 },
      { hasta: 33000, tipo: 0.16 },
      { hasta: 53000, tipo: 0.19 },
      { hasta: 90000, tipo: 0.215 },
      { hasta: 120000, tipo: 0.235 },
      { hasta: 175000, tipo: 0.245 },
      { hasta: Infinity, tipo: 0.255 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-cataluna.html',
  },
  extremadura: {
    nombre: 'Extremadura',
    brackets: [
      { hasta: 12450, tipo: 0.08 },
      { hasta: 20200, tipo: 0.1 },
      { hasta: 24200, tipo: 0.16 },
      { hasta: 35200, tipo: 0.175 },
      { hasta: 60000, tipo: 0.21 },
      { hasta: 80200, tipo: 0.235 },
      { hasta: 99200, tipo: 0.24 },
      { hasta: 120200, tipo: 0.245 },
      { hasta: Infinity, tipo: 0.25 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-extremadura.html',
  },
  galicia: {
    nombre: 'Galicia',
    brackets: [
      { hasta: 12985.35, tipo: 0.09 },
      { hasta: 21068.6, tipo: 0.1165 },
      { hasta: 35200, tipo: 0.149 },
      { hasta: 60000, tipo: 0.184 },
      { hasta: Infinity, tipo: 0.225 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-galicia.html',
  },
  madrid: {
    nombre: 'Madrid',
    brackets: [
      { hasta: 13362.22, tipo: 0.085 },
      { hasta: 19004.63, tipo: 0.107 },
      { hasta: 35425.68, tipo: 0.128 },
      { hasta: 57320.4, tipo: 0.174 },
      { hasta: Infinity, tipo: 0.205 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-madrid.html',
  },
  murcia: {
    nombre: 'Murcia',
    brackets: [
      { hasta: 12450, tipo: 0.095 },
      { hasta: 20200, tipo: 0.112 },
      { hasta: 34000, tipo: 0.133 },
      { hasta: 60000, tipo: 0.179 },
      { hasta: Infinity, tipo: 0.225 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-region-murcia.html',
  },
  laRioja: {
    nombre: 'La Rioja',
    brackets: [
      { hasta: 12450, tipo: 0.08 },
      { hasta: 20200, tipo: 0.106 },
      { hasta: 35200, tipo: 0.136 },
      { hasta: 40000, tipo: 0.178 },
      { hasta: 50000, tipo: 0.183 },
      { hasta: 60000, tipo: 0.19 },
      { hasta: 120000, tipo: 0.245 },
      { hasta: Infinity, tipo: 0.27 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunidad-autonoma-rioja.html',
  },
  valencia: {
    nombre: 'Comunitat Valenciana',
    brackets: [
      { hasta: 12000, tipo: 0.09 },
      { hasta: 22000, tipo: 0.12 },
      { hasta: 32000, tipo: 0.15 },
      { hasta: 42000, tipo: 0.175 },
      { hasta: 52000, tipo: 0.2 },
      { hasta: 62000, tipo: 0.225 },
      { hasta: 72000, tipo: 0.25 },
      { hasta: 100000, tipo: 0.265 },
      { hasta: 150000, tipo: 0.275 },
      { hasta: 200000, tipo: 0.285 },
      { hasta: Infinity, tipo: 0.295 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/comunitat-valenciana.html',
  },
  ceutaMelilla: {
    nombre: 'Ceuta y Melilla',
    // DA 32.ª Ley IRPF: escala del art. 65 (9,5 % a 22,5 %) como escala "autonómica". Verificado el 2026-11-06 en la AEAT.
    // No se modela la deducción del 60 % por rentas obtenidas en Ceuta o Melilla (art. 68.4), que reduce mucho la cuota.
    brackets: [
      { hasta: 12450, tipo: 0.095 },
      { hasta: 20200, tipo: 0.12 },
      { hasta: 35200, tipo: 0.15 },
      { hasta: 60000, tipo: 0.185 },
      { hasta: Infinity, tipo: 0.225 },
    ],
    url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c15-calculo-impuesto-determinacion-cuotas-integras/gravamen-base-liquidable-general/gravamen-autonomico/especialidad-escala-autonomica-contribuyentes.html',
  },
} as const;

// Mínimo del contribuyente: parte de la base liquidable general que no tributa (contribuyente
// general, menor de 65 años, sin ascendientes ni descendientes a cargo). Con 65 o más años sube a
// 6.700 €, y con 75 o más a 8.100 €; hay importes adicionales por descendientes, ascendientes y
// discapacidad que esta calculadora no contempla. Fuente: AEAT, Manual práctico de Renta 2025,
// "Mínimo del contribuyente". Verificado el 2026-09-24.
export const IRPF_MINIMO_CONTRIBUYENTE = {
  general: 5550,
  desde65: 6700,
  desde75: 8100,
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-especifico-irpf-2025-personas-anos/minimos/minimo-personal-familiar.html',
} as const;

// Gasto deducible genérico de los rendimientos del trabajo (art. 19.2.f Ley IRPF), aplicable a
// todos los trabajadores por cuenta ajena además de las cotizaciones a la Seguridad Social. Hay
// importes mayores para movilidad geográfica o discapacidad que esta calculadora no contempla.
// Fuente: AEAT, Manual práctico de Renta 2025. Verificado el 2026-09-24.
export const IRPF_GASTO_DEDUCIBLE_TRABAJO = 2000;

/**
 * Reducción por obtención de rendimientos del trabajo (art. 20 Ley IRPF): baja el rendimiento neto
 * de quienes cobran menos, hasta desaparecer en 19.747,5 €. Solo se aplica si no se tienen otras
 * rentas (distintas del trabajo) superiores a 6.500 €. Fuente: AEAT, Manual práctico de Renta 2025,
 * "Determinación del rendimiento neto reducido". Verificado el 2026-09-24.
 */
export const IRPF_REDUCCION_TRABAJO = {
  umbral1: 14852,
  importeFijo: 7302,
  umbral2: 17673.52,
  importeUmbral2: 2364.34,
  umbralMaximo: 19747.5,
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c03-rendimientos-trabajo/rendimiento-neto-trabajo-integrar-base-imponible/fase-3-determinacion-rendimiento-neto-reducido.html',
} as const;

/** Reducción por obtención de rendimientos del trabajo, art. 20 Ley IRPF. Nunca da un resultado negativo. */
export function calcularReduccionTrabajo(rendimientoNeto: number): number {
  const r = IRPF_REDUCCION_TRABAJO;
  if (rendimientoNeto <= r.umbral1) return r.importeFijo;
  if (rendimientoNeto <= r.umbral2) return Math.max(0, r.importeFijo - 1.75 * (rendimientoNeto - r.umbral1));
  if (rendimientoNeto <= r.umbralMaximo) return Math.max(0, r.importeUmbral2 - 1.14 * (rendimientoNeto - r.umbral2));
  return 0;
}

/** Cuota resultante de aplicar unos tramos progresivos (mismo formato que IRPF_AHORRO_BRACKETS) a una base. */
export function calcularProgresivo(base: number, brackets: readonly { hasta: number; tipo: number }[]): number {
  if (base <= 0) return 0;
  let restante = base;
  let impuesto = 0;
  let limiteAnterior = 0;
  for (const tramo of brackets) {
    const anchoTramo = tramo.hasta - limiteAnterior;
    const baseTramo = Math.min(restante, anchoTramo);
    if (baseTramo <= 0) break;
    impuesto += baseTramo * tramo.tipo;
    restante -= baseTramo;
    limiteAnterior = tramo.hasta;
    if (restante <= 0) break;
  }
  return impuesto;
}

/**
 * Cotizaciones a la Seguridad Social a cargo del trabajador, Régimen General, 2026: contingencias
 * comunes, desempleo (contrato indefinido), formación profesional y el Mecanismo de Equidad
 * Intergeneracional (MEI), sobre la base de cotización mensual hasta el tope máximo. Por encima del
 * tope máximo se aplica además la cotización adicional de solidaridad (tramos progresivos, Ley
 * 21/2021 y desarrollo anual), a cargo también mayoritariamente de la empresa.
 * Fuente: BOE, Orden PJC/297/2026, de 30 de marzo (contingencias comunes, MEI, solidaridad y tope
 * máximo); desempleo y formación profesional mantienen los tipos de años anteriores al no haberse
 * aprobado una ley de Presupuestos para 2026 (verificado también contra una segunda fuente, Gábilos,
 * tablas de cotización 2026). Verificado el 2026-09-24.
 */
export const SS_TRABAJADOR = {
  contingenciasComunes: 0.047,
  desempleoIndefinido: 0.0155,
  formacionProfesional: 0.001,
  mei: 0.0015,
  baseMaximaMensual: 5101.2,
  solidaridad: [
    { hastaExceso: 510.12, tipo: 0.0019 },
    { hastaExceso: 2550.6, tipo: 0.0021 },
    { hastaExceso: Infinity, tipo: 0.0024 },
  ],
  url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-7296',
} as const;

/** Cotización mensual del trabajador (Régimen General) para un salario bruto mensual dado. */
export function calcularCotizacionSSMensual(brutoMensual: number): number {
  const s = SS_TRABAJADOR;
  const tipoBase = s.contingenciasComunes + s.desempleoIndefinido + s.formacionProfesional + s.mei;
  const baseCotizable = Math.min(brutoMensual, s.baseMaximaMensual);
  let cuota = baseCotizable * tipoBase;

  const exceso = Math.max(0, brutoMensual - s.baseMaximaMensual);
  let restante = exceso;
  let limiteAnterior = 0;
  for (const tramo of s.solidaridad) {
    const anchoTramo = tramo.hastaExceso - limiteAnterior;
    const baseTramo = Math.min(restante, anchoTramo);
    if (baseTramo <= 0) break;
    cuota += baseTramo * tramo.tipo;
    restante -= baseTramo;
    limiteAnterior = tramo.hastaExceso;
    if (restante <= 0) break;
  }
  return cuota;
}

// Artículos con ejemplos resueltos que usan los tipos del ahorro (19%, 21%, 23%) escritos en el
// texto: si cambian los tramos, revisar como-tributan-los-fondos-de-inversion-en-espana,
// ter-fondo-que-es, rentabilidad-neta-fondo-indexado, interes-compuesto-explicado-con-ejemplos
// y la portada (src/pages/index.astro), además de este archivo.

/** Calcula el impuesto total sobre una ganancia aplicando los tramos progresivos del ahorro. */
export function calcularImpuestoAhorro(ganancia: number): number {
  if (ganancia <= 0) return 0;

  let restante = ganancia;
  let impuesto = 0;
  let limiteAnterior = 0;

  for (const tramo of IRPF_AHORRO_BRACKETS) {
    const anchoTramo = tramo.hasta - limiteAnterior;
    const baseTramo = Math.min(restante, anchoTramo);
    if (baseTramo <= 0) break;
    impuesto += baseTramo * tramo.tipo;
    restante -= baseTramo;
    limiteAnterior = tramo.hasta;
    if (restante <= 0) break;
  }

  return impuesto;
}

/**
 * Impuesto de Transmisiones Patrimoniales (ITP) para la compra de vivienda usada, tipo general
 * (sin las bonificaciones para vivienda habitual, jóvenes, familia numerosa, discapacidad, VPO o
 * zonas rurales que casi todas las comunidades ofrecen y que pueden bajarlo bastante: conviene
 * comprobar con la comunidad autónoma correspondiente si se cumplen sus requisitos). Donde hay
 * tramos, es una escala progresiva igual que la del IRPF: cada tramo de precio paga su tipo, no
 * todo el precio al tipo del tramo en el que cae. Vivienda nueva no lleva ITP, sino IVA (10%, 4%
 * si es VPO) más AJD, no incluido aquí.
 *
 * No es una cifra tan estable ni tan centralizada como el IRPF (no hay un manual único de la
 * AEAT: cada comunidad publica su propia normativa y las agencias inmobiliarias resumen), así que
 * se ha verificado cruzando dos fuentes especializadas independientes entre sí, con especial
 * atención a cambios recientes (la Comunitat Valenciana bajó del 10% al 9% el 1 de junio de 2026).
 * Verificado el 2026-09-24 y CORREGIDO el 2026-10-06 tras contrastar cada comunidad con Guía Fiscal
 * ("Datos 2026", por comunidad) y con Taxdown. Correcciones del 2026-10-06: Cataluña pasó a 10% hasta
 * 600.000 €, 11% hasta 900.000 €, 12% hasta 1,5 millones y 13% a partir de ahí (Decreto-ley 5/2025, desde el
 * 27-06-2025); Castilla y León, 8% hasta 250.000 € y 10% por encima; Murcia, 7,75% (Ley 3/2025, desde el
 * 25-07-2025); País Vasco, 4% en vivienda usada (régimen foral, los tres territorios). Cantabria: se
 * mantiene el 9% general; ojo, desde la Ley 5/2026 la vivienda HABITUAL tributa al 7% hasta 300.000 € (y 9%
 * el exceso), que aquí no se modela por ser un tipo condicionado a la residencia. Ceuta y Melilla (6%):
 * AEAT, "Base imponible y tipos en Ceuta y Melilla". Revisar cada año, varias comunidades cambian el ITP
 * en sus presupuestos. Nota: varios comparadores web publican cifras distintas (p. ej. Galicia o Valencia
 * al 10%): no fiarse de un solo agregador.
 */
export const ITP_VIVIENDA_USADA = {
  andalucia: { nombre: 'Andalucía', brackets: [{ hasta: Infinity, tipo: 0.07 }] },
  aragon: {
    nombre: 'Aragón',
    brackets: [
      { hasta: 400000, tipo: 0.08 },
      { hasta: 450000, tipo: 0.085 },
      { hasta: 500000, tipo: 0.09 },
      { hasta: 750000, tipo: 0.095 },
      { hasta: Infinity, tipo: 0.1 },
    ],
  },
  asturias: {
    nombre: 'Asturias',
    brackets: [
      { hasta: 300000, tipo: 0.08 },
      { hasta: 500000, tipo: 0.09 },
      { hasta: Infinity, tipo: 0.1 },
    ],
  },
  baleares: {
    nombre: 'Illes Balears',
    brackets: [
      { hasta: 400000, tipo: 0.08 },
      { hasta: 600000, tipo: 0.09 },
      { hasta: 1000000, tipo: 0.1 },
      { hasta: 2000000, tipo: 0.12 },
      { hasta: Infinity, tipo: 0.13 },
    ],
  },
  canarias: { nombre: 'Canarias', brackets: [{ hasta: Infinity, tipo: 0.065 }] },
  cantabria: { nombre: 'Cantabria', brackets: [{ hasta: Infinity, tipo: 0.09 }] },
  castillaLaMancha: { nombre: 'Castilla-La Mancha', brackets: [{ hasta: Infinity, tipo: 0.09 }] },
  castillaYLeon: {
    nombre: 'Castilla y León',
    brackets: [
      { hasta: 250000, tipo: 0.08 },
      { hasta: Infinity, tipo: 0.1 },
    ],
  },
  cataluna: {
    nombre: 'Cataluña',
    brackets: [
      { hasta: 600000, tipo: 0.1 },
      { hasta: 900000, tipo: 0.11 },
      { hasta: 1500000, tipo: 0.12 },
      { hasta: Infinity, tipo: 0.13 },
    ],
  },
  extremadura: {
    nombre: 'Extremadura',
    brackets: [
      { hasta: 360000, tipo: 0.08 },
      { hasta: 600000, tipo: 0.1 },
      { hasta: Infinity, tipo: 0.11 },
    ],
  },
  galicia: { nombre: 'Galicia', brackets: [{ hasta: Infinity, tipo: 0.08 }] },
  madrid: { nombre: 'Madrid', brackets: [{ hasta: Infinity, tipo: 0.06 }] },
  murcia: { nombre: 'Murcia', brackets: [{ hasta: Infinity, tipo: 0.0775 }] },
  laRioja: { nombre: 'La Rioja', brackets: [{ hasta: Infinity, tipo: 0.07 }] },
  valencia: {
    nombre: 'Comunitat Valenciana',
    brackets: [
      { hasta: 1000000, tipo: 0.09 },
      { hasta: Infinity, tipo: 0.11 },
    ],
  },
  navarra: { nombre: 'Navarra', brackets: [{ hasta: Infinity, tipo: 0.06 }] },
  paisVasco: { nombre: 'País Vasco', brackets: [{ hasta: Infinity, tipo: 0.04 }] },
  ceuta: { nombre: 'Ceuta', brackets: [{ hasta: Infinity, tipo: 0.06 }] },
  melilla: { nombre: 'Melilla', brackets: [{ hasta: Infinity, tipo: 0.06 }] },
} as const;

export const ITP_VIVIENDA_USADA_FUENTES: { label: string; url: string }[] = [
  { label: 'Guía Fiscal: ITP por comunidades autónomas, datos 2026', url: 'https://guiafiscal.es/patrimonio/itp/' },
  { label: 'AEAT: ITP en Ceuta y Melilla, base imponible y tipos', url: 'https://sede.agenciatributaria.gob.es/Sede/declaraciones-informativas-otros-impuestos-tasas/impuesto-sobre-transmisiones-patrimoniales-actos-juridicos/itp-ajd-transmisiones-derechos-reales-fianzas/base-imponible-tipos-ceuta-melilla.html' },
];

// Estimación (no una cifra oficial única) de notaría, registro de la propiedad y gestoría al
// comprar una vivienda: estos aranceles sí están regulados por el Estado (Real Decreto 1426/1989 y
// 1427/1989) pero dependen del precio, si hay hipoteca, el número de páginas de la escritura y
// otros factores, así que no hay un porcentaje único válido para todos los casos. Se usa aquí una
// cifra orientativa habitual en el sector (en torno a 1.000-1.500 € en total para una vivienda de
// precio medio, aproximada como un 1% del precio para que escale). Es una estimación, no una cifra
// VERIFICAR con fuente oficial: se advierte así en la propia calculadora.
export const GASTOS_NOTARIA_REGISTRO_GESTORIA_PCT = 0.01;

/** ITP de una vivienda usada en una comunidad, aplicando la escala igual que el IRPF. */
export function calcularITP(precio: number, comunidad: keyof typeof ITP_VIVIENDA_USADA): number {
  return calcularProgresivo(precio, ITP_VIVIENDA_USADA[comunidad].brackets);
}

// Límites legales a la compensación o comisión por reembolso anticipado de un préstamo
// hipotecario (Ley 5/2019, de 15 de marzo, reguladora de los contratos de crédito inmobiliario,
// artículo 23, apartados 5 y 7). Son MÁXIMOS, además acotados por la pérdida financiera real del
// banco (art. 23.8), así que lo que cobre un banco puede ser menor o cero. En préstamos variables
// las dos opciones son excluyentes entre sí y la elige el contrato; porcentajes sobre el capital
// reembolsado. Verificado el 2026-10-05 en el texto consolidado del BOE (última actualización
// publicada el 02/10/2026): https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814
export const COMISION_AMORTIZACION_ANTICIPADA = {
  variable: {
    opcionCincoAnios: { anios: 5, limitePct: 0.15 },
    opcionTresAnios: { anios: 3, limitePct: 0.25 },
  },
  fijo: { primerosAnios: 10, limitePrimerosPct: 2, limiteDespuesPct: 1.5 },
  fuente: 'BOE, Ley 5/2019, de 15 de marzo, reguladora de los contratos de crédito inmobiliario, artículo 23',
  url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814',
  fechaRegistro: '2026-10-05',
  verificado: true,
} as const;

// Cambio de hipoteca variable a fija (o con un primer periodo fijo de al menos 3 años), por novación con el
// mismo banco o por subrogación a otro (Ley 5/2019, art. 23.6): durante los 3 primeros años del préstamo la
// comisión no puede superar la pérdida financiera del banco, con el límite del 0,05 % del capital que se
// reembolse; sin reembolso de capital en la novación, ninguna; pasados los 3 primeros años, ninguna.
// Verificado el 2026-10-21 en el texto consolidado del BOE (última actualización publicada el 07/10/2026).
export const COMISION_CAMBIO_A_FIJO = {
  aniosConLimite: 3,
  limitePct: 0.05,
  fuente: 'BOE, Ley 5/2019, de 15 de marzo, reguladora de los contratos de crédito inmobiliario, artículo 23.6',
  url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814',
  fechaRegistro: '2026-10-21',
  verificado: true,
} as const;

/**
 * Cotización de autónomos (RETA) 2026, por rendimientos netos mensuales. Verificado el 2026-10-06 contra el
 * BOE: Orden PJC/297/2026, art. 18 (tablas reducida y general, base máxima 5.101,20 €, contingencias
 * comunes 28,30 %, profesionales 1,30 %, MEI 0,90 %) y art. de cese de actividad (0,90 %). Formación
 * profesional 0,10 % y total 31,5 % contrastados con comparadores (Billin, Declarando): las cuotas
 * mínimas calculadas (base × 31,5 %) coinciden con ambas tablas. Cada tramo: `hasta` es el límite
 * superior de rendimientos netos mensuales (inclusivo salvo `exclusivo`). La deducción del 7 % por gastos
 * genéricos se aplica a los rendimientos antes de buscar el tramo (art. 308 LGSS, 3 % si es societario).
 * Revisar cada enero con la nueva orden de cotización.
 */
export const RETA_2026 = {
  tipoTotal: 0.315,
  desglose: [
    { concepto: 'Contingencias comunes', tipo: 0.283 },
    { concepto: 'Contingencias profesionales', tipo: 0.013 },
    { concepto: 'Cese de actividad', tipo: 0.009 },
    { concepto: 'Formación profesional', tipo: 0.001 },
    { concepto: 'MEI (equidad intergeneracional)', tipo: 0.009 },
  ],
  deduccionGastosGenericos: 0.07,
  tarifaPlanaMensual: 80,
  tramos: [
    { tabla: 'Reducida', n: 1, hasta: 670, baseMin: 653.59, baseMax: 718.94 },
    { tabla: 'Reducida', n: 2, hasta: 900, baseMin: 718.95, baseMax: 900 },
    { tabla: 'Reducida', n: 3, hasta: 1166.7, exclusivo: true, baseMin: 849.67, baseMax: 1166.7 },
    { tabla: 'General', n: 1, hasta: 1300, baseMin: 950.98, baseMax: 1300 },
    { tabla: 'General', n: 2, hasta: 1500, baseMin: 960.78, baseMax: 1500 },
    { tabla: 'General', n: 3, hasta: 1700, baseMin: 960.78, baseMax: 1700 },
    { tabla: 'General', n: 4, hasta: 1850, baseMin: 1143.79, baseMax: 1850 },
    { tabla: 'General', n: 5, hasta: 2030, baseMin: 1209.15, baseMax: 2030 },
    { tabla: 'General', n: 6, hasta: 2330, baseMin: 1274.51, baseMax: 2330 },
    { tabla: 'General', n: 7, hasta: 2760, baseMin: 1356.21, baseMax: 2760 },
    { tabla: 'General', n: 8, hasta: 3190, baseMin: 1437.91, baseMax: 3190 },
    { tabla: 'General', n: 9, hasta: 3620, baseMin: 1519.61, baseMax: 3620 },
    { tabla: 'General', n: 10, hasta: 4050, baseMin: 1601.31, baseMax: 4050 },
    { tabla: 'General', n: 11, hasta: 6000, baseMin: 1732.03, baseMax: 5101.2 },
    { tabla: 'General', n: 12, hasta: Infinity, baseMin: 1928.1, baseMax: 5101.2 },
  ] as { tabla: string; n: number; hasta: number; exclusivo?: boolean; baseMin: number; baseMax: number }[],
  fuentes: [
    { label: 'BOE: Orden PJC/297/2026 de cotización 2026 (art. 18, autónomos)', url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-7296' },
    { label: 'Seguridad Social: cotización de autónomos por ingresos reales', url: 'https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/36537' },
  ],
} as const;

/** Tramo de cotización de autónomos para unos rendimientos netos mensuales (ya con la deducción aplicada). */
export function tramoRETA(rendimientoNetoMensual: number) {
  return (
    RETA_2026.tramos.find((t) => (t.exclusivo ? rendimientoNetoMensual < t.hasta : rendimientoNetoMensual <= t.hasta)) ??
    RETA_2026.tramos[RETA_2026.tramos.length - 1]
  );
}

/**
 * IRPF de los alquileres de vivienda (propietario que alquila). Verificado el 2026-10-08 contra la AEAT,
 * Manual práctico de Renta 2025: "Arrendamiento de inmuebles destinados a vivienda" (reducciones del art. 23.2
 * Ley del IRPF) y "Rendimiento neto reducido" (gastos deducibles, amortización del 3 %, límite de reparaciones).
 * Contratos desde el 26-05-2023: 50 % general; 60 % si la vivienda se rehabilitó en los 2 años previos; 70 % si es
 * la primera vez que se alquila en zona tensionada a un inquilino de 18 a 35 años (o alquiler social); 90 % si el
 * mismo arrendador firma nuevo contrato en zona tensionada bajando la renta más de un 5 %. Contratos anteriores:
 * 60 %. No aplica a alquiler turístico ni de temporada. El gasto de reparación y conservación no puede superar los
 * ingresos íntegros del inmueble (el exceso se arrastra 4 años).
 */
export const ALQUILER_IRPF = {
  amortizacion: 0.03,
  reducciones: [
    { id: 'ninguna', pct: 0, etiqueta: 'Sin reducción (alquiler turístico o de temporada)' },
    { id: 'r50', pct: 0.5, etiqueta: '50 % (caso general, contratos desde mayo de 2023)' },
    { id: 'r60', pct: 0.6, etiqueta: '60 % (rehabilitación reciente, o contrato anterior a mayo de 2023)' },
    { id: 'r70', pct: 0.7, etiqueta: '70 % (primer alquiler en zona tensionada a joven de 18 a 35 años, o alquiler social)' },
    { id: 'r90', pct: 0.9, etiqueta: '90 % (nuevo contrato en zona tensionada con rebaja de renta de más del 5 %)' },
  ],
  url: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c04-rendimientos-capital-inmobiliario/reducciones-rendimiento-neto/arrendamiento-inmuebles-destinados-vivienda.html',
  urlCalculo: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c04-rendimientos-capital-inmobiliario/rendimiento-neto-reducido.html',
} as const;

/**
 * Real Decreto-ley 29/2026, de 6 de octubre (BOE núm. 249, de 7-10-2026, BOE-A-2026-20823), en vigor desde el
 * 8-10-2026. CONVALIDADO por la Diputación Permanente del Congreso el 12-11-2026 (Resolución de 12 de noviembre
 * de 2026, BOE-A-2026-23755, comprobada en el BOE el 2026-11-26). Cifras verificadas el 2026-10-26 en el texto del BOE.
 * VERIFICAR: pendiente de la confirmación de David.
 *
 * Art. 6.Segundo.Dos: nueva redacción del art. 23.2 de la Ley del IRPF (reducción del alquiler de vivienda
 * habitual). Solo para contratos firmados después del 1-12-2026: la nueva disposición transitoria 38.ª
 * (art. 6.Segundo.Catorce) mantiene la reducción de la redacción vigente a 31-12-2025 (ALQUILER_IRPF) para
 * los contratos firmados entre la entrada en vigor de la Ley 12/2023 y el 1-12-2026. El arrendador no
 * puede ser gran tenedor (art. 3.k Ley 12/2023) para las reducciones de las letras a) y b). Si varios casos
 * encajan, se aplica la reducción mayor.
 */
export const ALQUILER_IRPF_RDL_29_2026 = {
  // a) Nuevo contrato de una vivienda ya alquilada antes, con renta inicial rebajada más de un 5 %.
  nuevoContratoRebajaMas5: {
    mismoInquilinoTrasPlazoOIndice: 1, // mismo inquilino tras 5 años o prórrogas, u otro con renta bajo el índice
    zonaTensionadaJoven: 0.95, // zona tensionada e inquilino de 18 a 35 años
    zonaTensionada: 0.9,
    joven: 0.85, // inquilino de 18 a 35 años
    resto: 0.7,
  },
  nuevoContratoSinSubida: 0.5, // renta inicial no superior a la última del contrato anterior
  // Renta inicial más alta que la del contrato anterior: la reducción baja con la subida.
  nuevoContratoConSubida: [
    { subidaHasta: 0.05, pct: 0.4 },
    { subidaHasta: 0.1, pct: 0.3 },
    { subidaHasta: 0.15, pct: 0.25 },
    { subidaHasta: 0.2, pct: 0.2 },
    { subidaHasta: Infinity, pct: 0.15 },
  ],
  // b) Primera vez que se alquila la vivienda.
  primerAlquiler: {
    rentaBajoIndice: 1,
    zonaTensionadaJoven: 0.95,
    zonaTensionada: 0.9,
    joven: 0.85,
    rentaIgualOSobreIndice: 0.5,
  },
  administracionOAlquilerSocial: 0.7, // c)
  rehabilitacion: 0.6, // d) rehabilitación terminada en los 2 años anteriores
  prorrogaTacitaBajoIndice: 0.8, // prórroga tácita del art. 10.1 LAU con renta bajo el índice, sin gran tenedor
  fechaCorteContratos: '2026-12-01',
  url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20823',
  urlConvalidacion: 'https://www.congreso.es/es/proposiciones-de-ley?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=130%2F000060',
  fechaRegistro: '2026-11-26',
  verificado: false,
} as const;

/**
 * Deducción estatal por alquiler de la vivienda habitual (nuevo art. 68.6 de la Ley del IRPF, añadido por el
 * art. 6.Segundo.Cuatro del Real Decreto-ley 29/2026, "con efectos desde la entrada en vigor" del decreto,
 * 8-10-2026). Mismas advertencias que ALQUILER_IRPF_RDL_29_2026 (convalidado el 12-11-2026). 10 % de lo pagado
 * por el alquiler si la base imponible es inferior a 33.007,20 €. Base máxima: 11.630 € con base imponible de
 * hasta 23.007,20 €; entre 23.007,20 y 33.007,20 €, 11.630 menos 1,163 por la diferencia con 23.007,20. No se
 * aplica si el contribuyente o su unidad familiar tienen, durante al menos la mitad del año, otra vivienda a menos
 * de 50 km (salvo resolución que impida usarla). Verificado el 2026-10-26 en el BOE. VERIFICAR.
 */
export const DEDUCCION_ALQUILER_RDL_29_2026 = {
  porcentaje: 0.1,
  baseImponibleLimite: 33007.2,
  baseImponibleTramoPleno: 23007.2,
  baseMaxima: 11630,
  factorReduccion: 1.163,
  url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20823',
  fechaRegistro: '2026-10-26',
  verificado: false,
} as const;

/** Deducción del art. 68.6 (RDL 29/2026) para una base imponible y un alquiler anual pagado. */
export function calcularDeduccionAlquilerRDL29(baseImponible: number, alquilerAnual: number): number {
  const D = DEDUCCION_ALQUILER_RDL_29_2026;
  if (baseImponible >= D.baseImponibleLimite || alquilerAnual <= 0) return 0;
  const baseMax =
    baseImponible <= D.baseImponibleTramoPleno
      ? D.baseMaxima
      : D.baseMaxima - D.factorReduccion * (baseImponible - D.baseImponibleTramoPleno);
  return Math.max(0, Math.min(alquilerAnual, baseMax)) * D.porcentaje;
}

/**
 * Ayudas estatales a la vivienda para jóvenes, Plan Estatal de Vivienda 2026-2030. Verificado el 2026-10-06
 * contra el BOE: Real Decreto 326/2026, de 22 de abril (BOE-A-2026-8872), arts. 133 y 137 (ayuda al alquiler
 * para la emancipación), 141 y 143 (compra en municipios pequeños) y 148 (alquiler con opción a compra).
 * IPREM 2026: 600 €/mes, 8.400 €/año en 14 pagas (prorrogado desde 2023). Las ayudas las convocan y pagan las
 * comunidades autónomas, así que que existan en el plan no significa que haya convocatoria abierta.
 */
export const AYUDAS_VIVIENDA_JOVENES = {
  iprem14PagasAnual: 8400,
  edadMaxima: 35,
  limiteIngresosVecesIprem: 5,
  alquiler: {
    ayudaMaxViviendaMes: 300,
    ayudaMaxHabitacionMes: 200,
    porcentajeMaxRenta: 0.6,
    rentaMaxViviendaMes: 1000,
    rentaMaxHabitacionMes: 600,
    rentaMaxViviendaMesMunicipioPequeno: 500,
    rentaMaxHabitacionMesMunicipioPequeno: 250,
    duracionAnios: 2,
    prorrogaAnios: 2,
  },
  compraMunicipioPequeno: {
    ayudaMax: 15000,
    porcentajeMaxCoste: 0.2,
    habitantesMax: 10000,
    anosResidenciaMinima: 5,
  },
  opcionCompra: { ayudaMaxRentasEImporte: 33600, extra80: 26880, anosMax: 4 },
  url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-8872',
} as const;

// IPC de España (INE), último dato mensual definitivo. Es el único sitio donde se escribe: los artículos y
// el glosario que citan la inflación (inflacion-que-interes-necesitas-para-no-perder, subida-sueldo-ipc-poder-adquisitivo,
// cuanto-ahorrar-al-mes-segun-sueldo, glosario inflacion y deposito-a-plazo) lo leen de aquí. Se actualiza cada
// mes, hacia el día 12 a 15, tras la nota de prensa del INE (registro en src/config/caducidades.json, id "ipc-espana").
// Fuente: INE, nota de prensa "Índice de Precios de Consumo" de septiembre de 2026 (14 de octubre de 2026): tasa anual
// del IPC general 4,9 %, subyacente 3,1 % e IPCA 5,0 %. Verificado el 2026-10-30.
export const IPC_ESPANA = {
  /** Mes al que se refiere el dato (AAAA-MM). */
  mes: '2026-11',
  mesTexto: 'noviembre de 2026',
  /** Tasa anual del IPC general, en %. */
  general: 4.0,
  /** Tasa anual de la inflación subyacente, en %. */
  subyacente: 2.6,
  /** Tasa anual del IPC armonizado (IPCA), en %. */
  armonizado: 4.1,
  publicado: '2026-12-15',
  publicadoTexto: '15 de diciembre de 2026',
  fuente: 'INE, Índice de Precios de Consumo',
  url: 'https://www.ine.es/dyngs/Prensa/IPC1126.htm',
  verificado: '2026-12-18',
} as const;
