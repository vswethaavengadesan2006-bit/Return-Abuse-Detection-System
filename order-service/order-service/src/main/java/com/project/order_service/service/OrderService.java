package com.project.order_service.service;

import com.project.order_service.entity.Order;
import com.project.order_service.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository repo;

    private final RestTemplate restTemplate = new RestTemplate();
    private final String userServiceUrl = "http://user-service:8050/users";

    public Order saveOrder(Order order) {
        try {
            Object user = restTemplate.getForObject(userServiceUrl + "/" + order.getUserId(), Object.class);
            if (user == null) {
                throw new RuntimeException("User not found");
            }
        } catch (Exception e) {
            throw new RuntimeException("User not found");
        }

        return repo.save(order);
    }

    public List<Order> getAllOrders() {
        return repo.findAll();
    }

    public List<Order> getOrdersByUserId(Integer userId) {
        return repo.findByUserId(userId);
    }

    public Order getOrderById(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }
}
