package com.shawnix.seeql.mapper;

import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.service.MinioService;
import org.mapstruct.Context;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ProblemMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "content", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    Problem toEntity(CreateProblemRequest request);

    @Mapping(target = "content", expression = "java(readContent(problem.getContent(), minioService))")
    @Mapping(target = "createdById", source = "problem.createdBy.id")
    ProblemResponse toResponse(Problem problem, @Context MinioService minioService);

    default String readContent(String contentKey, @Context MinioService minioService) {
        try {
            return minioService.readText(contentKey);
        } catch (Exception e) {
            throw new RuntimeException("Failed to read problem content from MinIO", e);
        }
    }
}