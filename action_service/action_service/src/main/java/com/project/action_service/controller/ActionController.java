package com.project.action_service.controller;

import com.project.action_service.dto.ReturnRiskDTO;
import com.project.action_service.service.ActionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/action")
public class ActionController {

    @Autowired
    private ActionService actionService;

    @GetMapping("/all")
    public List<ReturnRiskDTO> getAllActions() {
        return actionService.getAllUserActions();
    }

    @GetMapping("/user/{id}")
    public ReturnRiskDTO getActionForUser(@PathVariable("id") Integer userId) {
        return actionService.getUserAction(userId);
    }
}