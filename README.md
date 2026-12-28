# Skills

Skills de Juan Fernández, empaquetadas como marketplace para agentes de código. Siguen los estándares abiertos [Agent Skills](https://agentskills.io) y [Agent Plugins](https://agent-plugins.org).

| Plugin | Para qué sirve |
| --- | --- |
| `optimize-rust-performance` | Auditar y optimizar aplicaciones Rust sin cambiar su funcionalidad |
| `orquestar-proyecto-con-agentes` | Orquestar proyectos con agentes, de la hipótesis a la entrega |
| `research-protocol` | Investigar con fuentes primarias, contraste y citas |
| `respuesta-condensada` | Responder como informe breve de decisión |

## Instalar

El repositorio es privado: el equipo necesita una sesión de GitHub con acceso (`gh auth login` y `gh auth setup-git`).

**Claude Code**

```
claude plugin marketplace add juanfernandezzz/Skills
claude plugin install respuesta-condensada@juanfernandezzz-skills
```

**Codex**

```
codex plugin marketplace add juanfernandezzz/Skills
```

**GitHub Copilot CLI**

```
copilot plugin marketplace add juanfernandezzz/Skills
copilot plugin install respuesta-condensada@juanfernandezzz-skills
```

**Cursor**: importa el repositorio como marketplace de equipo (planes Teams y Enterprise). En otros planes, usa la opción siguiente.

**Gemini CLI, OpenCode, Cursor y los demás agentes que leen Agent Skills**

```
gh skill install juanfernandezzz/Skills --all --agent universal --scope user
gh skill update --all
```

## Editar

Las reglas están en [AGENTS.md](AGENTS.md).
