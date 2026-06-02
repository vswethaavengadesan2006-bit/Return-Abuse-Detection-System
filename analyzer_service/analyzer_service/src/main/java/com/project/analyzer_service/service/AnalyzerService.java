package com.project.analyzer_service.service;

import com.project.analyzer_service.dto.ReturnRiskDTO;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnalyzerService {

    private final JdbcTemplate userJdbc;
    private final JdbcTemplate orderJdbc;
    private final JdbcTemplate returnJdbc;

    public AnalyzerService(
            @Qualifier("userJdbcTemplate") JdbcTemplate userJdbc,
            @Qualifier("orderJdbcTemplate") JdbcTemplate orderJdbc,
            @Qualifier("returnJdbcTemplate") JdbcTemplate returnJdbc
    ) {
        this.userJdbc = userJdbc;
        this.orderJdbc = orderJdbc;
        this.returnJdbc = returnJdbc;
    }

    public List<ReturnRiskDTO> getAllUserScores() {
        List<Integer> userIds = userJdbc.query("SELECT id FROM user", (rs, rowNum) -> rs.getInt("id"));
        return userIds.stream().map(this::getUserScore).toList();
    }

    public ReturnRiskDTO getUserScore(Integer userId) {
        // Check if user exists
        List<Integer> exists = userJdbc.query("SELECT id FROM user WHERE id = ?", 
                (rs, rowNum) -> rs.getInt("id"), userId);
        if (exists.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        // Count orders
        Integer totalOrders = orderJdbc.queryForObject(
                "SELECT COUNT(*) FROM `orders` WHERE user_id = ?", Integer.class, userId);

        // Count returns
        Integer totalReturns = returnJdbc.queryForObject(
                "SELECT COUNT(*) FROM `returns` WHERE user_id = ?", Integer.class, userId);

        double score = totalOrders == 0 ? 0.0 : ((double) totalReturns / totalOrders) * 100;

        return new ReturnRiskDTO(userId, totalOrders, totalReturns, score);
    }
}