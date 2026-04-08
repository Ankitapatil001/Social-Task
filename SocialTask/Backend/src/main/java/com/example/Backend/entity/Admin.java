package com.example.Backend.entity;


import com.example.Backend.enums.AdminRole;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "admins")
public class Admin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 📌 Basic Info
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    private String password;

    // 📌 Role (ADMIN / SUPER_ADMIN)
    @Enumerated(EnumType.STRING)
    private AdminRole role;

    // 📌 Status
    private boolean active = true;

    // 📌 Created time
    private LocalDateTime createdAt;

    // ✅ Auto set created time
    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }
}