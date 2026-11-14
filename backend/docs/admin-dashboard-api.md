# Admin dashboard API

All routes start with `/api/v1/dashboard/admin`, return `ApiResponse.data`, and require role `ADMIN`.

- `GET /user-stats`: `totalUsers`, `newThisWeek`, `activeLearners`, `contestParticipants`.
- `GET /role-distribution`: array of `role`, `roleKey`, `count`, `percentage`.
- `GET /difficulty-stats`: `easy`, `medium`, `hard`, each with `solved`, `total`, `percentage`.
- `GET /contests`: up to five ongoing/upcoming contests, ongoing first. Fields match `systemContests`, with an additional `slug`.
- `GET /submission-trends`: `last7Days` and `last4Weeks`, matching `submissionTrends`.
- `GET /peak-hours`: hourly counts for the last seven calendar days, including hours with zero submissions.

## Metric definitions

Times and calendar boundaries are UTC, consistent with stored submission timestamps.
Deleted users/problems/contests are excluded from the corresponding inventory counts.
`newThisWeek` starts at Monday 00:00. `activeLearners` counts distinct active USER accounts
with a practice Run or Submit in the last seven days; it does not indicate online presence.
`contestParticipants` counts distinct registered accounts in currently running contests.
Accounts with multiple roles belong to their highest role: ADMIN, then TEACHER, then USER.
Accounts with no recognized role appear as UNASSIGNED.

For admin difficulty statistics, `solved` is the published problem count, retained to match
`DashboardDifficultyCard`; `total` includes all non-deleted problems of that difficulty.
Submission charts count Submit only, including contest submissions. `errorCount` counts terminal
non-accepted results, while `pendingCount` is returned separately for jobs still running.
The last four weeks are four consecutive seven-day buckets ending today, including empty dates.
Peak-hour percentages are relative to the busiest hour, not a share of all submissions.

## Frontend integration notes

AdminUserManagementCard currently uses
`value || mockValue`; replace these fallbacks with `value ?? 0` when connecting real API data,
so legitimate zero counts do not display mock numbers.

## Verification

Run unit/security tests with:

    mvnw.cmd -Dtest=AdminDashboardServiceTests,AdminDashboardSecurityTests test

The optional database test requires a disposable MySQL database and runs fixtures in a rollback
transaction. Flyway migrations still persist in that database. Set SPRING_DATASOURCE_URL to the
isolated database, then run:

    mvnw.cmd -Ddashboard.live-db=true -Dtest=AdminDashboardLiveDatabaseTests test

The local database may contain V9 from feature/comment while this branch does not contain that
migration. A clean build against that database requires resolving the branch migration history;
do not repair or delete its Flyway history to bypass validation.
