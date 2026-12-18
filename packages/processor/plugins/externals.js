import selector from "postcss-selector-parser";

import { parseExternal } from "../parsers/api.js";

// Find :external(<rule> from <file>) references and update them to be
// the namespaced selector instead
export const externals = () => ({
    postcssPlugin: "modular-css-externals",

    prepare(result) {
        const { processor, from } = result.opts;

        const process = (rule, pseudo) => {
            const { source, ref } = parseExternal(pseudo.nodes.toString());
            const { name } = ref;
            const file = processor.files[processor.resolve(from, source)];

            if(!file.classes[name]) {
                throw rule.error(`Invalid external reference: ${name}`, { word: name });
            }

            // This was a... poor naming choice
            const s = selector.selector();

            file.classes[name].forEach((value) =>
                s.append(selector.className({ value }))
            );

            const root = selector.root();

            root.append(s);

            pseudo.replaceWith(root);
        };

        return {
            Rule(rule) {
                const externals = selector((selectors) => {
                    selectors.walkPseudos((pseudo) => {
                        // Need to ensure we only process :external pseudos, see #261
                        if(pseudo.value !== ":external") {
                            return;
                        }

                        process(rule, pseudo);
                    });
                });

                rule.selector = externals.processSync(rule);
            },
        };
    },
});

externals.postcss = true;
