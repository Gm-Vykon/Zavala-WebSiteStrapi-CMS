# Project instructions

This repository is a Strapi 5 CMS for a transportation website, not the website frontend. Use Node.js 22–26 and npm; dependencies are locked in `package-lock.json`.

## Working with the CMS

- Define content models in `src/api/<name>/content-types/<name>/schema.json` and reusable components in `src/components/`. Follow existing single types, collection types, component UIDs, and relation patterns. Treat field names, required fields, defaults, draft/publish settings, and relations as API contracts; assess existing content and consumers before changing them.
- Keep routes, controllers, and services in their respective `src/api/<name>/` directories. Start with the existing Strapi core factories and matching `api::<name>.<name>` UID; extend them only when behavior requires it. JavaScript uses CommonJS.
- Generated declarations in `types/generated/` are tracked. Regenerate them with `npm run strapi -- ts:generate-types` after content model or component changes, and review the resulting diff rather than editing declarations by hand.
- Preserve the strict REST and document parameter settings in `config/api.js`, and the upload type restrictions and refresh-session settings in `config/plugins.js` unless a task explicitly requires changing them.

## Development and verification

- Install dependencies with `npm ci`. Use `npm run develop` for the auto-reloading development server, `npm run build` to build the admin panel, and `npm start` to start Strapi without auto-reload.
- Configuration is environment-driven. `.env.example` documents the local server and secret variables; use local values and never commit real secrets. SQLite defaults to `.tmp/data.db`; `config/database.js` also defines MySQL and PostgreSQL configurations. Uploads and the local database are ignored runtime data: preserve them during development.
- There is no configured test or lint script. For code or schema changes, run `npm run build` when practical and perform a focused Strapi/API check appropriate to the change; report any checks that could not be run. Avoid changing or publishing existing content merely to verify a change.
