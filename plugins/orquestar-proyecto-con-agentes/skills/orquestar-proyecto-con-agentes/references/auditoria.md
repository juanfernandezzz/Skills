# Auditoría de cada informe

Léelo cada vez que llega un informe de cierre, antes de entregar el lote siguiente (sección 10 de `SKILL.md`).

Antes de entregar el bloque siguiente, el Chat comprueba:
1. Cada criterio de aceptación contra la salida real, no contra el resumen.
2. El caso de falla en rojo y en verde.
3. Que nada cambió fuera de la lista: git status, archivos, commits y CI. Si puede leer el repo, mira el diff.
4. Si lo probado es una muestra o el total.
5. Cada decisión del agente: aceptada, o corregida con su motivo.
6. Lo que no se pudo verificar: se cierra en el lote siguiente o se anota en `SEGUNDA-PASADA.md`.
7. Que la parte tuvo su revisión independiente.
8. Que ninguna prueba, aviso o umbral se relajó para pasar.
9. Que los chequeos del CI están en verde en la rama del lote (`chequeos.md`).

El veredicto es APROBADO, CORRECCIONES (un bloque solo con lo que falta) o BLOQUEADO (decisión del Director). Con APROBADO, registra el avance y las decisiones en la memoria `.lore/` del repo (`memoria-y-mapa.md`) y abre el pull request de la rama del lote. La fusión espera el sí del Director (sección 9 de `SKILL.md`).
