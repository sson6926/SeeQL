# Persistence conventions

- Entity associations are unidirectional from the foreign-key owner: Schema → Problem (one-to-one), TestCase → Problem, ProblemTopic → Problem/Topic, Problem → createdBy, and UserRole → User (one-to-one)/Role.
- Associations use LAZY without cascading removal to their parents. DTOs retain scalar IDs. Submission retains scalar references until its workflow is implemented.
- Flyway owns the schema; Hibernate validates it. Open Session in View is disabled. Services resolve associations and build DTOs inside transactions.
- Problem and user pages load related topics/roles in a single additional batch query. Authentication fetches the user and its role together.
- Schema creation/replacement and problem changes lock the active parent problem. A schema is updated in place. Topic updates retain unchanged link rows. Role assignment locks the user and updates the existing link.
- Soft-deleted problems reject schema/test-case access. Historical problem reads may still reference a soft-deleted creator.

## Upgrade

V4 enforces the existing API's single-role-per-user contract. Before applying it to an existing database, check:

```sql
SELECT user_id, COUNT(*)
FROM user_role
GROUP BY user_id
HAVING COUNT(*) > 1;
```

If rows are returned, resolve their roles explicitly before migration. V4 intentionally fails on duplicates and does not discard permissions. Previously applied migrations are unchanged.

## File storage

Services call MinioService directly. Database transactions roll back database changes only; they do not undo successful MinIO writes. Replacing content can overwrite the existing object, and deleting a database row does not delete its file. No distributed transaction or automatic orphan-file cleanup is provided.

## Tests

Run `mvn test` from `backend` with Docker running. Tests create a disposable MySQL 8.4 container, apply all Flyway migrations, and use a mocked MinioService. They do not connect to the development database or MinIO bucket.

Coverage includes schema replacement/concurrency, database rollback, failed uploads, test-case ownership, soft deletion, topic updates, pagination query counts, single-role constraints and authentication. MinIO network behavior is not covered by these tests.

## Problem slugs

`POST /api/problems` accepts an optional `slug`. For example, `"slug": "Bài Tập JOIN"` becomes `bai-tap-join`. A missing or blank slug generates a title-based slug ending with the problem ID. Titles containing no ASCII letters/digits after normalization fall back to `problem-{id}`. An explicitly supplied slug that normalizes to nothing is rejected with HTTP 400.

Slug uniqueness includes soft-deleted rows. A duplicate slug returns HTTP 409 with "Slug already exists"; no suffix is added and creation is not retried. Values are limited to 300 characters. Creation uses a regular `@Transactional` method, inserts a temporary unique slug to obtain the ID, then flushes the final slug before any MinIO write. The database unique constraint handles concurrent duplicates as the same conflict error.

Slugs are returned in problem detail and summary responses. `GET /api/problems/slug/{slug}` resolves active problems; missing or soft-deleted problems return 404. Title updates never change the slug. Existing ID-based endpoints remain available.

V5 backfills all existing problems with `problem-{id}`, including deleted rows, before enforcing NOT NULL and UNIQUE. The integration suite checks both fresh migration and upgrade from V4 with existing data.
