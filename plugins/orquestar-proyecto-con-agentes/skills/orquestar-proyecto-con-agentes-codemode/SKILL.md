---
name: orquestar-proyecto-con-agentes-codemode
description: "Modo codemode del método orquestar-proyecto-con-agentes: el agente de código trabaja en una sesión de terminal con Code Mode y el relevo va por el portapapeles. Usar solo cuando el usuario pida el modo codemode o cuando el plan del proyecto lo fije; en los demás casos rige el modo por defecto de orquestar-proyecto-con-agentes."
---

# Modo codemode

Carga la skill `orquestar-proyecto-con-agentes` y aplícala entera. Si tu producto no carga skills por nombre, lee `../orquestar-proyecto-con-agentes/SKILL.md`. Este modo cambia solo tres cosas, y rige en este hilo hasta que el Director pida volver al modo por defecto:

| Qué cambia | En este modo |
|---|---|
| Agente de código | Una sesión interactiva de terminal con Code Mode |
| Contexto | Code Mode: el agente escribe código que encadena varias herramientas y lee solo el resultado |
| Relevo | Por el portapapeles (sección 9 de esa skill) |

## Qué es Code Mode y dónde existe

Es una función experimental de Claude Code, a diciembre de 2026: puede cambiar o desaparecer ([documentación](https://code.claude.com/docs/en/code-mode)). Su lugar es una sesión interactiva de `claude` en una terminal. No funciona dentro de una sesión de la app de escritorio, del panel de un editor, de la nube o de control remoto, ni en los comandos que esa sesión corra por su cuenta; sí en una terminal aparte, aunque sea el panel de terminal de la app.

Con otro agente de terminal, usa `context-mode` como en el modo por defecto, que resuelve el mismo problema, y deja el relevo por el portapapeles.

## Activarlo

Se decide al arrancar: una sesión ya abierta no puede encenderlo.

1. **Ya estás en una sesión con Code Mode** (al inicio dice `Code Mode (experimental) is on`, o tienes la herramienta `REPL`): sigue con el lote.
2. **Puedes abrir una terminal en el equipo del Director**, como el panel de terminal de tu app: ábrela en la carpeta del repo, corre el comando y lee la pantalla para confirmar esa línea.
3. **No puedes abrirla**: entrégale el comando al Director en un bloque de código, con la carpeta en la que va.

PowerShell:

```powershell
$env:CLAUDE_CODE_EXPERIMENTAL_CODE_MODE = '1'; claude
```

macOS, Linux o WSL:

```bash
CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1 claude
```

La primera vez pide confirmar; responde el Director. Si la pantalla dice otra cosa:

| Dice | Qué hacer |
|---|---|
| `will be on after you quit and start Claude Code again` | Salir y volver a correr el mismo comando |
| `isn't available`, con un motivo | Resolver el motivo; `/status` lo repite. Si no se puede, propón al Director el modo por defecto |
| Nada | Comprobar los requisitos: versión 2.1.323 o posterior, build nativa y, en Windows, Git for Windows |

### Sin sesión interactiva

`claude -p` también arranca con Code Mode si la variable va en `--settings` (comprobado en la versión 2.1.352; la documentación solo menciona la sesión interactiva). Corre un lote y termina, así que el Chat puede leer el informe en esa terminal y el Director no pega nada. Úsalo si el Director lo pide: el agente no puede pedir permisos a mitad del lote, y los que necesite se acuerdan antes.

```bash
claude -p "$(cat lote.md)" --settings settings-codemode.json
```

`settings-codemode.json` contiene `{"env":{"CLAUDE_CODE_EXPERIMENTAL_CODE_MODE":"1"}}`.

## Trabajar en este modo

- Agrupa en un solo código las llamadas que se repiten o que no dependen entre sí, y devuelve solo la parte que hay que leer.
- La salida real de las comprobaciones va completa en el informe, aunque el código la haya filtrado antes.
- El código se corta a los diez minutos si no corre en segundo plano: lo pesado va al CI.
- Para retomar la sesión con `claude --continue` o `claude --resume`, la variable tiene que seguir en `1`.
- `context-mode` puede quedar instalado: deja pasar las lecturas grandes que salen de ese código.
