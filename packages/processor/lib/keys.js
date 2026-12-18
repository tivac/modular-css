const GRAPH_SEP = "::";

export const FILE_PREFIX = `file${GRAPH_SEP}`;
export const SELECTOR_PREFIX = `selector${GRAPH_SEP}`;
export const VALUE_PREFIX = `value${GRAPH_SEP}`;

export const selectorKey = (file, selector) => `${SELECTOR_PREFIX}${file}${GRAPH_SEP}${selector}`;
export const fileKey = (file) => `${FILE_PREFIX}${file}`;
export const valueKey = (file, value) => `${VALUE_PREFIX}${file}${GRAPH_SEP}${value}`;

export const cleanPrefix = (prefix, key) => key.replace(prefix, "");

export const filterByPrefix = (prefix, things, { clean = true } = false) => things.reduce((acc, thing) => {
    if(!thing.startsWith(prefix)) {
        return acc;
    }

    acc.push(clean ? cleanPrefix(prefix, thing) : thing);

    return acc;
}, []);

export const isFile = (key) => key.startsWith(FILE_PREFIX);
export const isSelector = (key) => key.startsWith(SELECTOR_PREFIX);
export const isValue = (key) => key.startsWith(VALUE_PREFIX);
