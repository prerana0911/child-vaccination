package com.example.ProjectBackend.Service;

import com.example.ProjectBackend.Entity.Category;
import com.example.ProjectBackend.Entity.Customer;
import com.example.ProjectBackend.Repository.CategoryRepository;
import com.example.ProjectBackend.Repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public Category saveCategory(Category category){
        if(category.getName()!= null && categoryRepository.existsByName(category.getName())){
            throw new RuntimeException("Category already exists");
        }
        return categoryRepository.save(category);
    }

    public List<Category> getAllCategory(){

        return categoryRepository.findAll();

    }

    public ResponseEntity<?> updateCategory(Long id, Category category){
        Optional<Category> byId = categoryRepository.findById(id);
        if(byId.isPresent()){
            Category category1 = byId.get();
            category1.setName(category.getName());
            category1.setImageUrl(category.getImageUrl());
            Category save = categoryRepository.save(category1);
            return new ResponseEntity<>(save, HttpStatus.OK);
        }
        return new ResponseEntity<>("Category Not Found",HttpStatus.NOT_FOUND);
    }
    public ResponseEntity<?> delete(Long id){
        Optional<Category> byId = categoryRepository.findById(id);
        if(byId.isPresent()) {
            categoryRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message","category deleted"));
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message","category not found"));
    }


}


