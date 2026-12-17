# Auditoria inicial de MG ZS Hybrid Spain

Fecha de revision: 17 de diciembre de 2026

## 1. Alcance y limitaciones

Se ha analizado la web publica actual:

- https://sites.google.com/view/mg-zs-hybrid-spain/inicio

No se ha tenido acceso al panel de administracion de Google Sites, a la hoja de calculo vinculada al formulario ni a las credenciales de Looker Studio. Por ello, este documento describe lo que puede verificarse desde las paginas publicas. No se han realizado cambios en Google Sites, Google Forms, Google Sheets ni Looker Studio.

## 2. Inventario de paginas publicas

| Ruta publica | Uso actual | Contenido que conserva |
| --- | --- | --- |
| `/inicio` | Portada | Aviso de no oficialidad, enlaces a las ayudas principales, correo y grupo de Telegram |
| `/ayuda` | Guia de uso y problemas | ADAS, fatiga, mandos del volante, ruidos, EGR, frenos, llaves, bateria 12 V, baja de Mutua, modos de conduccion y aparcamiento |
| `/enlaces` | Recursos | Correos oficiales, manual PDF, checklist, solicitud de baja, fichero 3D, seguros y asistencia |
| `/accesorios` | Recomendaciones de propietarios | Bombillas, alfombrillas, cargador, arrancador, carcasa, luces, accesorios de techo y telefonia inalambrica |
| `/mantenimientos/hibrido` | Precios de revisiones hibridas | Iframe de Looker Studio y una nota sobre revisiones con cambio de bujias |
| `/mantenimientos/gasolina` | Precios de revisiones de gasolina | Iframe de otra pagina de Looker Studio y una nota sobre revisiones con cambio de bujias |
| `/mantenimientos/formulario` | Envio de precios | Iframe del formulario original de Google Forms |
| `/mantenimientos/checklist` | Preparacion de revisiones | Checklist actual, checklist anterior y una observacion sobre bujias a 60.000 km |

No se han encontrado paginas publicas dedicadas a:

- diferencias documentadas entre MY24, MY26 y MY26.5;
- comparativas visuales;
- experiencias y consumos;
- publicaciones con categorias de fiabilidad;
- archivos de articulos independientes;
- buscador;
- politica de privacidad o aviso legal completo.

## 3. Contenido conservable

Se debe conservar como base de la migracion:

- la filosofia comunitaria y el aviso de independencia;
- las ayudas practicas existentes;
- los enlaces oficiales y recursos utiles;
- las recomendaciones de accesorios identificadas como experiencia de propietarios;
- el checklist actual;
- el grupo de Telegram;
- el correo de contacto;
- el sistema de precios de revisiones;
- las fotografias y recursos que puedan exportarse con sus permisos y disponibilidad reales.

Contenido a revisar antes de migrar:

- afirmaciones tecnicas o de taller sin fuente o contraste;
- afirmaciones sobre ITV, garantias, revisiones, bujias y bateria;
- enlaces comerciales o de afiliacion;
- paginas que mezclan varias categorias en un mismo bloque;
- textos con ortografia o redaccion que conviene corregir sin cambiar su significado.

## 4. Problemas actuales

- La navegacion actual mezcla ayudas, recursos, mantenimiento, formulario y checklist sin una arquitectura editorial clara.
- La portada depende principalmente de una lista de accesos y no presenta una comparativa ni publicaciones recientes.
- No existe una separacion visible entre hechos confirmados, experiencias y datos pendientes.
- Varias afirmaciones no indican su fuente ni el nivel de confianza.
- Los enlaces internos apuntan a Google Sites y deberan migrarse o mantenerse temporalmente hasta validar los nuevos.
- Las recomendaciones comerciales pueden confundirse con recomendaciones oficiales.
- No hay una estructura visible de articulos, busqueda, filtros o control editorial.
- No se ha localizado una comparativa MY24/MY26/MY26.5 en el contenido publico.

## 5. Integracion actual de revisiones

### Google Forms

Formulario publico identificado:

`https://docs.google.com/forms/d/e/1FAIpQLSfmzpQ1XU22ihrxwQqrPDjAW0igwaFT5C2L28jrmw6FSCia1w/viewform`

Google Sites lo integra mediante:

`https://docs.google.com/forms/d/e/1FAIpQLSfmzpQ1XU22ihrxwQqrPDjAW0igwaFT5C2L28jrmw6FSCia1w/viewform?embedded=true`

Es por tanto un iframe original de Google Forms. El envio se realiza a:

`https://docs.google.com/forms/d/e/1FAIpQLSfmzpQ1XU22ihrxwQqrPDjAW0igwaFT5C2L28jrmw6FSCia1w/formResponse`

Google Forms recibe el POST y mantiene su conexion existente con la hoja de calculo asociada. No se ha examinado ni modificado esa hoja.

Campos publicados actualmente:

