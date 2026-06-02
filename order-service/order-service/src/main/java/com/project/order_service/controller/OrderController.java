package com.project.order_service.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.project.order_service.entity.Order;
import com.project.order_service.service.OrderService;

@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderService service;

    // ✅ POST ORDER
    @PostMapping
    public Order addOrder(@RequestBody Order order) {
        return service.saveOrder(order);
    }

    // ✅ GET ALL ORDERS 🔥
    @GetMapping
    public List<Order> getAllOrders() {
        return service.getAllOrders();
    }

    // ✅ GET ORDERS BY USER 🔥
    @GetMapping("/user/{userId}")
    public List<Order> getOrdersByUser(@PathVariable Integer userId) {
        return service.getOrdersByUserId(userId);
    }
    
    //🔥 REQUIRED FOR RETURN SERVICE
    @GetMapping("/{id}")
    public Order getOrderById(@PathVariable Integer id) {
        return service.getOrderById(id);
    }
}