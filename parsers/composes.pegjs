composes
    // fooga.booga
    = ns:ident "." ref:ident { return { type : "namespaced", ns, ref }; }
    / refs:references @(
        // fooga from "./wooga"
        // fooga, wooga from "./tooga"
        source:from_source { return { type : "composition", source, refs }; }
        // fooga from global
        // fooga, wooga from global
        / "from" _ global_keyword {
            return {
                type : "simple",
                refs : refs.map(({ name }) => ({ name, global : true })),
            };
        }
        // fooga
        // fooga, global(wooga)
        / "" { return { type : "simple", refs }; }
    )
