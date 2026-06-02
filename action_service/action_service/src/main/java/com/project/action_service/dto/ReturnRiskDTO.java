package com.project.action_service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ReturnRiskDTO {
    private Integer userId;
    private int totalOrders;
    private int totalReturns;
    private double returnScore;
    private String action;  // 🔥 Add this
}