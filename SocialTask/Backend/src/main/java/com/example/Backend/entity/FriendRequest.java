package com.example.Backend.entity;

import com.example.Backend.enums.FriendRequestStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FriendRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 📌 Sender
    @ManyToOne
    @JoinColumn(name = "sender_id")
    private User sender;

    // 📌 Receiver
    @ManyToOne
    @JoinColumn(name = "receiver_id")
    private User receiver;

    // 📌 Status
    @Enumerated(EnumType.STRING)
    private FriendRequestStatus status;

    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }
}