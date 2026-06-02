package com.project.alert_service.service;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AlertService {

    private final JdbcTemplate userJdbc;
    private final JdbcTemplate orderJdbc;
    private final JdbcTemplate returnJdbc;

    public AlertService(
            @Qualifier("userJdbcTemplate") JdbcTemplate userJdbc,
            @Qualifier("orderJdbcTemplate") JdbcTemplate orderJdbc,
            @Qualifier("returnJdbcTemplate") JdbcTemplate returnJdbc
    ) {
        this.userJdbc = userJdbc;
        this.orderJdbc = orderJdbc;
        this.returnJdbc = returnJdbc;
    }

    public List<String> getAlerts() {
        List<Integer> userIds = userJdbc.query("SELECT id FROM user", (rs, rowNum) -> rs.getInt("id"));

        return userIds.stream()
                .map(this::computeAlert)
                .filter(alert -> !alert.isBlank())
                .collect(Collectors.toList());
    }

    private String computeAlert(Integer userId) {
        int totalOrders = orderJdbc.queryForObject("SELECT COUNT(*) FROM orders WHERE user_id = ?", Integer.class, userId);
        int totalReturns = returnJdbc.queryForObject("SELECT COUNT(*) FROM returns WHERE user_id = ?", Integer.class, userId);

        double returnScore = totalOrders == 0 ? 0.0 : ((double) totalReturns / totalOrders) * 100;

        if (returnScore > 80) {
            return "CRITICAL: User " + userId + " is BLOCKED with " + String.format("%.1f", returnScore) + "% return risk";
        }

        return "";
    }
}
