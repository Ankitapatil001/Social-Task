package com.example.Backend.repository;


import com.example.Backend.entity.Friendship;
import com.example.Backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FriendshipRepository extends JpaRepository<Friendship, Long> {
    boolean existsByUser1AndUser2(User u1, User u2);
}
