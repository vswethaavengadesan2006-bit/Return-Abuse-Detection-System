package com.project.analyzer_service.controller;

import com.project.analyzer_service.dto.ReturnRiskDTO;
import com.project.analyzer_service.service.AnalyzerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/analysis")
public class AnalyzerController {

    @Autowired
    private AnalyzerService analyzerService;

    @GetMapping("/all")
    public List<ReturnRiskDTO> getAllScores() {
        return analyzerService.getAllUserScores();
    }

    @GetMapping("/user/{id}")
    public ReturnRiskDTO getUserScore(@PathVariable("id") Integer userId) {
        return analyzerService.getUserScore(userId);
    }
}