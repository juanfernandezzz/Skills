# Lecciones aprendidas

Léelo antes de fijar una regla, al medir y al preparar CI, git, Windows o una interfaz (sección 13 de `SKILL.md`).

Método:
- Una regla del Chat apoyada en un supuesto sin leer falló dos veces. Antes de fijar una regla, lee el código de referencia o mide.
- Las pruebas en verde no bastan: la revisión independiente de una parte encontró siete errores reales.
- Cruzar los requisitos contra el inventario completo, y no solo contra las partes del plan, hizo aparecer una función sin dueño.

Medición:
- Si la máquina no está en reposo (CPU sobre 10 %), el número absoluto es orientativo. Una mejora se demuestra intercalando antes y después en la misma sesión (ABABAB). Los ciclos de CPU del hilo también siguen la carga de la máquina.
- Si la app de referencia se actualiza sola desde su repo, publicar ahí cambia la línea base: congela la referencia con un tag y trabaja en otro repo.

CI y git:
- Concurrencia con cancel-in-progress y caché de compilación desde el primer día.
- Una prueba que depende de la zona horaria pasa en local y falla en el CI: fija la zona en el helper.
- `core.autocrlf` del sistema se neutraliza con `.gitattributes`.

Windows:
- Las rutas con tilde rompen algunas herramientas, entre ellas `agent-desktop` en su carpeta de estado: usa una carpeta sin tilde o compila por una unión, y borra la unión solo con `rmdir` sin recursivo.
- Los temporales van bajo una carpeta conocida, con rutas literales sin variables; algunos agentes no dejan borrar carpetas en la raíz de `C:\`.
- PowerShell 5.1: lee mal UTF-8 sin BOM; cuidado con `[Math]::Max` entre enteros y con funciones cuyo nombre choca con un alias.
- Los hooks y la guarda de rutas pueden bloquear comandos válidos: se reporta, no se esquiva.

Interfaces:
- Escribir con el teclado en un navegador pierde letras en textos largos: fija el valor directo y verifícalo.
- Una interfaz sin árbol de accesibilidad se opera por coordenadas, con captura antes y después.
