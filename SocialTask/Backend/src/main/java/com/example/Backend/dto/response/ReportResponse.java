package com.example.Backend.dto.response;


import com.example.Backend.entity.Report;

public record ReportResponse(
        Long id,
        String reason,
        String status
) {
    public ReportResponse(Report report) {
        this(
                report.getId(),
                report.getReason(),
                report.getStatus().name()
        );
    }
}