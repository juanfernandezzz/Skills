# El lote: prompt, contexto e informe

Léelo al escribir cada lote para el agente de código (sección 9 de `SKILL.md`).

Un lote por prompt, literal y completo. Un lote puede abarcar varias partes, cada una con sus comprobaciones, su revisión y sus paradas; el Chat audita al final, parte por parte.

```
Lee AGENTS.md entero y cumple su arranque.

QUÉ Y POR QUÉ
Etapa y lote. Qué aprobó el Chat del lote anterior. Qué hace este lote y por qué. Las reglas vigentes que apliquen, con su número de decisión.

HANDOFF (contexto para una sesión nueva, de cualquier agente)
Proyecto, repo y rutas; estado de la rama principal (HEAD, partes completas y a medias); evidencia guardada y su ruta; decisiones vigentes con su número; mañas del entorno (hooks, rutas, comandos). Sale del «HANDOFF PARA EL PRÓXIMO LOTE» del informe anterior, verificado por el Chat.

SKILLS DE ESTE LOTE
Función, regla mínima y skill, en orden. Si una skill no está instalada, aplica la regla mínima y dilo en el informe.

CONTEXTO
Lee AGENTS.md, este lote y los documentos que mandan enteros, por tramos si son largos. Lee .lore/SUMMARY.md y .lore/ESTADO-ACTUAL.md desde la rama de memoria. Para ubicar código, consulta el mapa de graphify-out/ antes de abrir archivos. Los datos grandes (registros, salidas de pruebas, JSON, páginas) procésalos con un script que imprima solo la respuesta.

PASOS
0. Si git status no está vacío, anota el diff antes de tocar nada y di si algún paso ya había corrido.
1 en adelante. Los cambios exactos. Los textos van literales entre líneas ---8<---. Lo que el agente confirma leyendo antes de cambiar. Subir a la rama del lote con git add por ruta y esperar el CI en verde. Sin pull request ni fusión.

COMPROBACIÓN, CON LA SALIDA REAL
La salida real de cada paso, incluido el caso de falla en rojo y después en verde.

LÍMITES
Solo lo de la lista. Si un criterio no se puede cumplir, o un hook o una comprobación bloquea, para y reporta. Nada destructivo. No abras pull requests ni fusiones: eso lo hace quien orquesta. Las pruebas y los umbrales quedan como están. No escribas en .lore/ ni regeneres el mapa, salvo que este lote lo pida. Si el Director te pide el handoff para otro agente, sube tu trabajo y HANDOFF.md a la rama del lote. Lo propio del proyecto.

INFORME DE CIERRE, EN UN SOLO BLOQUE
Empieza con «INFORME DE CIERRE · etapa y lote» y dice qué agente y versión lo corrió. Trae la salida de la comprobación, las decisiones que tomó y por qué, lo que no pudo verificar y por qué, y termina con «HANDOFF PARA EL PRÓXIMO LOTE»: solo hechos comprobados, con su comando o archivo de origen, sin credenciales ni datos personales.
```

Si el agente necesita una decisión, la trae en Serie E dentro del informe. Si es del cómo, la responde el Chat; si es del qué, el Director.
