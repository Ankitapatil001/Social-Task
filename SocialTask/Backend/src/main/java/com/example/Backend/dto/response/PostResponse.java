package com.example.Backend.dto.response;


import com.example.Backend.entity.Post;

public record PostResponse(
        Long id,
        String content
) {
    public PostResponse(Post post) {
        this(
                post.getId(),
                post.getContent()
        );
    }
}