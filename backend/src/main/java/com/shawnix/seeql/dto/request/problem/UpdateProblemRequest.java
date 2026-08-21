package com.shawnix.seeql.dto.request.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import lombok.Data;

@Data
public class UpdateProblemRequest {
	private String title;
	private String content;
	private Difficulty difficulty;
	private QuestionStatus status;
	private Long timeLimit;
	private Long memoryLimit;
	private Long schemaId;
	private String solutionOutput;
}
