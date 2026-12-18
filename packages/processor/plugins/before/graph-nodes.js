import selectorParser from "postcss-selector-parser";

import { externals as externalPattern, parse as parseSelector } from "../../lib/identifiers.js";
import { parseAtComposes, parseComposes, parseExternal, parseValues } from "../../parsers/api.js";

const plugin = "modular-css-graph-nodes";

export const graphNodes = () => ({
    postcssPlugin: plugin,

    prepare({ opts }) {
        const { processor, from } = opts;

        const parse = (parser, rule, value) => {
            let parsed;

            try {
                parsed = parser(value);
            } catch(e) {
                throw rule.error(e.toString(), {
                    word: value.substring(e.location.start.offset, e.location.end.offset),
                });
            }

            if(!parsed.source) {
                return;
            }

            const { source, refs } = parsed;

            const dependency = processor.resolve(from, source);

            if(!dependency) {
                throw rule.error(
                    `Unable to locate "${source}" from "${from}"`,
                    { word: source }
                );
            }

            if(rule.type !== "decl") {
                return processor._addDependency(from, dependency, false, refs);
            }

            const classes = new Set(parseSelector(rule.parent.selector));

            for(const selector of classes) {
                processor._addDependency(from, dependency, selector, refs);
            }
        };

        const externals = selectorParser((selectors) => {
            const found = [];

            selectors.walkPseudos(({ value, nodes }) => {
                // Need to ensure we only process :external pseudos, see #261
                if(value !== ":external") {
                    return;
                }

                found.push(nodes.toString());
            });

            return found;
        });

        return {
            AtRule: {
                value(rule) {
                    parse(parseValues, rule, rule.params);
                },

                composes(rule) {
                    parse(parseAtComposes, rule, rule.params);
                },
            },

            Rule(rule) {
                if(!externalPattern.test(rule.selector)) {
                    return;
                }

                externals.transformSync(rule).forEach((inner) =>
                    parse(parseExternal, rule, inner)
                );
            },

            Declaration: {
                composes(rule) {
                    parse(parseComposes, rule, rule.value);
                },
            },
        };
    },
});

graphNodes.postcss = true;
