---
"@modular-css/processor": major
---

- Converted to ESM
- Replace the default import with `import { Processor } from "@modular-css/processor"`
- `namer` requires a function instead of a string module name; passing a string will now throw a `TypeError`
- Combine CSS parser implementations to reduce code size and increase speed
