package com.shawnix.seeql.exception;

import lombok.Getter;

@Getter
public enum ErrorCode {
    COMMENT_NOT_FOUND(404, "Comment not found"),
    INVALID_COMMENT_PARENT(400, "Reply must target a top-level comment on this problem"),
    INVALID_COMMENT_PAGE(400, "page >= 0 and size between 1 and 100 required"),
    USER_EXISTED(409, "User existed"),
    USER_NOT_FOUND(404, "User not found"),
    INVALID_CREDENTIALS(401, "Email or password is incorrect"),
    INVALID_REFRESH_TOKEN(401, "Refresh token is invalid or expired; please log in again"),
    UNAUTHORIZED(401, "Authentication is required"),
    FORBIDDEN(403, "Access is denied"),
    ROLE_NOT_FOUND(404, "Role not found"),
    INVALID_ROLE_SELECTION(400, "At least one role is required"),
    ROLE_EXISTED(409, "Role already exists"),
    ROLE_IN_USE(409, "Role is assigned to users"),
    CANNOT_DELETE_SELF(409, "You cannot delete your own account"),
    INVALID_USER_FILTER(400, "Filter start time must not be after end time"),
    PROBLEM_NOT_FOUND(404, "Problem not found"),
    INVALID_SLUG(400, "Slug must contain letters or digits and must not exceed 300 characters"),
    SLUG_CONFLICT(409, "Slug already exists"),
    SCHEMA_NOT_FOUND(404, "Schema not found"),
    TEST_CASE_NOT_FOUND(404, "Test case not found"),
    SOLUTION_NOT_FOUND(404, "Solution not found"),
    TOPIC_NOT_FOUND(404, "Topic not found"),
    TOPIC_EXISTED(409, "Topic already exists"),
    LANGUAGE_NOT_SUPPORTED(404, "Language not supported"),
    MINIO_OPERATION_FAILED(500, "MinIO operation failed"),
    INVALID_AVATAR_FILE(400, "Avatar must be a valid JPEG, PNG, or WebP image"),
    AVATAR_TOO_LARGE(400, "Avatar file size must not exceed 5 MB"),
    USER_UNAVAILABLE(401, "User unavailable"),
    PROBLEM_NOT_PUBLISHED(409, "Problem is not published"),
    PROBLEM_CREATE_MUST_BE_DRAFT(400, "New problems must be saved as DRAFT before publishing"),
    PROBLEM_PUBLISH_REQUIRES_ACTIVE_DIALECT(409, "Problem must have at least one active dialect before publishing"),
    UNSUPPORTED_JUDGING_QUESTION_TYPE(422, "Only QUERY judging is supported"),
    INVALID_JUDGING_TIME_LIMIT(409, "Judging time limit must not exceed 30000ms"),
    PROBLEM_SCHEMA_MISSING(409, "Problem schema is missing"),
    UNSUPPORTED_DIALECT_FOR_PROBLEM(400, "Problem does not support this dialect"),
    INVALID_JUDGING_CONFIGURATION(409, "Problem needs a solution and 1-100 applicable tests"),
    EXPECTED_OUTPUT_PREPARATION_UNAVAILABLE(503, "Expected output worker unavailable or timed out"),
    SUBMISSION_NOT_FOUND(404, "Submission not found"),
    INVALID_CONTEST_SUBMISSION_PAGE(400, "page >= 0 and size between 1 and 100 required"),
    INVALID_SUBMISSION_PAGE(400, "page >= 0 and size between 1 and 100 required"),
    INVALID_SUBMISSION_SORT(400, "Unsupported submission sort"),
    SUBMISSION_RATE_LIMITED(429, "Too many judging requests; retry in one minute"),
    CONTEST_NOT_FOUND(404, "Contest not found"),
    INVALID_CONTEST_TIME(400, "Contest start time must be before end time"),
    INVALID_FREEZE_TIME(400, "Freeze time must be between start time and end time"),
    CONTEST_PASSWORD_REQUIRED(400, "Password is required for private contests"),
    CONTEST_NOT_STARTED(403, "Contest has not started yet"),
    CONTEST_ALREADY_ENDED(409, "Contest has already ended"),
    CONTEST_NOT_ONGOING(409, "Contest is not ongoing"),
    CANNOT_EDIT_STARTED_CONTEST(409, "Cannot modify start time for an ongoing or ended contest"),
    CONTEST_PROBLEM_NOT_FOUND(404, "Contest problem not found"),
    CONTEST_PROBLEM_ALREADY_EXISTS(409, "Problem already added to this contest"),
    CONTEST_PROBLEM_LABEL_CONFLICT(409, "Contest problem label already exists"),
    CANNOT_REMOVE_PROBLEM_WITH_SUBMISSIONS(409, "Cannot remove contest problem that already has submissions"),
    INVALID_CONTEST_PASSWORD(400, "Invalid contest password"),
    ALREADY_REGISTERED_FOR_CONTEST(409, "Already registered for this contest"),
    NOT_REGISTERED_FOR_CONTEST(400, "You are not registered for this contest"),
    CANNOT_UNREGISTER_STARTED_CONTEST(409, "Cannot unregister once the contest has started or ended"),
    CONTEST_REQUIRES_INVITATION(409, "This operation is only available for invitation contests"),
    CONTEST_PARTICIPANT_ALREADY_EXISTS(409, "One or more users are already participants"),
    CONTEST_PARTICIPANT_NOT_FOUND(404, "Contest participant not found"),
    CANNOT_REMOVE_STARTED_CONTEST_PARTICIPANT(409, "Participants cannot be removed after the contest has started"),
    PARTICIPANT_NOT_DISQUALIFIED(409, "Participant is not disqualified"),
    PARTICIPANT_ALREADY_DISQUALIFIED(409, "Participant is already disqualified"),
    NOTIFICATION_NOT_FOUND(404, "Notification not found"),
    INVALID_NOTIFICATION_REQUEST(400, "Invalid notification request"),
    SESSION_NOT_FOUND(404, "Session not found"),
    INVALID_USER_PREFERENCE(400, "Invalid user preference value"),
    CANNOT_DELETE_PROBLEM_IN_CONTEST(409, "Cannot delete problem that is assigned to a contest");

    private final int code;
    private final String message;

    ErrorCode(int code, String message) {
        this.code = code;
        this.message = message;
    }
}
