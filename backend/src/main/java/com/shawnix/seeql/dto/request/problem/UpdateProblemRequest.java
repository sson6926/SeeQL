package com.shawnix.seeql.dto.request.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import lombok.Data;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.util.Set;

/**
 * Partial update. Every field is optional, but a field that is present must be
 * valid: a blank string is rejected, an omitted one is left untouched.
 */
@Data
public class UpdateProblemRequest {
	// A null (omitted) title passes the pattern; a blank one does not.
	@Pattern(regexp = "^\\s*\\S[\\s\\S]*$", message = "Title must not be blank")
	@Size(max = 300, message = "Title must not exceed 300 characters")
	private String title;

	@Pattern(regexp = "^\\s*\\S[\\s\\S]*$", message = "Content must not be blank")
	@Size(max = 65536, message = "Content must not exceed 65536 characters")
	private String content;

	private QuestionType questionType;
	private Difficulty difficulty;
	private QuestionStatus status;
	private ProblemVisibility visibility;

	@Positive(message = "TimeLimit must be greater than 0")
	private Long timeLimit;

	// An explicitly sent empty set clears the topics; an omitted field keeps them.
	private Set<@NotNull(message = "Topic ID must not be null")
			@Positive(message = "Topic ID must be greater than 0") Long> topicIds;
}
