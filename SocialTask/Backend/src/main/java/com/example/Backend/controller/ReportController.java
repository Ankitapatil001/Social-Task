package com.example.Backend.controller;

import com.example.Backend.entity.Report;
import com.example.Backend.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping
    public List<Report> getReports() {
        return reportService.getAllReports();
    }

    @PostMapping("/ban/{userId}")
    public String banUser(@PathVariable Long userId) {
        reportService.banUser(userId);
        return "User banned";
    }
}