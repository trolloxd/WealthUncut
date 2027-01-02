# Registro de actualizaciones de datos

Lo escribe la rutina diaria de actualización (`ACTUALIZACION-PROCEDIMIENTO.md`, apartado 4), lo más nuevo arriba. Una entrada por día:
qué se actualizó (con fuente y commit), qué se verificó sin cambios, qué no pudo verificarse y qué queda para David.

## 2027-01-02
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2027-01-02.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,75 de 2027-01-02, euro/dólar 1,0585 y euro/libra 0,833 de 2026-12-31, €STR de 2026-12-30, bonos de 2026-12-29).
- Verificado sin cambios: comprobador de frescura OK (BCE, euríbor 2026-11, cuentas 2026-12-28, portada).
- Solo informar (no es de esta rutina): `cola-articulos` por vencer (2 programados; la reposición actúa con menos de 7).
- Próximos 14 días: mercados-edicion (desde 2027-01-03), euríbor de enero (2027-01-04), cuentas (2027-01-05), newsletter (2027-01-04), fondos, carteras y modelo 720 (2027-01-15). Calendario fiscal 2027: sustituir las fechas previstas por las oficiales cuando la AEAT las publique.
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos); el resto al día.

## 2027-01-01
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2027-01-01.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,75 de 2027-01-01, euro/dólar 1,0585 y euro/libra 0,833 de 2026-12-31, €STR de 2026-12-30, bonos de 2026-12-29).
- Verificado sin cambios: euríbor (2026-11), cuentas (2026-12-28), portada en producción, IPC, cifras fiscales, calendario fiscal.
- Solo informar (no es de esta rutina): `cola-articulos` por vencer (2 programados; la reposición actúa con menos de 7).
- Próximos 14 días: mercados-edicion (desde 2027-01-03), euríbor de enero (desde 2027-01-04), cuentas y ofertas con fecha, histórico, newsletter, fondos y carteras y modelo 720 (desde 2027-01-15). Calendario fiscal 2027: sustituir las fechas previstas por las oficiales cuando la AEAT publique su calendario.
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos); el resto al día.

## 2026-12-31
- Actualizado: nada (el BCE ya tenía la instantánea de hoy y no había nada vencido que pudiera corregirse).
- Verificado sin cambios: BCE, euro/dólar, euríbor (2026-11), cuentas (2026-12-28), portada en producción, IPC, cifras fiscales, calendario fiscal.
- Solo informar (no es de esta rutina): `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7).
- Próximos 14 días: mercados-edicion, euríbor de enero (desde 2027-01-04), cuentas y ofertas con fecha, histórico, newsletter.
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos); el resto al día.

## 2026-12-30
- Actualizado: nada (la instantánea del BCE de 2026-12-30 ya estaba publicada; dfr 2,75).
- Verificado sin cambios: BCE, euríbor (2026-11), cuentas (2026-12-28), portada en producción, IPC, cifras fiscales, calendario fiscal.
- Solo informar (no es de esta rutina): `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7). La edición de `/mercados/` de hoy ya existe.
- Próximos 14 días: mercados-edicion, euríbor de enero (desde 2027-01-04), cuentas y ofertas con fecha, histórico, newsletter.
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos); el resto al día.

## 2026-12-29
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-29.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,75 de 2026-12-29, euro/dólar 1,0677 y euro/libra 0,83538 de 2026-12-28, €STR y bonos de 2026-12-24).
- Verificado sin cambios: euríbor (2026-11), cuentas (2026-12-28), portada en producción, IPC, cifras fiscales, calendario fiscal.
- Solo informar (no es de esta rutina): `mercados-edicion` VENCIDO (última edición 2026-12-24, hace 5 días; sin ediciones 25 a 29) y `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7).
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: VENCIDO (mercados-edicion); POR VENCER (cola-articulos); el resto al día.

## 2026-12-28
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-28.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,75 de 2026-12-28, €STR y bonos de 2026-12-23).
- Verificado sin cambios: euríbor (2026-11), cuentas (2026-12-28), portada en producción, IPC, cifras fiscales, calendario fiscal.
- Solo informar (no es de esta rutina): `mercados-edicion` VENCIDO (última edición 2026-12-24, hace 4 días; sin ediciones 25 a 28) y `cola-articulos` por vencer (4 programados).
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: VENCIDO (mercados-edicion); POR VENCER (cola-articulos); el resto al día.

## 2026-12-27
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-27.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,75 de 2026-12-27, euro/dólar 1,0695 y euro/libra 0,83718 de 2026-12-24, €STR y bonos de 2026-12-23).
- Verificado sin cambios: euríbor (2026-11), cuentas (2026-12-21), portada en producción, IPC, cifras fiscales, calendario fiscal.
- Solo informar (no es de esta rutina): `mercados-edicion` VENCIDO (última edición 2026-12-24, hace 3 días; la rutina de mercados no ha publicado 25 y 26) y `cola-articulos` por vencer (2 programados; la reposición actúa con menos de 7).
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: VENCIDO (mercados-edicion); POR VENCER (cola-articulos); el resto al día.

## 2026-12-26
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-26.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,75 de 2026-12-26, €STR y bonos de 2026-12-23).
- Verificado sin cambios: euríbor (2026-11), cuentas (2026-12-21), portada en producción, IPC, cifras fiscales, calendario fiscal.
- Solo informar (no es de esta rutina): `mercados-edicion` por vencer (última edición 2026-12-24) y `cola-articulos` por vencer (2 programados; la reposición actúa con menos de 7).
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (mercados-edicion, cola-articulos); el resto al día.

## 2026-12-25
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-25.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,75 de 2026-12-25, euro/dólar 1,0695 y euro/libra 0,83718 de 2026-12-24, €STR y bonos de 2026-12-23).
- Verificado sin cambios: euríbor (2026-11), cuentas (2026-12-21), IPC, cifras fiscales, calendario fiscal.
- No pudo verificarse: portada en producción (HTTP 403 desde el entorno de la rutina, no es un fallo del sitio).
- Solo informar (no es de esta rutina): `cola-articulos` por vencer (2 programados; la reposición actúa con menos de 7).
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos); el resto al día.

## 2026-12-24
- Actualizado: nada (los datos de esta rutina están al día; la instantánea del BCE del 2026-12-24 ya existía y regenerada es idéntica salvo la marca de tiempo).
- Verificado sin cambios: BCE (2026-12-24), euro/dólar (2026-12-23), euríbor (2026-11), cuentas (2026-12-21), portada en producción, cifras fiscales, calendario fiscal.
- Solo informar (no es de esta rutina): `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7). La edición de mercados del 2026-12-24 ya está publicada.
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos); el resto al día.

