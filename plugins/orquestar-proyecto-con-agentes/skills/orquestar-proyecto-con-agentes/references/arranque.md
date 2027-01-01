# Arrancar un proyecto, o cambiar de agente

Léelo al arrancar un proyecto nuevo o al cambiar de agente a mitad de proyecto (sección 14 de `SKILL.md`).

Proyecto nuevo:
1. El Director crea el proyecto en su Chat con su descripción y sus instrucciones (plantilla abajo) y abre el primer hilo con el contexto.
2. El Chat redacta `PLAN-MAESTRO.md` v1 (se sube al repo en el paso 4) y lleva la primera ronda de decisiones: el valor 1, lo que no se negocia, el alcance, las etapas, las skills, los chequeos (`chequeos.md`) y el modo, si no es el modo por defecto.
3. Primer lote, de solo lectura: la ficha del agente y los hechos del repo, entre ellos sus lenguajes y lo que ya usa para formato, errores, tipos y pruebas.
4. Segundo lote: `AGENTS.md`, el archivo que lo apunta si hace falta, `.gitattributes` y la rama de memoria con `PLAN-MAESTRO.md` v1 y el `.lore/` inicial que redacta el Chat, con las decisiones tomadas hasta ahí, y los chequeos con su job en el CI.
5. Desde ahí, las etapas de `etapas.md`.

Cambio de agente a mitad de proyecto: cierra el lote abierto con su informe, corre la ficha con el agente nuevo, ajusta las skills que no tenga y entrega el lote siguiente con el mismo HANDOFF. El plan, las specs y la evidencia no cambian. Si el lote queda a medias, o los proveedores se van a turnar, usa el modo `multiagente`.

Plantilla de instrucciones del proyecto:

```
PROYECTO NOMBRE
QUÉ ES: una o dos oraciones, la tecnología y el repo.
MÉTODO: al abrir cada hilo, carga la skill «orquestar-proyecto-con-agentes» y aplícala entera.
MODO: por defecto (relevo directo y context-mode), codemode o multiagente.
ROLES: Director, Chat del proyecto, Agente de código y Revisor, con el producto de cada uno. Quién asesora en qué.
FUENTE DE VERDAD: todo en el repo del proyecto. En la rama de memoria, PLAN-MAESTRO.md y la memoria .lore/, único registro del estado; en la rama principal, AGENTS.md.
VALORES, EN ORDEN: 1. El valor propio del proyecto. 2. Trabajo autónomo. 3. Human-on-the-loop.
LO QUE NO SE NEGOCIA: la lista del proyecto.
IDIOMA: español latino neutro, con «tú».
```

Si el Chat no admite skills, adjunta `SKILL.md` y los archivos de `references/` a los del proyecto, y cambia la línea MÉTODO por «lee orquestar-proyecto-con-agentes.md entero».
