import selectorParser from "postcss-selector-parser";

import valueReplacer from "../lib/value-replacer.js";

import { externals } from "../lib/identifiers.js";

const valuesReplace = () => ({
    postcssPlugin : "modular-css-values-replace",

    prepare({ opts }) {
        const { processor, from } = opts;
        
        const { values } = processor.files[from];

        const parser = selectorParser();

        const external = selectorParser((selectors) =>
            selectors.walkTags((tag) => {
                const source = values[tag.value];
                
                if(!source) {
                    return;
                }

                const ast = parser.astSync(source.value);
                const { type } = ast.first.first;

                tag.replaceWith(selectorParser[type](source));
            })
        );

        return {
            AtRule : {
                value(rule) {
                    valueReplacer(rule, "params", values);
                },

                media(rule) {
                    valueReplacer(rule, "params", values);
                },
            },

            // Only replace in selectors if they use an :external() reference
            Rule(rule) {
                if(!externals.test(rule.selector)) {
                    return;
                }
                
                rule.selector = external.processSync(rule);
            },

            Declaration(decl) {
                valueReplacer(decl, "value", values);
            },
        };
    },
});

valuesReplace.postcss = true;

export default valuesReplace;
