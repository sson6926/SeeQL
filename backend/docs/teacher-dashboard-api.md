# Teacher dashboard API

All routes start with `/api/v1/dashboard/teacher`, require role `TEACHER`, and return `ApiResponse.data`.
The teacher ID comes from the authenticated principal, never a request parameter.

- `GET /recent-problems`: up to five owned problems ordered by updated time; matches `recentProblems`.
- `GET /contests`: up to five owned ongoing/upcoming contests, ongoing first; matches `contests`.
- `GET /difficulty-stats`: `easy`, `medium`, `hard`, each with `solved`, `total`, `percentage`.
- `GET /submission-errors`: groups with `key`, `label`, `sublabel`, `count`, `percentage`, `tagColor`.
- `GET /struggling-problems`: up to five problems with failures, ordered by pass rate ascending,
  then failure count descending and ID. Fields match `strugglingProblems`, with an additional `slug`.
- `GET /submission-trends`: `last7Days` and `last4Weeks`, matching the two chart tabs.

## Scope and definitions

The problem inventory includes only non-deleted problems authored by the teacher. For difficulty
statistics, `solved` means published problems, retaining the field name used by the shared frontend
card; `total` includes all owned non-deleted problems of that difficulty. Empty groups return zeros.

Learner statistics include Submit attempts on the teacher's problems, plus attempts in contests
created by that teacher (including borrowed problems). These are combined with OR, so an attempt
qualifying through both paths is counted once. The submitter must be an active USER account and
must not be the current teacher. Run attempts and deleted problems are excluded.

Error distribution and struggling-problem counts use completed/failed attempts across all history.
Pass rate is Accepted attempts divided by finished attempts, not unique learners. Pending jobs do
not reduce the pass rate. Common error is the most frequent error category; ties use category name.
No detailed explanations such as incorrect RANK logic are inferred from Wrong Answer results.

The worker currently stores syntax failures as RUNTIME_ERROR. This dashboard separates them only
when the stored error message contains `syntax`, case-insensitively. This is a message-based
classification, not a structured syntax verdict. Other runtime errors remain in `re`.
Output-limit and judge-system failures appear as additional groups when present; system failures
are labeled separately from SQL mistakes. The four mock groups are always returned, including zeros.

Trends use UTC calendar days, include all Submit attempts, and return zero buckets for missing days.
The last four weeks are four rolling seven-day buckets ending today. `pendingCount` is separate
from `errorCount`. For contests, participants are registered accounts and submittedCount counts
distinct registered participants with at least one Submit.

## Verification

    mvnw.cmd -Dtest=TeacherDashboardServiceTests,TeacherDashboardSecurityTests test

The optional MySQL test uses transactional rollback fixtures and checks all six sections, teacher
isolation, borrowed contest problems, syntax classification, and filtering of Run/self attempts.
Set SPRING_DATASOURCE_URL to a disposable database before running it; Flyway creates schema outside
the fixture rollback transaction.

    mvnw.cmd -Ddashboard.live-db=true -Dtest=TeacherDashboardLiveDatabaseTests test
