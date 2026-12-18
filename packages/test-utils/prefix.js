import path from "node:path";

export const withPrefix = (prefix) =>
    (str) => path.join(prefix, str);
