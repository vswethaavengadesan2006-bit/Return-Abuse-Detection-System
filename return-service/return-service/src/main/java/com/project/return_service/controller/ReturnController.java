package com.project.return_service.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.project.return_service.entity.Return;
import com.project.return_service.service.ReturnService;

@RestController
@RequestMapping("/returns")
public class ReturnController {

    @Autowired
    private ReturnService service;

    // ✅ POST RETURN
    @PostMapping
    public Return addReturn(@RequestBody Return returnObj) {
        return service.saveReturn(returnObj);
    }

    // ✅ GET ALL RETURNS
    @GetMapping
    public List<Return> getAllReturns() {
        return service.getAllReturns();
    }

    // ✅ GET RETURNS BY USER
    @GetMapping("/user/{userId}")
    public List<Return> getReturnsByUser(@PathVariable Integer userId) {
        return service.getReturnsByUser(userId);
    }
}