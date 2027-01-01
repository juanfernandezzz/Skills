# Ficha del agente de código y agentes conocidos

Léelo en el primer lote de un proyecto o de un agente nuevo (sección 12 de `SKILL.md`).

## Ficha del agente

El primer lote de un proyecto, o de un agente nuevo, es de solo lectura: completa esta ficha con la salida real y reporta lo que falte. Instalar algo va en un prompt aprobado. La ficha vive en `AGENTS.md`, sección Entorno.

| Capacidad | Qué comprobar | Si falta |
|---|---|---|
| Identidad | Producto, versión, sistema y terminal | Sin esto no hay lote |
| Instrucciones | Qué archivo lee al arrancar | Un archivo que apunte a `AGENTS.md` |
| Skills | Carpetas que lee, cómo se invocan y cuáles están | La regla mínima de `skills.md` |
| Permisos y guardas | Qué bloquea: push forzado, borrados, `reset --hard`, `clean`, descartes de todo el árbol | Protección de la rama principal en el servidor y la regla en `AGENTS.md` |
| Contexto | Tamaño, cómo se mide, cuándo compacta y si `context-mode` responde (`ctx_doctor`) | Un lote por sesión, con handoff, y la regla mínima de contexto |
| Subagentes | Si puede abrir un revisor con contexto limpio | Otra sesión, u otro proveedor |
| Escritorio y navegador | Con qué los opera | El recorrido lo hace el Director, con pasos exactos |
| GitHub y CI | Autenticación, permisos y cómo lee el resultado | Lo comprueba el Chat |
| Relevo | Que el Chat puede abrirle una sesión, entregarle un lote y leer su informe | Relevo por el portapapeles; si no puede copiar, imprime el informe en un solo bloque |

Las carpetas de skills de cada producto y la ficha conocida del PC de Juan están abajo. Son puntos de partida: confírmalos en la ficha.

## Dónde lee las skills cada producto

Puntos de partida, de la documentación de cada producto en diciembre de 2026. Confírmalos en la ficha; el de Copilot viene de un resumen, no del texto leído:

| Agente | Skills de usuario | Skills del repo | Cómo se invoca |
|---|---|---|---|
| Claude Code | `~/.claude/skills`, más las de la cuenta de Claude | `.claude/skills` | `/nombre` |
| Codex | `~/.agents/skills` | `.agents/skills` | `$nombre` o `/skills` |
| Gemini CLI (desde junio de 2026, Antigravity CLI) | `~/.gemini/skills` o `~/.agents/skills` | `.gemini/skills` o `.agents/skills` | Ver su documentación |
| GitHub Copilot | `~/.copilot/skills` o `~/.agents/skills` | `.github/skills`, `.claude/skills` o `.agents/skills` | Ver su documentación |

### En la nube y en la web

Una sesión en la nube no ve las skills ni los archivos del PC: solo el repo y lo que esté en la cuenta. Leído en la documentación de cada producto el 2027-01-01, sin probarlo:

| Agente | Skills que ve | Ojo con |
|---|---|---|
| Claude (claude.ai y Claude Code en la web) | Las de la cuenta, que se agregan como marketplace, y `.claude/skills` del repo | No lee `.agents/skills`, y un hilo de un proyecto puede saltarse las del repo |
| Codex en la nube | Las de plugins y las subidas en ChatGPT como ZIP (Plugins, Skills). La documentación dice que también las del repo | [openai/codex#52266](https://github.com/openai/codex/issues/52266), abierta y reproducida hasta el 2026-12-28: no detecta las de `.agents/skills`, aunque puede abrirlas si se le da la ruta. Puede que tampoco cargue solo el `AGENTS.md` del repo: nómbralo en el mensaje de arranque |
| Antigravity, [agentes remotos](https://antigravity.google/docs/remote-agents) | `.agents/skills` del repo y las personales subidas a la cuenta. Carga solo `AGENTS.md` y `GEMINI.md` del repo | El push que documenta es el del panel Review Changes; no dice si el agente puede hacerlo por su cuenta |

## Ficha conocida: Claude en el PC de Juan

Comprobada el 2026-12-27; pudo cambiar. Vale para cualquier repo.

En todos los modos:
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
