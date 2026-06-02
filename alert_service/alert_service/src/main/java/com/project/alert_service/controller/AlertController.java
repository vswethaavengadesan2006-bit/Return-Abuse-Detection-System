package com.project.alert_service.controller;

import com.project.alert_service.service.AlertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/alert")
public class AlertController {

    @Autowired
    private AlertService service;

    @GetMapping("/all")
    public List<String> getAllAlerts() {
        return service.getAlerts();
    }
}