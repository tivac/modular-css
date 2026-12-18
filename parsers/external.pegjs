// :external(fooga from "./wooga")
external
    = ref:reference source:from_source { return { type : "composition", source, ref }; }
