# Working on Spark

- Project rules: keep all project files in this repository only (no copies on a local PC). Do not upload any other work anywhere unless explicitly asked.
- Privacy: no personal details anywhere in the repository, including commit messages and author details (no names, emails, session links or quoted requests).
- Plain-language, UK conventions (230/400 V, 50 Hz, BS 7671:2018+A4:2026, IEC). Facts must be correct: check them against the standards or reputable sources.
- Security: no third-party code, no innerHTML, keep the CSP in `docs/index.html` strict.
- Before each release: run `node tools/testcontent.js docs`, `node tools/testgen.js docs` and `node tools/teststorage.js docs` and `node tools/testlinks.js docs` (all must report 0 problems), and the Playwright run in `tools/e2e.js`.
- Releasing: bump `VERSION` in `docs/sw.js` and `APPVER` in `docs/app.js`; add any new content file to both `docs/index.html` and the `FILES` list in `docs/sw.js`.
- Fact-check: every new or changed fact must be checked against a standard or reputable source (`node tools/claims.js docs <topicId>` lists them), logged in `FACTCHECK.md`, and each topic needs its sources in `docs/content/sources.js`. Unchecked drafts live in `drafts/`, not `docs/`.
- Every generator must return `p` (its inputs) and have an independent check in `tools/testgen.js`.
