// Empties dist/ before a build so no file from an older build gets published. dist/ is flat.
// unlinkSync, not rmSync: rmSync crashes Node 24 on Windows paths with non-ASCII characters.
import { existsSync, readdirSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (existsSync(dist)) for (const name of readdirSync(dist)) unlinkSync(join(dist, name));
