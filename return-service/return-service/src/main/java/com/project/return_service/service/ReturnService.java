package com.project.return_service.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.project.return_service.entity.Return;
import com.project.return_service.repository.ReturnRepository;

@Service
public class ReturnService {

    @Autowired
    private ReturnRepository repo;;

    private RestTemplate restTemplate = new RestTemplate();
    private final String ORDER_SERVICE_URL = "http://order-service:8051/orders";

    // ✅ POST RETURN
    public Return saveReturn(Return returnObj) {

        // 1️⃣ Check if order exists
        OrderResponse orderResponse;
        try {
            orderResponse = restTemplate.getForObject(
                ORDER_SERVICE_URL + "/" + returnObj.getOrderId(), OrderResponse.class);
        } catch (Exception e) {
            throw new RuntimeException("Order not found");  // if Order Service returns 404 or fails
        }

        // 2️⃣ Null check for safety
        if (orderResponse == null || orderResponse.getUserId() == null) {
            throw new RuntimeException("Order not found");
        }

        // 3️⃣ Check if order belongs to the user
        if (!orderResponse.getUserId().equals(returnObj.getUserId())) {
            throw new RuntimeException("User not found for this order");
        }


        // ✅ Save return
        return repo.save(returnObj);
    }
    // ✅ GET ALL RETURNS
    public List<Return> getAllReturns() {
        return repo.findAll();
    }

    // ✅ GET RETURNS BY USER
    public List<Return> getReturnsByUser(Integer userId) {
        return repo.findByUserId(userId);
    }

    // ✅ Internal class to map order response from Order Service
    static class OrderResponse {
        private Integer id;
        private Integer userId;
        private String productName;
        private int quantity;

        // getters & setters
        public Integer getId() { return id; }
        public void setId(Integer id) { this.id = id; }
        public Integer getUserId() { return userId; }
        public void setUserId(Integer userId) { this.userId = userId; }
        public String getProductName() { return productName; }
        public void setProductName(String productName) { this.productName = productName; }
        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
    }
}
