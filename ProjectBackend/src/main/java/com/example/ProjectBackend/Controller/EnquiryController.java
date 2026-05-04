package com.example.ProjectBackend.Controller;

import com.example.ProjectBackend.Entity.Enquiry;
import com.example.ProjectBackend.Service.EnquiryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enquiry")
@CrossOrigin(origins = "*")
public class EnquiryController {
    @Autowired
    private EnquiryService service;


    @PostMapping
    public ResponseEntity<Enquiry> create(@RequestBody Enquiry enquiry) {
        Enquiry saved = service.create(enquiry);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Enquiry>> getAll(){
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> enquiryById(@PathVariable Long id){
        return service.getbyId(id);
    }

    @PutMapping("/update")
    public ResponseEntity<?> update(@RequestParam Long id,@RequestBody Enquiry enquiry){
        return service.update(id,enquiry);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id){
        return service.delete(id);
    }
}
