package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.Schema;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SchemaRepository extends JpaRepository<Schema, Long> {
    List<Schema> findByProblem(Problem problem);
}
