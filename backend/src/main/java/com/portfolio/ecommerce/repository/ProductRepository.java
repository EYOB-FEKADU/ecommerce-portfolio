package com.portfolio.ecommerce.repository;

import com.portfolio.ecommerce.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    // Find products by category (returns all - no pagination)
    List<Product> findByCategoryId(Long categoryId);
    
    // Find products by category with pagination
    Page<Product> findByCategoryId(Long categoryId, Pageable pageable);
    
    // Find products by price range
    List<Product> findByPriceBetween(BigDecimal minPrice, BigDecimal maxPrice);
    
    // Find active products
    List<Product> findByIsActiveTrue();
    
    // Search products by name (case-insensitive)
    List<Product> findByNameContainingIgnoreCase(String keyword);
    
    // Find all with pagination (inherited from JpaRepository)
    Page<Product> findAll(Pageable pageable);
}