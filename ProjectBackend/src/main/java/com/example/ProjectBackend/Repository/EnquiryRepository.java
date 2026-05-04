package com.example.ProjectBackend.Repository;

import com.example.ProjectBackend.Entity.Enquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EnquiryRepository extends JpaRepository<Enquiry,Long> {
}
