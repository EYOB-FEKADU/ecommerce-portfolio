package com.portfolio.ecommerce.service;

import com.portfolio.ecommerce.dto.PageResponse;
import com.portfolio.ecommerce.dto.ProductRequest;
import com.portfolio.ecommerce.dto.ProductResponse;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ProductService {
    ProductResponse createProduct(ProductRequest request);
    ProductResponse getProductById(Long id);
    PageResponse<ProductResponse> getAllProducts(int page, int size, String sortBy, String sortDirection);
    PageResponse<ProductResponse> getProductsByCategory(Long categoryId, int page, int size);
    List<ProductResponse> getAllProductsWithoutPagination();
    ProductResponse updateProduct(Long id, ProductRequest request);
    void deleteProduct(Long id);
}