package com.project.action_service.service;

import com.project.action_service.dto.ReturnRiskDTO;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ActionService {

    private final JdbcTemplate userJdbc;
    private final JdbcTemplate orderJdbc;
    private final JdbcTemplate returnJdbc;

    public ActionService(
            @Qualifier("userJdbcTemplate") JdbcTemplate userJdbc,
            @Qualifier("orderJdbcTemplate") JdbcTemplate orderJdbc,
            @Qualifier("returnJdbcTemplate") JdbcTemplate returnJdbc
    ) {
        this.userJdbc = userJdbc;
        this.orderJdbc = orderJdbc;
        this.returnJdbc = returnJdbc;
    }

    public List<ReturnRiskDTO> getAllUserActions() {
        List<Integer> userIds = userJdbc.query("SELECT id FROM user", (rs, rowNum) -> rs.getInt("id"));
        return userIds.stream().map(this::getUserAction).collect(Collectors.toList());
    }

    public ReturnRiskDTO getUserAction(Integer userId) {
        List<Integer> exists = userJdbc.query("SELECT id FROM user WHERE id = ?", (rs, rowNum) -> rs.getInt("id"), userId);
        if (exists.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        int totalOrders = orderJdbc.queryForObject("SELECT COUNT(*) FROM orders WHERE user_id = ?", Integer.class, userId);
        int totalReturns = returnJdbc.queryForObject("SELECT COUNT(*) FROM returns WHERE user_id = ?", Integer.class, userId);

        double returnScore = totalOrders == 0 ? 0.0 : ((double) totalReturns / totalOrders) * 100;
        String action = decideAction(returnScore);

        return new ReturnRiskDTO(userId, totalOrders, totalReturns, returnScore, action);
    }

    private String decideAction(double returnScore) {
        if (returnScore > 80) {
            return "BLOCKED";
        }
        if (returnScore > 50) {
            return "WARNING";
        }
        return "NORMAL";
    }
}
