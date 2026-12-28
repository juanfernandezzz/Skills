# Controlled English Reference (Based on ASD-STE100)

Purpose: Provide clear, original, aerospace-inspired controlled-English rules for the `ste` modifier of `respuesta-condensada`. This file adapts the public structural principles of ASD-STE100 (Simplified Technical English) to software, AI agent, and decision-support communication ("80% pragmatic engineering mode"). It does not reproduce the copyrighted ASD-STE100 dictionary, so do not present the result as ASD-STE100 compliant.

Write the `ste` rewrite **in English**, whatever the conversation language is.

## 1. Core Sentence Rules

1. **One topic per sentence.** Do not combine two facts, two causes, or two actions in one sentence.
2. **Hard word limits:**
   - **Procedural sentences (instructions):** max **20 words**.
   - **Descriptive sentences (facts, causes, constraints):** max **25 words**.
   - If a sentence exceeds the cap, split it into two sentences or a numbered list.
3. **Active voice by default.**
   - Name who/what performs the action: *"The hook reads `config.json`."* (not *"The file is read by the hook."*)
   - Use passive voice only when the actor is unknown or genuinely irrelevant.
4. **Imperative mood for procedures.**
   - Start steps with a direct verb: *"Open `SKILL.md`."* / *"Run `npm test`."*
   - Never soften instructions with *"you should"*, *"we can"*, *"please try to"*, or *"it is recommended to"*.
5. **Simple tenses only.** Prefer simple present, simple past, and simple future (`will`). Avoid stacked perfect/progressive chains (*"will have been running"*).
6. **Put conditions before actions.**
   - Bad: *"Delete the cache if the build fails."*
   - Good: *"If the build fails, delete the cache."*
7. **Limit noun clusters to <=3 consecutive nouns.**
   - Bad: *"agent skill configuration path resolution error"*
   - Good: *"error in path resolution for the skill config"* (or break with prepositions).
8. **Keep grammar complete.** Keep articles (`the`, `a`), subjects, and verbs. Do not drop words into cryptic fragments.
9. **Avoid ambiguous `-ing` clauses.** Replace trailing gerunds with a plain verb or a short second sentence.

## 2. Word Control Rules

1. **One word = one meaning.** Keep technical terms consistent across the entire text. Do not rotate synonyms for style (*"delete" / "remove" / "purge"* → pick one verb and reuse it).
2. **One word = one grammatical function.** Avoid using a noun as an unapproved verb when a plain verb exists (*"use X"* instead of *"leverage X"*; *"start"* instead of *"kick off"*).
3. **Ban ambiguous pronouns.** Replace bare *"it"*, *"this"*, *"that"*, *"they"* with the specific noun whenever two candidates exist.
4. **Prefer exact modal verbs:**
   - **`must` / `do not`** = mandatory requirement or hard prohibition.
   - **`can`** = capability or permission.
   - **`will`** = deterministic future outcome.
   - **Avoid** vague modals (*"might want to"*, *"could potentially"*, *"should probably"*). State actual uncertainty explicitly as *"unverified"* or *"possible cause"*.
5. **Ban idioms, metaphors, phrasal ambiguity, and filler.**
   - Replace *"spin up"* → *"start"*, *"tear down"* → *"stop and delete"*, *"figure out"* → *"identify"*, *"under the hood"* → *"internally"*, *"sanity check"* → *"make sure"*.
   - Keep **domain terms, identifiers, API names, file paths, flags, commands, numbers, and error strings byte-for-byte exact** (never paraphrase `ENOENT` or rename a variable).

## 3. Common Verb Substitutions (Pragmatic Pair List)

| Avoid | Use |
| --- | --- |
| utilize, leverage, employ | use |
| commence, initiate, kick off | start |
| terminate, spin down | stop |
| eliminate, purge, wipe | delete (or remove, pick one) |
| perform, execute, carry out | do / run |
| verify, check, confirm, ensure, sanity-check | make sure |
| prior to | before |
| in order to | to |
| due to the fact that | because |
| approximately / around | about + exact number |
| sufficient | enough |
| modify / tweak / adjust | change |
| attempt | try |
| obtain / acquire | get |

## 4. Safety & Precision Callouts (When Applicable)

- **`WARNING:`** Risk of data loss, security breach, outage, or irreversible action. Put **before** the step.
- **`CAUTION:`** Risk of broken build, regression, failed deployment, or resource damage. Put **before** the step.
- **`NOTE:`** Non-blocking context needed to avoid a wrong assumption. Never hide an instruction inside a `NOTE`.
- Keep callouts to **1 sentence** each, <=20 words.

## 5. Before / After Examples

**Bad (ambiguous, bloated, passive):**
> It is important to note that before you kick off the migration, you might want to make sure that a backup has been leveraged, as otherwise it could possibly be corrupted if it fails halfway through.

**Good (controlled English):**
> WARNING: A failed migration can corrupt the database.
> 1. Before you start the migration, create a database backup.
> 2. Make sure that the backup file restores cleanly.
> 3. Run `migrate up`.

**Bad (error report):**
> Uh oh, it looks like this isn't working properly because something seems to be missing from the header.

**Good (controlled English):**
> `auth.spec.ts:42` returns HTTP `401` instead of `200`. Cause: the request omits `Authorization: Bearer <token>`. Fix: add the header.

## 6. Quick Audit Checklist

1. Is every sentence in English?
2. Is every procedural sentence <=20 words and every descriptive sentence <=25 words?
3. Does each sentence express exactly one idea or action?
4. Is voice active and every pronoun unambiguous?
5. Are all paths, symbols, commands, numbers, and errors exact?
6. Is any condition placed *before* its action?
