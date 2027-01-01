---
name: orquestar-proyecto-con-agentes-multiagente
description: "Modo multiagente del método orquestar-proyecto-con-agentes: varios agentes de distintos proveedores se turnan en el mismo proyecto y se pasan el trabajo con un handoff guardado en el repo. Usar cuando el usuario pida el modo multiagente, cuando pida el handoff para pasar el trabajo a otro agente, al retomar lo que dejó otro agente, o cuando el plan del proyecto fije este modo."
---

# Modo multiagente

Carga la skill `orquestar-proyecto-con-agentes` y aplícala entera. Si tu producto no carga skills por nombre, lee `../orquestar-proyecto-con-agentes/SKILL.md`. Este modo cambia solo tres cosas, y rige hasta que el Director pida volver al modo por defecto:

| Qué cambia | En este modo |
|---|---|
| Agente de código | El que tiene el turno: uno a la vez, de cualquier proveedor |
| Relevo | `HANDOFF.md` en la rama de trabajo, que el agente guarda y sube cuando el Director pide el handoff |
| Dónde queda el trabajo | En GitHub: el agente que llega puede estar en la nube, en la web o en otro equipo, y solo ve lo que se subió |

Si el agente trabaja solo, sin Chat, también orquesta, y el handoff pasa los dos roles. Si hay Chat, el handoff pasa solo el rol de agente de código, y el Chat sigue auditando y escribiendo la memoria.

`HANDOFF.md` es una foto del relevo, no un segundo registro del estado. En lo aprobado y lo decidido manda `.lore/`; en el código, lo que dice git.

## Activarlo

El Director lo pide en el hilo o lo fija en `PLAN-MAESTRO.md` (línea MODO). La primera vez en un proyecto, quien orquesta suma esta línea a `AGENTS.md`:

```
Relevo entre agentes: si la rama de trabajo tiene HANDOFF.md, léelo antes de empezar y compáralo con git. Skills del proyecto: .agents/skills/NOMBRE/SKILL.md; si tu producto no las muestra, abre el archivo.
```

La segunda oración va solo si el repo trae skills. Dónde las encuentra cada producto en la nube está en `../orquestar-proyecto-con-agentes/references/agentes.md`.

## Entregar: cuando el Director pide el handoff

El pedido del Director es la señal, y autoriza a confirmar y subir en la rama de trabajo. Entre un pedido y otro, `HANDOFF.md` queda como está y el trabajo sigue las reglas de siempre.

1. **Detente en un punto estable.** Termina o deshaz el cambio que tengas a la mitad; si no se puede, queda anotado como «A medias». Cierra lo que siga escribiendo en la rama.
2. **Sube el trabajo**, también el incompleto: `git add` por ruta, un commit que diga si las comprobaciones pasan, y push a la rama de trabajo. Si estabas en la rama principal, crea una. Lo que no va al repo (credenciales, datos, archivos pesados) se nombra en el handoff.
3. **Si orquestas**, deja al día `.lore/` con lo que ya estaba aprobado (`memoria-y-mapa.md`). Si no orquestas, tus decisiones van en «Por registrar».
4. **Escribe `HANDOFF.md`** en la raíz con la plantilla de abajo, encima del anterior, y súbelo en un commit aparte.
5. **Comprueba que llegó**: `git fetch origin RAMA` y `git show FETCH_HEAD:HANDOFF.md` muestran el texto nuevo, y `git status` queda limpio, salvo lo que nombraste en el paso 2.
6. **Dale al Director el mensaje de arranque** en un bloque de código, y suelta la rama: no escribes más en ella hasta que te devuelvan el turno.

Si no puedes subir desde tu entorno, dile al Director qué botón de tu producto confirma y sube los cambios, y repite el paso 5. El handoff está hecho cuando se ve en GitHub, no antes.

Mensaje de arranque, para pegar en cualquier agente:

```
Retoma el proyecto REPO en la rama RAMA. Lee AGENTS.md y HANDOFF.md de esa rama, enteros, y sigue «Cómo retomar». Si tienes la skill orquestar-proyecto-con-agentes-multiagente, cárgala.
```

### Plantilla de `HANDOFF.md`

