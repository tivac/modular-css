import GithubSlugger from "github-slugger";
import { hasProperty } from "hast-util-has-property";
import { heading } from "hast-util-heading";
import { headingRank } from "hast-util-heading-rank";
import { toString } from "hast-util-to-string";
import { visit } from "unist-util-visit";

export default function rehypeHierarchicalSlug() {
    return (tree) => {
        const slugger = new GithubSlugger();
        const parents = [];

        visit(tree, "element", (node) => {
            if(!heading(node) || !node.properties || hasProperty(node, "id")) {
                return;
            }

            const rank = headingRank(node);

            while(parents.at(-1)?.rank >= rank) {
                parents.pop();
            }

            // The page title isn't part of section URLs.
            if(rank === 1) {
                return;
            }

            const parent = parents.at(-1);
            const title = toString(node);
            const id = slugger.slug(parent ? `${parent.id}-${title}` : title);

            node.properties.id = id;
            parents.push({ rank, id });
        });
    };
}
