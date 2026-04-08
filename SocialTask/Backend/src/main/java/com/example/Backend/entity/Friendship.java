package com.example.Backend.entity;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(
        uniqueConstraints = @UniqueConstraint(columnNames = {"user1_id", "user2_id"})
)
public class Friendship {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 📌 First user
    @ManyToOne
    @JoinColumn(name = "user1_id")
    private User user1;

    // 📌 Second user
    @ManyToOne
    @JoinColumn(name = "user2_id")
    private User user2;

    // 📌 When friendship created
    private LocalDateTime createdAt;

    // ✅ Auto set time
    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }
}