# Chequeos automáticos

Léelo al arrancar un proyecto y, al abrir cada hilo, si al repo del proyecto le faltan los chequeos (sección 15 de `SKILL.md`).

Los chequeos corren solos en el CI en cada subida y bloquean la fusión si algo falla, escriba quien escriba el cambio. Así la vara no depende de que cada agente se acuerde de correrla.

## Tipos de chequeo

Sirven para cualquier lenguaje. Cada proyecto elige una herramienta por tipo:

| Tipo | Qué comprueba |
|---|---|
| Formato | Que el código ya está formateado; el chequeo no lo reformatea, falla |
| Errores de código | Lo que encuentra un linter o el análisis estático, con los avisos tratados como errores |
| Tipos | Que los tipos cuadran, si el lenguaje los tiene o el proyecto usa un verificador |
| Pruebas | Que pasan todas |

Un tipo que no aplica (el lenguaje no tiene tipos, el proyecto aún no tiene pruebas) se anota como «no aplica», con el motivo. Se reabre cuando cambie el motivo. Quitar o relajar un chequeo que ya corre es bajar la vara: va al Director como decisión (sección 5 de `SKILL.md`).

Además, todo repo que arma este método lleva los chequeos comunes:
- `AGENTS.md` existe en la rama principal.
- La rama de memoria tiene `PLAN-MAESTRO.md`, `.lore/SUMMARY.md` y `.lore/ESTADO-ACTUAL.md`.
- Ningún archivo de `.lore/` pasa sus topes (`memoria-y-mapa.md`). El job copia esos números; si cambian allí, se cambian en el job.

## Elegir la herramienta de cada tipo

No hay una lista fija por lenguaje. Para cada lenguaje del repo:
1. Lo que el repo ya usa manda: su configuración, sus scripts y sus dependencias de desarrollo. Lo averigua un lote de solo lectura, con la salida real.
2. Si no hay nada, el Chat propone la herramienta que conoce y la confirma en su documentación vigente (web o context7) antes de proponerla, con el comando exacto.
3. La propuesta va al Director en Serie E: una herramienta y un comando por tipo, o «no aplica» con su motivo.
4. Con su sí, un lote lo anota en la sección Comprobaciones de `AGENTS.md` (tipo, herramienta y comando) y arma el job. El Chat registra la decisión en `.lore/` como D-n.

Ejemplos, no una lista cerrada; confírmalos igual en la documentación:

| Lenguaje | Formato | Errores de código | Tipos | Pruebas |
|---|---|---|---|---|
| Rust | `cargo fmt --check` | `cargo clippy -- -D warnings` | Los revisa el compilador | `cargo test` |
| Lua | StyLua (`stylua --check .`) | luacheck | No aplica | busted, si hay pruebas |
| Python | `ruff format --check` | `ruff check` | mypy o pyright | pytest |
| JavaScript o TypeScript | Prettier (`--check`) | ESLint | `tsc --noEmit` | El script de pruebas del proyecto |

## El job

Vive en la rama principal del repo del proyecto, en `.github/workflows/chequeos.yml`. Si el repo no está en GitHub, el mismo job va en el CI que use. Corre en cada subida a la rama principal o a la de memoria y en cada pull request. Plantilla:

```yaml
name: chequeos
on:
  push:
    branches: [main, memoria]  # rama principal y rama de memoria del proyecto
  pull_request:
concurrency:
  group: chequeos-${{ github.ref }}
  cancel-in-progress: true
permissions:
  contents: read
jobs:
  memoria:
    runs-on: ubuntu-latest
    env:
      RAMA_MEMORIA: memoria  # la misma rama de memoria
    steps:
      - uses: actions/checkout@v6
      - name: Archivos y topes de la memoria
        run: |
          set -u
          git fetch --no-tags --depth=1 origin "+refs/heads/$RAMA_MEMORIA:refs/remotes/origin/$RAMA_MEMORIA"
          m="origin/$RAMA_MEMORIA"
          fallo=0
          for f in PLAN-MAESTRO.md .lore/SUMMARY.md .lore/ESTADO-ACTUAL.md; do
            git cat-file -e "$m:$f" 2>/dev/null || { echo "::error::Falta $f en la rama de memoria"; fallo=1; }
          done
          while read -r f; do
            case "$f" in
              .lore/SUMMARY.md) tope=40 ;;
              .lore/ESTADO-ACTUAL.md) tope=60 ;;
              *) tope=200 ;;
            esac
            n=$(git show "$m:$f" | wc -l)
            [ "$n" -le "$tope" ] || { echo "::error::$f tiene $n líneas; su tope es $tope"; fallo=1; }
          done < <(git ls-tree -r --name-only "$m" -- .lore/)
          exit "$fallo"
  codigo:
    if: github.ref_name != 'memoria'  # la misma rama de memoria: ahí no hay código
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - name: AGENTS.md
        run: test -f AGENTS.md || { echo "::error::Falta AGENTS.md"; exit 1; }
      # Instala aquí las herramientas del lenguaje, con versión fija.
      # Un paso por tipo, con el comando de la sección Comprobaciones de AGENTS.md.
      # Un tipo que no aplica no lleva paso.
      - name: Formato
        run: COMANDO_DE_FORMATO
      - name: Errores de código
        run: COMANDO_DE_ERRORES
      - name: Tipos
        run: COMANDO_DE_TIPOS
      - name: Pruebas
        run: COMANDO_DE_PRUEBAS
```

Al armarlo:
- Cambia `main` y `memoria` por las ramas del proyecto, en las tres líneas marcadas.
- Confirma en su documentación la versión vigente de cada acción (`actions/checkout@v6` lo es a diciembre de 2026) y fija la de cada herramienta.
- El job se prueba antes de darlo por bueno: un pull request con un error a propósito lo pone en rojo, y sin el error queda en verde.
- Varios lenguajes en un repo: un paso por lenguaje y tipo.

## Que bloquee la fusión

- En GitHub, la rama principal exige los dos jobs con una regla de protección o un ruleset. Activarla cambia la configuración del repo: va en un lote que aprueba el Director.
- En un repo privado, GitHub aplica esas reglas solo con GitHub Pro, Team o Enterprise Cloud. Con el plan gratis, el bloqueo queda como regla en `AGENTS.md`: los agentes que escriben suben solo a su rama, solo quien orquesta abre el pull request, después de revisar todo y con los chequeos en verde, y la fusión espera el sí del Director (sección 9 de `SKILL.md`).

## Proyectos ya en marcha

Al abrir un hilo, si el repo tiene `AGENTS.md` y `.lore/` pero le falta el job de chequeos o la sección Comprobaciones de `AGENTS.md`, el Chat lo propone en ese mismo hilo: un lote de solo lectura averigua qué usa ya el repo, y la propuesta va en Serie E, con los pasos de «Elegir la herramienta de cada tipo». Si el Director ya lo rechazó para ese proyecto (está en `.lore/`), no lo vuelve a proponer.
