
package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.entity.Application;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    // Get all applications submitted by a user
    List<Application> findByUserId(Long userId);

    // Check whether a user has already applied for a job
    boolean existsByUserIdAndJobId(Long userId, Long jobId);
}
