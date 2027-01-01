# Skills: una por función

Léelo al elegir, sumar o descartar skills y al armar la lista de skills de un lote (sección 8 de `SKILL.md`).

La **regla mínima** rige siempre, con o sin la skill: así el método funciona en cualquier proveedor. La skill preferida la refuerza cuando está instalada.

| Función | Regla mínima | Skill preferida |
|---|---|---|
| Decisiones | Serie E (sección 3 de `SKILL.md`) | `mattpocock-skills:grilling`; `loop-me`, que la activa el Director, si lo que se diseña es un flujo recurrente |
| Instrucciones | Documento corto, una sola fuente por regla | `mattpocock-skills:writing-for-agents` |
| Contexto | Los datos grandes los procesa un script y solo entra la respuesta; en archivos de código grandes, primero ubica los símbolos y después lee solo ese bloque; lo que manda se lee entero | `context-mode` (`context-mode.md`) |
| Memoria | Un resumen corto que se lee primero; una entrada breve por hecho, que enlaza a su documento dueño; lo obsoleto se marca; solo escribe quien orquesta | `lore` (TheaDust/lore), con las reglas de `memoria-y-mapa.md` |
| Mapa del código | Un mapa de símbolos y dependencias, generado desde el código y no a mano, que se consulta antes de abrir archivos | Graphify (paquete `graphifyy`), con las reglas de `memoria-y-mapa.md` |
| Relevo entre proveedores | El trabajo y un `HANDOFF.md` subidos a la rama cuando el Director lo pide; quien llega los compara con git antes de seguir | `cross-agent-handoff` (kristianrolando/cross-agent-handoff), solo en el modo `multiagente` y con sus reglas |
| Selección | Los seis pasos de «Elegir, sumar o descartar», abajo | `ecc:skill-scout` para buscar lo que falte; solo busca |
| Fuentes | Fuente primaria, dos independientes por afirmación que decide algo, fecha | Chat: `research-protocol`. Agente, al usar una biblioteca: `agent-skills:source-driven-development` |
| Medición | Línea base antes de cambiar; una hipótesis por variante; la mejora se repite | `ecc:benchmark-optimization-loop`; en Rust, además, `optimize-rust-performance` como criterio técnico |
| Inventario | Una afirmación comprobable por línea, con archivo y prueba | Agente `ecc:spec-miner` (solo escribe en `openspec/specs/`) |
| Prototipo | Código desechable que responde una pregunta | `mattpocock-skills:prototype` |
| Dominio | Un término, un significado; ADR solo si es difícil de revertir y hubo alternativas | `mattpocock-skills:domain-modeling` |
| Spec | Problema, solución, historias, decisiones, pruebas, fuera de alcance | La plantilla de `mattpocock-skills:to-spec`, escrita por el Chat |
| Plan | Una parte activa a la vez; se cierra con evidencia | `plannable`, único sistema de seguimiento (`plannable.md`) |
| Código | El cambio más chico que resuelve todo; cuestiona el cómo, y el qué lo decide el Director | `ponytail:ponytail` en ultra, más la skill del lenguaje |
| Pruebas | Rojo antes, verde después | `superpowers:test-driven-development` |
| Errores | Primero un comando que reproduzca el error en rojo; después la causa | `mattpocock-skills:diagnosing-bugs` |
| Cierre | Correr la comprobación y leer la salida antes de decir «listo» | `superpowers:verification-before-completion` |
| Revisión de cada parte | Un Revisor recibe el cambio y el contrato, sin el razonamiento del autor, y busca fallas | El agente revisor del lenguaje (`ecc:rust-reviewer`, `ecc:csharp-reviewer`, `ecc:flutter-reviewer` u otro) y `ponytail:ponytail-review` |
| Interfaz | Criterios de accesibilidad comprobados en la app en marcha | `impeccable:impeccable` y `ecc:accessibility` (fuera de web y móvil, sus criterios y no su código) |
| Escritorio | Captura o árbol nuevo después de cada cambio; las credenciales y captchas son del Director; las capturas no se suben | `agent-desktop` (vercel-labs) |
| Auditoría final | Revisión del repo entero, sin cambiarlo | `ponytail:ponytail-audit` |
| Entrega | CI desde el primer día; commits chicos; versión con etiqueta | `agent-skills:ci-cd-and-automation` y `agent-skills:git-workflow-and-versioning` |

Por lenguaje: Rust, `ecc:rust-patterns` y `ecc:rust-testing`. Flutter, el plugin `dart-flutter` y `ecc:dart-flutter-patterns`. Unity y C#, el plugin `unity`, `ecc:dotnet-patterns` y `ecc:csharp-testing`. Otros, los que encuentre la selección.

En Rust, si el plan fija módulos críticos: el agente anota sus contratos en Verus, y Verus corre en el CI como job previo a `cargo build`, sin hook local. Si una prueba falla, no se compila y no hay merge. Los errores que vuelven al contexto se recortan a las primeras líneas.

## Elegir, sumar o descartar

En E0, y cada vez que alguien proponga una skill:
1. Lista las skills que el agente y el Chat tienen de verdad. Lo que no aparece se trata como ausente.
2. Asigna cada candidata a una función de la tabla. Si no cumple ninguna, queda fuera; si revela una función que falta, propón la fila.
3. Lee el `SKILL.md` completo de las que compiten por la misma función. La descripción no alcanza.
4. Queda una por función. Gana la que respeta los valores (sección 2 de `SKILL.md`), produce evidencia y no trae su propio plan, registro o entrevista. Dos conviven solo si cubren casos distintos que se puedan nombrar.
5. Revisa quién puede activarla: algunas solo las activa una persona (en su encabezado, `disable-model-invocation: true`). Para usarlas en un lote, el Chat aplica su texto.
6. Lleva al Director, en Serie E, solo los cambios: entra, sale o se fusiona, con el motivo. Lo elegido va en `PLAN-MAESTRO.md`, y las descartadas también, para no volver a evaluarlas. Las que ya se descartaron por traslape están en `skills-descartadas.md`. Una descartada se reabre si su texto cambió.
