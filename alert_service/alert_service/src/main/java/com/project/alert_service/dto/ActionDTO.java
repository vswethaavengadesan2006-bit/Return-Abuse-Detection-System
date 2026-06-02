package com.project.alert_service.dto;

public class ActionDTO {

    private Integer userId;
    private int totalOrders;
    private int totalReturns;
    private double returnScore;
    private String action;

    public Integer getUserId() { return userId; }
    public void setUserId(Integer userId) { this.userId = userId; }

    public int getTotalOrders() { return totalOrders; }
    public void setTotalOrders(int totalOrders) { this.totalOrders = totalOrders; }

    public int getTotalReturns() { return totalReturns; }
    public void setTotalReturns(int totalReturns) { this.totalReturns = totalReturns; }

    public double getReturnScore() { return returnScore; }
    public void setReturnScore(double returnScore) { this.returnScore = returnScore; }

    public String getAction() { return action; }
    public void setAction(String action) { this.action = action; }
}