1. **Indicar fecha**: obligatorio, fecha.
2. **Provincia**: obligatorio, lista desplegable con provincias españolas.
3. **Nombre Concesionario / Taller**: obligatorio, texto libre.
4. **Indicar revisión**: obligatorio, opciones Primera a Septima.
5. **Indicar Modelo**: obligatorio, opciones:
   - Hybrid+ 2024
   - Hybrid+ 2026
   - Gasolina 2025
   
   Para Hybrid+ 2026 el formulario incluye una aclaracion sobre el volante regulable en profundidad y dos USB-C.
6. **Precio Final**: obligatorio, texto libre. La ayuda pide indicar el presupuesto final a pagar con coma decimal y el simbolo euro.

No se ha encontrado en el formulario publico un campo que diferencie presupuesto de factura pagada.

**Aclaracion posterior del administrador:** las aportaciones de precio son de revisiones ya pagadas, aunque el formulario conserva la palabra “presupuesto”. La web puede describirlas como importes pagados segun esta confirmacion editorial; no hay en el formulario un campo separado ni comprobante publico para verificar cada caso individual.

### Google Sheets

La relacion exacta con la hoja de calculo no puede documentarse desde una pagina publica sin acceso al panel de Forms o al archivo. La ruta observable es:

1. El usuario completa el iframe de Google Forms.
2. Google Forms procesa el envio en `formResponse`.
3. Forms registra la respuesta y la envia a su destino configurado.
4. Looker Studio consume los datos preparados por el recurso actual.

No se han inspeccionado ni cambiado columnas, identificadores de entrada, formulas, hojas adicionales ni automatizaciones.

### Looker Studio

Informe identificado:

- https://datastudio.google.com/reporting/252ee107-b658-493b-a76f-d30b590d6fcd/page/zzIrF
- titulo publico: `Presupuesto MG ZS Hybrid+ y Gasolina`

Integracion actual:

- Hibrido: https://datastudio.google.com/embed/reporting/252ee107-b658-493b-a76f-d30b590d6fcd/page/zzIrF
- Gasolina: https://datastudio.google.com/embed/reporting/252ee107-b658-493b-a76f-d30b590d6fcd/page/p_2d24evan1d

Ambos son iframes originales embebidos en Google Sites. No se ha obtenido de forma fiable el numero de aportaciones desde el HTML publico ni se han publicado estadisticas inventadas.

## 6. Estrutura recomendada

Para la nueva web se propone esta arquitectura:

- Inicio
- El coche
- Diferencias entre versiones
  - MY24
  - MY26
  - MY26.5
- Guias y trucos
- Averias y problemas
- Experiencias
- Cosas que hemos descubierto
- Documentacion
- Cuanto cuestan las revisiones del MG
- Comunidad

La migracion debe conservar las ayudas actuales, pero dividirlas en articulos o fichas independientes cuando el contenido lo permita.

## 7. Gestion editorial

La administracion se mantendra centralizada en una persona. Se propone que cada contenido Markdown incluya, como minimo:

- titulo;
- slug o ruta;
- categoria;
- resumen;
- estado editorial;
- nivel de fiabilidad;
- fuente o procedencia;
- fecha de publicacion;
- fecha de ultima actualizacion;
- estado de verificacion;
- informacion pendiente de confirmar;
- fotos y pie de fotografia;
- descripcion alternativa de las imagenes;
- estado de comparativa;
- articulos relacionados.

Estados editoriales sugeridos:

- publicado;
- pendiente de revision;
- pendiente de confirmar;
- comparativa incompleta;
- fotografias pendientes;
- necesita actualizacion;
- archivado.

No se implementara una publicacion automatica a partir de aportaciones externas. El administrador sera el unico responsable de revisar y publicar.

## 8. Contenido previo a desarrollar

Antes de una primera implementacion:

1. revisar y aprobar esta propuesta de estructura;
2. obtener una relacion completa de las paginas y recursos exportables;
3. validar la fuente y procedencia de las ayudas actuales;
4. verificar si existe documentacion o fotografias reales para las comparativas;
5. decidir si se crea una categoria unica de mantenimiento o si se mantienen Hibrido y Gasolina;
6. confirmar que el iframe de Google Forms y el embed de Looker siguen siendo compatibles;
7. documentar el acceso al Google Sheet sin modificarlo;
8. mantener la aclaracion editorial sobre pagos realizados sin alterar el formulario; cualquier cambio a Google Forms requerira autorizacion expresa.

## 9. Decisiones pendientes

- No hay confirmacion de que existan datos reales verificables para las diferencias MY24/MY26/MY26.5.
- No se ha confirmado si el Looker report permite integrar el mismo embed o una visualizacion adaptada sin perder sus fuentes.
- No se ha podido verificar el numero real de aportaciones disponibles.
- No se ha podido identificar la hoja de destino ni sus columnas desde el acceso publico.
- No se ha decidido si los accesorios comerciales deben conservarse en una pagina separada o etiquetarse claramente como recomendaciones de usuarios.
