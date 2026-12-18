import path from "node:path";

import escape from "escape-string-regexp";

const search = `'use strict';`;

export const regex = (deps) => {
    const parts = deps.map((dep) =>
        escape(dep.replace(path.extname(dep), ""))
    );

    return new RegExp(
        `require\\(\\[['"]\\.\\/(${parts.join("|")})['"]\\], resolve, reject\\)`,
        "g"
    );
};

export const loader = ({ content, str }) => {
    const s = str.toString();
    const i = s.indexOf(search);

    // + 1 is for the newline...
    str.appendRight(
        i + search.length + 1,
        `${content}\n`
    );
};

export const load = (options, imports, statement) => `
    Promise.all([
        ${imports},
        new Promise(function (resolve, reject) { ${statement} })
    ])
    .then((results) => resolve(results[results.length - 1]))
    .catch(reject)
`;
