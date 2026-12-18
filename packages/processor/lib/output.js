import { relative } from "./relative.js";
import { selectorKey } from "./keys.js";

export const join = (value) => value.join(" ");

export const fileCompositions = ({ classes, name }, { files, graph }, { joined = false } = false) => {
    const out = Object.create(null);

    Object.keys(classes).forEach((selector) => {
        const key = selectorKey(name, selector);
        const compositions = [];

        if(graph.hasNode(key)) {
            graph.dependenciesOf(key).forEach((dep) => {
                const {
                    file : depFile,
                    selector : depSelector,
                    global,
                } = graph.getNodeData(dep);

                if(global) {
                    compositions.push(depSelector);
                } else {
                    const composition = files[depFile].classes[depSelector];

                    compositions.push(...composition);
                }
            });
        }

        compositions.push(...classes[selector]);

        out[selector] = joined ? join(compositions) : compositions;
    });

    return out;
};

export const compositions = (processor) => {
    const { options, files } = processor;
    const { cwd } = options;
    const json = Object.create(null);

    Object.keys(files)
        .sort()
        .forEach((file) => {
            const out = fileCompositions(files[file], processor);

            json[relative(cwd, file)] = out;
        });

    return json;
};

export const json = (compositions) => Object.keys(compositions).reduce((acc, file) => {
    acc[file] = Object.keys(compositions[file]).reduce((out, selector) => {
        out[selector] = join(compositions[file][selector]);

        return out;
    }, Object.create(null));

    return acc;
}, Object.create(null));

export const values = (values) => Object.keys(values).reduce((acc, key) => {
    acc[key] = values[key].value;

    return acc;
}, Object.create(null));
