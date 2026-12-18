values
    = assignment
    / namespace
    / composition
    / alias

// fooga: booga
assignment
    = ref:reference _ ":" _ value:$(.+) {
        return { type : "assignment", name : ref.name, value };
    }

// * from "./wooga"
// * as fooga from "./wooga"
namespace
    = _ "*" _ name:("as" _ @ident)? source:from_source {
        return name === null
            ? { type : "import", source }
            : { type : "namespace", source, name };
    }

// fooga from "./wooga"
// fooga, wooga from "./tooga"
composition
    = refs:references source:from_source {
        return { type : "composition", source, refs };
    }

// fooga as wooga from "./booga"
alias
    = name:ident _ "as" _ alias:ident source:from_source {
        return { type : "alias", alias, source, refs : [ { name } ] };
    }
