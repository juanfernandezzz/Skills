# Etapas del proyecto

Léelo al planificar el proyecto, al escribir `PLAN-MAESTRO.md` y al cerrar cada etapa (sección 7 de `SKILL.md`).

Adapta las etapas al proyecto y omite las que no apliquen, con su motivo en el plan. El orden lógico es este. Las funciones entre corchetes remiten a la tabla de `skills.md`.

| Etapa | Quién | Hecho cuando |
|---|---|---|
| E0 · Infraestructura | Chat y agente | El repo existe, `AGENTS.md` está subido, la ficha del agente (`agentes.md`) está comprobada, la rama de memoria con `PLAN-MAESTRO.md` y `.lore/` existe, los chequeos corren en el CI (`chequeos.md`) y las skills del proyecto están elegidas [selección] [instrucciones] [memoria] |
| E1 · Línea base | Agente | Lo que existe tiene números medidos, con sus condiciones y el comando que los repite [medición] |
| E2 · Inventario | Agente; el Chat completa | Cada función, regla y formato tiene su prueba, y el Chat revisó una muestra de citas al azar [inventario] |
| E3 · Prototipos | Agente | Una tabla comparativa medida responde la pregunta, y hay un ADR [prototipo] [medición] [fuentes] |
| E4 · Arquitectura | Chat | El Director aprobó los ADR y el glosario [dominio] [fuentes] |
| E5 · Spec y plan | Chat | Cada requisito del inventario tiene una parte dueña; el total cuadra [spec] [plan] |
| E6 · Núcleo | Agente, una parte por lote | Cada parte tiene código, pruebas, evidencia y revisión independiente [plan] [código] [pruebas] |
| E7 · Interfaz | Agente | La app compilada se recorrió operándola, no solo leyendo su código [interfaz] [escritorio] |
| E8 · Revisión y entrega | Agente; decide el Director | La comparación contra la línea base cumple el valor 1, el CI está en verde y la versión tiene vuelta atrás [auditoría] [medición] [entrega] |
| E9 · Uso real y relevo | Director y agente | El Director lo usó de verdad y lo anterior quedó archivado [escritorio] |

Si el proyecto es nuevo y no reemplaza nada, E1 y E2 se reducen a fijar la meta medible y la lista de requisitos.
