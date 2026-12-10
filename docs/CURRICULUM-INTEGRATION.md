# EOSP curriculum integration

The frontend curriculum snapshot is maintained from the canonical content repository:

- Source: `Learning-No/CyberSec-Enterprise-Content`
- Domain index: `curriculum/domains.json`
- Module metadata: `curriculum/modules.json`
- Lesson index: `curriculum/lesson-index.json`
- Lesson material: `lessons/**/*.md`
- Curriculum version: `0.1.0`
- Lesson index version: `0.3.0`

## Frontend presentation

`src/content/curriculum.ts` contains the published frontend snapshot used by:

- `/dashboard` for domain and module totals.
- `/modules` for the canonical domain and module catalogue.
- `/modules/[moduleId]` for objectives, lesson sections, key takeaways, safe learning activity, and completion criteria.

The frontend uses the backend for learner-specific completion state, bookmarks, and assessment delivery/submission. Assessment answer keys must remain on the server and must not be copied into this frontend snapshot.

## Updating curriculum

1. Review and approve changes in the content repository.
2. Update the curriculum version and validate module IDs and lesson-index references there.
3. Synchronize the approved lesson metadata and learner-facing lesson text into `src/content/curriculum.ts`.
4. Check that all four domain IDs and all module IDs still match the backend.
5. Run the frontend type check and production build.
6. Deploy the frontend and backend/content release as a coordinated version.

## Safety and publishing

- Practical labs remain read-only until isolated lab infrastructure, server-side authorization, logging, and reset controls are implemented and reviewed.
- Lesson activities must stay within written authorization and controlled training environments.
- Do not place secrets, personal data, answer keys, or private infrastructure details in the frontend bundle.
