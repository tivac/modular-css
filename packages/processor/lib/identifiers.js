import createParser from "postcss-selector-parser";

const classExtractionParser = createParser((selectors) => {
    const values = [];

    selectors.walkClasses(({ value }) => values.push(value));

    return values;
});

export const keyframes = /keyframes$/i;
export const animations = /animation$|animation-name$/i;
export const externals = /:external\(/i;

// Find all classes that comprise a selector and return 'em
export const parse = (selector) => classExtractionParser.transformSync(selector);
