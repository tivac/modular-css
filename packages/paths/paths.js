import resolveFrom from "resolve-from";

export const pathResolver = (args) => {
    const options = {
        __proto__ : null,
        
        paths : [],
        ...args,
    };
    
    return (src, file) => {
        let result;

        options.paths.some((dir) =>
            (result = resolveFrom.silent(dir, file))
        );

        return result;
    };
};
