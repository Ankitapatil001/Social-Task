package com.example.Backend.entity;

import com.example.Backend.enums.Role;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 📌 Basic Info
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    private String password;

    private String profilePic;

    // 📌 Status (for ban / deactivate)
    private boolean active = true;

    // 📌 Role (USER / ADMIN)
    @Enumerated(EnumType.STRING)
    private Role role;

    // 📌 Created time
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }

    // ================= RELATIONS =================

    // 📌 One user → many posts
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Post> posts;

    // 📌 Friend requests sent
    @OneToMany(mappedBy = "sender")
    private List<FriendRequest> sentRequests;

    // 📌 Friend requests received
    @OneToMany(mappedBy = "receiver")
    private List<FriendRequest> receivedRequests;

    // 📌 Reports created by user
    @OneToMany(mappedBy = "reportedBy")
    private List<Report> reportsCreated;

    // 📌 Reports against user
    @OneToMany(mappedBy = "reportedUser")
    private List<Report> reportsAgainst;
}
