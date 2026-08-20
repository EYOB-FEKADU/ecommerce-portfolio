package com.portfolio.ecommerce.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JwtResponse {
    private String token;
    private String type;
    private Long id;
    private String username;
    private String email;
    
    public static JwtResponse of(String token, Long id, String username, String email) {
        return JwtResponse.builder()
            .token(token)
            .type("Bearer")
            .id(id)
            .username(username)
            .email(email)
            .build();
    }
}
