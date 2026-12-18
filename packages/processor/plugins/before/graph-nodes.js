import selectorParser from "postcss-selector-parser";

import { parse as parseAtComposes } from "../../parsers/at-composes.js";
import { parse as parseComposes } from "../../parsers/composes.js";
import { parse as parseExternal } from "../../parsers/external.js";
import { parse as parseValues } from "../../parsers/values.js";

import { externals as externalPattern, parse as parseSelector } from "../../lib/identifiers.js";

const plugin = "modular-css-graph-nodes";

const _cache = new Map();

const graphNodes = () => ({
    postcssPlugin: plugin,

    prepare({ opts }) {
        const { processor, from } = opts;

        const parse = (parser, rule, value) => {
            let parsed;

            try {
                parsed = _cache.get(value) ?? parser(value);

                _cache.set(value, parsed);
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

export default graphNodes;