## 2026-12-23
- Actualizado: `bce-otras-series`: `src/data/mercados/2026-12-23.json` regenerado con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,75 desde 2026-12-23, coincide con la subida del BCE ya recogida en la edición del 18/12; euro/dólar 1,0690 y euro/libra y euro/yen de 2026-12-22, €STR y bonos de 2026-12-21).
- Verificado sin cambios: euríbor (2026-11), cuentas (2026-12-21), IPC, cifras fiscales, calendario fiscal, portada en producción.
- Solo informar (no es de esta rutina): `mercados-edicion` VENCIDA (última edición 2026-12-18, 5 días; la rutina de mercados no publica) y `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7).
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: VENCIDO (mercados-edicion), POR VENCER (cola-articulos); el resto al día.

## 2026-12-22
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-22.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,50 de 2026-12-22, euro/dólar 1,0707 de 2026-12-21, €STR y bonos de 2026-12-18).
- Verificado sin cambios: BCE, euro/dólar, euríbor (2026-11), cuentas (2026-12-21), portada en producción, resto de cifras fiscales y calendario.
- Solo informar (no es de esta rutina): `mercados-edicion` VENCIDA (última verificación 2026-12-18, 4 días; la rutina de mercados no publica desde entonces) y `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7).
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: VENCIDO (mercados-edicion), POR VENCER (cola-articulos); el resto al día.

## 2026-12-21
- Actualizado: nada (los datos de esta rutina están al día).
- Verificado sin cambios: BCE (2026-12-19; el BCE ya publica el del 21/12, que aún no tiene instantánea porque es lunes temprano), euro/dólar, euríbor (2026-11), cuentas (revisadas hoy, 2026-12-21), portada en producción, calendario fiscal (oficial desde el 2026-12-20).
- Solo informar (no es de esta rutina): `mercados-edicion` VENCIDA (última edición 2026-12-18, faltan 19, 20 y 21; la rutina de mercados no ha publicado) y `cola-articulos` por vencer (4 programados).
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: VENCIDO (mercados-edicion), POR VENCER (cola-articulos); el resto al día.

## 2026-12-20
- Actualizado: `calendario-fiscal`: el Calendario del contribuyente 2027 de la AEAT (actualizado el 16/12/2026) ya está publicado. Pasan de `previsto` a `oficial` el 20/01 (111 y 115, cuarto trimestre), el 01/02 (130/131 y 303, cuarto trimestre; el 30/01 es sábado), el 20/04 y el 20/07 (trimestres 1 y 2). Se añade la campaña de la Renta 2026: presentación por internet del 6/04 al 30/06/2027, domiciliación hasta el 25/06 (https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente/calendario-contribuyente-2027/recuerde/fechas-campana-renta-patrimonio.html). `CALENDARIO_REVISADO` = 2026-12-20; textos de la página y pruebas ajustados. `npm test` (107) y `npm run build` sin errores.
- Verificado sin cambios: BCE (2026-12-19), euro/dólar, euríbor (2026-11), cuentas (2026-12-14), resto del registro al día.
- Solo informar: `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7); `mercados-edicion` por vencer (última verificación 2026-12-18), no es de esta rutina.
- Pendiente de David: `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos, mercados-edicion); el resto al día.

## 2026-12-19
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-19.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,50 de 2026-12-19, euro/dólar 1,0704 de 2026-12-18, €STR y bonos de 2026-12-17).
- Solo informar: `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7).
- Pendiente de David: calendario fiscal 2027 (AEAT, desde el 20/12), `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos); el resto al día.

