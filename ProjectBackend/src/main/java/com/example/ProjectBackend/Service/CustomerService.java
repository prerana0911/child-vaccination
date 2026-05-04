package com.example.ProjectBackend.Service;

import com.example.ProjectBackend.Entity.Customer;
import com.example.ProjectBackend.Repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CustomerService {
    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }
    public ResponseEntity<?> registration(Customer customer){
        Optional<Customer> byEmail = customerRepository.findByEmail(customer.getEmail());
        if(byEmail.isPresent()){
            return ResponseEntity.badRequest().body("Email already exists");
        }
        Customer save = customerRepository.save(customer);
        save.setPassword(null);
        return ResponseEntity.ok(save);
    }
}
