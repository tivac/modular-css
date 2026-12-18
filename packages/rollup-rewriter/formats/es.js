import escape from "escape-string-regexp";

export const regex = (deps) => {
    const parts = deps.map(escape);

    return new RegExp(
        `\\bimport\\(['"]\\.\\/(${parts.join("|")})['"]\\)`,
        "g"
    );
};

export const loader = ({ content, str }) => str.prepend(`${content}\n`);

export const load = (options, imports, statement) => `
    Promise.all([
        ${imports},
        ${statement}
    ])
    .then((results) => results[results.length - 1])
`;
