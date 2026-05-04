package com.example.ProjectBackend.Repository;

import com.example.ProjectBackend.Entity.Category;
import com.example.ProjectBackend.Entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepository extends JpaRepository<Category,Long> {
    boolean existsByName(String name);
}
