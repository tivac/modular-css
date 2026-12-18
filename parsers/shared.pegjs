_ "whitespace"
    = [ \t\n\r]*

// "./wooga.css"
// './wooga.css'
source "source"
    = '"' @$[^"\r\n]* '"'
    / "'" @$[^'\r\n]* "'"

// from "./wooga"
from_source
    = _ "from" _ @source

plain
    = [_a-zA-Z0-9\x80-\uFFFF-]

// \:
// \3a
escape
    = "\\" @(unicode / [^\r\n\f])

// After the backslash, 61 and 000061 both decode to "a".
unicode
    = digits:$([0-9a-fA-F]|1..6|) ("\r\n" / [ \t\r\n\f])? {
        return String.fromCharCode(parseInt(digits, 16));
    }

// fooga-bar
// fooga\:bar
// \31 23
// Only rebuild identifiers that contain escapes.
ident "identifier"
    = @$plain+ !"\\"
    / chars:(plain / escape)+ { return chars.join(""); }

global_keyword "global"
    = "global"

// wooga
// global(wooga)
reference "reference"
    = global_keyword "(" _ name:ident _ ")" { return { name, global : true }; }
    / name:ident { return { name }; }

// wooga
// wooga, tooga, global(booga)
references "references"
    = _ @reference|1.., _ "," _| _
