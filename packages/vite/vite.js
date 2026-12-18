import path from "node:path";

import { createFilter } from "@rollup/pluginutils";
import dedent from "dedent";

import { Processor } from "@modular-css/processor";
import { fileKey, filterByPrefix, FILE_PREFIX } from "@modular-css/processor/lib/keys.js";
import { transform } from "@modular-css/css-to-js";

// sourcemaps for css-to-js don't make much sense, so always return nothing
// https://github.com/rollup/rollup/wiki/Plugins#conventions
const emptyMappings = {
    mappings : "",
};

const DEFAULTS = {
    verbose : false,

    // Regexp to work around https://github.com/rollup/rollup-pluginutils/issues/39
    include : /\.mcss$/i,
};

const CSS_QUERY = "mcss&type=style&lang.css";

const normalize = (file) => file.replace(/\/|\\/g, path.sep);
const slash = (file) => file.replace(/\/|\\/g, "/");
const virtualize = (file) => `${file}?${CSS_QUERY}`;
const devirtualize = (file) => `${file.split("?")[0]}`;
const isVirtual = (file) => file.endsWith(`?${CSS_QUERY}`);

export const mcssVitePlugin = (
    /* istanbul ignore next: too painful to test */
    pluginOptions = {}
) => {
    const options = {
        __proto__ : null,
        ...DEFAULTS,
        ...pluginOptions,
    };

    const {
        processor = new Processor(options),
    } = options;

    const filter = createFilter(options.include, options.exclude);

    const { graph } = processor;

    // eslint-disable-next-line no-console, no-empty-function -- logging is fine chill out
    const log = options.verbose ? console.log.bind(console, "[@mcss/vite]") : () => { };

    // istanbul ignore if: too hard to test this w/ defaults
    if(typeof options.map === "undefined") {
        // Sourcemaps default to true otherwise
        options.map = true;
    }

    let viteServer;
    let viteConfig;

    const watchFile = (context, file) => {
        const slashed = slash(file);

        if(viteServer) {
            viteServer.watcher.add(slashed);
        } else if(viteConfig.build.watch) {
            context.addWatchFile(slashed);
        }
    };

    const invalidateDependents = (deps) => Promise.all(deps.map(async (dep) => {
        const [ jsMod, cssMod ] = await Promise.all([
            viteServer.moduleGraph.getModuleByUrl(dep),
            viteServer.moduleGraph.getModuleByUrl(virtualize(slash(dep))),
        ]);

        if(jsMod) {
            viteServer.moduleGraph.invalidateModule(jsMod);
        }

        if(cssMod) {
            viteServer.moduleGraph.invalidateModule(cssMod);
        }
    }));

    return {
        name    : "@modular-css/vite",
        enforce : "pre",

        configResolved(config) {
            viteConfig = config;
        },

        configureServer(instance) {
            viteServer = instance;

            viteServer.watcher.on("change", async (file) => {
                log("change", file);

                if(!processor.has(file)) {
                    return;
                }

                processor.invalidate(file);

                // Make sure vite knows that files that depend on us are invalid now
                await invalidateDependents(processor.fileDependents(file));
            });

            viteServer.watcher.on("unlink", async (file) => {
                if(!processor.has(file)) {
                    return;
                }

                // Have to grab deps _before_ removal
                const deps = processor.fileDependents(file);

                processor.remove(file);

                // Invalidate vite dependencies of the file that was removed
                await invalidateDependents(deps);
            });
        },

        watchChange(id, { event }) {
            // The dev server handles invalidation in its own watcher.
            if(viteServer || !processor.has(id)) {
                return;
            }

            if(event === "delete") {
                processor.remove(normalize(id));

                return;
            }

            processor.invalidate(id);
        },

        buildStart() {
            log("build start");

            // Watch any files already in the processor
            Object.keys(processor.files).forEach((file) => watchFile(this, file));
        },

        async resolveId(source) {
            // Only care about our particular type of virtual file
            if(!isVirtual(source)) {
                return null;
            }

            log("resolving", source);

            let resolved = source;

            // Check file as passed (minus the query params)
            if(processor.has(devirtualize(resolved))) {
                return resolved;
            }

            resolved = path.join(process.cwd(), resolved);

            // Check file as an asbolute path (minus the query params)
            if(!processor.has(devirtualize(resolved))) {
                return null;
            }

            resolved = slash(resolved);

            log("resolved", source, "to", resolved);

            return resolved;
        },

        // Load the virtual CSS files
        async load(id) {
            log("load", id);

            // Only want this to run for the virtual CSS modules
            if(!isVirtual(id)) {
                return null;
            }

            log("loading", id);

            const file = devirtualize(id);

            if(!processor.has(file)) {
                return null;
            }

            if(viteServer) {
                const { moduleGraph } = this.environment || viteServer;
                const thisModule = moduleGraph.getModuleById(id);

                const deps = graph.directDependenciesOf(fileKey(normalize(file)));
                const imported = filterByPrefix(FILE_PREFIX, deps).map((dep) => virtualize(slash(dep)));

                await Promise.all(imported.map((dep) => moduleGraph.ensureEntryFromUrl(dep)));

                log("load deps", id, "=>", imported);

                const hmrDeps = imported;

                await moduleGraph.updateModuleInfo(
                    thisModule,
                    new Set(imported),
                    null,
                    new Set(hmrDeps),
                    null,
                    false,
                );
            }

            const result = await processor.output({
                files : [ file ],
            });

            log("loaded", id, "\n", result.css);

            return result.css;
        },

        // Convert .mcss files to .js files
        async transform(code, id) {
            log("transform", id);

            if(!filter(id)) {
                return null;
            }

            const file = normalize(id);

            log("transforming", file);

            try {
                await processor.string(file, code);
            } catch(e) {
                // Replace the default message with the much more verbose one
                e.message = e.toString();

                return this.error(e);
            }

            // Invalidate dependent modules so Vite knows their exports may have changed.
            if(viteServer) {
                await invalidateDependents(processor.fileDependents(file));
            }

            const { code : css, warnings } = transform(file, processor, pluginOptions);

            warnings.forEach((warning) => {
                this.warn(warning);
            });

            // Get all direct file dependencies of this module
            const deps = processor.fileDependencies(file);

            // Watch all dependencies of this file for changes
            deps.forEach((dep) => watchFile(this, dep));

            // TODO: Gets CSS order right by forcing them to load their dependent CSS first.
            // Feels very brittle and overkill, but this is what we've got for now
            const result = dedent(`
                ${deps.map((dep) => `import "${virtualize(slash(dep))}";`).join("\n")}
                import "${virtualize(id)}";

                ${css}
            `);

            // TODO: Doesn't get CSS order right, but the previous one makes for a weird-looking graph
            // const result = dedent(`
            //     import "${virtualize(id)}";

            //     ${css}
            // `);

            log("transformed", id, "\n", result);

            // Return JS representation to vite
            return {
                code : result,
                map  : emptyMappings,

                // Disable tree-shaking for CSS modules to make sure they're included in the bundle
                moduleSideEffects : true,
            };
        },
    };
};