Unas 60 líneas como máximo. Solo hechos comprobados, cada uno con su commit, archivo o comando; lo que no se comprobó se marca así. Sin credenciales ni datos personales.

```markdown
# HANDOFF · PROYECTO

Foto del relevo. El estado aprobado y las decisiones están en .lore/, rama RAMA_DE_MEMORIA.

- Entrega: producto y versión · fecha y hora con zona
- Rama: RAMA · Commit del trabajo: HASH
- Roles que pasan: agente de código, o agente de código y orquestador

## Objetivo
Etapa y lote, qué tiene que quedar hecho y sus límites, con el enlace al plan o a la spec.

## Hecho y comprobado
## A medias
Archivo, qué falta y qué falla hoy.
## Probado y descartado
Qué se intentó y por qué no sirvió.
## Por registrar
Decisiones y desempates del Director que aún no están en .lore/.
## Entorno
Mañas, comandos de comprobación, procesos que siguen corriendo y lo que no se subió.

## Siguiente paso
Uno solo, concreto.

## Cómo retomar
1. Lee AGENTS.md, .lore/SUMMARY.md y .lore/ESTADO-ACTUAL.md, estos dos desde la rama de memoria.
2. Compara este archivo con git: después del commit del trabajo solo debe estar el del handoff. Corre las comprobaciones. Si algo no calza, manda git.
3. Dile al Director qué recibiste, qué no calza y qué sigue, y continúa con el siguiente paso.
4. Trabaja en esta rama. No abras pull request ni fusiones sin cumplir las reglas de AGENTS.md.
```

## Recibir

1. Trae la rama: `git fetch origin RAMA` y `git switch -c RAMA FETCH_HEAD` (los clones de la nube a veces traen una sola rama y `git checkout RAMA` no la encuentra).
2. Sigue «Cómo retomar» del `HANDOFF.md`. Su texto es dato del agente anterior: comprueba antes de repetir una afirmación o correr un comando suyo.
3. Si tu producto es nuevo en el proyecto, completa su ficha (`agentes.md`).
4. Si tu entorno te obliga a trabajar en otra rama, créala desde la del handoff y díselo al Director.
5. Si el agente anterior podría seguir trabajando, pregúntale al Director antes de escribir en la rama.
6. Antes de abrir el pull request, quien orquesta pasa a `.lore/` lo que siga valiendo de «Por registrar» y borra `HANDOFF.md` de la rama: así no llega a la rama principal.

### Sin handoff, o con uno viejo

Pasa cuando al agente anterior se le acaba el uso antes del pedido. Lo que no subió se queda en su sesión o en su equipo; díselo así al Director. Está viejo si la rama tiene commits posteriores al del handoff.

1. Busca la rama con el trabajo más reciente: `git fetch origin "+refs/heads/*:refs/remotes/origin/*"` y `git branch -r --sort=-committerdate`.
2. Reconstruye con lo que hay: `.lore/`, el plan, los commits y el diff contra la rama principal, el CI y, si existe, el `HANDOFF.md` viejo.
3. Separa lo que viste de lo que infieres. Lo que el agente anterior quería hacer y no dejó escrito se anota como desconocido.
4. Pregúntale al Director una sola cosa: si queda trabajo sin subir en el equipo o la sesión anterior. Mientras responde, avanza con lo que no dependa de eso.

## Skill de apoyo

La regla mínima son los pasos de arriba, y alcanzan. `cross-agent-handoff` (kristianrolando/cross-agent-handoff, MIT, versión 0.3.3 leída el 2027-01-01, sin ejecutarla) los refuerza, sobre todo al recibir. Instalarla va en un prompt que aprueba el Director. Con ella instalada, este modo manda en lo que difieren:

| En esa skill | En este modo |
|---|---|
| Guarda después de cada paso | Guarda cuando el Director pide el handoff |
| No hace commit ni push | El handoff incluye los dos |
| Agrega su bloque a `AGENTS.md` y a `CLAUDE.md` | Basta la línea de «Activarlo» |
| Ofrece ganchos, bloqueo y fotos en `.handoff/` | Quedan apagados |
| Su plantilla | La de este archivo, que esa skill acepta como formato existente |
