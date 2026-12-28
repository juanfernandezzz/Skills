# Agentes conocidos

Léelo al completar la ficha del agente (sección 12 de `SKILL.md`).

## Dónde lee las skills cada producto

Puntos de partida, de la documentación de cada producto en diciembre de 2026. Confírmalos en la ficha; el de Copilot viene de un resumen, no del texto leído:

| Agente | Skills de usuario | Skills del repo | Cómo se invoca |
|---|---|---|---|
| Claude Code | `~/.claude/skills`, más las de la cuenta de Claude | `.claude/skills` | `/nombre` |
| Codex | `~/.agents/skills` | `.agents/skills` | `$nombre` o `/skills` |
| Gemini CLI (desde junio de 2026, Antigravity CLI) | `~/.gemini/skills` o `~/.agents/skills` | `.gemini/skills` o `.agents/skills` | Ver su documentación |
| GitHub Copilot | `~/.copilot/skills` o `~/.agents/skills` | `.github/skills`, `.claude/skills` o `.agents/skills` | Ver su documentación |

## Ficha conocida: Claude en el PC de Juan

Comprobada el 2026-12-27; pudo cambiar. Vale para cualquier repo.

En los dos modos:
- Compactación automática a 300.000 tokens (`autoCompactWindow`), `COMPACT_CONTEXT_THRESHOLD=250000` y `ECC_CONTEXT_WINDOW_TOKENS=1000000`; `ecc:strategic-compact` avisa a los 250.000.
- `i-have-adhd` siempre activa (archivo `.i-have-adhd-always`).
- `git-guardrails`: bloquea push forzado, borrado, mirror y prune, `reset --hard`, `clean`, `branch -D` y descartes de todo el árbol; deja pasar el push normal.
- GateGuard con `GATEGUARD_BASH_ROUTINE_DISABLED=1`: si pide datos, se dan y se sigue; los chequeos destructivos siguen activos.
- `plannable` (tarea programada «plannable-actualizar»), `find-skills`, `agent-desktop` y `gh` autenticado.
- Los plugins ecc, superpowers, agent-skills, mattpocock-skills, ponytail, impeccable, unity, i-have-adhd, notfair y context-mode vienen de la cuenta de claude.ai y se quitan solo ahí.
- `~/.claude/CLAUDE.md` no existe, y se deja así.
- La máquina es lenta: lo pesado corre en el CI.

Modo por defecto, en Claude Desktop:
- Los hilos de un proyecto pueden correr en el PC, dentro de la carpeta del repo. El Chat del proyecto los abre, les entrega el lote y lee su informe.
- `context-mode` 2.2.25 funciona ahí. `ctx_doctor` marca un solo fallo, D5, por la lentitud de la máquina (116 ms contra un máximo de 107); no impide trabajar.
- Las apps que abre la pestaña Code escriben en una copia de sus carpetas que el Explorador no ve.

Modo `codemode`, en la terminal:
- Claude Code 2.1.352, build nativa, con Git for Windows. `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1` ya está en las variables de entorno del usuario, así que `claude` arranca con Code Mode en cualquier terminal, incluido el panel de terminal de Claude Desktop.
- Las apps que abre escriben en sus carpetas reales.
