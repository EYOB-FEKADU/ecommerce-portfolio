package com.portfolio.ecommerce.service;

import com.portfolio.ecommerce.dto.RegisterRequest;
import com.portfolio.ecommerce.dto.UserResponse;

public interface UserService {
    UserResponse registerUser(RegisterRequest request);
    UserResponse getUserByUsername(String username);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}
