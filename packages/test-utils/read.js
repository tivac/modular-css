import { readFileSync } from "node:fs";
import path from "node:path";

export const reader = (cwd) =>
    (name) =>
        readFileSync(path.join(cwd, "./output", name), "utf8");
