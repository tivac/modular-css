import path from "path";

const sepRegex = /\\/g;

// Get a relative version of an absolute path w/ cross-platform/URL-friendly
// directory separators
export const relative = (cwd, file) => path.relative(cwd, file).replace(sepRegex, "/");
