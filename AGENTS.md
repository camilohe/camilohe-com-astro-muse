# Agent notes

- Posts are Markdown files in `src/content/blog/`. The file name is the slug and the post URL is `/blog/<slug>/`.
- Posts are synced from the `site/blog/` folder of Camilo's private mdnotes repo, using `scripts/site-sync` there. Do not hand-edit a synced post here. Change it in mdnotes, then sync.
- A site sync PR should only add or update the approved post. Stop if it deletes, renames, or touches any other file; any removal needs Camilo's explicit approval.
- Front matter fields this site keeps: `title`, `date`, `description`, `tags`, `draft`. The sync drops `updated` and `heroImage`.
- "Views are my own." belongs only in the footer in `src/layouts/BaseLayout.astro`. Never put it in a post.
- Build and check: `npm ci`, then `npm run build`. The output goes to `dist/`. Local preview: `npm run dev`. It needs Node 22, as pinned in `.nvmrc`.
- The default branch is `main`. Cloudflare Workers Builds deploys it as static assets.
- Open small PRs from a new branch. Never merge, force-push, deploy or delete branches. Camilo merges.
- Before asking for a merge, make sure the GitHub CI build and the Cloudflare Workers build are both green.
- Do not change Cloudflare or Wrangler settings. Only Camilo does.
