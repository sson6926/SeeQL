package com.shawnix.seeql.dto.request.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import lombok.Data;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.util.Set;

@Data
public class UpdateProblemRequest {
	private String title;
	private String content;
	private QuestionType questionType;
	private Difficulty difficulty;
	private QuestionStatus status;
	@Positive(message = "TimeLimit must be greater than 0")
	private Long timeLimit;
	private Set<@NotNull(message = "Topic ID must not be null")
			@Positive(message = "Topic ID must be greater than 0") Long> topicIds;
}
