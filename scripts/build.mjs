// Genera los catálogos y manifiestos de cada agente a partir de plugins/*/plugin.json.
// Uso: node scripts/build.mjs   (falla si una skill no cumple el estándar Agent Skills)
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.chdir(join(dirname(fileURLToPath(import.meta.url)), ".."));

const dirs = (path) =>
  readdirSync(path, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
const write = (path, data) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
};

const errors = [];
const plugins = dirs("plugins").map((dir) => {
  const { $schema, ...manifest } = JSON.parse(readFileSync(`plugins/${dir}/plugin.json`, "utf8"));
  if (manifest.name !== dir) errors.push(`plugins/${dir}/plugin.json: name debe ser "${dir}"`);
  for (const skill of dirs(`plugins/${dir}/skills`)) {
    const path = `plugins/${dir}/skills/${skill}/SKILL.md`;
    const head = existsSync(path) && readFileSync(path, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
    if (!head) { errors.push(`${path}: falta el archivo o su frontmatter`); continue; }
    if (head.match(/^name:\s*(.+?)\s*$/m)?.[1] !== skill) errors.push(`${path}: name debe ser "${skill}"`);
    if (!/^description:\s*\S/m.test(head)) errors.push(`${path}: falta description`);
  }
  return manifest;
});
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

const catalog = {
  name: "juanfernandezzz-skills",
  owner: { name: "Juan Fernández" },
  metadata: { description: "Skills de Juan Fernández para agentes de código" },
};
const entries = plugins.map(({ name, description }) => ({ name, source: `./plugins/${name}`, description }));

for (const p of plugins) write(`plugins/${p.name}/.claude-plugin/plugin.json`, p);
write(".claude-plugin/marketplace.json", { ...catalog, plugins: entries });
write(".cursor-plugin/marketplace.json", { ...catalog, plugins: entries });
write(".agents/plugins/marketplace.json", {
  name: catalog.name,
  interface: { displayName: "Skills de Juan Fernández" },
  plugins: plugins.map(({ name }) => ({
    name,
    source: { source: "local", path: `./plugins/${name}` },
    policy: { installation: "AVAILABLE", authentication: "ON_INSTALL" },
    category: "Productivity",
  })),
});
console.log(`${plugins.length} plugins listos: ${plugins.map((p) => p.name).join(", ")}`);
