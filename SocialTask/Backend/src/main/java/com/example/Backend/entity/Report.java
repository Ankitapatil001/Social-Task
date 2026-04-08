package com.example.Backend.entity;

import com.example.Backend.enums.ReportStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Report {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 📌 Who reported
    @ManyToOne
    @JoinColumn(name = "reported_by")
    private User reportedBy;

    // 📌 Which user is reported
    @ManyToOne
    @JoinColumn(name = "reported_user")
    private User reportedUser;

    // 📌 Related post (optional)
    @ManyToOne
    @JoinColumn(name = "post_id")
    private Post post;

    // 📌 Reason for report
    private String reason;

    // 📌 Status (PENDING, REVIEWED, ACTION_TAKEN)
    @Enumerated(EnumType.STRING)
    private ReportStatus status;

    // 📌 Created time
    private LocalDateTime createdAt;
}