## 2026-12-18
- Actualizado: `ipc-espana`: IPC de noviembre de 2026 (general 4,0 %, subyacente 2,6 %, IPCA 4,1 %, publicado el 15/12/2026) desde la nota de prensa del INE (https://www.ine.es/dyngs/Prensa/IPC1126.htm). Cifras coherentes con octubre (4,9 / 3,1 / 4,9 menos los descensos que cita la nota). Textos fijos de `subida-sueldo-ipc-poder-adquisitivo` (resumen 1,9 %, fila de noviembre, narrativa), `inflacion-que-interes-necesitas-para-no-perder` y `cuanto-ahorrar-al-mes-segun-sueldo` ajustados; se retira «la más alta desde febrero de 2023».
- No pudo contrastarse con la API del INE: `servicios.ine.es` bloqueado por la red de la sesión; la verificación se apoya solo en la nota de prensa oficial. No se verificó la frase de Eurostat (zona euro), que ya no figura en el artículo.
- Verificado sin cambios: BCE (2026-12-18), euro/dólar, euríbor (2026-11), cuentas (2026-12-14) y resto del registro.
- Solo informar: `cola-articulos` por vencer (3 programados; la reposición actúa con menos de 7).
- Pendiente de David: calendario fiscal 2027 (AEAT, desde el 20/12), `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: POR VENCER (cola-articulos); el resto al día.

## 2026-12-17
- Actualizado: nada (el único dato vencido no es de esta rutina).
- Verificado sin cambios: BCE (dato del 2026-12-17), euro/dólar, euríbor (2026-11), cuentas (revisadas el 2026-12-14), portada en producción y el resto del registro (28 entradas al día).
- Solo informar (no es de esta rutina): `cola-articulos` vencida (1 programado, `cuanto-se-cobra-de-paro`; la reposición actúa con menos de 7). No se redactan artículos aquí.
- Pendiente de David: IPC de noviembre desde el 18/12 (lo hará la rutina de mañana), calendario fiscal 2027 (AEAT, desde el 20/12), `keywords-search-console`, `lssi-direccion`.
- Estado del registro al terminar: VENCIDO (cola-articulos); el resto al día.

## 2026-12-16
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-16.json` generada con `scripts/datos-mercados.mjs` desde el BCE Data Portal (tipo de depósito 2,50 del 2026-12-16, euro/dólar del 2026-12-15 = 1,0733).
- Verificado sin cambios: el resto del registro está al día (euríbor, cuentas, fondos, carteras, cifras fiscales).
- Solo informar (no es de esta rutina): `mercados-edicion` vencida (última verificación 2026-12-11, 5 días; revisar la rutina de mercados) y `cola-articulos` vencida (1 programado; la reposición actúa con menos de 7).
- Pendiente de David: calendario fiscal 2027 (AEAT, desde el 20/12), IPC de noviembre desde el 18/12, `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (mercados-edicion, cola-articulos); el resto al día.

## 2026-12-15
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-12-15.json` generada con `scripts/datos-mercados.mjs` desde el BCE Data Portal (tipo de depósito 2,50 del 2026-12-15, euro/dólar del 2026-12-14).
- Verificado sin cambios: el resto del registro está al día (euríbor, cuentas, fondos, carteras, cifras fiscales).
- Solo informar (no es de esta rutina): `mercados-edicion` vencida (última verificación 2026-12-11, 4 días; revisar la rutina de mercados) y `cola-articulos` vencida (1 programado; la reposición actúa con menos de 7).
- Pendiente de David: calendario fiscal 2027 (AEAT, desde el 20/12), IPC de noviembre desde el 18/12, `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (mercados-edicion, cola-articulos); el resto al día.

## 2026-12-14 (revisión con navegador)
- Actualizado: `fondos-indexados` (6 fondos contra Finect y Finanzfluss, sin cambios de TER) y `catalogo-carteras` (rentabilidades y TER de myinvestor.es; Vanguard Small-Cap pasa a 0,29%).
- A confirmar: TER de Fidelity MSCI World (0,10% en Finect y MyInvestor, 0,12% en Finanzfluss; se mantiene 0,10%). Dos fondos propios de MyInvestor ya no salen en su página y conservan cifras del 28/09.

## 2026-12-14
- Actualizado: nada (BCE, euríbor, cuentas y portada al día según el comprobador).
- No pudo verificarse: `fondos-indexados` (74 días) y `catalogo-carteras` (77 días). Quefondos responde, pero Morningstar y Finect redirigen y Rankia da 404: sin segunda fuente independiente no se toca ningún fichero ni fecha.
- Solo informar: `mercados-edicion` vencida (última verificación 2026-12-11, 3 días; revisar la rutina de mercados) y `cola-articulos` por vencer (2 programados; la reposición actúa con menos de 7).
- Pendiente de David: fondos y catálogo de carteras (con navegador); `keywords-search-console`; calendario fiscal 2027 (AEAT, desde el 20/12); IPC de noviembre desde el 18/12.
- Estado del registro al terminar: VENCIDO (mercados-edicion, fondos-indexados, catalogo-carteras); POR VENCER (cola-articulos).

## 2026-12-13
- Actualizado: nada (BCE, euríbor, cuentas y portada al día según el comprobador).
- No pudo verificarse: `fondos-indexados` (73 días) y `catalogo-carteras` (76 días). Quefondos (fichas por ISIN) coincide con los 6 TER actuales (0,10; 0,18; 0,12; 0,30; 0,10; 0,23), pero es una sola fuente; Finect no expone el TER de forma legible y Morningstar está bloqueado por la red. Sin segunda fuente independiente no se toca el fichero ni las fechas. El catálogo de MyInvestor no se ha podido contrastar.
- Solo informar: `cola-articulos` vencida (0 programados; revisar la rutina de reposición) y `mercados-edicion` por vencer (última verificación 2026-12-11).
- Pendiente de David: fondos y catálogo de carteras (con navegador); `keywords-search-console`; calendario fiscal 2027 (AEAT, desde el 20/12); IPC de noviembre desde el 18/12.
- Estado del registro al terminar: VENCIDO (fondos-indexados, catalogo-carteras, cola-articulos); POR VENCER (mercados-edicion).

## 2026-12-12
- Actualizado: `bce-tipo-deposito`, `bce-eurusd`, `bce-otras-series`: instantánea del BCE del 2026-12-12 (`src/data/mercados/2026-12-12.json`; facilidad de depósito 2,50 %, euro/dólar 1,0820 del 11/12, €STR 2,443 y bonos a 2 y 10 años del 10/12). Commit `Datos: BCE del 2026-12-12`.
- No pudo verificarse: `fondos-indexados` (72 días) y `catalogo-carteras` (75 días): sin fuente accesible para el TER. IPC: aún no toca (desde el 2026-12-18). `cuentas-remuneradas` al día (revisada el 2026-12-11).
- Solo informar: `newsletter-semanal` (última 2026-11-29) y `cola-articulos` (0 programados) vencidas; revisar las rutinas de newsletter y reposición.
- Pendiente de David: fondos y catálogo de carteras (con navegador); `keywords-search-console`; calendario fiscal 2027 (AEAT, desde el 20/12).
- Estado del registro al terminar: VENCIDO (fondos-indexados, catalogo-carteras, newsletter-semanal, cola-articulos).

## 2026-12-11
- Actualizado: `cuentas-remuneradas` y `cuentas-historico`: comparador revisado con HelpMyCash (`/cuentas/cuentas-remuneradas/`, actualizada el 10/12) y Rankia (ranking de cuentas remuneradas). Trade Republic 4,07 % hasta 20.000 €; entra Kutxabank (3,10 %); Openbank sin fecha límite; salen Raisin Bienvenida, B100 y ABANCA (sin dos fuentes) y no entra Bankinter Cuenta Digital (caduca el 16/12). Depósitos sin tocar (sin segunda fuente). Las URLs antiguas de HelpMyCash daban 404; la vigente es la citada.
- No pudo verificarse: `fondos-indexados` (71 días) y `catalogo-carteras` (74 días): sin fuente accesible para el TER. IPC: aún no toca (desde el 2026-12-18).
- Solo informar: `newsletter-semanal` (última 2026-11-29) y `cola-articulos` (0 programados) vencidas; revisar las rutinas de newsletter y reposición.
- Pendiente de David: fondos y catálogo de carteras (con navegador); depósitos de cuentas; `keywords-search-console`; calendario fiscal 2027 (AEAT, desde el 20/12).
- Estado del registro al terminar: VENCIDO (fondos-indexados, catalogo-carteras, newsletter-semanal, cola-articulos).

## 2026-12-10
- Actualizado: `bce-tipo-deposito`, `bce-eurusd`, `bce-otras-series`: instantánea del BCE del 2026-12-10 (`src/data/mercados/2026-12-10.json`; facilidad de depósito 2,50 %, €STR 2,446 y bonos a 2 y 10 años del 08/12). Commit `Datos: BCE del 2026-12-10`.
- No pudo verificarse: `cuentas-remuneradas` (CRÍTICO, 31 días) y `cuentas-historico`: HelpMyCash y Finect dan 404, sin dos fuentes independientes. `fondos-indexados` (70 días) y `catalogo-carteras` (73 días): sin fuente accesible para el TER. IPC: la web del INE no responde (toca desde el 2026-12-18). No se toca ningún dato.
- Solo informar: `mercados-edicion` y `newsletter-semanal` (última 2026-11-29) vencidas; `cola-articulos` con 1 programado.
- Pendiente de David: cuentas, fondos y catálogo de carteras (revisar con navegador); revisar las rutinas de mercados, newsletter y reposición; `keywords-search-console`; calendario fiscal 2027 (AEAT, desde el 20/12).
- Estado del registro al terminar: VENCIDO (cuentas-remuneradas CRÍTICO, cuentas-historico, fondos-indexados, catalogo-carteras, mercados-edicion, newsletter-semanal, cola-articulos).

## 2026-12-09
- Actualizado: `bce-tipo-deposito`, `bce-eurusd`, `bce-otras-series`: instantánea del BCE del 2026-12-09 (`src/data/mercados/2026-12-09.json`; facilidad de depósito 2,50 %, euro/dólar 1,0846 del 08/12, €STR 2,445 y bonos a 2 y 10 años del 07/12). Commit `Datos: BCE del 2026-12-09`.
- No pudo verificarse: `cuentas-remuneradas` (CRÍTICO, 30 días) y `cuentas-historico`: HelpMyCash da 404 y no hay segunda fuente accesible. `fondos-indexados` (69 días) y `catalogo-carteras` (72 días): sin fuente accesible para el TER. No se toca ningún dato. La API del INE tampoco responde (IPC no comprobable hoy; toca desde el 2026-12-18).
- Solo informar: `mercados-edicion` (última 2026-11-29) y `newsletter-semanal` vencidas; `cola-articulos` con 1 programado.
- Pendiente de David: cuentas, fondos y catálogo de carteras (revisar con navegador); revisar las rutinas de mercados, newsletter y reposición; `keywords-search-console`; calendario fiscal 2027 (AEAT, desde el 20/12).
- Estado del registro al terminar: VENCIDO (cuentas-remuneradas CRÍTICO, cuentas-historico, fondos-indexados, catalogo-carteras, mercados-edicion, newsletter-semanal, cola-articulos).

## 2026-12-08
- Actualizado: `bce-tipo-deposito`, `bce-eurusd`, `bce-otras-series`: instantánea del BCE del 2026-12-08 (`src/data/mercados/2026-12-08.json`; facilidad de depósito 2,50 %, euro/dólar 1,0865 del 07/12, €STR 2,445 y bonos a 2 y 10 años del 04/12). Commit `Datos: BCE del 2026-12-08`. `euribor-boe`: 2026-11 = 3,314 % (BOE-A-2026-25354, BOE del 2026-12-02, confirmado en el texto del BOE, fila "Un año"). Commit `Euríbor: actualización de 2026-11`.
- No pudo verificarse: `cuentas-remuneradas` (CRÍTICO, 29 días) y `cuentas-historico`: HelpMyCash y Finect dan 404 y Raisin no responde; sin dos fuentes independientes. `fondos-indexados` (68 días) y `catalogo-carteras` (71 días): sin fuente accesible para el TER. No se toca ningún dato.
- Solo informar: `mercados-edicion` (última 2026-11-29) vencida, `newsletter-semanal` por vencer, `cola-articulos` con 1 programado (la reposición actúa con menos de 4).
- Pendiente de David: cuentas, fondos y catálogo de carteras (revisar con navegador); revisar las rutinas de mercados, newsletter y reposición; `keywords-search-console`; calendario fiscal 2027 (AEAT, desde el 20/12).
- Estado del registro al terminar: VENCIDO (cuentas-remuneradas CRÍTICO, cuentas-historico, fondos-indexados, catalogo-carteras, mercados-edicion, cola-articulos).

## 2026-12-01
- Verificado sin cambios: BCE (tipo y euro/dólar al día), euríbor (2026-10), IPC y cifras fiscales.
- No pudo verificarse: `cuentas-remuneradas` (CRÍTICO, 22 días) y `cuentas-historico`: HelpMyCash y Finect dan 404, sin dos fuentes independientes. `fondos-indexados` (61 días) y `catalogo-carteras` (64 días): sin fuente accesible para el TER. No se toca ningún dato.
- Solo informar: `mercados-edicion` (última 2026-11-29), `cola-articulos` con 3 programados, `bce-otras-series` por vencer (2 días).
- Pendiente de David: cuentas, fondos y catálogo de carteras (revisar con navegador); `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (cuentas-remuneradas CRÍTICO, cuentas-historico, fondos-indexados, catalogo-carteras); POR VENCER (bce-otras-series, mercados-edicion, cola-articulos).

## 2026-11-29
- Verificado sin cambios: BCE (instantánea del 2026-11-29 ya en el repo), euríbor (2026-10, al día), IPC y cifras fiscales.
- No pudo verificarse: `cuentas-remuneradas` (CRÍTICO) y `cuentas-historico` (20 días): HelpMyCash y Finect dan 404 en las páginas de producto y Raisin está bloqueado por el proxy; no hay dos fuentes independientes. `fondos-indexados` (59 días) y `catalogo-carteras` (62 días): sin fuente accesible para el TER. No se toca ningún dato.
- Solo informar: `mercados-edicion` y `newsletter-semanal` (última 2026-11-08) siguen vencidas; `cola-articulos` con 2 programados.
- Pendiente de David: cuentas, fondos y catálogo de carteras (revisar con navegador); revisar las rutinas de mercados y newsletter; `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (cuentas-remuneradas CRÍTICO, cuentas-historico, fondos-indexados, catalogo-carteras); POR VENCER (cola-articulos).

## 2026-11-28
- Actualizado: `bce-otras-series` (y BCE tipo/euro-dólar): instantánea del BCE del 2026-11-28 (`src/data/mercados/2026-11-28.json`; facilidad de depósito 2,50 %, €STR 2,445 y bonos a 2 y 10 años del 26/11). Commit `Datos: BCE del 2026-11-28`.
- No pudo verificarse: `cuentas-remuneradas` y `cuentas-historico` (19 días, CRÍTICO): HelpMyCash y Finect dan 404 en las páginas de producto y Raisin está bloqueado por el proxy; no hay dos fuentes independientes. `fondos-indexados` (58 días) y `catalogo-carteras` (61 días): sin fuente accesible para el TER. No se toca ningún dato.
- Solo informar: `mercados-edicion` y `newsletter-semanal` (última 2026-11-08) siguen vencidas; `cola-articulos` con 2 programados (la reposición actúa con menos de 4).
- Pendiente de David: cuentas, fondos y catálogo de carteras (revisar con navegador); revisar las rutinas de mercados y newsletter; `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (cuentas-remuneradas CRÍTICO, cuentas-historico, fondos-indexados, catalogo-carteras, mercados-edicion, newsletter-semanal); POR VENCER (cola-articulos).

## 2026-11-27
- Actualizado: `bce-tipo-deposito`, `bce-eurusd`, `bce-otras-series`: instantánea del BCE del 2026-11-27 (`src/data/mercados/2026-11-27.json`; facilidad de depósito 2,50 %, euro/dólar 1,0975 del 26/11, euro/libra 0,83755, euro/yen 174,79, €STR 2,444 y bonos a 2 y 10 años del 25/11). Commit `Datos: BCE del 2026-11-27`.
- No pudo verificarse: `cuentas-remuneradas` y `cuentas-historico` (18 días, CRÍTICO): HelpMyCash solo abre la página de depósitos (la home da 403 y la de cuentas 404), Finect y Rankia dan 404 en las páginas de producto y Raisin no responde; no hay dos fuentes independientes para cada TAE. `fondos-indexados` (57 días) y `catalogo-carteras` (60 días): sin fuente accesible para el TER, igual que en días anteriores. No se toca ningún dato.
- Solo informar: `mercados-edicion` y `newsletter-semanal` (última 2026-11-08) siguen vencidas, las rutinas parecen paradas; `cola-articulos` con 2 programados (la reposición actúa con menos de 4).
- Pendiente de David: cuentas, fondos y catálogo de carteras (revisar con navegador); revisar las rutinas de mercados y newsletter; `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (cuentas-remuneradas CRÍTICO, cuentas-historico, fondos-indexados, catalogo-carteras, mercados-edicion, newsletter-semanal); POR VENCER (cola-articulos).

## 2026-11-26
- Actualizado: `bce-tipo-deposito`, `bce-eurusd`, `bce-otras-series`: instantánea del BCE del 2026-11-26 (`src/data/mercados/2026-11-26.json`; facilidad de depósito 2,50 %, euro/dólar 1,0935 del 25/11, euro/libra 0,8373, euro/yen 174,22, €STR 2,444 y bonos a 2 y 10 años del 24/11). Commit `Datos: BCE del 2026-11-26`.
- Actualizado: `ipc-espana`: IPC de octubre de 2026 (general 4,9 %, subyacente 3,1 %, IPCA 4,9 %, publicado el 13-11-2026), fuente nota de prensa del INE https://www.ine.es/dyngs/Prensa/IPC1026.htm (la API del INE no respondió; nota leída directamente). Actualizados `finance.ts`, los cinco artículos que lo citan (tabla mensual, fuentes, texto) y `caducidades.json`. Se quitó la frase de Eurostat (zona euro) y su fuente de `inflacion-que-interes-necesitas-para-no-perder` porque no se pudo verificar el dato de octubre. Commit `IPC: 2026-10`.
- Actualizado: `alquiler-rdl-29-2026`: CONVALIDADO por la Diputación Permanente el 12-11-2026 (BOE-A-2026-23755, https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23755). El RDL 28/2026 fue DEROGADO el mismo día (BOE-A-2026-23754). Retirado «pendiente» de `finance.ts` y de los artículos `ayuda-alquiler-jovenes-requisitos`, `declarar-alquiler-renta-gastos-reducciones` y `zonas-tensionadas-que-cambia-inquilinos-propietarios`; la entrada del registro pasa a revisión anual (abril). Las cifras del RDL siguen sin cambios y con VERIFICAR. CAMBIO FISCAL: revisar (David).
- No pudo verificarse: `cuentas-remuneradas` y `cuentas-historico` (17 días): solo HelpMyCash es accesible (Finect 404), no hay dos fuentes independientes para cada TAE; no se toca. `fondos-indexados` (56 días) y `catalogo-carteras` (59 días): sin fuentes accesibles para el TER, igual que en días anteriores.
- Solo informar (no se tocan): `mercados-edicion` (última 2026-11-08) y `newsletter-semanal` (última 2026-11-08) vencidas, las rutinas de mercados y newsletter no han publicado desde entonces; `cola-articulos` con 3 programados (la reposición actúa con menos de 4).
- Pendiente de David: cuentas, fondos y catálogo de carteras (revisar con navegador); revisar los cambios del RDL 29/2026 y del IPC; las rutinas de mercados y newsletter parecen paradas.
- Estado del registro al terminar: VENCIDO (cuentas-remuneradas CRÍTICO, cuentas-historico, fondos-indexados, catalogo-carteras, mercados-edicion, newsletter-semanal); POR VENCER (cola-articulos).

## 2026-11-12
- Actualizado: `bce-otras-series` (y BCE tipo/euro-dólar): instantánea del BCE del 2026-11-12 (`src/data/mercados/2026-11-12.json`; facilidad de depósito 2,50 %, euro/dólar 1,1127 del 11/11, euro/libra 0,83618, euro/yen 177,18, €STR 2,442 y bonos a 2 y 10 años del 10/11).
- No pudo verificarse: `fondos-indexados` (vencido, 42 días) y `catalogo-carteras` (vencido, 45 días): ninguna fuente accesible da el TER por ISIN (Morningstar redirige, la búsqueda no devuelve gastos corrientes, MyInvestor bloqueado). Se dejan con su fecha.
- `mercados-edicion` vencida (última 2026-11-08): corresponde a la rutina de mercados, no se toca.
- Pendiente de David: `fondos-indexados` y `catalogo-carteras` (revisar a mano con navegador); `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (mercados-edicion, fondos-indexados, catalogo-carteras).

## 2026-11-11
- Actualizado: `bce-tipo-deposito`, `bce-eurusd` y `bce-otras-series`: instantánea del BCE del 2026-11-11 (`src/data/mercados/2026-11-11.json`; facilidad de depósito 2,50 %, euro/dólar 1,1214 del 10/11, euro/libra 0,83545, euro/yen 177,38, €STR 2,442 y bonos a 2 y 10 años del 9/11). La edición de /mercados/ no la toca esta rutina.
- No pudo verificarse: `fondos-indexados` (vencido, 41 días) y `catalogo-carteras` (vencido, 44 días). Finect responde 404 por ISIN, Quefondos no incluye gastos corrientes en el HTML, Morningstar y justETF devuelven 403 y MyInvestor carga los fondos por JavaScript: no hay dos fuentes accesibles para el TER. Se dejan con su fecha.
- `mercados-edicion` vencida (última verificación 2026-11-08): corresponde a la rutina de mercados, no se toca.
- Pendiente de David: `fondos-indexados` y `catalogo-carteras` (revisar a mano o con navegador); `keywords-search-console`.

## 2026-11-10
- Actualizado: nada. Comprobador: BCE, euríbor (2026-10), cuentas (revisadas el 2026-11-09) y portada al día.
- No pudo verificarse: `fondos-indexados` (40 días, VENCIDO desde hoy) y `catalogo-carteras` (43 días, VENCIDO): HelpMyCash y Finect devuelven 404, myinvestor.es está bloqueado por el proxy de la sesión; sin dos fuentes accesibles no se toca el dato.
- Por vencer: `bce-otras-series` (la instantánea de hoy la hace la rutina de mercados) y `mercados-edicion` (última 2026-11-08).
- Pendiente de David: `fondos-indexados` y `catalogo-carteras`, con navegador; `keywords-search-console`. Revisar el 12 o 13/11 la votación del RDL 29/2026.
- Estado del registro al terminar: VENCIDO (fondos-indexados, catalogo-carteras); POR VENCER (bce-otras-series, mercados-edicion).

## 2026-11-09
- Actualizado: `alquiler-rdl-29-2026`: sigue pendiente de convalidación (la búsqueda web no encuentra convalidación ni derogación; la Diputación Permanente votaría hacia el 12 o 13/11, según notas anteriores); `fechaRegistro` pasa a 2026-11-09. Fuentes consultadas: Agencia Tributaria (BOLINFORM RDL 29/2026) y prensa económica en resultados de búsqueda; el Congreso no se pudo abrir.
- No pudo verificarse: `catalogo-carteras` (VENCIDO, 42 días) y `fondos-indexados` (39 días, vence el 2026-11-10): HelpMyCash devuelve 404 y no hay dos fuentes accesibles para el lector; no se toca el dato.
- Pendiente de David: `catalogo-carteras` y `fondos-indexados`, con navegador; `keywords-search-console`. Revisar el 12 o 13/11 el resultado de la votación del RDL 29/2026.
- Estado del registro al terminar: VENCIDO (catalogo-carteras); POR VENCER (fondos-indexados).

## 2026-11-08
- Actualizado: nada. Comprobador: BCE, euríbor (2026-10), cuentas (revisadas el 2026-11-02) y portada al día.
- No pudo verificarse: `catalogo-carteras` (VENCIDO, 41 días) y `fondos-indexados` (38 días, vence el 2026-11-10): HelpMyCash devuelve 404 y las fichas de fondos de Finect devuelven 404 al lector; sin dos fuentes accesibles no se toca el dato. `cuentas-ofertas-con-fecha`: Openbank (hasta el 2026-11-16, openbank.es inaccesible) y Kutxabank (hasta el 2026-11-22) sin verificar; la revisión de cuentas del 2026-11-10 las resolverá.
- Pendiente de David: `catalogo-carteras` (vencido) y `fondos-indexados` (antes del 2026-11-10), con navegador; `keywords-search-console`. Revisar el 12 o 13/11 el resultado de la votación sobre el RDL 29/2026.
- Estado del registro al terminar: VENCIDO (catalogo-carteras); POR VENCER (cuentas-ofertas-con-fecha, fondos-indexados).

## 2026-11-07
- Actualizado: nada. El comprobador no encontró dato nuevo que aplicar (BCE al día, euríbor 2026-10 al día, cuentas revisadas el 2026-11-02, portada correcta).
- No pudo verificarse: `catalogo-carteras` (VENCIDO desde hoy, 40 días) y `fondos-indexados` (37 días, vence el 2026-11-10): MyInvestor no responde al lector (conexión bloqueada) y HelpMyCash y Finect devuelven 404 en las URLs de partida; sin dos fuentes accesibles no se toca el dato. `cuentas-ofertas-con-fecha`: oferta de Openbank (hasta el 2026-11-16) sin verificar por la misma razón (openbank.es inaccesible); la revisión de cuentas del 2026-11-10 la resolverá.
- Pendiente de David: `catalogo-carteras` (vencido) y `fondos-indexados` (antes del 2026-11-10), con navegador; `keywords-search-console`. Revisar el 12 o 13/11 el resultado de la votación sobre el RDL 29/2026.
- Estado del registro al terminar: VENCIDO (catalogo-carteras); POR VENCER (cuentas-ofertas-con-fecha, fondos-indexados).

## 2026-11-06
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-11-06.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,50 de 2026-11-06, euro/dólar 1,1224 de 2026-11-05, €STR y bonos de 2026-11-04).
- No pudo verificarse: `fondos-indexados` (36 días, vence el 2026-11-10) y `catalogo-carteras` (39 días, vence el 2026-11-07): siguen sin dos fuentes accesibles para el lector (ver 2026-11-02). No se tocan.
- Aviso: oferta de Openbank (hasta el 2026-11-16) la resolverá la revisión de cuentas del 7 al 10/11.
- Pendiente de David: `catalogo-carteras` (antes del 2026-11-07) y `fondos-indexados` (antes del 2026-11-10), con navegador; `keywords-search-console`.
- Estado del registro al terminar: POR VENCER (cuentas-ofertas-con-fecha, fondos-indexados, catalogo-carteras). Nada vencido.

