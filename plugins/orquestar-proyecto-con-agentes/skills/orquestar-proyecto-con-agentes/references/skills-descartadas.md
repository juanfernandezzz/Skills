# Skills descartadas por traslape

Léelo solo al elegir, sumar o descartar skills (`skills.md`). Una descartada se reabre si su texto cambió.

- Con plan o seguimiento propio (compiten con `plannable`): `agent-skills:planning-and-task-breakdown`, `agent-skills:incremental-implementation`, `superpowers:writing-plans`, `superpowers:executing-plans`, `superpowers:subagent-driven-development`, `ecc:blueprint` y `ecc:orch-pipeline` con sus `orch-*`.
- Entrevistas de a una pregunta (chocan con la Serie E): `agent-skills:interview-me` y `superpowers:brainstorming`.
- `mattpocock-skills:grill-me` y `grill-with-docs`: solo llaman a `grilling` y `domain-modeling`, que ya están.
- `superpowers:systematic-debugging`: misma función que `diagnosing-bugs`, menos concreta.
- `agent-skills:code-review-and-quality`: mismos ejes que `ponytail-review`. `agent-skills:code-simplification`: reescribe código, no revisa.
- `agent-skills:doubt-driven-development`: exige preguntar en cada ciclo. Su idea útil, el revisor que no conoce el razonamiento del autor, ya es la regla mínima de revisión.
- `agent-skills:security-and-hardening`: descartada por decisión del Director. Los huecos de seguridad de cada cambio ya los busca `ponytail-review`.
- `agent-skills:constraint-driven-development`: abre otro documento de reglas junto a `AGENTS.md`. Su idea útil, no bajar la vara, está en la sección 5 de `SKILL.md`.
- `ecc:context-and-decisions` y `ecc:architecture-decision-records`: misma función que `domain-modeling`.
- `ecc:unified-memory`: necesita un programa aparte y duplica la memoria `.lore/` y el handoff.
- `mattpocock-skills:setup-matt-pocock-skills`: prepara el gestor de issues que usa `to-spec`; aquí la spec vive en el repo.
- `mattpocock-skills:handoff`, `claude-handoff` y `to-questionnaire`: el agente escribe el handoff del informe (`lote.md`), y las consultas siguen `consultores.md`.
- `andrej-karpathy-skills:karpathy-guidelines`: `ponytail` ya lo cubre, y su «para y pregunta» choca con el trabajo autónomo.
- `ecc:benchmark`: mide páginas web, APIs y tiempos de compilación; entra solo si el proyecto es web.
- `ecc:make-interfaces-feel-better`: parte del pulido de `impeccable`.
- `ecc:config-gc`, `ecc:context-budget`, `ecc:skill-comply` y `claude-md-improver`: mantienen la instalación del agente, no el proyecto. Se corren aparte, cuando el Director quiera.
- `tokenscalpel` (victormunoz-sec/tokenscalpel, código revisado el 2026-12-27, sin ejecutarlo): misma función que `context-mode`. No reconoce `fn` de Rust ni `public class` de C#, y al repetir un comando muestra solo las líneas nuevas, así que puede ocultar un error que sigue presente. Su idea útil, ubicar el símbolo antes de leer, ya es parte de la regla mínima de Contexto.
