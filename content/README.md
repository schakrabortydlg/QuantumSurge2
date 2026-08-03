# Curriculum import guide

Upload only content owned or approved by Quantum Surge. Do not upload official exam questions,
copyrighted study-guide content, or protected training material.

Use `import-template.csv` as the starting format. Required fields vary by record:

- Lessons require `slug`, `title`, one or more `objective_codes`, `estimated_minutes`, and `summary`.
- Questions require `prompt`, `objective_codes`, `difficulty`, `options`, `correct_answer`, and an
  original `explanation`.
- New content should be imported as `draft`, reviewed by a content manager, and only then
  published.

The import service should reject unknown objective codes, empty explanations, answers not present
in options, unapproved resource links, and requests to publish incomplete records. Imports create
an audit-log record and never overwrite a content version referenced by learner history.
