# Memoria y mapa del proyecto

Reglas compartidas por las skills de orquestación que guardan la memoria en el repo: cada una lee este archivo en vez de copiarlo. Léelo al crear la memoria, al escribir en ella, al aprobar un informe y al regenerar el mapa.

Sirven para retomar el trabajo con cualquier agente y en cualquier sesión. La memoria es, además, el único registro del estado del proyecto. Ninguno de los dos reemplaza al plan, a los ADR ni al HANDOFF del lote.

## Memoria en `.lore/`

- Vive en una rama de git dedicada solo a la memoria, no en las ramas de trabajo; si el método tiene un plan maestro, va en esa misma rama, junto a `.lore/`. Quien la lee no se cambia a esa rama: la lee desde ahí.
- Sigue la estructura de `lore`: `SUMMARY.md`, el resumen que se lee primero; arquitectura, decisiones y convenciones, con una entrada breve por hecho; y `ESTADO-ACTUAL.md`, que se sobrescribe con dónde va el trabajo. Cada entrada resume y enlaza a su documento dueño (un ADR, `PLAN-MAESTRO.md`). Si difieren, manda el documento dueño. Lo obsoleto se marca, no se borra.
- Es el único registro del estado: no hay otro archivo de estado. Ahí viven el avance de cada etapa, con una entrada por cierre aprobado; las decisiones del Chat (D-n), con fecha y motivo; y las respuestas de los consultores (DA-n), con fecha y cita textual. Una decisión corregida no se edita: se marca obsoleta y la corrección entra con un número nuevo. El `HANDOFF.md` del modo `multiagente` es una foto del relevo: enlaza a esta memoria y se borra antes del pull request.
- La escribe solo quien orquesta (en este método, el Chat), al aprobar el informe de cierre de cada objetivo. Las D-n y las DA-n las registra también solo quien orquesta, al tomarlas o recibirlas. Si el proyecto tiene dos orquestadores, cada uno redacta su versión y se fusionan en una antes de subirla. El agente de código la lee y no la escribe: no corre los flujos de `lore` que escriben.
- Cada actualización registra qué se hizo, qué quedó comprobado y con qué, qué sigue, qué se descartó y por qué, y los desempates del Director con sus palabras.
- Topes: `SUMMARY.md`, unas 40 líneas; `ESTADO-ACTUAL.md`, unas 60; ningún archivo de memoria pasa de unas 200. Si uno se pasa, se comprime o lo obsoleto se archiva; lo archivado no se borra.
- Sin espejos: `lore` no escribe en `AGENTS.md` ni en los archivos que lo apuntan; `AGENTS.md` solo dice dónde está la memoria y cómo leerla.
- Sin `lore` instalado, rige la regla mínima, con la misma estructura escrita a mano: un resumen corto que se lee primero; una entrada breve por hecho, que enlaza a su documento dueño; lo obsoleto se marca; solo escribe quien orquesta.

## Mapa con Graphify

- Es apoyo, no memoria: muestra cómo se conecta el código, no qué se decidió. Todos los orquestadores y agentes leen el mismo mapa, en `graphify-out/` de la rama principal.
- Se regenera solo al final de cada ronda, cuando todo está integrado en la rama principal; nunca en la rama de un agente, para que no choque en git. Lo regenera un solo agente, en un commit que trae solo el mapa.
- Solo con código: sin documentos, PDF ni imágenes, porque esos Graphify se los manda a un modelo de lenguaje.
- Sus ganchos automáticos (de git o del agente) quedan apagados.
- El paquete oficial es `graphifyy` en PyPI, con doble y; los demás `graphify*` no son oficiales. Instalarlo va en un prompt que aprueba el Director.
- Si el mapa falta o quedó viejo, rige la regla mínima de Contexto: ubica los símbolos y lee solo ese bloque.
