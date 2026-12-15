import { toString } from 'mdast-util-to-string';

/**
 * Containers whose children are separate blocks in rendered HTML.
 * mdast-util-to-string concatenates children with no separator, which would
 * glue the last word of one block to the first word of the next. Joining these
 * with a newline matches whitespace-separated rendered plain text (Hugo's
 * WordCount): code blocks included, Markdown syntax and front matter excluded.
 */
const BLOCKS = new Set([
  'root',
  'blockquote',
  'list',
  'listItem',
  'table',
  'tableRow',
  'footnoteDefinition',
]);

/** Classic Hugo reading speed. Minutes are rounded up, and never below 1. */
const WORDS_PER_MINUTE = 213;

function plainText(node) {
  if (node && BLOCKS.has(node.type) && Array.isArray(node.children)) {
    return node.children.map((child) => plainText(child)).join('\n');
  }
  return toString(node);
}

function countWords(text) {
  return text.split(/\s+/).filter((word) => word.length > 0).length;
}

/**
 * Mdast plugin for Astro's Sätteri processor. Injected fields are returned
 * from `render()` as `remarkPluginFrontmatter`.
 */
export function remarkReadingTime() {
  return {
    name: 'reading-time',
    before(tree, ctx) {
      const wordCount = countWords(plainText(tree));
      const readingTime = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
      const astroData = ctx.data.astro ?? (ctx.data.astro = {});
      const frontmatter = astroData.frontmatter ?? (astroData.frontmatter = {});
      frontmatter.wordCount = wordCount;
      frontmatter.readingTime = readingTime;
    },
  };
}
