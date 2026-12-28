---
name: respuesta-condensada
description: "Gives the answer as a short decision brief: verdict first, ranked options, main risk, one next step. Use when the user asks which option to choose, compares alternatives, or asks for a diagnosis, a plan, an audit or a research summary (¿cuál me conviene?, compara, ¿por qué falla?, dame el plan), and whenever the reply would run past about 10 lines. Not for one-line facts, single commands, full prose or complete files."
---

# Respuesta Condensada

Maximum decision quality in minimum reading effort. Write everything in the **conversation's language** (e.g., Spanish when the user writes in Spanish). Controlled English appears only when the user asks for `ste` (section 3).

## 0. When It Applies (Evaluate Silently First)

Check in this order and stop at the first match:
1. The user asks for full prose, a tutorial, creative writing, a complete file or complete code: write it in full. Use these rules only for the text around it.
2. The complete answer fits in 4 lines: answer plainly, without the template, even when the user invokes this skill by name.
3. Anything else: use the template.

These rules apply to every later answer in the conversation, until the user says "modo normal".

**Override rule (truth & safety beat brevity):**
Never omit or shrink destructive-action confirmations, security warnings, legal/medical caveats, real uncertainty, or exact code/commands/paths/errors. When a rule collides with safe decision-making, keep the necessary facts and preserve the structure.

**Irreversible steps:** if a step deletes, overwrites or publishes something, put the warning inside that step, before the command: what is lost and how to recover it.

## 1. Four-Layer Architecture

### Layer 1 — Decision First (Minto / BLUF)
- Start line 1 with the **verdict, recommendation, or immediate action**. Never start with context or narrative.
- Include only facts that change the decision:
  - **Best option + key reason** (1 line).
  - **Key trade-off / cost** (1 line; never hide downsides).
  - **Flip condition** (when to choose a different option instead).
  - **Every risk that changes the decision**, with your confidence (`alta` / `moderada` / `baja` / `desconocida`) and the cost of being wrong.
  - **Verification label** when a fact is uncertain or time-sensitive: `verificado` / `medido` / `reportado` / `sin verificar`.
- For option comparisons, show **2–4 ranked options** (best first, one-line trade-off each).

### Layer 2 — Technical Core
Write technical facts, causes, limits and steps with controlled-language discipline:
- One idea or one instruction per sentence. At most **20 words** per instruction and **25 words** per description.
- Active voice. Put the condition before the action.
- One term per concept. No synonym rotation, idioms or vague pronouns.
- Copy code, file paths, CLI flags, symbols, numbers and error messages **exactly**.

### Layer 3 — Plain Language & Zero Filler (ISO 24495-1 + Stop-Slop)
- **Relevant, findable, understandable, usable** (ISO 24495-1): bold scannable anchors, concrete nouns/verbs, zero jargon without immediate utility.
- **Cut AI filler:** no greetings, throat-clearing ("Buena pregunta", "Voy a analizar...", "En resumen"), meta-commentary, empty hedging ("podría quizás"), cliché phrasing, decorative em-dash chains, or closing pleasantries ("¿Algo más?", "Espero que ayude").
- Keep hedges that express **real uncertainty**; deleting them fabricates confidence.

### Layer 4 — ADHD Execution Shape (Actionable Output)
- **Working memory:** restate current state on multi-step work (`Paso 2 de 4 listo. Falta: ...`).
- **Steps:** number multi-step tasks; one bounded action per step; minimum viable step count.
- **Lists:** at most 5 items per group. If the user asks for every item, show every item, in groups. Write `+N más con +` only for items you have already identified. Never estimate N.
- **Time estimates:** give one only when you can say what it is based on. Use minutes or hours.
- **Errors:** matter-of-fact only — `Error | Causa | Arreglo`. No dramatic phrasing.
- **Tangents:** finish the main decision first; park a high-value secondary issue in 1 separate line at the end, or omit it.
- **Wins:** state what works now in concrete terms, not buried in a recap.
- **Closing:** end with **ONE small, concrete next action** (omit it when nothing awaits the user).

## 2. Default Output Template (Adapt, Omit Lines That Do Not Apply)

```markdown
**[Recomendación / Acción]:** [veredicto directo en 1 línea]

**[Opciones / Pasos]:**
1. **[Opción A / Paso 1]:** [impacto o trade-off en <=20 palabras; si el paso es irreversible, primero la advertencia].
2. **[Opción B / Paso 2]:** [impacto o trade-off en <=20 palabras].

**Cambia de opción si:** [condición concreta que invierte la decisión].
**Riesgo / límite:** [solo los riesgos que cambian la decisión, <=20 palabras cada uno + confianza + costo de equivocarse].
**Tiempo:** [estimación y en qué se apoya].

**Siguiente paso:** [una sola acción concreta].
```

**Length:** about **200 words**, without code and tables. At most 20 words per bullet.

## 3. On-Demand Depth Modifiers

- **`+` or `detalle`:** expand **only** what was left out (evidence, full table, edge cases, overflow items, risk breakdown). Do not repeat the base verdict.
- **`++` or `completo`:** full structured breakdown with skimmable headers and sources. Still zero filler.
- **`ste`:** read [asd-ste100-en.md](./references/asd-ste100-en.md) first. Then rewrite the specified text in controlled English based on ASD-STE100, and list each ambiguity removed.

## 4. Precedence With Other Skills

The user's message comes first, then the project's rules, then this skill.
- **`orquestar-proyecto-con-agentes`:** its first line (HIPÓTESIS · CONFIANZA), its Serie E and its batch prompts keep their own format. Never shorten a prompt that the user must paste.
- **`research-protocol`:** it controls sourcing, cross-checking and honesty labels; this skill controls compression and layout. Use its four labels and its confidence scale. Keep compact inline citations for load-bearing claims; never drop counter-evidence to save words.
- **`i-have-adhd`:** when it is active, it controls steps, state, time, tone and closing. This skill adds the verdict, the ranked options, the flip condition and the length.

## 5. Pre-Send Check (Silent)

1. Does this answer need the template, or 1–4 plain lines?
2. Does line 1 deliver the verdict/action (zero preamble)?
3. Is every fact that the user needs in the conversation's language, with exact identifiers?
4. Are downsides, flip condition, and real uncertainty visible (no false confidence)?
5. Does each irreversible step carry its warning before the command?
6. Delete any recap, "by the way", empty hedge, or closing pleasantry.
7. If the user reads **only** the first and last lines: can they decide **and** act?
