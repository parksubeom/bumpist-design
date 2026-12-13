// catalog.json (C2) is what bumpist-agents reads instead of the source code, so it must
// describe exactly what the package exports.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as ui from "../src/index.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file: string) => JSON.parse(readFileSync(join(root, file), "utf8"));
const catalog = read("catalog.json") as {
  $schema: string;
  system: { name: string; version: string; themes: string[] };
  components: { name: string; kind: string; import: string; use: string; avoid: string; profiles?: string[] }[];
};
const pkg = read("package.json") as { name: string; version: string };

// Parts that belong to a catalog component, plus helpers that are not components.
const PARTS: Record<string, string> = {
  CardTitle: "Card",
  CardDescription: "Card",
  DialogTrigger: "Dialog",
  DialogContent: "Dialog",
  DialogTitle: "Dialog",
  DialogDescription: "Dialog",
  DialogFooter: "Dialog",
  DialogClose: "Dialog",
  ToastProvider: "Toast",
  useToast: "Toast",
  TabsList: "Tabs",
  TabsTrigger: "Tabs",
  TabsContent: "Tabs",
  TableCaption: "Table",
  TableHeader: "Table",
  TableBody: "Table",
  TableRow: "Table",
  TableHead: "Table",
  TableCell: "Table",
  useFieldControl: "Field",
};
const HELPERS = new Set(["cn"]);

describe("catalog.json", () => {
  it("follows C2 and matches the package", () => {
    expect(catalog.$schema).toBe("https://parksubeom.github.io/bumpist-design/schemas/catalog/v0.json");
    expect(catalog.system.version).toBe(pkg.version);
    for (const c of catalog.components) {
      expect(c.name).toMatch(/^[A-Z][A-Za-z0-9]*$/);
      expect(c.kind).toBe("component");
      expect(c.import).toBe(pkg.name);
      expect(c.use.length).toBeGreaterThan(10);
      expect(c.avoid.length).toBeGreaterThan(10);
    }
    expect(new Set(catalog.components.map((c) => c.name)).size).toBe(catalog.components.length);
  });

  it("lists every component the package exports, and nothing else", () => {
    const names = new Set(catalog.components.map((c) => c.name));
    const exported = Object.keys(ui);
    for (const name of exported) {
      if (HELPERS.has(name)) continue;
      const owner = PARTS[name] ?? name;
      expect(names.has(owner), `${name} is exported but ${owner} is not in catalog.json`).toBe(true);
    }
    for (const name of names) {
      const exportedName = name === "Toast" ? "ToastProvider" : name;
      expect(exported, `${name} is in catalog.json but not exported`).toContain(exportedName);
    }
  });
});
