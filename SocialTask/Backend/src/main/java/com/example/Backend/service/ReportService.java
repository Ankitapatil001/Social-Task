package com.example.Backend.service;

import com.example.Backend.entity.Report;
import com.example.Backend.enums.ReportStatus;
import com.example.Backend.repository.ReportRepository;
import com.example.Backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportRepository reportRepo;

    private final UserRepository userRepo;

    // 📌 Get all reports
    public List<Report> getAllReports() {
        return reportRepo.findAll();
    }

    // 📌 Ban user
    public void banUser(Long userId) {
        var user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setActive(false); // you must have this field in User

        userRepo.save(user);
    }

    // 📌 Update report status
    public void markAsReviewed(Long reportId) {
        Report report = reportRepo.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        report.setStatus(ReportStatus.REVIEWED);
        reportRepo.save(report);
    }
}