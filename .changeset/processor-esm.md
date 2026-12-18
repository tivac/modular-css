---
"@modular-css/processor": major
---

- Convert the processor to native ESM. 
- `namer` requires a function instead of a string module name. Passing a string will now throw a `TypeError`.
