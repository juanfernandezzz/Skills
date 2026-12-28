# Reglas para editar este repositorio

Esta carpeta es la copia de trabajo del repositorio `Skills`. No hay otra fuente: lo que se confirma y se sube aquí es lo que reciben todos los agentes.

- Antes de editar: `git pull --rebase`.
- Cada skill vive en `plugins/<plugin>/skills/<skill>/SKILL.md`. El campo `name` de su frontmatter coincide con el nombre de su carpeta.
- Escribe las skills en lenguaje neutro: habla de «el agente», «el usuario» o «el proyecto», sin depender de un proveedor, un modelo, un comando o una herramienta concretos. Si un paso solo existe en un producto, dilo y ofrece la alternativa general.
- Edita a mano solo `plugin.json` en la raíz de cada plugin y sus skills. Los demás manifiestos y catálogos los genera `node scripts/build.mjs`.
- No añadas `version` a los manifiestos: sin ella, cada commit cuenta como versión nueva y la actualización llega sola.
- Al terminar: `node scripts/build.mjs`, confirma solo tus archivos en una rama, abre un pull request contra `main` y fusiónalo. No subas directo a `main`: el marketplace de una cuenta personal de Claude solo se actualiza solo con pull requests fusionados ([incidencia abierta](https://github.com/anthropics/claude-code/issues/95456)).
- No añadas CI: un check fallido en el pull request también frena esa actualización.
- Plugin nuevo: crea `plugins/<plugin>/plugin.json` y `plugins/<plugin>/skills/<skill>/SKILL.md`, y ejecuta el generador.
