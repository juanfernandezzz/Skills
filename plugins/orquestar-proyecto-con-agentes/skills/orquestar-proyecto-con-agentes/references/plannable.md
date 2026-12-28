# Plannable, por parte

Léelo al escribir `MASTER_PLAN.md` y cada parte del plan, y al correr una parte (función Plan de `skills.md`).

El Chat escribe `MASTER_PLAN.md` y cada `PARTn_PLAN.ai.md` completos (campos ID, PH, SCN, OUT, DEP, G, CTX, C, F, T, AC con un caso de falla, V, DONE y S). El agente corre `plannable run-next`, carga solo esa parte, implementa, registra con `plannable evidence PART-00n "resumen" --artifact "comando"` y corre `plannable complete` y `plannable verify`. `verify` revisa la estructura y que exista evidencia, no que sea cierta: la auditoría del Chat va siempre. Si el agente no tiene la CLI, los mismos archivos se llevan a mano, salvo `PLAN_STATE.md`, que la CLI genera.

Los AC llevan la lista explícita de requisitos. Un requisito va en la parte más temprana en la que ya existen todas sus dependencias. Al mover requisitos, se cuenta el total antes y después, contra el inventario completo.