## 2026-11-05
- Actualizado: `euribor-boe`: euríbor oficial de 2026-10 = 3,239 % (BOE-A-2026-23168, publicado el 2026-11-04), con `node scripts/datos-euribor.mjs` y comprobado en el texto del BOE (https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23168, «Un año» 3,239). `npm test` y build sin errores. Commit `Euríbor: actualización de 2026-10`.
- No pudo verificarse: `fondos-indexados` (35 días, vence el 2026-11-10) y `catalogo-carteras` (38 días, vence el 2026-11-07): siguen sin dos fuentes accesibles para el lector (ver 2026-11-02). No se tocan.
- Aviso: oferta de Openbank (hasta el 2026-11-16) la resolverá la revisión de cuentas del 7 al 10/11.
- Pendiente de David: `catalogo-carteras` (antes del 2026-11-07) y `fondos-indexados` (antes del 2026-11-10), con navegador; `keywords-search-console`.
- Estado del registro al terminar: POR VENCER (cuentas-ofertas-con-fecha, fondos-indexados, catalogo-carteras). Nada vencido.

## 2026-11-04
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-11-04.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,50 de 2026-11-04, euro/dólar 1,1179 de 2026-11-03, €STR y bonos de 2026-11-02).
- No pudo verificarse: `euribor-boe` (crítico, vencido): `node scripts/datos-euribor.mjs` dice que el euríbor de 2026-10 aún no está en el BOE; se reintentará mañana, no se toca el dato. `fondos-indexados` (34 días, vence el 2026-11-10) y `catalogo-carteras` (37 días, vence el 2026-11-07): siguen sin dos fuentes accesibles para el lector (ver 2026-11-02). `datos-ipc.mjs`: la API del INE no respondió (el IPC no toca hasta el 2026-11-18).
- Fuera de esta rutina: `mercados-edicion` vencido (última verificación 2026-11-01), la escribe la rutina de mercados.
- Pendiente de David: `catalogo-carteras` (antes del 2026-11-07) y `fondos-indexados` (antes del 2026-11-10), con navegador; `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (euribor-boe a la espera del BOE, mercados-edicion); POR VENCER (cuentas-ofertas-con-fecha, fondos-indexados, catalogo-carteras).

## 2026-11-03
- Actualizado: `bce-otras-series`: instantánea `src/data/mercados/2026-11-03.json` con `node scripts/datos-mercados.mjs` (BCE Data Portal; dfr 2,50 de 2026-11-03, euro/dólar 1,1216 de 2026-11-02).
- No pudo verificarse: `fondos-indexados` (33 días, vence el 2026-11-10) y `catalogo-carteras` (36 días, vence el 2026-11-07): siguen sin haber dos fuentes accesibles para el lector (ver 2026-11-02). No se tocan. La oferta de Openbank (hasta el 2026-11-16) la resolverá la revisión de cuentas del 7 al 10/11.
- Fuera de esta rutina: `mercados-edicion` por vencer (última verificación 2026-11-01), la escribe la rutina de mercados.
- Pendiente de David: `catalogo-carteras` (antes del 2026-11-07) y `fondos-indexados` (antes del 2026-11-10), con navegador; `keywords-search-console`.
- Estado del registro al terminar: POR VENCER (mercados-edicion, cuentas-ofertas-con-fecha, fondos-indexados, catalogo-carteras). Nada vencido.

## 2026-11-02
- Verificado sin cambios: `alquiler-rdl-29-2026`: sigue pendiente de convalidación. Prensa (Moncloa 17/10, Democrata, Maldita) sitúa la votación de la Diputación Permanente el 12/11/2026 (Cortes disueltas, elecciones el 29/11); no hay resultado aún. `fechaRegistro` pasa a 2026-11-02. El Congreso no es accesible desde la rutina (host fuera de la red permitida), así que el estado oficial se contrastó solo con prensa y análisis jurídicos: revisar el 12/11 o 13/11 el resultado y, si se deroga, avisar a David. Hay una discrepancia de numeración entre fuentes sobre qué decreto (28 o 29/2026) lleva la prórroga de alquileres; no afecta a las cifras fiscales del 29/2026.
- No pudo verificarse: `fondos-indexados` (aviso, 32 días; vence el 2026-11-10) y `catalogo-carteras` (aviso, 35 días; vence el 2026-11-07): no hay dos fuentes accesibles para el lector (MyInvestor carga los fondos por JavaScript). Se dejan con su fecha.
- Aviso: oferta de Openbank del comparador de cuentas caduca el 2026-11-16; la sacará la revisión de cuentas del 7 al 10/11.
- Pendiente de David: `catalogo-carteras` (antes del 2026-11-07) y `fondos-indexados` (antes del 2026-11-10), con navegador; `keywords-search-console`.
- Estado del registro al terminar: POR VENCER (cuentas-ofertas-con-fecha, fondos-indexados, catalogo-carteras). Nada vencido.

## 2026-11-01
- Actualizado: nada.
- No pudo verificarse: `catalogo-carteras` (por vencer, 34 días): sigue sin haber fuente verificable accesible para el lector (la web de MyInvestor carga los fondos por JavaScript, ver 2026-10-31). Se deja `ultimo.json` con fecha 2026-09-28. Vence el 2026-11-07.
- Pendiente de David: `catalogo-carteras` (revisar a mano o con navegador antes del 2026-11-07); `keywords-search-console`.
- Estado del registro al terminar: POR VENCER (catalogo-carteras). Frescura de datos de hoy OK. Próximos 14 días: fondos-indexados y RDL 29/2026 (2/11), mercados (3/11), euríbor (4/11), cuentas (7/11).

## 2026-10-31
- Actualizado: nada.
- No pudo verificarse: `catalogo-carteras` (por vencer, 33 días): la página de fondos de MyInvestor carga la lista por JavaScript y el HTML que recibe el lector no contiene ningún fondo ni ISIN (ni los 10 del catálogo actual), así que no hay rentabilidades ni TER que contrastar. Se deja `ultimo.json` con fecha 2026-09-28. Vence el 2026-11-07.
- Pendiente de David: newsletter semanal vencida (último número 2026-10-18; faltan los del 25/10 y posiblemente el de hoy); `catalogo-carteras` (revisar a mano o con navegador antes del 2026-11-07); `keywords-search-console`.
- Estado del registro al terminar: VENCIDO (newsletter-semanal); POR VENCER (catalogo-carteras). Próximos 14 días: mercados, euríbor (desde el 4/11), cuentas (7/11), fondos-indexados (2/11), RDL 29/2026 (2/11).

## 2026-10-30
- Actualizado: `cuentas-remuneradas`: comparador revisado con HelpMyCash (28 y 23 de octubre), Finect (29 y 26), Raisin (14) y las webs de EBN y MyInvestor. Salen Sabadell (su 2,75 % exige nómina y Bizum y el alta cierra el 12/11), el depósito de MyInvestor (oferta válida solo hasta el 31/10) y el de HoistSpar (ningún comparador lo recoge). También sale Bank B (7-10 años, solo Raisin). Entran Openbank (3,25 %, hasta el 16/11), WiZink, EBN y Mano Bank (vía Raisin). Bankinter Cuenta Digital no se incluye (fecha límite discrepante entre fuentes, 28/10 o 11/11).
- Refactor, verificado sin cambios: `ipc-espana`: el IPC de septiembre de 2026 (4,9 %, subyacente 3,1 %, IPCA 5,0 %, INE, 14 de octubre) pasa a `IPC_ESPANA` en `src/config/finance.ts`; cinco textos lo leen de ahí. Contrastado con la API del INE (serie IPC290750).
- Verificado parcialmente: `ipc-diciembre-calculadora` (solo diciembre de 2025 contra la API del INE; 2023 y 2024 por contrastar).
- Verificado sin cambios: ninguna cifra fiscal (no tocaba: próximas revisiones en enero y abril).
- No pudo verificarse: la oferta de Revolut (3,51 %) no tiene fecha límite en HelpMyCash ni en Finect y su web daba 403; se mantiene con la condición de «nuevo cliente». Self Bank: importe máximo y MyInvestor Premium no confirmados. Webs de Deutsche Bank y Bankinter no accesibles.
- Pendiente de David: la newsletter del 25 de octubre no se generó (último número 2026-10-18; el registro la marca vencida); el catálogo de carteras de MyInvestor (28/09) vence el 2026-11-07; `keywords-search-console` (pegar consultas de Search Console).
