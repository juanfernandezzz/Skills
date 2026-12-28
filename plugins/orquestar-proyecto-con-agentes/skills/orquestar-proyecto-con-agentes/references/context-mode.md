# Contexto con `context-mode`

Léelo al comprobar el entorno del agente y cuando haya que leer o procesar algo grande (función Contexto de `skills.md`).

`context-mode` es un plugin, no una skill que se invoque: una vez instalado, actúa solo. Intercepta las lecturas y salidas grandes, y le da al agente herramientas para procesarlas afuera de la conversación. Sus tres comandos (`ctx-doctor`, `ctx-stats` y `ctx-upgrade`) son de mantenimiento; que no haya otros es lo normal.

- **Comprobar**: el agente ve herramientas cuyo nombre contiene `ctx_`. Ante la duda, `ctx_doctor`.
- **Contar, filtrar o buscar en datos grandes**: `ctx_execute` corre un script y devuelve solo lo que imprime. `ctx_batch` corre varios comandos y busca en sus salidas.
- **Consultar un documento largo o una página**: `ctx_index` una vez, `ctx_search` después.
- **Retomar tras una compactación**: `ctx_resume`, y luego el HANDOFF del lote.
- **Lo que manda se lee entero**: las lecturas completas de más de 16 KB se rechazan y las salidas largas llegan recortadas. `AGENTS.md`, `PLAN-MAESTRO.md`, el lote, la skill y la referencia que toque se leen por rangos de líneas hasta el final.
- **La evidencia no se recorta**: si una salida llega cortada, busca o vuelve a correr la parte que falta antes de afirmar algo sobre ella.

Necesita que el agente ejecute programas en su entorno. Si no está o no funciona, rige la regla mínima de Contexto de `skills.md`: un script propio que imprima solo la respuesta. Se dice en el informe y el trabajo sigue.
