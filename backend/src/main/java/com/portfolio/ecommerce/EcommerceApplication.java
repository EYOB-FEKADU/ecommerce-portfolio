package com.portfolio.ecommerce;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class EcommerceApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(EcommerceApplication.class, args);
        System.out.println("============================================");
        System.out.println("E-Commerce Application Started Successfully!");
        System.out.println("API Docs: http://localhost:8080/api/swagger-ui.html");
        System.out.println("============================================");
    }
}
