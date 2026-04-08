package com.example.Backend.service;

import com.example.Backend.dto.request.UpdatePostRequest;
import com.example.Backend.dto.response.PostResponse;
import com.example.Backend.entity.Post;
import com.example.Backend.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;

    // 📌 Get all posts
    public List<PostResponse> getAllPosts() {
        return postRepository.findAll()
                .stream()
                .map(PostResponse::new)
                .toList();
    }

    // 📌 Update post
    public PostResponse updatePost(Long id, UpdatePostRequest request) {

        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        post.setContent(request.content());

        // If you have title, image etc → update here
        // post.setTitle(request.getTitle());
        // post.setImageUrl(request.getImageUrl());

        Post updatedPost = postRepository.save(post);

        return new PostResponse(updatedPost);
    }

    // 📌 Delete post
    public void deletePost(Long id) {

        if (!postRepository.existsById(id)) {
            throw new RuntimeException("Post not found");
        }

        postRepository.deleteById(id);
    }
}