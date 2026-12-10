# EOSP curriculum integration

The frontend includes a static snapshot from the canonical content repository:

- Source: `Learning-No/CyberSec-Enterprise-Content`
- Domain index: `curriculum/domains.json`
- Module metadata: `curriculum/modules.json`
- Lesson index: `curriculum/lesson-index.json`
- Lesson material: `lessons/**/*.md`
- Bundled frontend snapshot: `src/content/lesson-library.json`
- Curriculum version: `0.2.0`
- Lesson index version: `0.4.0`

## Frontend presentation

`src/content/curriculum.ts` exports the domain catalogue and typed lesson library used by:

- `/dashboard` for domain and module totals.
- `/modules` for the searchable domain and module catalogue.
- `/modules/[moduleId]` for full lesson sections, objectives, takeaways, safe learning activity, and completion criteria.

The lesson library is bundled at build time. The reader renders a safe Markdown subset (headings, paragraphs, lists, tables, quotes, links, and code blocks) without injecting raw HTML. No backend request is needed to read the curriculum.

## Updating curriculum

1. Review and approve changes in the canonical content repository.
2. Update the curriculum version and validate module IDs and lesson-index references there.
3. Regenerate or synchronize `src/content/lesson-library.json` from the approved Markdown lessons.
4. Confirm all four domain IDs and all 16 module IDs remain aligned.
5. Run the frontend type check and production build.
6. Merge and deploy the frontend snapshot.

The backend is deliberately not connected during the current standalone phase. When integration is approved later, learner-specific state can move from the local data adapter to the hosted service.

## Safety and publishing

- Practical labs remain informational until isolated lab infrastructure, server-side authorization, logging, and reset controls are implemented and reviewed.
- Lesson activities must stay within written authorization and controlled training environments.
- Do not place secrets, personal data, private infrastructure details, or production credentials in the frontend bundle.
- Practice quiz scoring is local demonstration behavior, not secure examination grading.
