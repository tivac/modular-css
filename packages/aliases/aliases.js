import resolveFrom from "resolve-from";
import escape from "escape-string-regexp";

export const aliasResolver = (opts) => {
    const options = {
        __proto__ : null,
        aliases   : {},
        ...opts,
    };

    const aliases = Object.keys(options.aliases).map((alias) => ({
        name   : alias,
        search : new RegExp(`^${escape(alias)}\\b`),
    }));

    return (src, file) => {
        const match = aliases.find(({ search }) => file.search(search) > -1);

        if(!match) {
            return false;
        }

        return resolveFrom.silent(
            options.aliases[match.name],
            file.replace(match.search, ".")
        );
    };
};
