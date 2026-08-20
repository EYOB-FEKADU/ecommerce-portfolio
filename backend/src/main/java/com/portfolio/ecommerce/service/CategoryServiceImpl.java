package com.portfolio.ecommerce.service;

import com.portfolio.ecommerce.dto.CategoryRequest;
import com.portfolio.ecommerce.dto.CategoryResponse;
import com.portfolio.ecommerce.exception.ResourceNotFoundException;
import com.portfolio.ecommerce.model.Category;
import com.portfolio.ecommerce.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {
    
    private final CategoryRepository categoryRepository;
    
    @Override
    @Transactional
    public CategoryResponse createCategory(CategoryRequest request) {
        // Check if category name already exists
        if (categoryRepository.existsByName(request.getName())) {
            throw new RuntimeException("Category with name '" + request.getName() + "' already exists!");
        }
        
        // Create new category
        Category category = new Category();
        category.setName(request.getName());
        category.setDescription(request.getDescription());
        
        // Save to database
        Category savedCategory = categoryRepository.save(category);
        
        // Convert to response
        return convertToResponse(savedCategory);
    }
    
    @Override
    public CategoryResponse getCategoryById(Long id) {
        Category category = categoryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        return convertToResponse(category);
    }
    
    @Override
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAll().stream()
            .map(this::convertToResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request) {
        // Find existing category
        Category category = categoryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        
        // Check if new name conflicts with existing category
        if (!category.getName().equals(request.getName()) && 
            categoryRepository.existsByName(request.getName())) {
            throw new RuntimeException("Category with name '" + request.getName() + "' already exists!");
        }
        
        // Update fields
        category.setName(request.getName());
        category.setDescription(request.getDescription());
        
        // Save updated category
        Category updatedCategory = categoryRepository.save(category);
        
        // Convert to response
        return convertToResponse(updatedCategory);
    }
    
    @Override
    @Transactional
    public void deleteCategory(Long id) {
        // Check if category exists
        Category category = categoryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        
        // Delete category
        categoryRepository.delete(category);
    }
    
    // Helper method to convert Category entity to CategoryResponse DTO
    private CategoryResponse convertToResponse(Category category) {
        return CategoryResponse.builder()
            .id(category.getId())
            .name(category.getName())
            .description(category.getDescription())
            .createdAt(category.getCreatedAt())
            .updatedAt(category.getUpdatedAt())
            .build();
    }
}