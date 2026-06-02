package com.project.return_service.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.project.return_service.entity.Return;

public interface ReturnRepository extends JpaRepository<Return, Integer> {
    List<Return> findByUserId(Integer userId);
}